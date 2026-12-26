var Gs=function(n,t){let s=n,r=Yr[t],a=null,o=0,l=null,c=[],h={},u=function(_,M){o=s*4+17,a=(function(A){let E=new Array(A);for(let R=0;R<A;R+=1){E[R]=new Array(A);for(let P=0;P<A;P+=1)E[R][P]=null}return E})(o),d(0,0),d(o-7,0),d(0,o-7),x(),m(),g(_,M),s>=7&&f(_),l==null&&(l=v(s,r,c)),b(l,M)},d=function(_,M){for(let A=-1;A<=7;A+=1)if(!(_+A<=-1||o<=_+A))for(let E=-1;E<=7;E+=1)M+E<=-1||o<=M+E||(0<=A&&A<=6&&(E==0||E==6)||0<=E&&E<=6&&(A==0||A==6)||2<=A&&A<=4&&2<=E&&E<=4?a[_+A][M+E]=!0:a[_+A][M+E]=!1)},p=function(){let _=0,M=0;for(let A=0;A<8;A+=1){u(!0,A);let E=Yn.getLostPoint(h);(A==0||_>E)&&(_=E,M=A)}return M},m=function(){for(let _=8;_<o-8;_+=1)a[_][6]==null&&(a[_][6]=_%2==0);for(let _=8;_<o-8;_+=1)a[6][_]==null&&(a[6][_]=_%2==0)},x=function(){let _=Yn.getPatternPosition(s);for(let M=0;M<_.length;M+=1)for(let A=0;A<_.length;A+=1){let E=_[M],R=_[A];if(a[E][R]==null)for(let P=-2;P<=2;P+=1)for(let L=-2;L<=2;L+=1)P==-2||P==2||L==-2||L==2||P==0&&L==0?a[E+P][R+L]=!0:a[E+P][R+L]=!1}},f=function(_){let M=Yn.getBCHTypeNumber(s);for(let A=0;A<18;A+=1){let E=!_&&(M>>A&1)==1;a[Math.floor(A/3)][A%3+o-8-3]=E}for(let A=0;A<18;A+=1){let E=!_&&(M>>A&1)==1;a[A%3+o-8-3][Math.floor(A/3)]=E}},g=function(_,M){let A=r<<3|M,E=Yn.getBCHTypeInfo(A);for(let R=0;R<15;R+=1){let P=!_&&(E>>R&1)==1;R<6?a[R][8]=P:R<8?a[R+1][8]=P:a[o-15+R][8]=P}for(let R=0;R<15;R+=1){let P=!_&&(E>>R&1)==1;R<8?a[8][o-R-1]=P:R<9?a[8][15-R-1+1]=P:a[8][15-R-1]=P}a[o-8][8]=!_},b=function(_,M){let A=-1,E=o-1,R=7,P=0,L=Yn.getMaskFunction(M);for(let F=o-1;F>0;F-=2)for(F==6&&(F-=1);;){for(let H=0;H<2;H+=1)if(a[E][F-H]==null){let U=!1;P<_.length&&(U=(_[P]>>>R&1)==1),L(E,F-H)&&(U=!U),a[E][F-H]=U,R-=1,R==-1&&(P+=1,R=7)}if(E+=A,E<0||o<=E){E-=A,A=-A;break}}},y=function(_,M){let A=0,E=0,R=0,P=new Array(M.length),L=new Array(M.length);for(let D=0;D<M.length;D+=1){let z=M[D].dataCount,G=M[D].totalCount-z;E=Math.max(E,z),R=Math.max(R,G),P[D]=new Array(z);for(let Et=0;Et<P[D].length;Et+=1)P[D][Et]=255&_.getBuffer()[Et+A];A+=z;let X=Yn.getErrorCorrectPolynomial(G),gt=jr(P[D],X.getLength()-1).mod(X);L[D]=new Array(X.getLength()-1);for(let Et=0;Et<L[D].length;Et+=1){let Y=Et+gt.getLength()-L[D].length;L[D][Et]=Y>=0?gt.getAt(Y):0}}let F=0;for(let D=0;D<M.length;D+=1)F+=M[D].totalCount;let H=new Array(F),U=0;for(let D=0;D<E;D+=1)for(let z=0;z<M.length;z+=1)D<P[z].length&&(H[U]=P[z][D],U+=1);for(let D=0;D<R;D+=1)for(let z=0;z<M.length;z+=1)D<L[z].length&&(H[U]=L[z][D],U+=1);return H},v=function(_,M,A){let E=qu.getRSBlocks(_,M),R=Xu();for(let L=0;L<A.length;L+=1){let F=A[L];R.put(F.getMode(),4),R.put(F.getLength(),Yn.getLengthInBits(F.getMode(),_)),F.write(R)}let P=0;for(let L=0;L<E.length;L+=1)P+=E[L].dataCount;if(R.getLengthInBits()>P*8)throw"code length overflow. ("+R.getLengthInBits()+">"+P*8+")";for(R.getLengthInBits()+4<=P*8&&R.put(0,4);R.getLengthInBits()%8!=0;)R.putBit(!1);for(;!(R.getLengthInBits()>=P*8||(R.put(236,8),R.getLengthInBits()>=P*8));)R.put(17,8);return y(R,E)};h.addData=function(_,M){M=M||"Byte";let A=null;switch(M){case"Numeric":A=b0(_);break;case"Alphanumeric":A=M0(_);break;case"Byte":A=S0(_);break;case"Kanji":A=w0(_);break;default:throw"mode:"+M}c.push(A),l=null},h.isDark=function(_,M){if(_<0||o<=_||M<0||o<=M)throw _+","+M;return a[_][M]},h.getModuleCount=function(){return o},h.make=function(){if(s<1){let _=1;for(;_<40;_++){let M=qu.getRSBlocks(_,r),A=Xu();for(let R=0;R<c.length;R++){let P=c[R];A.put(P.getMode(),4),A.put(P.getLength(),Yn.getLengthInBits(P.getMode(),_)),P.write(A)}let E=0;for(let R=0;R<M.length;R++)E+=M[R].dataCount;if(A.getLengthInBits()<=E*8)break}s=_}u(!1,p())},h.createTableTag=function(_,M){_=_||2,M=typeof M>"u"?_*4:M;let A="";A+='<table style="',A+=" border-width: 0px; border-style: none;",A+=" border-collapse: collapse;",A+=" padding: 0px; margin: "+M+"px;",A+='">',A+="<tbody>";for(let E=0;E<h.getModuleCount();E+=1){A+="<tr>";for(let R=0;R<h.getModuleCount();R+=1)A+='<td style="',A+=" border-width: 0px; border-style: none;",A+=" border-collapse: collapse;",A+=" padding: 0px; margin: 0px;",A+=" width: "+_+"px;",A+=" height: "+_+"px;",A+=" background-color: ",A+=h.isDark(E,R)?"#000000":"#ffffff",A+=";",A+='"/>';A+="</tr>"}return A+="</tbody>",A+="</table>",A},h.createSvgTag=function(_,M,A,E){let R={};typeof arguments[0]=="object"&&(R=arguments[0],_=R.cellSize,M=R.margin,A=R.alt,E=R.title),_=_||2,M=typeof M>"u"?_*4:M,A=typeof A=="string"?{text:A}:A||{},A.text=A.text||null,A.id=A.text?A.id||"qrcode-description":null,E=typeof E=="string"?{text:E}:E||{},E.text=E.text||null,E.id=E.text?E.id||"qrcode-title":null;let P=h.getModuleCount()*_+M*2,L,F,H,U,D="",z;for(z="l"+_+",0 0,"+_+" -"+_+",0 0,-"+_+"z ",D+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',D+=R.scalable?"":' width="'+P+'px" height="'+P+'px"',D+=' viewBox="0 0 '+P+" "+P+'" ',D+=' preserveAspectRatio="xMinYMin meet"',D+=E.text||A.text?' role="img" aria-labelledby="'+w([E.id,A.id].join(" ").trim())+'"':"",D+=">",D+=E.text?'<title id="'+w(E.id)+'">'+w(E.text)+"</title>":"",D+=A.text?'<description id="'+w(A.id)+'">'+w(A.text)+"</description>":"",D+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',D+='<path d="',H=0;H<h.getModuleCount();H+=1)for(U=H*_+M,L=0;L<h.getModuleCount();L+=1)h.isDark(H,L)&&(F=L*_+M,D+="M"+F+","+U+z);return D+='" stroke="transparent" fill="black"/>',D+="</svg>",D},h.createDataURL=function(_,M){_=_||2,M=typeof M>"u"?_*4:M;let A=h.getModuleCount()*_+M*2,E=M,R=A-M;return C0(A,A,function(P,L){if(E<=P&&P<R&&E<=L&&L<R){let F=Math.floor((P-E)/_),H=Math.floor((L-E)/_);return h.isDark(H,F)?0:1}else return 1})},h.createImgTag=function(_,M,A){_=_||2,M=typeof M>"u"?_*4:M;let E=h.getModuleCount()*_+M*2,R="";return R+="<img",R+=' src="',R+=h.createDataURL(_,M),R+='"',R+=' width="',R+=E,R+='"',R+=' height="',R+=E,R+='"',A&&(R+=' alt="',R+=w(A),R+='"'),R+="/>",R};let w=function(_){let M="";for(let A=0;A<_.length;A+=1){let E=_.charAt(A);switch(E){case"<":M+="&lt;";break;case">":M+="&gt;";break;case"&":M+="&amp;";break;case'"':M+="&quot;";break;default:M+=E;break}}return M},S=function(_){_=typeof _>"u"?2:_;let A=h.getModuleCount()*1+_*2,E=_,R=A-_,P,L,F,H,U,D={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},z={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},G="";for(P=0;P<A;P+=2){for(F=Math.floor((P-E)/1),H=Math.floor((P+1-E)/1),L=0;L<A;L+=1)U="\u2588",E<=L&&L<R&&E<=P&&P<R&&h.isDark(F,Math.floor((L-E)/1))&&(U=" "),E<=L&&L<R&&E<=P+1&&P+1<R&&h.isDark(H,Math.floor((L-E)/1))?U+=" ":U+="\u2588",G+=_<1&&P+1>=R?z[U]:D[U];G+=`
`}return A%2&&_>0?G.substring(0,G.length-A-1)+Array(A+1).join("\u2580"):G.substring(0,G.length-1)};return h.createASCII=function(_,M){if(_=_||1,_<2)return S(M);_-=1,M=typeof M>"u"?_*2:M;let A=h.getModuleCount()*_+M*2,E=M,R=A-M,P,L,F,H,U=Array(_+1).join("\u2588\u2588"),D=Array(_+1).join("  "),z="",G="";for(P=0;P<A;P+=1){for(F=Math.floor((P-E)/_),G="",L=0;L<A;L+=1)H=1,E<=L&&L<R&&E<=P&&P<R&&h.isDark(F,Math.floor((L-E)/_))&&(H=0),G+=H?U:D;for(F=0;F<_;F+=1)z+=G+`
`}return z.substring(0,z.length-1)},h.renderTo2dContext=function(_,M){M=M||2;let A=h.getModuleCount();for(let E=0;E<A;E++)for(let R=0;R<A;R++)_.fillStyle=h.isDark(E,R)?"black":"white",_.fillRect(R*M,E*M,M,M)},h};Gs.stringToBytes=function(n){let t=[];for(let e=0;e<n.length;e+=1){let i=n.charCodeAt(e);t.push(i&255)}return t};Gs.createStringToBytes=function(n,t){let e=(function(){let s=T0(n),r=function(){let l=s.read();if(l==-1)throw"eof";return l},a=0,o={};for(;;){let l=s.read();if(l==-1)break;let c=r(),h=r(),u=r(),d=String.fromCharCode(l<<8|c),p=h<<8|u;o[d]=p,a+=1}if(a!=t)throw a+" != "+t;return o})(),i=63;return function(s){let r=[];for(let a=0;a<s.length;a+=1){let o=s.charCodeAt(a);if(o<128)r.push(o);else{let l=e[s.charAt(a)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(i)}}return r}};var ai={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},Yr={L:1,M:0,Q:3,H:2},$n={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},Yn=(function(){let n=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,i=21522,s={},r=function(a){let o=0;for(;a!=0;)o+=1,a>>>=1;return o};return s.getBCHTypeInfo=function(a){let o=a<<10;for(;r(o)-r(t)>=0;)o^=t<<r(o)-r(t);return(a<<10|o)^i},s.getBCHTypeNumber=function(a){let o=a<<12;for(;r(o)-r(e)>=0;)o^=e<<r(o)-r(e);return a<<12|o},s.getPatternPosition=function(a){return n[a-1]},s.getMaskFunction=function(a){switch(a){case $n.PATTERN000:return function(o,l){return(o+l)%2==0};case $n.PATTERN001:return function(o,l){return o%2==0};case $n.PATTERN010:return function(o,l){return l%3==0};case $n.PATTERN011:return function(o,l){return(o+l)%3==0};case $n.PATTERN100:return function(o,l){return(Math.floor(o/2)+Math.floor(l/3))%2==0};case $n.PATTERN101:return function(o,l){return o*l%2+o*l%3==0};case $n.PATTERN110:return function(o,l){return(o*l%2+o*l%3)%2==0};case $n.PATTERN111:return function(o,l){return(o*l%3+(o+l)%2)%2==0};default:throw"bad maskPattern:"+a}},s.getErrorCorrectPolynomial=function(a){let o=jr([1],0);for(let l=0;l<a;l+=1)o=o.multiply(jr([1,jn.gexp(l)],0));return o},s.getLengthInBits=function(a,o){if(1<=o&&o<10)switch(a){case ai.MODE_NUMBER:return 10;case ai.MODE_ALPHA_NUM:return 9;case ai.MODE_8BIT_BYTE:return 8;case ai.MODE_KANJI:return 8;default:throw"mode:"+a}else if(o<27)switch(a){case ai.MODE_NUMBER:return 12;case ai.MODE_ALPHA_NUM:return 11;case ai.MODE_8BIT_BYTE:return 16;case ai.MODE_KANJI:return 10;default:throw"mode:"+a}else if(o<41)switch(a){case ai.MODE_NUMBER:return 14;case ai.MODE_ALPHA_NUM:return 13;case ai.MODE_8BIT_BYTE:return 16;case ai.MODE_KANJI:return 12;default:throw"mode:"+a}else throw"type:"+o},s.getLostPoint=function(a){let o=a.getModuleCount(),l=0;for(let u=0;u<o;u+=1)for(let d=0;d<o;d+=1){let p=0,m=a.isDark(u,d);for(let x=-1;x<=1;x+=1)if(!(u+x<0||o<=u+x))for(let f=-1;f<=1;f+=1)d+f<0||o<=d+f||x==0&&f==0||m==a.isDark(u+x,d+f)&&(p+=1);p>5&&(l+=3+p-5)}for(let u=0;u<o-1;u+=1)for(let d=0;d<o-1;d+=1){let p=0;a.isDark(u,d)&&(p+=1),a.isDark(u+1,d)&&(p+=1),a.isDark(u,d+1)&&(p+=1),a.isDark(u+1,d+1)&&(p+=1),(p==0||p==4)&&(l+=3)}for(let u=0;u<o;u+=1)for(let d=0;d<o-6;d+=1)a.isDark(u,d)&&!a.isDark(u,d+1)&&a.isDark(u,d+2)&&a.isDark(u,d+3)&&a.isDark(u,d+4)&&!a.isDark(u,d+5)&&a.isDark(u,d+6)&&(l+=40);for(let u=0;u<o;u+=1)for(let d=0;d<o-6;d+=1)a.isDark(d,u)&&!a.isDark(d+1,u)&&a.isDark(d+2,u)&&a.isDark(d+3,u)&&a.isDark(d+4,u)&&!a.isDark(d+5,u)&&a.isDark(d+6,u)&&(l+=40);let c=0;for(let u=0;u<o;u+=1)for(let d=0;d<o;d+=1)a.isDark(d,u)&&(c+=1);let h=Math.abs(100*c/o/o-50)/5;return l+=h*10,l},s})(),jn=(function(){let n=new Array(256),t=new Array(256);for(let i=0;i<8;i+=1)n[i]=1<<i;for(let i=8;i<256;i+=1)n[i]=n[i-4]^n[i-5]^n[i-6]^n[i-8];for(let i=0;i<255;i+=1)t[n[i]]=i;let e={};return e.glog=function(i){if(i<1)throw"glog("+i+")";return t[i]},e.gexp=function(i){for(;i<0;)i+=255;for(;i>=256;)i-=255;return n[i]},e})(),jr=function(n,t){if(typeof n.length>"u")throw n.length+"/"+t;let e=(function(){let s=0;for(;s<n.length&&n[s]==0;)s+=1;let r=new Array(n.length-s+t);for(let a=0;a<n.length-s;a+=1)r[a]=n[a+s];return r})(),i={};return i.getAt=function(s){return e[s]},i.getLength=function(){return e.length},i.multiply=function(s){let r=new Array(i.getLength()+s.getLength()-1);for(let a=0;a<i.getLength();a+=1)for(let o=0;o<s.getLength();o+=1)r[a+o]^=jn.gexp(jn.glog(i.getAt(a))+jn.glog(s.getAt(o)));return jr(r,0)},i.mod=function(s){if(i.getLength()-s.getLength()<0)return i;let r=jn.glog(i.getAt(0))-jn.glog(s.getAt(0)),a=new Array(i.getLength());for(let o=0;o<i.getLength();o+=1)a[o]=i.getAt(o);for(let o=0;o<s.getLength();o+=1)a[o]^=jn.gexp(jn.glog(s.getAt(o))+r);return jr(a,0).mod(s)},i},qu=(function(){let n=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(s,r){let a={};return a.totalCount=s,a.dataCount=r,a},e={},i=function(s,r){switch(r){case Yr.L:return n[(s-1)*4+0];case Yr.M:return n[(s-1)*4+1];case Yr.Q:return n[(s-1)*4+2];case Yr.H:return n[(s-1)*4+3];default:return}};return e.getRSBlocks=function(s,r){let a=i(s,r);if(typeof a>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let o=a.length/3,l=[];for(let c=0;c<o;c+=1){let h=a[c*3+0],u=a[c*3+1],d=a[c*3+2];for(let p=0;p<h;p+=1)l.push(t(u,d))}return l},e})(),Xu=function(){let n=[],t=0,e={};return e.getBuffer=function(){return n},e.getAt=function(i){let s=Math.floor(i/8);return(n[s]>>>7-i%8&1)==1},e.put=function(i,s){for(let r=0;r<s;r+=1)e.putBit((i>>>s-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(i){let s=Math.floor(t/8);n.length<=s&&n.push(0),i&&(n[s]|=128>>>t%8),t+=1},e},b0=function(n){let t=ai.MODE_NUMBER,e=n,i={};i.getMode=function(){return t},i.getLength=function(a){return e.length},i.write=function(a){let o=e,l=0;for(;l+2<o.length;)a.put(s(o.substring(l,l+3)),10),l+=3;l<o.length&&(o.length-l==1?a.put(s(o.substring(l,l+1)),4):o.length-l==2&&a.put(s(o.substring(l,l+2)),7))};let s=function(a){let o=0;for(let l=0;l<a.length;l+=1)o=o*10+r(a.charAt(l));return o},r=function(a){if("0"<=a&&a<="9")return a.charCodeAt(0)-48;throw"illegal char :"+a};return i},M0=function(n){let t=ai.MODE_ALPHA_NUM,e=n,i={};i.getMode=function(){return t},i.getLength=function(r){return e.length},i.write=function(r){let a=e,o=0;for(;o+1<a.length;)r.put(s(a.charAt(o))*45+s(a.charAt(o+1)),11),o+=2;o<a.length&&r.put(s(a.charAt(o)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return i},S0=function(n){let t=ai.MODE_8BIT_BYTE,e=n,i=Gs.stringToBytes(n),s={};return s.getMode=function(){return t},s.getLength=function(r){return i.length},s.write=function(r){for(let a=0;a<i.length;a+=1)r.put(i[a],8)},s},w0=function(n){let t=ai.MODE_KANJI,e=n,i=Gs.stringToBytes;(function(a,o){let l=i(a);if(l.length!=2||(l[0]<<8|l[1])!=o)throw"sjis not supported."})("\u53CB",38726);let s=i(n),r={};return r.getMode=function(){return t},r.getLength=function(a){return~~(s.length/2)},r.write=function(a){let o=s,l=0;for(;l+1<o.length;){let c=(255&o[l])<<8|255&o[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),a.put(c,13),l+=2}if(l<o.length)throw"illegal char at "+(l+1)},r},$u=function(){let n=[],t={};return t.writeByte=function(e){n.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,i,s){i=i||0,s=s||e.length;for(let r=0;r<s;r+=1)t.writeByte(e[r+i])},t.writeString=function(e){for(let i=0;i<e.length;i+=1)t.writeByte(e.charCodeAt(i))},t.toByteArray=function(){return n},t.toString=function(){let e="";e+="[";for(let i=0;i<n.length;i+=1)i>0&&(e+=","),e+=n[i];return e+="]",e},t},E0=function(){let n=0,t=0,e=0,i="",s={},r=function(o){i+=String.fromCharCode(a(o&63))},a=function(o){if(o<0)throw"n:"+o;if(o<26)return 65+o;if(o<52)return 97+(o-26);if(o<62)return 48+(o-52);if(o==62)return 43;if(o==63)return 47;throw"n:"+o};return s.writeByte=function(o){for(n=n<<8|o&255,t+=8,e+=1;t>=6;)r(n>>>t-6),t-=6},s.flush=function(){if(t>0&&(r(n<<6-t),n=0,t=0),e%3!=0){let o=3-e%3;for(let l=0;l<o;l+=1)i+="="}},s.toString=function(){return i},s},T0=function(n){let t=n,e=0,i=0,s=0,r={};r.read=function(){for(;s<8;){if(e>=t.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=t.charAt(e);if(e+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;i=i<<6|a(l.charCodeAt(0)),s+=6}let o=i>>>s-8&255;return s-=8,o};let a=function(o){if(65<=o&&o<=90)return o-65;if(97<=o&&o<=122)return o-97+26;if(48<=o&&o<=57)return o-48+52;if(o==43)return 62;if(o==47)return 63;throw"c:"+o};return r},A0=function(n,t){let e=n,i=t,s=new Array(n*t),r={};r.setPixel=function(c,h,u){s[h*e+c]=u},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(i),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(i),c.writeByte(0);let h=2,u=o(h);c.writeByte(h);let d=0;for(;u.length-d>255;)c.writeByte(255),c.writeBytes(u,d,255),d+=255;c.writeByte(u.length-d),c.writeBytes(u,d,u.length-d),c.writeByte(0),c.writeString(";")};let a=function(c){let h=c,u=0,d=0,p={};return p.write=function(m,x){if(m>>>x)throw"length over";for(;u+x>=8;)h.writeByte(255&(m<<u|d)),x-=8-u,m>>>=8-u,d=0,u=0;d=m<<u|d,u=u+x},p.flush=function(){u>0&&h.writeByte(d)},p},o=function(c){let h=1<<c,u=(1<<c)+1,d=c+1,p=l();for(let b=0;b<h;b+=1)p.add(String.fromCharCode(b));p.add(String.fromCharCode(h)),p.add(String.fromCharCode(u));let m=$u(),x=a(m);x.write(h,d);let f=0,g=String.fromCharCode(s[f]);for(f+=1;f<s.length;){let b=String.fromCharCode(s[f]);f+=1,p.contains(g+b)?g=g+b:(x.write(p.indexOf(g),d),p.size()<4095&&(p.size()==1<<d&&(d+=1),p.add(g+b)),g=b)}return x.write(p.indexOf(g),d),x.write(u,d),x.flush(),m.toByteArray()},l=function(){let c={},h=0,u={};return u.add=function(d){if(u.contains(d))throw"dup key:"+d;c[d]=h,h+=1},u.size=function(){return h},u.indexOf=function(d){return c[d]},u.contains=function(d){return typeof c[d]<"u"},u};return r},C0=function(n,t,e){let i=A0(n,t);for(let o=0;o<t;o+=1)for(let l=0;l<n;l+=1)i.setPixel(l,o,e(l,o));let s=$u();i.write(s);let r=E0(),a=s.toByteArray();for(let o=0;o<a.length;o+=1)r.writeByte(a[o]);return r.flush(),"data:image/gif;base64,"+r},Yu=Gs,Vb=Gs.stringToBytes;var bo=class{constructor(t,e,i){Object.assign(this,{code:t,query:e,on:i,off:0,rtt:1e9,tries:0,dead:!1}),this.open(),addEventListener("visibilitychange",()=>{document.hidden||this.poke()}),addEventListener("online",()=>this.poke())}now(){return Date.now()+this.off}poke(){this.dead||(!this.ws||this.ws.readyState>1?(clearTimeout(this.re),this.open()):(this.last=Date.now(),this.sync()))}open(){if(this.ws&&this.ws.readyState<2)return;let t=this.ws=new WebSocket(`${location.protocol==="https:"?"wss":"ws"}://${location.host}/api/r/${this.code}/ws${this.query||""}`);t.onopen=()=>{this.tries=0,this.last=Date.now(),this.rtt=1e9,this.sync(),setTimeout(()=>this.sync(),300),setTimeout(()=>this.sync(),900),this.on({t:"open"}),clearInterval(this.hb),this.hb=setInterval(()=>{Date.now()-this.last>14e3?(t.close(),this.down(t)):t.readyState===1&&t.send("ping"),Math.random()<.2&&this.sync()},4e3)},t.onmessage=e=>{if(this.last=Date.now(),e.data==="pong")return;let i=JSON.parse(e.data);if(i.t==="c"){let s=Date.now()-i.a;s<this.rtt*1.2&&(this.rtt=Math.min(this.rtt,s),this.off=i.T+s/2-Date.now());return}i.T&&this.rtt===1e9&&(this.off=i.T-Date.now()),this.on(i)},t.onclose=()=>this.down(t)}down(t){t!==this.ws||t.isDown||(t.isDown=!0,clearInterval(this.hb),!this.dead&&(this.on({t:"down",n:++this.tries}),this.re=setTimeout(()=>this.open(),Math.min(4e3,300*this.tries))))}sync(){this.send({t:"c",a:Date.now()})}send(t){return this.ws&&this.ws.readyState===1?(this.ws.send(JSON.stringify(t)),!0):!1}},_s={get(n){try{return JSON.parse(localStorage.getItem("uva:"+n))}catch{return null}},set(n,t){try{t==null?localStorage.removeItem("uva:"+n):localStorage.setItem("uva:"+n,JSON.stringify(t))}catch{}}};var Vs=[{id:"uvas",name:"Avenida de las Uvas",tag:"Salto del puente, t\xFAnel de luces y uvas gigantes",theme:"city",len:880,off:46,pts:[[90,0,-122],[20,0,-128],[-60,0,-122],[-120,0,-94],[-142,0,-40],[-120,2,8],[-70,6,24],[-20,9,16],[30,9,4],[80,6,-4],[126,2,14],[146,0,62],[116,0,108],[58,0,116],[18,0,86],[4,0,40],[-2,0,0],[-6,0,-38],[18,0,-72],[62,0,-74],[108,0,-62],[156,0,-78],[150,0,-122]],ft:[{t:"gap",at:[3,9,11],len:17},{t:"tunnel",at:[66,0,-74],len:62},{t:"roll",at:[-138,0,-62]},{t:"roll",at:[138,0,86],ph:2},{t:"ramp",at:[-66,0,-121],d:4.6},{t:"ramp",at:[62,0,116],d:-4.6}]},{id:"turron",name:"Puerto del Turr\xF3n",tag:"Subida al pico, salto del barranco y bolas de nieve",theme:"snow",len:860,off:40,pts:[[-70,0,104],[0,0,110],[76,1,104],[130,4,70],[124,8,24],[84,11,-2],[70,13,-40],[106,15,-74],[94,16,-120],[40,16,-132],[-20,10,-128],[-78,7,-112],[-114,5,-72],[-84,3,-34],[-34,2,-28],[-20,2,10],[-58,1,34],[-108,1,24],[-146,0,54],[-120,0,96]],ft:[{t:"gap",at:[8,13,-131],len:18},{t:"roll",at:[-62,2,-30]},{t:"roll",at:[-88,1,28],ph:3},{t:"roll",at:[128,6,46],ph:1},{t:"ramp",at:[70,1,105],d:4.6},{t:"ramp",at:[-96,6,-96],d:-4.6}]},{id:"cava",name:"Muelle del Cava",tag:"Vuelo en botella y gr\xFAas que se balancean",theme:"harbor",len:940,off:44,pts:[[-100,0,90],[-20,0,98],[60,0,92],[126,1,74],[150,3,20],[122,4,-30],[74,4,-46],[42,3,-84],[70,2,-122],[50,2,-150],[0,2,-150],[-60,2,-142],[-112,2,-120],[-138,1,-74],[-104,1,-38],[-56,1,-32],[-42,0,6],[-84,0,30],[-134,0,40],[-142,0,74]],ft:[{t:"cannon",at:[30,2,-152],to:[-84,2,-134]},{t:"pend",at:[144,2,-2]},{t:"pend",at:[-80,1,-33],ph:2},{t:"ramp",at:[58,0,92],d:-4.6},{t:"ramp",at:[66,4,-50],d:4.6}]}],R0=(n,t,e,i,s)=>.5*(2*t+(e-n)*s+(2*n-5*t+4*e-i)*s*s+(3*t-n-3*e+i)*s*s*s);function vh(n,t){let e=n.length,i=[0];for(let o=0;o<e;o++){let l=n[o],c=n[(o+1)%e];i.push(i[o]+Math.hypot(c[0]-l[0],c[2]-l[2]))}let s=i[e],r=[],a=0;for(let o=0;o<t;o++){let l=s*o/t;for(;i[a+1]<l;)a++;let c=n[a],h=n[(a+1)%e],u=(l-i[a])/(i[a+1]-i[a]||1);r.push([c[0]+(h[0]-c[0])*u,c[1]+(h[1]-c[1])*u,c[2]+(h[2]-c[2])*u])}return{out:r,L:s}}var ju=(n,t,e,i)=>{let s=n[(t-1+e)%e],r=n[t],a=n[(t+1)%e],o=(r[0]-s[0])/i,l=(r[2]-s[2])/i,c=(a[0]-r[0])/i,h=(a[2]-r[2])/i;return(o*h-l*c)/i},yh=new Map;function Ws(n,t=!1){let e=n+t;if(yh.has(e))return yh.get(e);let i=Vs.find(y=>y.id===n)||Vs[0],s=[],r=i.pts,a=r.length;for(let y=0;y<a;y++)for(let v=0;v<24;v++){let w=[0,1,2].map(S=>R0(r[(y-1+a)%a][S],r[y][S],r[(y+1)%a][S],r[(y+2)%a][S],v/24));t&&(w[0]=-w[0]),w[1]=Math.max(0,w[1]),s.push(w)}let o=i.len,l=vh(s,o),c=o/l.L;s=l.out.map(y=>[y[0]*c,y[1],y[2]*c]);for(let y=0;y<400;y++){let v=0;for(let w=0;w<o;w++)v=Math.max(v,Math.abs(ju(s,w,o,1)));if(y>12&&v<1/19)break;s=s.map((w,S)=>{let _=s[(S-1+o)%o],M=s[(S+1)%o];return w.map((A,E)=>A*.4+(_[E]+M[E])*.3)}),y%10===9&&(l=vh(s,o),c=o/l.L,s=l.out.map(w=>[w[0]*c,w[1],w[2]*c]))}l=vh(s,o),c=o/l.L,s=l.out.map(y=>[y[0]*c,y[1]+.35,y[2]*c]),s=s.map((y,v)=>s[(v+i.off)%o]);let h=s.map((y,v)=>ju(s,v,o,1));for(let y=0;y<6;y++)h=h.map((v,w)=>(h[(w-1+o)%o]+2*v+h[(w+1)%o])/4);let u=s.map((y,v)=>{let w=s[(v-1+o)%o],S=s[(v+1)%o],_=S[0]-w[0],M=S[2]-w[2],A=Math.hypot(_,M);return[_/A,(S[1]-w[1])/A,M/A]}),d={id:i.id,name:i.name,tag:i.tag,theme:i.theme,mirror:t,L:o,p:s,tan:u,k:h},p=t?-1:1,m=y=>{let v=0,w=1e9;return s.forEach((S,_)=>{let M=(S[0]-y[0]*p)**2+(S[2]-y[2])**2+((S[1]-y[1])*4)**2;M<w&&(w=M,v=_)}),v};d.ramps=[],d.gaps=[],d.obst=[],d.tunnel=null,d.cannon=null;let x=[[o-26,o+16]];for(let y of i.ft){let v=m(y.at);if(y.t==="gap")d.gaps.push({a:v-y.len/2,b:v+y.len/2}),d.ramps.push({s:v-y.len/2,d:0,w:8+4.6,len:9,h:2,big:!0}),x.push([v-34,v+46]);else if(y.t==="ramp")d.ramps.push({s:v,d:y.d*p,w:2.7,len:6,h:1.5}),x.push([v-14,v+30]);else if(y.t==="cannon"){let w=m(y.to);w<v&&(w+=o),d.cannon={a:v,b:w,h:17},d.gaps.push({a:v+24,b:w-5}),x.push([v-14,w+24])}else y.t==="tunnel"?d.tunnel={a:v-y.len/2,b:v+y.len/2}:(d.obst.push({t:y.t,s:v,r:y.t==="roll"?2.5:2.3,ph:y.ph||0,id:d.obst.length}),x.push([v-9,v+9]))}d.inGap=y=>{let v=be(y,o);return d.gaps.some(w=>be(v-w.a,o)<w.b-w.a)};let f=y=>x.some(([v,w])=>be(y-v,o)<w-v),g=y=>{let v=f(y%o)?50:0;for(let w=-6;w<14;w++)v+=Math.abs(h[(y+w+o)%o]);return v},b=(y,v)=>{let w=y,S=1e9;for(let _=Math.round(y);_<v;_++){let M=g(_%o);M<S&&(S=M,w=_)}return w%o};return d.boxes=[],[.1,.32,.55,.78].forEach(y=>{let v=b(o*y,o*(y+.12));[-6,-2,2,6].forEach(w=>d.boxes.push({s:v,d:w}))}),d.pads=[[.03,-4],[.24,4.5],[.46,-4],[.68,4],[.88,0]].map(([y,v])=>({s:b(o*y,o*(y+.07)),d:v*p})),yh.set(e,d),d}var be=(n,t)=>(n%t+t)%t;function se(n,t,e,i={}){let s=be(t,n.L),r=Math.floor(s),a=s-r,o=(r+1)%n.L,l=n.p[r%n.L],c=n.p[o],h=n.tan[r%n.L],u=n.tan[o],d=h[0]+(u[0]-h[0])*a,p=h[2]+(u[2]-h[2])*a,m=Math.hypot(d,p)||1;return d/=m,p/=m,i.tx=d,i.tz=p,i.ty=h[1]+(u[1]-h[1])*a,i.x=l[0]+(c[0]-l[0])*a-p*e,i.y=l[1]+(c[1]-l[1])*a,i.z=l[2]+(c[2]-l[2])*a+d*e,i}var Zu=(n,t)=>n.k[Math.floor(be(t,n.L))%n.L],bh=n=>({s:-5-Math.floor(n/4)*4.2-n%4*.7,d:[-5.4,-1.8,1.8,5.4][n%4]});function Ju(n,t,e){for(let i of n.ramps){let s=be(t-i.s+i.len,n.L);if(s<=i.len&&Math.abs(e-i.d)<i.w)return{r:i,y:i.h*s/i.len}}return null}function qs(n,t,e={}){let i=t/1e3+n.ph;if(n.t==="roll")e.d=Math.sin(i*.95)*7.6,e.y=0,e.a=-e.d/n.r;else{let s=Math.sin(i*1.25)*.95;e.d=Math.sin(s)*11,e.y=11*(1-Math.cos(s))+.2,e.a=s}return e}var Ku=27,Me={BOOST:1,SHIELD:2,SPIN:4,DRIFTL:8,DRIFTR:16,FIN:32,OFF:64,ROCKET:128,SLOW:256,TRICK:512},Qu=21,Mo={},Mh=(n,t)=>({s:n,d:t,h:0,v:0,st:0,drift:0,hold:0,charge:0,boost:0,spin:0,slow:0,rocket:0,shield:0,safe:0,y:0,vy:0,air:0,trick:0,fall:0,can:null,lock:!1,was:!1,item:null,roll:0,off:!1,boxT:{},padT:0,bumpT:0,fin:!1,stats:{wall:0,off:0,drift:0,boxes:0,turbo:0,hurt:0,trick:0,fall:0}});function Sh(n,t,e,i,s,r=1,a=()=>{},o=1,l=!1){for(let y of["boost","spin","slow","rocket","shield","safe","padT","bumpT"])n[y]>0&&(n[y]=Math.max(0,n[y]-e));let c=Zu(i,n.s),h=n.rocket>0||n.fin;if(n.spin>0&&(t=0),h&&(t=0,o=1,l=!1),n.fall>0){if(n.fall-=e,n.vy-=Qu*1.4*e,n.y+=n.vy*e,n.v*=1-e,n.s+=n.v*e,n.fall<=0){let y=i.gaps.find(v=>be(n.s-v.a+25,i.L)<v.b-v.a+50)||{b:n.s};n.s+=be(y.b+5-n.s+i.L/2,i.L)-i.L/2,n.d=0,n.h=0,n.v=9,n.y=4,n.vy=0,n.air=.01,n.fall=0,n.safe=2,a("back")}return}let u=i.cannon;if(u&&!n.can&&n.v>2&&n.y<3&&be(n.s-u.a,i.L)<3&&(n.can={s:n.s,d:n.d,y:n.y},n.drift=0,n.spin=0,a("cannon")),n.can){let y=u.b-u.a,v=Math.min(1,(n.s-n.can.s)/y),w=S=>1-Math.exp(-e*S);n.v+=(56-n.v)*w(3),n.s+=n.v*e,n.d+=(0-n.d)*w(2.5)+t*e*5,n.d=Math.max(-6,Math.min(6,n.d)),n.h+=(t*.25-n.h)*w(6),n.y=Math.sin(Math.PI*Math.pow(v,.85))*u.h,n.air=1,n.was=l,v>=1&&(n.can=null,n.y=0,n.vy=0,n.air=0,xs(n,1.1),a("land"));return}let d=l&&!n.was;if(n.was=l,n.y>.5&&n.air&&d&&!n.trick&&!n.spin&&(n.trick=1,n.lock=!0,n.stats.trick++,a("trick")),l||(n.lock=!1),(n.lock||n.air)&&(l=!1),o<0&&n.v>.5&&(l=!0),n.st+=(t-n.st)*Math.min(1,e*15),!n.drift&&l&&o>0&&Math.abs(t)>.15&&n.v>11&&!n.spin&&!n.off&&!n.air&&(n.drift=Math.sign(t),n.charge=0,a("drift")),n.drift){let y=n.charge;n.charge+=e*(.7+.45*Math.abs(t)),n.stats.drift+=e,y<.6&&n.charge>=.6&&a("spark1"),y<1.5&&n.charge>=1.5&&a("spark2"),(!l||o<=0||n.spin||n.air||n.v<9)&&(n.charge>.6&&o>0&&!n.spin&&(xs(n,n.charge>1.5?1.35:.75),a("mini")),n.drift=0,n.charge=0,o>0&&(n.lock=l)),o>0&&(l=!1)}l&&o>0&&Math.abs(t)>.15&&!n.drift&&(l=n.v>13),n.off=!n.air&&Math.abs(n.d)>8+.4;let p=Ku*r;n.rocket>0?p*=1.6:n.boost>0?p*=1.36:(n.off&&(p*=.62),n.drift&&(p*=.97)),n.slow>0&&!n.rocket&&(p*=.62),n.fin&&(p=Ku*.62);let m=n.boost>0||n.rocket>0;!m&&!n.fin&&(p*=Math.max(0,o)),n.spin>0?n.v+=(Math.min(3,Math.max(0,n.v))-n.v)*Math.min(1,e*4):l&&!n.rocket?(n.boost=0,n.v=n.v>0?Math.max(0,n.v-40*e):Math.min(0,n.v+40*e)):o<0?n.v=Math.max(-9*Math.min(1,-o*1.2),n.v-15*e):n.v<0?n.v=Math.min(0,n.v+(o>0?34:14)*e):n.v<p?n.v=Math.min(p,n.v+(m?46:17)*e):n.v=Math.max(p,n.v-(n.air?1:o>.05||m?20:11)*e),n.off&&(n.stats.off+=e);let x=n.v*Math.cos(n.h)/Math.max(.35,1-n.d*c)*e;if(h)n.h+=(-n.d*.05-n.h)*Math.min(1,e*5);else{let y=Math.max(-.7,Math.min(1,n.v/12)),v=Math.min(1,Math.abs(n.v)/9),w=n.drift?n.drift*(.7+.6*Math.max(-1,Math.min(1,n.st*n.drift))):n.st*1.45;n.h+=w*y*e*(n.air?.45:1)-c*x*.5,n.h-=n.h*e*v*(n.drift?.15:2.8-2.4*Math.min(1,Math.abs(t)*2.5))}if(n.h=Math.max(-.95,Math.min(.95,n.h)),n.d+=n.v*Math.sin(n.h)*e,Math.abs(n.d)>11.8){let y=Math.sign(n.d);n.d=y*11.8,n.h*y>0&&(!n.bumpT&&n.h*y>.12&&(n.v*=.72,n.stats.wall++,n.bumpT=.6,a("wall")),n.h=-y*.1)}let f=n.s;n.s=Math.max(-32,n.s+x);let g=Ju(i,n.s,n.d);if(n.air){n.vy-=Qu*e,n.y+=n.vy*e;let y=g?g.y:0;if(n.y<=y&&n.vy<0){if(!g&&i.inGap(n.s)){tf(n,a);return}n.y=y,n.vy=0,n.air=0,n.trick?(xs(n,1),n.trick=0,a("perfect")):a("land")}}else if(g)n.y=g.y,n.on=g.r;else if(n.on){let y=n.on;n.on=null,x>0&&n.v>(y.big?7:9)&&n.y>y.h*.45?(n.air=1,n.vy=y.big?9.6:3.4+n.v*.17,y.big&&(n.v=Math.max(n.v,25)),n.drift=0,n.charge=0,a("jump")):(n.air=1,n.vy=0)}else if(i.inGap(n.s)){tf(n,a);return}for(let y of i.obst){let v=be(n.s-y.s+6,i.L)-6;if(Math.abs(v)<y.r+1.1&&(qs(y,s,Mo),Math.abs(n.d-Mo.d)<y.r+.7&&n.y<Mo.y+y.r*2&&Mo.y<n.y+2)){let w=Zr(n);w&&a(w==="ok"?"smash":"saved")}}if(n.fin||n.y>1.6)return;let b=(y,v)=>be(y-f+v,i.L)<x+2*v;if(!n.padT){for(let y of i.pads)if(Math.abs(n.d-y.d)<2.7&&b(y.s,1.8)){xs(n,.95),n.padT=1,n.stats.turbo++,a("pad");break}}i.boxes.forEach((y,v)=>{Math.abs(n.d-y.d)<1.75&&b(y.s,1.3)&&!(n.boxT[v]>s)&&(n.boxT[v]=s+3500,n.stats.boxes++,a("box"),!n.item&&!n.roll&&(n.roll=s+1100))})}function tf(n,t){n.fall=1.25,n.vy=Math.min(0,n.vy),n.air=1,n.drift=0,n.boost=0,n.rocket=0,n.trick=0,n.stats.fall++,t("fall")}var xs=(n,t)=>{n.boost=Math.max(n.boost,t)},wh=n=>(n.boost>0?Me.BOOST:0)|(n.shield>0?Me.SHIELD:0)|(n.spin>0?Me.SPIN:0)|(n.drift<0?Me.DRIFTL:n.drift>0?Me.DRIFTR:0)|(n.fin?Me.FIN:0)|(n.off?Me.OFF:0)|(n.rocket>0?Me.ROCKET:0)|(n.slow>0?Me.SLOW:0)|(n.trick?Me.TRICK:0);function Zr(n){return n.rocket>0||n.safe>0||n.fin||n.can||n.fall>0?null:n.shield>0?(n.shield=0,n.safe=.8,"shield"):(n.spin=1.15,n.safe=2.6,n.boost=0,n.drift=0,n.charge=0,n.stats.hurt++,"ok")}var Eh=(n,t)=>t?.985:1+Math.min(.09,Math.max(0,n-8)/900);var So={cava:{verb:"Turbo",kind:"ayuda",hint:"Sales disparado"},uva:{verb:"Disparo",kind:"ataque",hint:"Va solo a por quien tengas delante"},turron:{verb:"Trampa",kind:"trampa",hint:"Deja turr\xF3n pegajoso detr\xE1s de ti"},confeti:{verb:"Cegar",kind:"ataque",hint:"Tapa la pantalla a los de delante"},burbuja:{verb:"Escudo",kind:"ayuda",hint:"Para el pr\xF3ximo golpe"},campana:{verb:"Frenar",kind:"ataque",hint:"Los de delante van a paso de caracol"},cohete:{verb:"Cohete",kind:"ayuda",hint:"Conduce solo y a toda velocidad"}},I0={cava:n=>2+2*n,uva:n=>n<.02?0:2.6,turron:n=>3.2*(1-n)+.2,confeti:n=>n<.02?0:1.6*(1-Math.abs(n-.5)),burbuja:n=>2.4*(1-n)+.4,campana:n=>n>.6?.9:0,cohete:n=>n>.7?2.6*n:0};function Th(n,t=Math.random){let e=Object.entries(I0).map(([s,r])=>[s,r(n)]),i=t()*e.reduce((s,r)=>s+r[1],0);for(let[s,r]of e)if(i-=r,i<=0&&r)return s;return"cava"}var Jr=class{constructor(t,e,{now:i,startAt:s,send:r}){this.T=t.T,this.goal=t.goal,this.now=i,this.startAt=s,this.send=r,this.b=e.map(({id:a,slot:o},l)=>{let c=bh(o),h=.86+.115*(l*.618%1);return{id:a,k:Mh(c.s,c.d),skill:h,line:(Math.random()-.5)*7,lineT:0,useAt:0,best:0,lapAt:s,lap:0,traps:new Map}})}fx(t){for(let e of this.b)t.f==="trap"?e.traps.set(t.id,t):t.f==="trapgone"?e.traps.delete(t.id):t.f==="uva"&&t.to===e.id?e.inc={by:t.by,at:t.hit}:t.f==="campana"&&t.to.includes(e.id)&&!e.k.rocket?e.k.shield?e.k.shield=0:e.k.slow=2.2:t.f==="confeti"&&t.to.includes(e.id)&&(e.blind=this.now()+2500)}step(t,e,i){let s=this.now();if(s<this.startAt)return;let r=this.T;for(let a of this.b){let o=a.k;if((a.lineT-=t)<0){a.lineT=1.5+Math.random()*2.5,a.line=(Math.random()-.5)*9;let g=r.boxes.filter(b=>{let y=be(b.s-o.s,r.L);return y>5&&y<70});g.length&&!o.item&&(a.line=g[Math.random()*g.length|0].d)}let l=0;for(let g=4;g<16;g+=4)l+=r.k[Math.floor(be(o.s+g,r.L))]/3;let c=a.line+l*45;c=Math.max(-5.6,Math.min(5.6,c));for(let g of a.traps.values())be(g.s-o.s,r.L)<18&&Math.abs(g.d-o.d)<2.2&&a.skill>.9&&(c=g.d>0?g.d-4.5:g.d+4.5);for(let g of r.obst){let b=be(g.s-o.s,r.L);if(b>1&&b<34){let y=qs(g,s+b/Math.max(9,o.v)*1e3).d;Math.abs(y-o.d)<4.6&&a.skill>.88&&(c=y>0?y-6:y+6)}}let u=(Math.max(-.5,Math.min(.5,(c-o.d)*.13))-o.h)*3.2+l*9;a.blind>s&&(u+=Math.sin(s/160)*.7);let d=e.get(a.id)||1,p=e.size||1;o.v>18&&!o.air&&Math.abs(l)>.024&&Math.abs(u)>.3&&a.skill>.9&&!o.off&&(a.dr=Math.max(a.dr||0,s+260));let m=o.air&&o.y>1.2&&!o.trick&&(a.tk??=Math.random()<.6);if(o.air||(a.tk=void 0),Sh(o,Math.max(-1,Math.min(1,u)),t,r,s,a.skill*Eh(i-o.s,d===1),void 0,1,o.air?!!m:a.dr>s&&(o.drift!==0||Math.abs(u)>.25)),o.roll&&s>o.roll&&(o.roll=0,o.item=Th(p>1?(d-1)/(p-1):0),a.useAt=s+900+Math.random()*3500),o.item&&s>a.useAt&&!o.fin&&(ef(o,o.item),this.send(a.id,{t:"use",i:o.item}),o.item=null),a.inc&&s>=a.inc.at){let g=Zr(o);this.send(a.id,{t:"hit",by:a.inc.by,ok:g==="ok"}),a.inc=null}let x=nf(o,a.traps,a.id,s,r);x&&(a.traps.delete(x.id),this.send(a.id,{t:"trap",id:x.id,ok:Zr(o)==="ok"}));let f=Math.floor(o.s/r.L);if(f>a.lap){let g=s-a.lapAt;(!a.best||g<a.best)&&(a.best=g),a.lapAt=s,a.lap=f}!o.fin&&o.s>=this.goal&&(o.fin=!0,this.send(a.id,{t:"fin",ms:s-this.startAt,best:a.best,st:o.stats}))}}pack(){let t=this.now();return this.b.map(({id:e,k:i})=>[e,+i.s.toFixed(2),+i.d.toFixed(2),+i.h.toFixed(2),+i.v.toFixed(1),wh(i),t,+i.y.toFixed(1)])}};function ef(n,t){t==="cava"?(xs(n,1.5),n.stats.turbo++):t==="burbuja"?n.shield=9:t==="cohete"&&(n.rocket=3.2,n.spin=0,n.slow=0)}function nf(n,t,e,i,s){if(n.y>.9||n.fall>0)return null;for(let r of t.values()){if(r.by===e&&i-r.at<1800)continue;if(be(n.s-r.s+1.5,s.L)<3&&Math.abs(n.d-r.d)<1.7)return r}return null}var $f=0,pd=1,Yf=2;var za=1,$l=2,Ar=3,rs=0,ni=1,Ge=2,Is=0,Cr=1,Ha=2,md=3,gd=4,jf=5;var Ps=100,Zf=101,Jf=102,Kf=103,Qf=104,tp=200,ep=201,ip=202,np=203,_d=204,xd=205,sp=206,rp=207,ap=208,op=209,lp=210,cp=211,hp=212,dp=213,up=214,ol=0,ll=1,cl=2,ur=3,hl=4,dl=5,ul=6,fl=7,Yl=0,fp=1,pp=2,vn=0,vd=1,yd=2,bd=3,Md=4,Sd=5,wd=6,Ed=7;var Td=300,Hn=301,as=302,Ga=303,Va=304,Xi=1e3,dn=1001,pl=1002,Be=1003,jl=1004;var Ad=1005;var pi=1006,mp=1007;var Ls=1008;var bi=1009,Cd=1010,Rd=1011,Rr=1012,Zl=1013,Ki=1014,_i=1015,Qi=1016,Jl=1017,Kl=1018,Ds=1020,Id=35902,Pd=35899,Ld=1021,Dd=1022,tn=1023,fn=1026,yn=1027,Ql=1028,tc=1029,os=1030,ec=1031;var ic=1033,Wa=33776,qa=33777,Xa=33778,$a=33779,nc=35840,sc=35841,rc=35842,ac=35843,oc=36196,lc=37492,cc=37496,hc=37488,dc=37489,Ya=37490,uc=37491,fc=37808,pc=37809,mc=37810,gc=37811,_c=37812,xc=37813,vc=37814,yc=37815,bc=37816,Mc=37817,Sc=37818,wc=37819,Ec=37820,Tc=37821,Ac=36492,Cc=36494,Rc=36495,Ic=36283,Pc=36284,ja=36285,Lc=36286;var da=2300,ml=2301,rl=2302,id=2303,nd=2400,sd=2401,rd=2402;var gp=3200;var Za=0,_p=1,en="",Xe="srgb",ua="srgb-linear",fa="linear",xe="srgb";var al=7680;var xp=519,vp=512,yp=513,bp=514,Ud=515,Mp=516,Sp=517,Nd=518,Bd=519,Fd=35044,Ja=35048;var Od="300 es",Di=2e3,fr=2001;function P0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var L0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(L0.Float16Array=Float16Array);function D0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function pa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function wp(){let n=pa("canvas");return n.style.display="block",n}var sf={},pr=null;function ma(...n){let t="THREE."+n.shift();pr?pr("log",t,...n):console.log(t,...n)}function Ep(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Vt(...n){n=Ep(n);let t="THREE."+n.shift();if(pr)pr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Gt(...n){n=Ep(n);let t="THREE."+n.shift();if(pr)pr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function un(...n){let t=n.join(" ");t in sf||(sf[t]=!0,Vt(...n))}function Tp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Ap={[ol]:ol,[cl]:ul,[hl]:hl,[ur]:dl,[ll]:ll,[ul]:cl,[fl]:fl,[dl]:ur},pn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},oi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ah=Math.PI/180,gl=180/Math.PI;function ls(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(oi[n&255]+oi[n>>8&255]+oi[n>>16&255]+oi[n>>24&255]+"-"+oi[t&255]+oi[t>>8&255]+"-"+oi[t>>16&15|64]+oi[t>>24&255]+"-"+oi[e&63|128]+oi[e>>8&255]+"-"+oi[e>>16&255]+oi[e>>24&255]+oi[i&255]+oi[i>>8&255]+oi[i>>16&255]+oi[i>>24&255]).toLowerCase()}function Qt(n,t,e){return Math.max(t,Math.min(e,n))}function U0(n,t){return(n%t+t)%t}function Ch(n,t,e){return(1-e)*n+e*t}function Dc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Uc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Uc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Rp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Uc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Wd=class Wd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Wd.prototype.isVector2=!0;var st=Wd,Ti=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],p=r[a+1],m=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==p||h!==m){let f=l*d+c*p+h*m+u*x;f<0&&(d=-d,p=-p,m=-m,x=-x,f=-f);let g=1-o;if(f<.9995){let b=Math.acos(f),y=Math.sin(b);g=Math.sin(g*b)/y,o=Math.sin(o*b)/y,l=l*g+d*o,c=c*g+p*o,h=h*g+m*o,u=u*g+x*o}else{l=l*g+d*o,c=c*g+p*o,h=h*g+m*o,u=u*g+x*o;let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],p=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*p-c*d,t[e+1]=l*m+h*d+c*u-o*p,t[e+2]=c*m+h*p+o*d-l*u,t[e+3]=h*m-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"YZX":this._x=d*h*u+c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u-d*p*m;break;case"XZY":this._x=d*h*u-c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u+d*p*m;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},qd=class qd{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Rh.copy(this).projectOnVector(t),this.sub(Rh)}reflect(t){return this.sub(Rh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};qd.prototype.isVector3=!0;var B=qd,Rh=new B,rf=new Ti,Xd=class Xd{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],m=i[8],x=s[0],f=s[3],g=s[6],b=s[1],y=s[4],v=s[7],w=s[2],S=s[5],_=s[8];return r[0]=a*x+o*b+l*w,r[3]=a*f+o*y+l*S,r[6]=a*g+o*v+l*_,r[1]=c*x+h*b+u*w,r[4]=c*f+h*y+u*S,r[7]=c*g+h*v+u*_,r[2]=d*x+p*b+m*w,r[5]=d*f+p*y+m*S,r[8]=d*g+p*v+m*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,m=e*u+i*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return un("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ih.makeScale(t,e)),this}rotate(t){return un("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ih.makeRotation(-t)),this}translate(t,e){return un("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ih.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Xd.prototype.isMatrix3=!0;var $t=Xd,Ih=new $t,af=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),of=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function N0(){let n={enabled:!0,workingColorSpace:ua,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xe&&(s.r=Bn(s.r),s.g=Bn(s.g),s.b=Bn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xe&&(s.r=dr(s.r),s.g=dr(s.g),s.b=dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===en?fa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ua]:{primaries:t,whitePoint:i,transfer:fa,toXYZ:af,fromXYZ:of,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:i,transfer:xe,toXYZ:af,fromXYZ:of,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),n}var le=N0();function Bn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function dr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var $s,_l=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{$s===void 0&&($s=pa("canvas")),$s.width=t.width,$s.height=t.height;let s=$s.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=$s}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=pa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Bn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Bn(e[i]/255)*255):e[i]=Bn(e[i]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},B0=0,mr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=ls(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ph(s[a].image)):r.push(Ph(s[a]))}else r=Ph(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ph(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_l.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var F0=0,Lh=new B,mi=class n extends pn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=dn,s=dn,r=pi,a=Ls,o=tn,l=bi,c=n.DEFAULT_ANISOTROPY,h=en){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=ls(),this.name="",this.source=new mr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lh).x}get height(){return this.source.getSize(Lh).y}get depth(){return this.source.getSize(Lh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Td)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xi:t.x=t.x-Math.floor(t.x);break;case dn:t.x=t.x<0?0:1;break;case pl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xi:t.y=t.y-Math.floor(t.y);break;case dn:t.y=t.y<0?0:1;break;case pl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mi.DEFAULT_IMAGE=null;mi.DEFAULT_MAPPING=Td;mi.DEFAULT_ANISOTROPY=1;var $d=class $d{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Qt(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],m=l[9],x=l[2],f=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+f)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(p+1)/2,w=(g+1)/2,S=(h+d)/4,_=(u+x)/4,M=(m+f)/4;return y>v&&y>w?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=S/i,r=_/i):v>w?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=S/s,r=M/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=_/r,s=M/r),this.set(i,s,r,e),this}let b=Math.sqrt((f-m)*(f-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(f-m)/b,this.y=(u-x)/b,this.z=(d-h)/b,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$d.prototype.isVector4=!0;var we=$d,xl=class extends pn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new mi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:pi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new mr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ai=class extends xl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ga=class extends mi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var vl=class extends mi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Xl=class Xl{constructor(t,e,i,s,r,a,o,l,c,h,u,d,p,m,x,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,p,m,x,f)}set(t,e,i,s,r,a,o,l,c,h,u,d,p,m,x,f){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=m,g[11]=x,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Ys.setFromMatrixColumn(t,0).length(),r=1/Ys.setFromMatrixColumn(t,1).length(),a=1/Ys.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+m*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=m+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,m=c*h,x=c*u;e[0]=d+x*o,e[4]=m*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-m,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,m=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,p=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=m*c-p,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=p*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=m*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+m,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,p=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=p*u-m,e[2]=m*u-p,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(O0,t,k0)}lookAt(t,e,i){let s=this.elements;return wi.subVectors(t,e),wi.lengthSq()===0&&(wi.z=1),wi.normalize(),Zn.crossVectors(i,wi),Zn.lengthSq()===0&&(Math.abs(i.z)===1?wi.x+=1e-4:wi.z+=1e-4,wi.normalize(),Zn.crossVectors(i,wi)),Zn.normalize(),wo.crossVectors(wi,Zn),s[0]=Zn.x,s[4]=wo.x,s[8]=wi.x,s[1]=Zn.y,s[5]=wo.y,s[9]=wi.y,s[2]=Zn.z,s[6]=wo.z,s[10]=wi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],m=i[2],x=i[6],f=i[10],g=i[14],b=i[3],y=i[7],v=i[11],w=i[15],S=s[0],_=s[4],M=s[8],A=s[12],E=s[1],R=s[5],P=s[9],L=s[13],F=s[2],H=s[6],U=s[10],D=s[14],z=s[3],G=s[7],X=s[11],tt=s[15];return r[0]=a*S+o*E+l*F+c*z,r[4]=a*_+o*R+l*H+c*G,r[8]=a*M+o*P+l*U+c*X,r[12]=a*A+o*L+l*D+c*tt,r[1]=h*S+u*E+d*F+p*z,r[5]=h*_+u*R+d*H+p*G,r[9]=h*M+u*P+d*U+p*X,r[13]=h*A+u*L+d*D+p*tt,r[2]=m*S+x*E+f*F+g*z,r[6]=m*_+x*R+f*H+g*G,r[10]=m*M+x*P+f*U+g*X,r[14]=m*A+x*L+f*D+g*tt,r[3]=b*S+y*E+v*F+w*z,r[7]=b*_+y*R+v*H+w*G,r[11]=b*M+y*P+v*U+w*X,r[15]=b*A+y*L+v*D+w*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],m=t[3],x=t[7],f=t[11],g=t[15],b=l*p-c*d,y=o*p-c*u,v=o*d-l*u,w=a*p-c*h,S=a*d-l*h,_=a*u-o*h;return e*(x*b-f*y+g*v)-i*(m*b-f*w+g*S)+s*(m*y-x*w+g*_)-r*(m*v-x*S+f*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],m=t[12],x=t[13],f=t[14],g=t[15],b=e*o-i*a,y=e*l-s*a,v=e*c-r*a,w=i*l-s*o,S=i*c-r*o,_=s*c-r*l,M=h*x-u*m,A=h*f-d*m,E=h*g-p*m,R=u*f-d*x,P=u*g-p*x,L=d*g-p*f,F=b*L-y*P+v*R+w*E-S*A+_*M;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/F;return t[0]=(o*L-l*P+c*R)*H,t[1]=(s*P-i*L-r*R)*H,t[2]=(x*_-f*S+g*w)*H,t[3]=(d*S-u*_-p*w)*H,t[4]=(l*E-a*L-c*A)*H,t[5]=(e*L-s*E+r*A)*H,t[6]=(f*v-m*_-g*y)*H,t[7]=(h*_-d*v+p*y)*H,t[8]=(a*P-o*E+c*M)*H,t[9]=(i*E-e*P-r*M)*H,t[10]=(m*S-x*v+g*b)*H,t[11]=(u*v-h*S-p*b)*H,t[12]=(o*A-a*R-l*M)*H,t[13]=(e*R-i*A+s*M)*H,t[14]=(x*y-m*w-f*b)*H,t[15]=(h*w-u*y+d*b)*H,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,m=r*u,x=a*h,f=a*u,g=o*u,b=l*c,y=l*h,v=l*u,w=i.x,S=i.y,_=i.z;return s[0]=(1-(x+g))*w,s[1]=(p+v)*w,s[2]=(m-y)*w,s[3]=0,s[4]=(p-v)*S,s[5]=(1-(d+g))*S,s[6]=(f+b)*S,s[7]=0,s[8]=(m+y)*_,s[9]=(f-b)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Ys.set(s[0],s[1],s[2]).length(),o=Ys.set(s[4],s[5],s[6]).length(),l=Ys.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Hi.copy(this);let c=1/a,h=1/o,u=1/l;return Hi.elements[0]*=c,Hi.elements[1]*=c,Hi.elements[2]*=c,Hi.elements[4]*=h,Hi.elements[5]*=h,Hi.elements[6]*=h,Hi.elements[8]*=u,Hi.elements[9]*=u,Hi.elements[10]*=u,e.setFromRotationMatrix(Hi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Di,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),p=(i+s)/(i-s),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===Di)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===fr)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Di,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),p=-(i+s)/(i-s),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===Di)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===fr)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Xl.prototype.isMatrix4=!0;var ce=Xl,Ys=new B,Hi=new ce,O0=new B(0,0,0),k0=new B(1,1,1),Zn=new B,wo=new B,wi=new B,lf=new ce,cf=new Ti,$i=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return lf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cf.setFromEuler(this),this.setFromQuaternion(cf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$i.DEFAULT_ORDER="XYZ";var _a=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},z0=0,hf=new B,js=new Ti,Pn=new ce,Eo=new B,Kr=new B,H0=new B,G0=new Ti,df=new B(1,0,0),uf=new B(0,1,0),ff=new B(0,0,1),pf={type:"added"},V0={type:"removed"},Zs={type:"childadded",child:null},Dh={type:"childremoved",child:null},Uh=!0,Nh=!0,ze=class n extends pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new B,e=new $i,i=new Ti,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new $t}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=Uh,this.matrixWorldAutoUpdate=Nh,this.matrixWorldNeedsUpdate=!1,this.layers=new _a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.multiply(js),this}rotateOnWorldAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.premultiply(js),this}rotateX(t){return this.rotateOnAxis(df,t)}rotateY(t){return this.rotateOnAxis(uf,t)}rotateZ(t){return this.rotateOnAxis(ff,t)}translateOnAxis(t,e){return hf.copy(t).applyQuaternion(this.quaternion),this.position.add(hf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(df,t)}translateY(t){return this.translateOnAxis(uf,t)}translateZ(t){return this.translateOnAxis(ff,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Eo.copy(t):Eo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(Kr,Eo,this.up):Pn.lookAt(Eo,Kr,this.up),this.quaternion.setFromRotationMatrix(Pn),s&&(Pn.extractRotation(s.matrixWorld),js.setFromRotationMatrix(Pn),this.quaternion.premultiply(js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pf),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(V0),Dh.child=t,this.dispatchEvent(Dh),Dh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pf),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,t,H0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,G0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return un('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){un('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return un('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Nh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){un('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Nh=t}};ze.DEFAULT_UP=new B(0,1,0);var je=class extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},W0={type:"move"},gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let f=e.getJointPose(x,i),g=this._getHandJoint(c,x);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(W0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new je;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Ip={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},vs={h:0,s:0,l:0};function Bh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ft=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=i,le.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=le.workingColorSpace){if(t=U0(t,1),e=Qt(e,0,1),i=Qt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Bh(a,r,t+1/3),this.g=Bh(a,r,t),this.b=Bh(a,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=Xe){function i(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let i=Ip[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}copyLinearToSRGB(t){return this.r=dr(t.r),this.g=dr(t.g),this.b=dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return le.workingToColorSpace(li.copy(this),t),Math.round(Qt(li.r*255,0,255))*65536+Math.round(Qt(li.g*255,0,255))*256+Math.round(Qt(li.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(li.copy(this),e);let i=li.r,s=li.g,r=li.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(li.copy(this),e),t.r=li.r,t.g=li.g,t.b=li.b,t}getStyle(t=Xe){le.workingToColorSpace(li.copy(this),t);let e=li.r,i=li.g,s=li.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Gi),this.setHSL(Gi.h+t,Gi.s+e,Gi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Gi),t.getHSL(vs),Gi.s===0&&(Gi.h=vs.h),vs.s===0&&(vs.h=Gi.h);let i=Ch(Gi.h,vs.h,e),s=Ch(Gi.s,vs.s,e),r=Ch(Gi.l,vs.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},li=new Ft;Ft.NAMES=Ip;var Es=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ft(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ts=class extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Vi=new B,Ln=new B,Fh=new B,Dn=new B,Js=new B,Ks=new B,mf=new B,Oh=new B,kh=new B,zh=new B,Hh=new we,Gh=new we,Vh=new we,_r=class n{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Vi.subVectors(t,e),s.cross(Vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Vi.subVectors(s,e),Ln.subVectors(i,e),Fh.subVectors(t,e);let a=Vi.dot(Vi),o=Vi.dot(Ln),l=Vi.dot(Fh),c=Ln.dot(Ln),h=Ln.dot(Fh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-p-m,m,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Dn.x),l.addScaledVector(a,Dn.y),l.addScaledVector(o,Dn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Hh.setScalar(0),Gh.setScalar(0),Vh.setScalar(0),Hh.fromBufferAttribute(t,e),Gh.fromBufferAttribute(t,i),Vh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Hh,r.x),a.addScaledVector(Gh,r.y),a.addScaledVector(Vh,r.z),a}static isFrontFacing(t,e,i,s){return Vi.subVectors(i,e),Ln.subVectors(t,e),Vi.cross(Ln).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vi.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),Vi.cross(Ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Js.subVectors(s,i),Ks.subVectors(r,i),Oh.subVectors(t,i);let l=Js.dot(Oh),c=Ks.dot(Oh);if(l<=0&&c<=0)return e.copy(i);kh.subVectors(t,s);let h=Js.dot(kh),u=Ks.dot(kh);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Js,a);zh.subVectors(t,r);let p=Js.dot(zh),m=Ks.dot(zh);if(m>=0&&p<=m)return e.copy(r);let x=p*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(Ks,o);let f=h*m-p*u;if(f<=0&&u-h>=0&&p-m>=0)return mf.subVectors(r,s),o=(u-h)/(u-h+(p-m)),e.copy(s).addScaledVector(mf,o);let g=1/(f+x+d);return a=x*g,o=d*g,e.copy(i).addScaledVector(Js,a).addScaledVector(Ks,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},mn=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Wi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Wi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Wi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Wi):Wi.fromBufferAttribute(r,a),Wi.applyMatrix4(t.matrixWorld),this.expandByPoint(Wi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),To.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),To.copy(i.boundingBox)),To.applyMatrix4(t.matrixWorld),this.union(To)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Wi),Wi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Qr),Ao.subVectors(this.max,Qr),Qs.subVectors(t.a,Qr),tr.subVectors(t.b,Qr),er.subVectors(t.c,Qr),!Wh(q0,Qs,tr,er,Ao)))return!1;Jn.subVectors(tr,Qs),Kn.subVectors(er,tr),ys.subVectors(Qs,er);let e=[0,-Jn.z,Jn.y,0,-Kn.z,Kn.y,0,-ys.z,ys.y,Jn.z,0,-Jn.x,Kn.z,0,-Kn.x,ys.z,0,-ys.x,-Jn.y,Jn.x,0,-Kn.y,Kn.x,0,-ys.y,ys.x,0];return Wh(e,Qs,tr,er,Ao)?(Co.crossVectors(Jn,Kn),e=[Co.x,Co.y,Co.z],Wh(e,Qs,tr,er,Ao)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Un=[new B,new B,new B,new B,new B,new B,new B,new B],Wi=new B,To=new mn,Qs=new B,tr=new B,er=new B,Jn=new B,Kn=new B,ys=new B,Qr=new B,Ao=new B,Co=new B,bs=new B,q0=[1,0,0,0,1,0,0,0,1];function Wh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){bs.fromArray(n,r);let o=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),l=t.dot(bs),c=e.dot(bs),h=i.dot(bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var qe=new B,Ro=new st,X0=0,Se=class extends pn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:X0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Fd,this.updateRanges=[],this.gpuType=_i,this.version=0,this._normalizationScale=t!==void 0?Uc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ro.fromBufferAttribute(this,e),Ro.applyMatrix3(t),this.setXY(e,Ro.x,Ro.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Cp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rp(t,this.array)}};var xr=class extends Se{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var vr=class extends Se{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var kt=class extends Se{constructor(t,e,i){super(new Float32Array(t),e,i)}},$0=new mn,ta=new B,qh=new B,gn=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):$0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ta.subVectors(t,this.center);let e=ta.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ta,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ta.copy(t.center).add(qh)),this.expandByPoint(ta.copy(t.center).sub(qh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Y0=0,Li=new ce,Xh=new ze,ir=new B,Ei=new mn,ea=new mn,cn=new B,Io=new B,Po=new B,ue=class n extends pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(P0(t)?vr:xr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new $t().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Li.makeRotationFromQuaternion(t),this.applyMatrix4(Li),this}rotateX(t){return Li.makeRotationX(t),this.applyMatrix4(Li),this}rotateY(t){return Li.makeRotationY(t),this.applyMatrix4(Li),this}rotateZ(t){return Li.makeRotationZ(t),this.applyMatrix4(Li),this}translate(t,e,i){return Li.makeTranslation(t,e,i),this.applyMatrix4(Li),this}scale(t,e,i){return Li.makeScale(t,e,i),this.applyMatrix4(Li),this}lookAt(t){return Xh.lookAt(t),Xh.updateMatrix(),this.applyMatrix4(Xh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new kt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ei.setFromBufferAttribute(r),this.morphTargetsRelative?(Io.addVectors(this.boundingBox.min,Ei.min),Po.addVectors(this.boundingBox.max,Ei.max),this.boundingBox.expandByPoint(Io),this.boundingBox.expandByPoint(Po)):(this.boundingBox.expandByPoint(Ei.min),this.boundingBox.expandByPoint(Ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(Ei.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ea.setFromBufferAttribute(o),this.morphTargetsRelative?(Io.addVectors(Ei.min,ea.min),Po.addVectors(Ei.max,ea.max),Ei.expandByPoint(Io),Ei.expandByPoint(Po)):(Ei.expandByPoint(ea.min),Ei.expandByPoint(ea.max))}Ei.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)cn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(cn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)cn.fromBufferAttribute(o,c),l&&(ir.fromBufferAttribute(t,c),cn.add(ir)),s=Math.max(s,i.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Se(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let A=0;A<i.count;A++)o[A]=new B,l[A]=new B;let h=new B,u=new B,d=new B,p=new st,m=new st,x=new st,f=new B,g=new B;function b(A,E,R){c[A]=c[E]=c[R]=1,h.fromBufferAttribute(i,A),u.fromBufferAttribute(i,E),d.fromBufferAttribute(i,R),p.fromBufferAttribute(r,A),m.fromBufferAttribute(r,E),x.fromBufferAttribute(r,R),u.sub(h),d.sub(h),m.sub(p),x.sub(p);let P=1/(m.x*x.y-x.x*m.y);isFinite(P)&&(f.copy(u).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(P),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(P),o[A].add(f),o[E].add(f),o[R].add(f),l[A].add(g),l[E].add(g),l[R].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,E=y.length;A<E;++A){let R=y[A],P=R.start,L=R.count;for(let F=P,H=Math.min(t.count,P+L);F<H;F+=3)b(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let v=new B,w=new B,S=new B,_=new B;function M(A){S.fromBufferAttribute(s,A),_.copy(S);let E=o[A];v.copy(E),v.sub(S.multiplyScalar(S.dot(E))).normalize(),v.lengthSq()===0&&(Math.abs(_.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(_,v).normalize()),w.crossVectors(_,E);let P=w.dot(l[A])<0?-1:1;a.setXYZW(A,v.x,v.y,v.z,P)}for(let A=0,E=i.count;A<E;++A)c[A]&&M(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Se(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,u=new B;if(t)for(let d=0,p=t.count;d<p;d+=3){let m=t.getX(d+0),x=t.getX(d+1),f=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,f),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,f),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)cn.fromBufferAttribute(t,e),cn.normalize(),t.setXYZ(e,cn.x,cn.y,cn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,m=0;for(let x=0,f=l.length;x<f;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let g=0;g<h;g++)d[m++]=c[p++]}return new Se(d,h,u)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},xa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Fd,this.updateRanges=[],this.version=0,this.uuid=ls()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=gf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=gf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function gf(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ls()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var fi=new B,yr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Uc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)fi.fromBufferAttribute(this,e),fi.applyMatrix4(t),this.setXYZ(e,fi.x,fi.y,fi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)fi.fromBufferAttribute(this,e),fi.applyNormalMatrix(t),this.setXYZ(e,fi.x,fi.y,fi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)fi.fromBufferAttribute(this,e),fi.transformDirection(t),this.setXYZ(e,fi.x,fi.y,fi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ma("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Se(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ma("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Cp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rp(t,this.data.array)}},$h=new B,j0=new B,Z0=new $t,qi=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=$h.subVectors(i,e).cross(j0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta($h),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Z0.getNormalMatrix(t),s=this.coplanarPoint($h).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},J0=0,Ui=class extends pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=Cr,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_d,this.blendDst=xd,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=al,this.stencilZFail=al,this.stencilZPass=al,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new qi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new st().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},_n=class extends Ui{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},nr,ia=new B,sr=new B,rr=new B,ar=new st,na=new st,Pp=new ce,Lo=new B,sa=new B,Do=new B,_f=new st,Yh=new st,xf=new st,Fn=class extends ze{constructor(t=new _n){if(super(),this.isSprite=!0,this.type="Sprite",nr===void 0){nr=new ue;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new xa(e,5);nr.setIndex([0,1,2,0,2,3]),nr.setAttribute("position",new yr(i,3,0,!1)),nr.setAttribute("uv",new yr(i,2,3,!1))}this.geometry=nr,this.material=t,this.center=new st(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Gt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),sr.setFromMatrixScale(this.matrixWorld),Pp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),rr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&sr.multiplyScalar(-rr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Uo(Lo.set(-.5,-.5,0),rr,a,sr,s,r),Uo(sa.set(.5,-.5,0),rr,a,sr,s,r),Uo(Do.set(.5,.5,0),rr,a,sr,s,r),_f.set(0,0),Yh.set(1,0),xf.set(1,1);let o=t.ray.intersectTriangle(Lo,sa,Do,!1,ia);if(o===null&&(Uo(sa.set(-.5,.5,0),rr,a,sr,s,r),Yh.set(0,1),o=t.ray.intersectTriangle(Lo,Do,sa,!1,ia),o===null))return;let l=t.ray.origin.distanceTo(ia);l<t.near||l>t.far||e.push({distance:l,point:ia.clone(),uv:_r.getInterpolation(ia,Lo,sa,Do,_f,Yh,xf,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Uo(n,t,e,i,s,r){ar.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(na.x=r*ar.x-s*ar.y,na.y=s*ar.x+r*ar.y):na.copy(ar),n.copy(t),n.x+=na.x,n.y+=na.y,n.applyMatrix4(Pp)}var Nn=new B,jh=new B,No=new B,Bo=new B,br=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Nn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Nn.copy(this.origin).addScaledVector(this.direction,e),Nn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){jh.copy(t).add(e).multiplyScalar(.5),No.copy(e).sub(t).normalize(),Bo.copy(this.origin).sub(jh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(No),o=Bo.dot(this.direction),l=-Bo.dot(No),c=Bo.lengthSq(),h=Math.abs(1-a*a),u,d,p,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(jh).addScaledVector(No,d),p}intersectSphere(t,e){if(t.radius<0)return null;Nn.subVectors(t.center,this.origin);let i=Nn.dot(this.direction),s=Nn.dot(Nn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Nn)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,p=t.z-a.z,m=e.x-a.x,x=e.y-a.y,f=e.z-a.z,g=i.x-a.x,b=i.y-a.y,y=i.z-a.z,v=Math.abs(l),w=Math.abs(c),S=Math.abs(h),_,M,A,E,R,P,L,F,H,U,D,z;if(v>=w&&v>=S?(A=l,P=u,H=m,z=g,l>=0?(_=c,M=h,E=d,R=p,L=x,F=f,U=b,D=y):(_=h,M=c,E=p,R=d,L=f,F=x,U=y,D=b)):w>=S?(A=c,P=d,H=x,z=b,c>=0?(_=h,M=l,E=p,R=u,L=f,F=m,U=y,D=g):(_=l,M=h,E=u,R=p,L=m,F=f,U=g,D=y)):(A=h,P=p,H=f,z=y,h>=0?(_=l,M=c,E=u,R=d,L=m,F=x,U=g,D=b):(_=c,M=l,E=d,R=u,L=x,F=m,U=b,D=g)),A===0)return null;let G=_/A,X=M/A,tt=1/A,gt=E-G*P,Et=R-X*P,Y=L-G*H,_t=F-X*H,At=U-G*z,Nt=D-X*z,xt=At*_t-Nt*Y,Bt=gt*Nt-Et*At,Ie=Y*Et-_t*gt;if(s){if(xt<0||Bt<0||Ie<0)return null}else if((xt<0||Bt<0||Ie<0)&&(xt>0||Bt>0||Ie>0))return null;let zt=xt+Bt+Ie;if(zt===0)return null;let Kt=tt*(xt*P+Bt*H+Ie*z);return(zt>0?Kt<0:Kt>0)?null:this.at(Kt/zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},De=class extends Ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=Yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},vf=new ce,Ms=new br,Fo=new gn,yf=new B,Oo=new B,ko=new B,zo=new B,bf=new B,Mf=new B,Sf=new B,Ho=new st,Go=new st,Vo=new st,Zh=new we,Wo=new we,wf=new B,qo=new B,Ot=class extends ze{constructor(t=new ue,e=new De){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Wo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Zh.fromBufferAttribute(a[c],e),o?Wo.addScaledVector(Zh,u):Wo.addScaledVector(Zh.sub(i),u))}i.add(Wo)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fo.copy(i.boundingSphere),Fo.applyMatrix4(r),Ms.copy(t.ray).recast(t.near),!(Fo.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(Fo,yf)===null||Ms.origin.distanceToSquared(yf)>(t.far-t.near)**2))&&(vf.copy(r).invert(),Ms.copy(t.ray).applyMatrix4(vf),!(i.boundingBox!==null&&Ms.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ms)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let f=d[m],g=a[f.materialIndex],b=Math.max(f.start,p.start),y=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let v=b,w=y;v<w;v+=3){let S=o.getX(v),_=o.getX(v+1),M=o.getX(v+2);s=Xo(this,g,t,i,c,h,u,S,_,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let f=m,g=x;f<g;f+=3){let b=o.getX(f),y=o.getX(f+1),v=o.getX(f+2);s=Xo(this,a,t,i,c,h,u,b,y,v),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let f=d[m],g=a[f.materialIndex],b=Math.max(f.start,p.start),y=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let v=b,w=y;v<w;v+=3){let S=v,_=v+1,M=v+2;s=Xo(this,g,t,i,c,h,u,S,_,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let f=m,g=x;f<g;f+=3){let b=f,y=f+1,v=f+2;s=Xo(this,a,t,i,c,h,u,b,y,v),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function K0(n,t,e,i,s,r,a,o){let l;if(t.side===ni?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===rs,o),l===null)return null;qo.copy(o),qo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(qo);return c<e.near||c>e.far?null:{distance:c,point:qo.clone(),object:n}}function Xo(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Oo),n.getVertexAttribute("position",l,ko),n.getVertexAttribute("position",c,zo);let h=K0(n,t,e,i,Oo,ko,zo,wf);if(h){let u=new B;_r.getBarycoord(wf,Oo,ko,zo,u),s&&(n.getVertexAttribute("uv",o,Ho),n.getVertexAttribute("uv",l,Go),n.getVertexAttribute("uv",c,Vo),h.uv=new st().addScaledVector(Ho,u.x).addScaledVector(Go,u.y).addScaledVector(Vo,u.z)),r&&(n.getVertexAttribute("uv1",o,Ho),n.getVertexAttribute("uv1",l,Go),n.getVertexAttribute("uv1",c,Vo),h.uv1=new st().addScaledVector(Ho,u.x).addScaledVector(Go,u.y).addScaledVector(Vo,u.z)),a&&(n.getVertexAttribute("normal",o,bf),n.getVertexAttribute("normal",l,Mf),n.getVertexAttribute("normal",c,Sf),h.normal=new B().addScaledVector(bf,u.x).addScaledVector(Mf,u.y).addScaledVector(Sf,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new B,materialIndex:0};_r.getNormal(Oo,ko,zo,d.normal),h.face=d,h.barycoord=u}return h}var va=class extends mi{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Be,h=Be,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var On=class extends Se{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},or=new ce,Ef=new ce,$o=[],Tf=new mn,Q0=new ce,ra=new Ot,aa=new gn,Yi=class extends Ot{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new On(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Q0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,or),Tf.copy(t.boundingBox).applyMatrix4(or),this.boundingBox.union(Tf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,or),aa.copy(t.boundingSphere).applyMatrix4(or),this.boundingSphere.union(aa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ra.geometry=this.geometry,ra.material=this.material,ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),aa.copy(this.boundingSphere),aa.applyMatrix4(i),t.ray.intersectsSphere(aa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,or),Ef.multiplyMatrices(i,or),ra.matrixWorld=Ef,ra.raycast(t,$o);for(let a=0,o=$o.length;a<o;a++){let l=$o[a];l.instanceId=r,l.object=this,e.push(l)}$o.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new On(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new va(new Float32Array(s*this.count),s,this.count,Ql,_i));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ss=new gn,tg=new st(.5,.5),Yo=new B,ts=class{constructor(t=new qi,e=new qi,i=new qi,s=new qi,r=new qi,a=new qi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Di,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],m=r[8],x=r[9],f=r[10],g=r[11],b=r[12],y=r[13],v=r[14],w=r[15];if(s[0].setComponents(c-a,p-h,g-m,w-b).normalize(),s[1].setComponents(c+a,p+h,g+m,w+b).normalize(),s[2].setComponents(c+o,p+u,g+x,w+y).normalize(),s[3].setComponents(c-o,p-u,g-x,w-y).normalize(),i)s[4].setComponents(l,d,f,v).normalize(),s[5].setComponents(c-l,p-d,g-f,w-v).normalize();else if(s[4].setComponents(c-l,p-d,g-f,w-v).normalize(),e===Di)s[5].setComponents(c+l,p+d,g+f,w+v).normalize();else if(e===fr)s[5].setComponents(l,d,f,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(t){Ss.center.set(0,0,0);let e=tg.distanceTo(t.center);return Ss.radius=.7071067811865476+e,Ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Yo.x=s.normal.x>0?t.max.x:t.min.x,Yo.y=s.normal.y>0?t.max.y:t.min.y,Yo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Yo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Af=new ce,yl=class n{constructor(){this.coordinateSystem=Di,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Af.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ts),i[s].setFromProjectionMatrix(Af,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ts),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Mr=class extends Ui{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},bl=new B,Ml=new B,Cf=new ce,oa=new br,jo=new gn,Jh=new B,Rf=new B,Sl=class extends ze{constructor(t=new ue,e=new Mr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)bl.fromBufferAttribute(e,s-1),Ml.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=bl.distanceTo(Ml);t.setAttribute("lineDistance",new kt(i,1))}else Vt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),jo.copy(i.boundingSphere),jo.applyMatrix4(s),jo.radius+=r,t.ray.intersectsSphere(jo)===!1)return;Cf.copy(s).invert(),oa.copy(t.ray).applyMatrix4(Cf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let p=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=p,f=m-1;x<f;x+=c){let g=h.getX(x),b=h.getX(x+1),y=Zo(this,t,oa,l,g,b,x);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(m-1),f=h.getX(p),g=Zo(this,t,oa,l,x,f,m-1);g&&e.push(g)}}else{let p=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let x=p,f=m-1;x<f;x+=c){let g=Zo(this,t,oa,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Zo(this,t,oa,l,m-1,p,m-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Zo(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(bl.fromBufferAttribute(o,s),Ml.fromBufferAttribute(o,r),e.distanceSqToSegment(bl,Ml,Jh,Rf)>i)return;Jh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Jh);if(!(c<t.near||c>t.far))return{distance:c,point:Rf.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var If=new B,Pf=new B,ya=class extends Sl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)If.fromBufferAttribute(e,s),Pf.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+If.distanceTo(Pf);t.setAttribute("lineDistance",new kt(i,1))}else Vt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ji=class extends Ui{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Lf=new ce,ad=new br,Jo=new gn,Ko=new B,xn=class extends ze{constructor(t=new ue,e=new ji){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jo.copy(i.boundingSphere),Jo.applyMatrix4(s),Jo.radius+=r,t.ray.intersectsSphere(Jo)===!1)return;Lf.copy(s).invert(),ad.copy(t.ray).applyMatrix4(Lf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=d,x=p;m<x;m++){let f=c.getX(m);Ko.fromBufferAttribute(u,f),Df(Ko,f,l,s,t,e,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let m=d,x=p;m<x;m++)Ko.fromBufferAttribute(u,m),Df(Ko,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Df(n,t,e,i,s,r,a){let o=ad.distanceSqToPoint(n);if(o<e){let l=new B;ad.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ba=class extends mi{constructor(t=[],e=Hn,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ni=class extends mi{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var kn=class extends mi{constructor(t,e,i=Ki,s,r,a,o=Be,l=Be,c,h=fn,u=1){if(h!==fn&&h!==yn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new mr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ma=class extends kn{constructor(t,e=Ki,i=Hn,s,r,a=Be,o=Be,l,c=fn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Sa=class extends mi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ci=class n extends ue{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(u,2));function m(x,f,g,b,y,v,w,S,_,M,A){let E=v/_,R=w/M,P=v/2,L=w/2,F=S/2,H=_+1,U=M+1,D=0,z=0,G=new B;for(let X=0;X<U;X++){let tt=X*R-L;for(let gt=0;gt<H;gt++){let Et=gt*E-P;G[x]=Et*b,G[f]=tt*y,G[g]=F,c.push(G.x,G.y,G.z),G[x]=0,G[f]=0,G[g]=S>0?1:-1,h.push(G.x,G.y,G.z),u.push(gt/_),u.push(1-X/M),D+=1}}for(let X=0;X<M;X++)for(let tt=0;tt<_;tt++){let gt=d+tt+H*X,Et=d+tt+H*(X+1),Y=d+(tt+1)+H*(X+1),_t=d+(tt+1)+H*X;l.push(gt,Et,_t),l.push(Et,Y,_t),z+=6}o.addGroup(p,z,A),p+=z,d+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},zn=class n extends ue{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,p=2*u+d,m=i*2+r,x=s+1,f=new B,g=new B;for(let b=0;b<=m;b++){let y=0,v=0,w=0,S=0;if(b<=i){let A=b/i,E=A*Math.PI/2;v=-h-t*Math.cos(E),w=t*Math.sin(E),S=-t*Math.cos(E),y=A*u}else if(b<=i+r){let A=(b-i)/r;v=-h+A*e,w=t,S=0,y=u+A*d}else{let A=(b-i-r)/i,E=A*Math.PI/2;v=h+t*Math.sin(E),w=t*Math.cos(E),S=t*Math.sin(E),y=u+d+A*u}let _=Math.max(0,Math.min(1,y/p)),M=0;b===0?M=-.5/s:b===m&&(M=.5/s);for(let A=0;A<=s;A++){let E=A/s,R=E*Math.PI*2,P=Math.sin(R),L=Math.cos(R);g.x=-w*L,g.y=v,g.z=w*P,o.push(g.x,g.y,g.z),f.set(-w*L,S,w*P),f.normalize(),l.push(f.x,f.y,f.z),c.push(E+M,_)}if(b>0){let A=(b-1)*x;for(let E=0;E<s;E++){let R=A+E,P=A+E+1,L=b*x+E,F=b*x+E+1;a.push(R,P,L),a.push(P,F,L)}}}this.setIndex(a),this.setAttribute("position",new kt(o,3)),this.setAttribute("normal",new kt(l,3)),this.setAttribute("uv",new kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},As=class n extends ue{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new B,h=new st;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=i+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new kt(a,3)),this.setAttribute("normal",new kt(o,3)),this.setAttribute("uv",new kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Fe=class n extends ue{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],m=0,x=[],f=i/2,g=0;b(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(d,3)),this.setAttribute("uv",new kt(p,2));function b(){let v=new B,w=new B,S=0,_=(e-t)/i;for(let M=0;M<=r;M++){let A=[],E=M/r,R=E*(e-t)+t;for(let P=0;P<=s;P++){let L=P/s,F=L*l+o,H=Math.sin(F),U=Math.cos(F);w.x=R*H,w.y=-E*i+f,w.z=R*U,u.push(w.x,w.y,w.z),v.set(H,_,U).normalize(),d.push(v.x,v.y,v.z),p.push(L,1-E),A.push(m++)}x.push(A)}for(let M=0;M<s;M++)for(let A=0;A<r;A++){let E=x[A][M],R=x[A+1][M],P=x[A+1][M+1],L=x[A][M+1];(t>0||A!==0)&&(h.push(E,R,L),S+=3),(e>0||A!==r-1)&&(h.push(R,P,L),S+=3)}c.addGroup(g,S,0),g+=S}function y(v){let w=m,S=new st,_=new B,M=0,A=v===!0?t:e,E=v===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,f*E,0),d.push(0,E,0),p.push(.5,.5),m++;let R=m;for(let P=0;P<=s;P++){let F=P/s*l+o,H=Math.cos(F),U=Math.sin(F);_.x=A*U,_.y=f*E,_.z=A*H,u.push(_.x,_.y,_.z),d.push(0,E,0),S.x=H*.5+.5,S.y=U*.5*E+.5,p.push(S.x,S.y),m++}for(let P=0;P<s;P++){let L=w+P,F=R+P;v===!0?h.push(F,F+1,L):h.push(F+1,F,L),M+=3}c.addGroup(g,M,v===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zi=class n extends Fe{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wl=class n extends ue{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new kt(r,3)),this.setAttribute("normal",new kt(r.slice(),3)),this.setAttribute("uv",new kt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let y=new B,v=new B,w=new B;for(let S=0;S<e.length;S+=3)p(e[S+0],y),p(e[S+1],v),p(e[S+2],w),l(y,v,w,b)}function l(b,y,v,w){let S=w+1,_=[];for(let M=0;M<=S;M++){_[M]=[];let A=b.clone().lerp(v,M/S),E=y.clone().lerp(v,M/S),R=S-M;for(let P=0;P<=R;P++)P===0&&M===S?_[M][P]=A:_[M][P]=A.clone().lerp(E,P/R)}for(let M=0;M<S;M++)for(let A=0;A<2*(S-M)-1;A++){let E=Math.floor(A/2);A%2===0?(d(_[M][E+1]),d(_[M+1][E]),d(_[M][E])):(d(_[M][E+1]),d(_[M+1][E+1]),d(_[M+1][E]))}}function c(b){let y=new B;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(b),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let b=new B;for(let y=0;y<r.length;y+=3){b.x=r[y+0],b.y=r[y+1],b.z=r[y+2];let v=f(b)/2/Math.PI+.5,w=g(b)/Math.PI+.5;a.push(v,1-w)}m(),u()}function u(){for(let b=0;b<a.length;b+=6){let y=a[b+0],v=a[b+2],w=a[b+4],S=Math.max(y,v,w),_=Math.min(y,v,w);S>.9&&_<.1&&(y<.2&&(a[b+0]+=1),v<.2&&(a[b+2]+=1),w<.2&&(a[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function p(b,y){let v=b*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function m(){let b=new B,y=new B,v=new B,w=new B,S=new st,_=new st,M=new st;for(let A=0,E=0;A<r.length;A+=9,E+=6){b.set(r[A+0],r[A+1],r[A+2]),y.set(r[A+3],r[A+4],r[A+5]),v.set(r[A+6],r[A+7],r[A+8]),S.set(a[E+0],a[E+1]),_.set(a[E+2],a[E+3]),M.set(a[E+4],a[E+5]),w.copy(b).add(y).add(v).divideScalar(3);let R=f(w);x(S,E+0,b,R),x(_,E+2,y,R),x(M,E+4,v,R)}}function x(b,y,v,w){w<0&&b.x===1&&(a[y]=b.x-1),v.x===0&&v.z===0&&(a[y]=w/2/Math.PI+.5)}function f(b){return Math.atan2(b.z,-b.x)}function g(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new st:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new B,s=[],r=[],a=[],o=new B,l=new ce;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Qt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Qt(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Sr=class extends Ci{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new st){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},El=class extends Sr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function kd(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Uf=new B,Nf=new B,Kh=new kd,Qh=new kd,td=new kd,Tl=class extends Ci{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new B){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Nf.subVectors(s[0],s[1]).add(s[0]),c=Nf);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Uf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Uf),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),m<1e-4&&(m=x),f<1e-4&&(f=x),Kh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,x,f),Qh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,x,f),td.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,x,f)}else this.curveType==="catmullrom"&&(Kh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Qh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),td.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Kh.calc(l),Qh.calc(l),td.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Bf(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function eg(n,t){let e=1-n;return e*e*t}function ig(n,t){return 2*(1-n)*n*t}function ng(n,t){return n*n*t}function ca(n,t,e,i){return eg(n,t)+ig(n,e)+ng(n,i)}function sg(n,t){let e=1-n;return e*e*e*t}function rg(n,t){let e=1-n;return 3*e*e*n*t}function ag(n,t){return 3*(1-n)*n*n*t}function og(n,t){return n*n*n*t}function ha(n,t,e,i,s){return sg(n,t)+rg(n,e)+ag(n,i)+og(n,s)}var wa=class extends Ci{constructor(t=new st,e=new st,i=new st,s=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new st){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ha(t,s.x,r.x,a.x,o.x),ha(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Al=class extends Ci{constructor(t=new B,e=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ha(t,s.x,r.x,a.x,o.x),ha(t,s.y,r.y,a.y,o.y),ha(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ea=class extends Ci{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cl=class extends Ci{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ta=class extends Ci{constructor(t=new st,e=new st,i=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new st){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(ca(t,s.x,r.x,a.x),ca(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rl=class extends Ci{constructor(t=new B,e=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(ca(t,s.x,r.x,a.x),ca(t,s.y,r.y,a.y),ca(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Aa=class extends Ci{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Bf(o,l.x,c.x,h.x,u.x),Bf(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new st().fromArray(s))}return this}},od=Object.freeze({__proto__:null,ArcCurve:El,CatmullRomCurve3:Tl,CubicBezierCurve:wa,CubicBezierCurve3:Al,EllipseCurve:Sr,LineCurve:Ea,LineCurve3:Cl,QuadraticBezierCurve:Ta,QuadraticBezierCurve3:Rl,SplineCurve:Aa}),Il=class extends Ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new od[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new od[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ca=class extends Il{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ea(this.currentPoint.clone(),new st(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ta(this.currentPoint.clone(),new st(t,e),new st(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new wa(this.currentPoint.clone(),new st(t,e),new st(i,s),new st(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Aa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Sr(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},wr=class extends Ca{constructor(t){super(t),this.uuid=ls(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ca().fromJSON(s))}return this}};function lg(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Lp(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=fg(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,u=l;for(let d=e;d<s;d+=e){let p=n[d],m=n[d+1];p<o&&(o=p),m<l&&(l=m),p>h&&(h=p),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Ra(r,a,e,o,l,c,0),a}function Lp(n,t,e,i,s){let r;if(s===wg(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Ff(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Ff(a/i|0,n[a],n[a+1],r);return r&&Er(r,r.next)&&(Pa(r),r=r.next),r}function Cs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Er(e,e.next)||Ne(e.prev,e,e.next)===0)){if(Pa(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ra(n,t,e,i,s,r,a){if(!n)return;!a&&r&&xg(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?hg(n,i,s,r):cg(n)){t.push(l.i,n.i,c.i),Pa(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=dg(Cs(n),t),Ra(n,t,e,i,s,r,2)):a===2&&ug(n,t,e,i,s,r):Ra(Cs(n),t,e,i,s,r,1);break}}}function cg(n){let t=n.prev,e=n,i=n.next;if(Ne(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),p=Math.max(o,l,c),m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&la(s,o,r,l,a,c,m.x,m.y)&&Ne(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function hg(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Ne(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,p=Math.min(o,l,c),m=Math.min(h,u,d),x=Math.max(o,l,c),f=Math.max(h,u,d),g=ld(p,m,t,e,i),b=ld(x,f,t,e,i),y=n.prevZ,v=n.nextZ;for(;y&&y.z>=g&&v&&v.z<=b;){if(y.x>=p&&y.x<=x&&y.y>=m&&y.y<=f&&y!==s&&y!==a&&la(o,h,l,u,c,d,y.x,y.y)&&Ne(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=p&&v.x<=x&&v.y>=m&&v.y<=f&&v!==s&&v!==a&&la(o,h,l,u,c,d,v.x,v.y)&&Ne(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=g;){if(y.x>=p&&y.x<=x&&y.y>=m&&y.y<=f&&y!==s&&y!==a&&la(o,h,l,u,c,d,y.x,y.y)&&Ne(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=b;){if(v.x>=p&&v.x<=x&&v.y>=m&&v.y<=f&&v!==s&&v!==a&&la(o,h,l,u,c,d,v.x,v.y)&&Ne(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function dg(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Er(i,s)&&Up(i,e,e.next,s)&&Ia(i,s)&&Ia(s,i)&&(t.push(i.i,e.i,s.i),Pa(e),Pa(e.next),e=n=s),e=e.next}while(e!==n);return Cs(e)}function ug(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&bg(a,o)){let l=Np(a,o);a=Cs(a,a.next),l=Cs(l,l.next),Ra(a,t,e,i,s,r,0),Ra(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function fg(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=Lp(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(yg(c))}s.sort(pg);for(let r=0;r<s.length;r++)e=mg(s[r],e);return e}function pg(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function mg(n,t){let e=gg(n,t);if(!e)return t;let i=Np(e,n);return Cs(i,i.next),Cs(e,e.next)}function gg(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Er(n,e))return e;do{if(Er(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Dp(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);Ia(e,n)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&_g(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function _g(n,t){return Ne(n.prev,n,t.prev)<0&&Ne(t.next,n,n.next)<0}function xg(n,t,e,i){let s=n;do s.z===0&&(s.z=ld(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,vg(s)}function vg(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function ld(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function yg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Dp(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function la(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&Dp(n,t,e,i,s,r,a,o)}function bg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Mg(n,t)&&(Ia(n,t)&&Ia(t,n)&&Sg(n,t)&&(Ne(n.prev,n,t.prev)||Ne(n,t.prev,t))||Er(n,t)&&Ne(n.prev,n,n.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Er(n,t){return n.x===t.x&&n.y===t.y}function Up(n,t,e,i){let s=tl(Ne(n,t,e)),r=tl(Ne(n,t,i)),a=tl(Ne(e,i,n)),o=tl(Ne(e,i,t));return!!(s!==r&&a!==o||s===0&&Qo(n,e,t)||r===0&&Qo(n,i,t)||a===0&&Qo(e,n,i)||o===0&&Qo(e,t,i))}function Qo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function tl(n){return n>0?1:n<0?-1:0}function Mg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Up(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ia(n,t){return Ne(n.prev,n,n.next)<0?Ne(n,t,n.next)>=0&&Ne(n,n.prev,t)>=0:Ne(n,t,n.prev)<0||Ne(n,n.next,t)<0}function Sg(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Np(n,t){let e=cd(n.i,n.x,n.y),i=cd(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Ff(n,t,e,i){let s=cd(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Pa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function cd(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wg(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var hd=class{static triangulate(t,e,i=2){return lg(t,e,i)}},ws=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Of(t),kf(i,t);let a=t.length;e.forEach(Of);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,kf(i,e[l]);let o=hd.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Of(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function kf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var La=class n extends ue{constructor(t=new wr([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new kt(s,3)),this.setAttribute("uv",new kt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Eg,y,v=!1,w,S,_,M;if(g){y=g.getSpacedPoints(h),v=!0,d=!1;let Q=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,Q),S=new B,_=new B,M=new B}d||(f=0,p=0,m=0,x=0);let A=o.extractPoints(c),E=A.shape,R=A.holes;!ws.isClockWise(E)&&(E=E.reverse());for(let Q=0,ct=R.length;Q<ct;Q++){let at=R[Q];ws.isClockWise(at)&&(R[Q]=at.reverse())}function L(Q){let at=10000000000000001e-36,Tt=Q[0];for(let pt=1;pt<=Q.length;pt++){let Yt=pt%Q.length,Dt=Q[Yt],ee=Dt.x-Tt.x,ae=Dt.y-Tt.y,me=ee*ee+ae*ae,k=Math.max(Math.abs(Dt.x),Math.abs(Dt.y),Math.abs(Tt.x),Math.abs(Tt.y)),Ve=at*k*k;if(me<=Ve){Q.splice(Yt,1),pt--;continue}Tt=Dt}}L(E),R.forEach(L);let F=R.length,H=E;for(let Q=0;Q<F;Q++){let ct=R[Q];E=E.concat(ct)}function U(Q,ct,at){return ct||Gt("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ct,at)}let D=E.length;function z(Q,ct,at){let Tt,pt,Yt,Dt=Q.x-ct.x,ee=Q.y-ct.y,ae=at.x-Q.x,me=at.y-Q.y,k=Dt*Dt+ee*ee,Ve=Dt*me-ee*ae;if(Math.abs(Ve)>Number.EPSILON){let ie=Math.sqrt(k),ve=Math.sqrt(ae*ae+me*me),ot=ct.x-ee/ie,Oe=ct.y+Dt/ie,Ht=at.x-me/ve,Xt=at.y+ae/ve,I=((Ht-ot)*me-(Xt-Oe)*ae)/(Dt*me-ee*ae);Tt=ot+Dt*I-Q.x,pt=Oe+ee*I-Q.y;let T=Tt*Tt+pt*pt;if(T<=2)return new st(Tt,pt);Yt=Math.sqrt(T/2)}else{let ie=!1;Dt>Number.EPSILON?ae>Number.EPSILON&&(ie=!0):Dt<-Number.EPSILON?ae<-Number.EPSILON&&(ie=!0):Math.sign(ee)===Math.sign(me)&&(ie=!0),ie?(Tt=-ee,pt=Dt,Yt=Math.sqrt(k)):(Tt=Dt,pt=ee,Yt=Math.sqrt(k/2))}return new st(Tt/Yt,pt/Yt)}let G=[];for(let Q=0,ct=H.length,at=ct-1,Tt=Q+1;Q<ct;Q++,at++,Tt++)at===ct&&(at=0),Tt===ct&&(Tt=0),G[Q]=z(H[Q],H[at],H[Tt]);let X=[],tt,gt=G.concat();for(let Q=0,ct=F;Q<ct;Q++){let at=R[Q];tt=[];for(let Tt=0,pt=at.length,Yt=pt-1,Dt=Tt+1;Tt<pt;Tt++,Yt++,Dt++)Yt===pt&&(Yt=0),Dt===pt&&(Dt=0),tt[Tt]=z(at[Tt],at[Yt],at[Dt]);X.push(tt),gt=gt.concat(tt)}let Et;if(f===0)Et=ws.triangulateShape(H,R);else{let Q=[],ct=[];for(let at=0;at<f;at++){let Tt=at/f,pt=p*Math.cos(Tt*Math.PI/2),Yt=m*Math.sin(Tt*Math.PI/2)+x;for(let Dt=0,ee=H.length;Dt<ee;Dt++){let ae=U(H[Dt],G[Dt],Yt);Bt(ae.x,ae.y,-pt),Tt===0&&Q.push(ae)}for(let Dt=0,ee=F;Dt<ee;Dt++){let ae=R[Dt];tt=X[Dt];let me=[];for(let k=0,Ve=ae.length;k<Ve;k++){let ie=U(ae[k],tt[k],Yt);Bt(ie.x,ie.y,-pt),Tt===0&&me.push(ie)}Tt===0&&ct.push(me)}}Et=ws.triangulateShape(Q,ct)}let Y=Et.length,_t=m+x;for(let Q=0;Q<D;Q++){let ct=d?U(E[Q],gt[Q],_t):E[Q];v?(_.copy(w.normals[0]).multiplyScalar(ct.x),S.copy(w.binormals[0]).multiplyScalar(ct.y),M.copy(y[0]).add(_).add(S),Bt(M.x,M.y,M.z)):Bt(ct.x,ct.y,0)}for(let Q=1;Q<=h;Q++)for(let ct=0;ct<D;ct++){let at=d?U(E[ct],gt[ct],_t):E[ct];v?(_.copy(w.normals[Q]).multiplyScalar(at.x),S.copy(w.binormals[Q]).multiplyScalar(at.y),M.copy(y[Q]).add(_).add(S),Bt(M.x,M.y,M.z)):Bt(at.x,at.y,u/h*Q)}for(let Q=f-1;Q>=0;Q--){let ct=Q/f,at=p*Math.cos(ct*Math.PI/2),Tt=m*Math.sin(ct*Math.PI/2)+x;for(let pt=0,Yt=H.length;pt<Yt;pt++){let Dt=U(H[pt],G[pt],Tt);Bt(Dt.x,Dt.y,u+at)}for(let pt=0,Yt=R.length;pt<Yt;pt++){let Dt=R[pt];tt=X[pt];for(let ee=0,ae=Dt.length;ee<ae;ee++){let me=U(Dt[ee],tt[ee],Tt);v?Bt(me.x,me.y+y[h-1].y,y[h-1].x+at):Bt(me.x,me.y,u+at)}}}At(),Nt();function At(){let Q=s.length/3;if(d){let ct=0,at=D*ct;for(let Tt=0;Tt<Y;Tt++){let pt=Et[Tt];Ie(pt[2]+at,pt[1]+at,pt[0]+at)}ct=h+f*2,at=D*ct;for(let Tt=0;Tt<Y;Tt++){let pt=Et[Tt];Ie(pt[0]+at,pt[1]+at,pt[2]+at)}}else{for(let ct=0;ct<Y;ct++){let at=Et[ct];Ie(at[2],at[1],at[0])}for(let ct=0;ct<Y;ct++){let at=Et[ct];Ie(at[0]+D*h,at[1]+D*h,at[2]+D*h)}}i.addGroup(Q,s.length/3-Q,0)}function Nt(){let Q=s.length/3,ct=0;xt(H,ct),ct+=H.length;for(let at=0,Tt=R.length;at<Tt;at++){let pt=R[at];xt(pt,ct),ct+=pt.length}i.addGroup(Q,s.length/3-Q,1)}function xt(Q,ct){let at=Q.length;for(;--at>=0;){let Tt=at,pt=at-1;pt<0&&(pt=Q.length-1);for(let Yt=0,Dt=h+f*2;Yt<Dt;Yt++){let ee=D*Yt,ae=D*(Yt+1),me=ct+Tt+ee,k=ct+pt+ee,Ve=ct+pt+ae,ie=ct+Tt+ae;zt(me,k,Ve,ie)}}}function Bt(Q,ct,at){l.push(Q),l.push(ct),l.push(at)}function Ie(Q,ct,at){Kt(Q),Kt(ct),Kt(at);let Tt=s.length/3,pt=b.generateTopUV(i,s,Tt-3,Tt-2,Tt-1);he(pt[0]),he(pt[1]),he(pt[2])}function zt(Q,ct,at,Tt){Kt(Q),Kt(ct),Kt(Tt),Kt(ct),Kt(at),Kt(Tt);let pt=s.length/3,Yt=b.generateSideWallUV(i,s,pt-6,pt-3,pt-2,pt-1);he(Yt[0]),he(Yt[1]),he(Yt[3]),he(Yt[1]),he(Yt[2]),he(Yt[3])}function Kt(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function he(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Tg(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new od[s.type]().fromJSON(s)),new n(i,t.options)}},Eg={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new st(r,a),new st(o,l),new st(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],p=t[s*3+1],m=t[s*3+2],x=t[r*3],f=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new st(a,1-l),new st(c,1-u),new st(d,1-m),new st(x,1-g)]:[new st(o,1-l),new st(h,1-u),new st(p,1-m),new st(f,1-g)]}};function Tg(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var es=class n extends wl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Rs=class n extends ue{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Qt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new B,d=new st,p=new B,m=new B,x=new B,f=0,g=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:f=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,p.x=g*1,p.y=-f,p.z=g*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:f=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,p.x=g*1,p.y=-f,p.z=g*0,m.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(m)}for(let b=0;b<=e;b++){let y=i+b*h*s,v=Math.sin(y),w=Math.cos(y);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*v,u.y=t[S].y,u.z=t[S].x*w,a.push(u.x,u.y,u.z),d.x=b/e,d.y=S/(t.length-1),o.push(d.x,d.y);let _=l[3*S+0]*v,M=l[3*S+1],A=l[3*S+0]*w;c.push(_,M,A)}}for(let b=0;b<e;b++)for(let y=0;y<t.length-1;y++){let v=y+b*t.length,w=v,S=v+t.length,_=v+t.length+1,M=v+1;r.push(w,S,M),r.push(_,M,S)}this.setIndex(r),this.setAttribute("position",new kt(a,3)),this.setAttribute("uv",new kt(o,2)),this.setAttribute("normal",new kt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var ii=class n extends ue{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,p=[],m=[],x=[],f=[];for(let g=0;g<h;g++){let b=g*d-a;for(let y=0;y<c;y++){let v=y*u-r;m.push(v,-b,0),x.push(0,0,1),f.push(y/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<o;b++){let y=b+c*g,v=b+c*(g+1),w=b+1+c*(g+1),S=b+1+c*g;p.push(y,v,S),p.push(v,w,S)}this.setIndex(p),this.setAttribute("position",new kt(m,3)),this.setAttribute("normal",new kt(x,3)),this.setAttribute("uv",new kt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var vi=class n extends ue{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new B,d=new B,p=[],m=[],x=[],f=[];for(let g=0;g<=i;g++){let b=[],y=g/i,v=a+y*o,w=t*Math.cos(v),S=Math.sqrt(t*t-w*w),_=0;g===0&&a===0?_=.5/e:g===i&&l===Math.PI&&(_=-.5/e);for(let M=0;M<=e;M++){let A=M/e,E=s+A*r;u.x=-S*Math.cos(E),u.y=w,u.z=S*Math.sin(E),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),f.push(A+_,1-y),b.push(c++)}h.push(b)}for(let g=0;g<i;g++)for(let b=0;b<e;b++){let y=h[g][b+1],v=h[g][b],w=h[g+1][b],S=h[g+1][b+1];(g!==0||a>0)&&p.push(y,v,S),(g!==i-1||l<Math.PI)&&p.push(v,w,S)}this.setIndex(p),this.setAttribute("position",new kt(m,3)),this.setAttribute("normal",new kt(x,3)),this.setAttribute("uv",new kt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ji=class n extends ue{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new B,p=new B,m=new B;for(let x=0;x<=i;x++){let f=a+x/i*o;for(let g=0;g<=s;g++){let b=g/s*r;p.x=(t+e*Math.cos(f))*Math.cos(b),p.y=(t+e*Math.cos(f))*Math.sin(b),p.z=e*Math.sin(f),c.push(p.x,p.y,p.z),d.x=t*Math.cos(b),d.y=t*Math.sin(b),m.subVectors(p,d).normalize(),h.push(m.x,m.y,m.z),u.push(g/s),u.push(x/i)}}for(let x=1;x<=i;x++)for(let f=1;f<=s;f++){let g=(s+1)*x+f-1,b=(s+1)*(x-1)+f-1,y=(s+1)*(x-1)+f,v=(s+1)*x+f;l.push(g,b,v),l.push(b,y,v)}this.setIndex(l),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Us(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(zf(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(zf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function hi(n){let t={};for(let e=0;e<n.length;e++){let i=Us(n[e]);for(let s in i)t[s]=i[s]}return t}function zf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Ag(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function zd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var Bp={clone:Us,merge:hi},Cg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yi=class extends Ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cg,this.fragmentShader=Rg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Us(t.uniforms),this.uniformsGroups=Ag(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ft().setHex(s.value);break;case"v2":this.uniforms[i].value=new st().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new we().fromArray(s.value);break;case"m3":this.uniforms[i].value=new $t().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ce().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Pl=class extends yi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var gi=class extends Ui{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Za,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=Yl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ll=class extends Ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Dl=class extends Ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ri=class extends Ui{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Ft(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Za,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}};function lr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function el(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var is=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ul=class extends is{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nd,endingEnd:nd}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case sd:r=t,o=2*e-i;break;case rd:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case sd:a=t,l=2*i-e;break;case rd:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-e)/(s-e),x=m*m,f=x*m,g=-d*f+2*d*x-d*m,b=(1+d)*f+(-1.5-2*d)*x+(-.5+d)*m+1,y=(-1-p)*f+(1.5+p)*x+.5*m,v=p*f-p*x;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+b*a[c+w]+y*a[l+w]+v*a[u+w];return r}},Nl=class extends is{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Bl=class extends is{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fl=class extends is{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-e)/(s-e),x=1-m;for(let f=0;f!==o;++f)r[f]=a[c+f]*x+a[l+f]*m;return r}let d=o*2,p=t-1;for(let m=0;m!==o;++m){let x=a[c+m],f=a[l+m],g=p*d+m*2,b=u[g],y=u[g+1],v=t*d+m*2,w=h[v],S=h[v+1],_=Pg(i,e,b,w,s);r[m]=Fp(_,x,y,S,f)}return r}};function Fp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Ig(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Pg(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Fp(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Ig(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ii=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=lr(e,this.TimeBufferType),this.values=lr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:lr(t.times,Array),values:lr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),el(t.settings)&&(i.settings={inTangents:lr(t.settings.inTangents,Array),outTangents:lr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case da:e=this.InterpolantFactoryMethodDiscrete;break;case ml:e=this.InterpolantFactoryMethodLinear;break;case rl:e=this.InterpolantFactoryMethodSmooth;break;case id:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Vt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return da;case this.InterpolantFactoryMethodLinear:return ml;case this.InterpolantFactoryMethodSmooth:return rl;case this.InterpolantFactoryMethodBezier:return id}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;el(this.settings)&&(Hf(this.settings.inTangents,t),Hf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;el(this.settings)&&(Gf(this.settings.inTangents,t),Gf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Gt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Gt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&D0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Gt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===rl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,p=u+i;for(let m=0;m!==i;++m){let x=e[u+m];if(x!==e[d+m]||x!==e[p+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let p=0;p!==i;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,el(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Hf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Gf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Ii.prototype.ValueTypeName="";Ii.prototype.TimeBufferType=Float32Array;Ii.prototype.ValueBufferType=Float32Array;Ii.prototype.DefaultInterpolation=ml;var ns=class extends Ii{constructor(t,e,i){super(t,e,i)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=da;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Ol=class extends Ii{constructor(t,e,i,s){super(t,e,i,s)}};Ol.prototype.ValueTypeName="color";var kl=class extends Ii{constructor(t,e,i,s){super(t,e,i,s)}};kl.prototype.ValueTypeName="number";var zl=class extends is{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ti.slerpFlat(r,0,a,c-o,a,c,l);return r}},Da=class extends Ii{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new zl(this.times,this.values,this.getValueSize(),t)}};Da.prototype.ValueTypeName="quaternion";Da.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Ii{constructor(t,e,i){super(t,e,i)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=da;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Hl=class extends Ii{constructor(t,e,i,s){super(t,e,i,s)}};Hl.prototype.ValueTypeName="vector";var Gl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Op=new Gl,Vl=class{constructor(t){this.manager=t!==void 0?t:Op,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Vl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ua=class extends ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Na=class extends Ua{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ed=new ce,Vf=new B,Wf=new B,Wl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=bi,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ts,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Vf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vf),Wf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){ed.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(ed,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===fr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(ed)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},il=new B,nl=new Ti,hn=new B,Ba=class extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(il,nl,hn),hn.x===1&&hn.y===1&&hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(il,nl,hn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(il,nl,hn),hn.x===1&&hn.y===1&&hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(il,nl,hn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Qn=new B,qf=new st,Xf=new st,ei=class extends Ba{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=gl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ah*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gl*2*Math.atan(Math.tan(Ah*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z)}getViewSize(t,e){return this.getViewBounds(t,qf,Xf),e.subVectors(Xf,qf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ah*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Fa=class extends Ba{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},dd=class extends Wl{constructor(){super(new Fa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Oa=class extends Ua{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new dd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ka=class extends ue{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var cr=-90,hr=1,Tr=class extends ze{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ei(cr,hr,t,e);s.layers=this.layers,this.add(s);let r=new ei(cr,hr,t,e);r.layers=this.layers,this.add(r);let a=new ei(cr,hr,t,e);a.layers=this.layers,this.add(a);let o=new ei(cr,hr,t,e);o.layers=this.layers,this.add(o);let l=new ei(cr,hr,t,e);l.layers=this.layers,this.add(l);let c=new ei(cr,hr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ql=class extends ei{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Hd="\\[\\]\\.:\\/",Lg=new RegExp("["+Hd+"]","g"),Gd="[^"+Hd+"]",Dg="[^"+Hd.replace("\\.","")+"]",Ug=/((?:WC+[\/:])*)/.source.replace("WC",Gd),Ng=/(WCOD+)?/.source.replace("WCOD",Dg),Bg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gd),Fg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gd),Og=new RegExp("^"+Ug+Ng+Bg+Fg+"$"),kg=["material","materials","bones","map"],sl=["__proto__","constructor","prototype"],ud=class{constructor(t,e,i){let s=i||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Le=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Lg,"")}static parseTrackName(t){let e=Og.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);kg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(sl.includes(i)||sl.includes(e.objectIndex)||sl.includes(s)||sl.includes(r)){Gt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Gt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=ud;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tM=new Float32Array(1);var Yd=class Yd{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Yd.prototype.isMatrix2=!0;var fd=Yd;function Vd(n,t,e,i){let s=zg(i);switch(e){case Ld:return n*t;case Ql:return n*t/s.components*s.byteLength;case tc:return n*t/s.components*s.byteLength;case os:return n*t*2/s.components*s.byteLength;case ec:return n*t*2/s.components*s.byteLength;case Dd:return n*t*3/s.components*s.byteLength;case tn:return n*t*4/s.components*s.byteLength;case ic:return n*t*4/s.components*s.byteLength;case Wa:case qa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Xa:case $a:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case sc:case ac:return Math.max(n,16)*Math.max(t,8)/4;case nc:case rc:return Math.max(n,8)*Math.max(t,8)/2;case oc:case lc:case hc:case dc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case cc:case Ya:case uc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case fc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case pc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case mc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case gc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case _c:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case xc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case vc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case yc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case bc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case wc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ec:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Tc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ac:case Cc:case Rc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ic:case Pc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ja:case Lc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zg(n){switch(n){case bi:case Cd:return{byteLength:1,components:1};case Rr:case Rd:case Qi:return{byteLength:2,components:1};case Jl:case Kl:return{byteLength:2,components:4};case Ki:case Zl:case _i:return{byteLength:4,components:1};case Id:case Pd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function am(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Xg(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,u);else{d.sort(s);let p=0;for(let m=1;m<d.length;m++){let x=d[p],f=d[m];f.start<=x.start+x.count+1?x.count=Math.max(x.count,f.start+f.count-x.start):(++p,d[p]=f)}d.length=p+1;for(let m=0,x=d.length;m<x;m++){let f=d[m];n.bufferSubData(h,f.start*u.BYTES_PER_ELEMENT,u,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var $g=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yg=`#ifdef USE_ALPHAHASH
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
#endif`,jg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,t1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,e1=`#ifdef USE_BATCHING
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
#endif`,i1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,n1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,s1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,r1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,a1=`#ifdef USE_IRIDESCENCE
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
#endif`,o1=`#ifdef USE_BUMPMAP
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
#endif`,l1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,c1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,h1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,d1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,u1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,f1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,p1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,m1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,g1=`#define PI 3.141592653589793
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
} // validated`,_1=`vec3 transformedNormal = objectNormal;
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
#endif`,x1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,v1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,y1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,b1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,M1="gl_FragColor = linearToOutputTexel( gl_FragColor );",S1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,w1=`#ifdef USE_ENVMAP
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
#endif`,E1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,T1=`#ifdef USE_ENVMAP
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
#endif`,A1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,C1=`#ifdef USE_ENVMAP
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
#endif`,R1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,I1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,P1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,L1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,D1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,U1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,N1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,B1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,F1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,O1=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,k1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,H1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,G1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,V1=`PhysicalMaterial material;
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
#endif`,W1=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,q1=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,X1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,$1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Y1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,j1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Z1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Q1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,t_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,e_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,i_=`#if defined( USE_POINTS_UV )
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
#endif`,n_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,s_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,r_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,a_=`#if defined( USE_MORPHCOLORS )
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
#endif`,o_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l_=`#ifdef USE_MORPHTARGETS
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
#endif`,c_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,d_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,u_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,m_=`#ifdef USE_NORMALMAP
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
#endif`,g_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,__=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,x_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,v_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,y_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,M_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,S_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,E_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,T_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,A_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,C_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,R_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,P_=`float getShadowMask() {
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
}`,L_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,D_=`#ifdef USE_SKINNING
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
#endif`,U_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,N_=`#ifdef USE_SKINNING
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
#endif`,B_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,F_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,O_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,k_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,z_=`#ifdef USE_TRANSMISSION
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
#endif`,H_=`#ifdef USE_TRANSMISSION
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
#endif`,G_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,X_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$_=`uniform sampler2D t2D;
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
}`,Y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K_=`#include <common>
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
}`,Q_=`#if DEPTH_PACKING == 3200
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
}`,tx=`#define DISTANCE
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
}`,ex=`#define DISTANCE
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sx=`uniform float scale;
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
}`,rx=`uniform vec3 diffuse;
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
}`,ax=`#include <common>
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
}`,ox=`uniform vec3 diffuse;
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
}`,lx=`#define LAMBERT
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
}`,cx=`#define LAMBERT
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
}`,hx=`#define MATCAP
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
}`,dx=`#define MATCAP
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
}`,ux=`#define NORMAL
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
}`,fx=`#define NORMAL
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
}`,px=`#define PHONG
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
}`,mx=`#define PHONG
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
}`,gx=`#define STANDARD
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
}`,_x=`#define STANDARD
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
}`,xx=`#define TOON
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
}`,vx=`#define TOON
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
}`,yx=`uniform float size;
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
}`,bx=`uniform vec3 diffuse;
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
}`,Mx=`#include <common>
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
}`,Sx=`uniform vec3 color;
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
}`,wx=`uniform float rotation;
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:$g,alphahash_pars_fragment:Yg,alphamap_fragment:jg,alphamap_pars_fragment:Zg,alphatest_fragment:Jg,alphatest_pars_fragment:Kg,aomap_fragment:Qg,aomap_pars_fragment:t1,batching_pars_vertex:e1,batching_vertex:i1,begin_vertex:n1,beginnormal_vertex:s1,bsdfs:r1,iridescence_fragment:a1,bumpmap_pars_fragment:o1,clipping_planes_fragment:l1,clipping_planes_pars_fragment:c1,clipping_planes_pars_vertex:h1,clipping_planes_vertex:d1,color_fragment:u1,color_pars_fragment:f1,color_pars_vertex:p1,color_vertex:m1,common:g1,defaultnormal_vertex:_1,displacementmap_pars_vertex:x1,displacementmap_vertex:v1,emissivemap_fragment:y1,emissivemap_pars_fragment:b1,colorspace_fragment:M1,colorspace_pars_fragment:S1,envmap_fragment:w1,envmap_common_pars_fragment:E1,envmap_pars_fragment:T1,envmap_pars_vertex:A1,envmap_physical_pars_fragment:O1,envmap_vertex:C1,fog_vertex:R1,fog_pars_vertex:I1,fog_fragment:P1,fog_pars_fragment:L1,gradientmap_pars_fragment:D1,lightmap_pars_fragment:U1,lights_lambert_fragment:N1,lights_lambert_pars_fragment:B1,lights_pars_begin:F1,lights_toon_fragment:k1,lights_toon_pars_fragment:z1,lights_phong_fragment:H1,lights_phong_pars_fragment:G1,lights_physical_fragment:V1,lights_physical_pars_fragment:W1,lights_fragment_begin:q1,lights_fragment_maps:X1,lights_fragment_end:$1,lightprobes_pars_fragment:Y1,logdepthbuf_fragment:j1,logdepthbuf_pars_fragment:Z1,logdepthbuf_pars_vertex:J1,logdepthbuf_vertex:K1,map_fragment:Q1,map_pars_fragment:t_,map_particle_fragment:e_,map_particle_pars_fragment:i_,metalnessmap_fragment:n_,metalnessmap_pars_fragment:s_,morphinstance_vertex:r_,morphcolor_vertex:a_,morphnormal_vertex:o_,morphtarget_pars_vertex:l_,morphtarget_vertex:c_,normal_fragment_begin:h_,normal_fragment_maps:d_,normal_pars_fragment:u_,normal_pars_vertex:f_,normal_vertex:p_,normalmap_pars_fragment:m_,clearcoat_normal_fragment_begin:g_,clearcoat_normal_fragment_maps:__,clearcoat_pars_fragment:x_,iridescence_pars_fragment:v_,opaque_fragment:y_,packing:b_,premultiplied_alpha_fragment:M_,project_vertex:S_,dithering_fragment:w_,dithering_pars_fragment:E_,roughnessmap_fragment:T_,roughnessmap_pars_fragment:A_,shadowmap_pars_fragment:C_,shadowmap_pars_vertex:R_,shadowmap_vertex:I_,shadowmask_pars_fragment:P_,skinbase_vertex:L_,skinning_pars_vertex:D_,skinning_vertex:U_,skinnormal_vertex:N_,specularmap_fragment:B_,specularmap_pars_fragment:F_,tonemapping_fragment:O_,tonemapping_pars_fragment:k_,transmission_fragment:z_,transmission_pars_fragment:H_,uv_pars_fragment:G_,uv_pars_vertex:V_,uv_vertex:W_,worldpos_vertex:q_,background_vert:X_,background_frag:$_,backgroundCube_vert:Y_,backgroundCube_frag:j_,cube_vert:Z_,cube_frag:J_,depth_vert:K_,depth_frag:Q_,distance_vert:tx,distance_frag:ex,equirect_vert:ix,equirect_frag:nx,linedashed_vert:sx,linedashed_frag:rx,meshbasic_vert:ax,meshbasic_frag:ox,meshlambert_vert:lx,meshlambert_frag:cx,meshmatcap_vert:hx,meshmatcap_frag:dx,meshnormal_vert:ux,meshnormal_frag:fx,meshphong_vert:px,meshphong_frag:mx,meshphysical_vert:gx,meshphysical_frag:_x,meshtoon_vert:xx,meshtoon_frag:vx,points_vert:yx,points_frag:bx,shadow_vert:Mx,shadow_frag:Sx,sprite_vert:wx,sprite_frag:Ex},to=class extends Ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ba(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ci(5,5,5),r=new yi({name:"CubemapFromEquirect",uniforms:Us(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ni,blending:Is});r.uniforms.tEquirect.value=e;let a=new Ot(s,r),o=e.minFilter;return e.minFilter===Ls&&(e.minFilter=pi),new Tr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Fc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Tr(1,10,null),this._boxMesh=new Ot(new ci(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Hn||t.mapping===as?(this._cubemapMaterial===null&&(this._cubemapMaterial=zp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Oc(n,t,e){return new to(n,{minFilter:Ls,generateMipmaps:t,type:Qi,colorSpace:ua,depthBuffer:e})}function Lr(n,t,e){return new yi({name:n,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:ni,blending:Is,depthTest:!1,depthWrite:!1})}function kp(n){return Lr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zp(n){return Lr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Tx=256,Hp=256,Ax=512,Jd=class{constructor(t){this._cubeMapGenerator=new Fc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Dc(6/r),16),Tx),o=Math.min(2*a,Hp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Oc(a,!1,!1),i.texture.minFilter=pi);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Cx());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Hn||t.mapping===as?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Dc(s),Hp),Ax);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Oc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Cx(){return Lr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var bt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Mn={basic:{uniforms:hi([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:hi([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:hi([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:hi([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:hi([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:hi([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:hi([bt.points,bt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:hi([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:hi([bt.common,bt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:hi([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:hi([bt.sprite,bt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:hi([bt.common,bt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:hi([bt.lights,bt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Mn.physical={uniforms:hi([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Nc={r:0,b:0,g:0},Rx=new ce,om=new $t;om.set(-1,0,0,0,1,0,0,0,1);function Ix(n,t,e,i,s,r){let a=new Ft(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,p=new WeakMap,m=null;function x(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let _=S.mapping;(_===Hn||_===as||_===Ga||_===Va)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=f(w):S=t.get(S)}return S}function f(w){let S=w.background,_=p.get(w);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(w,_));let M=w.backgroundBlurriness;if(_.texture!==S||_.version!==S.pmremVersion||_.blurriness!==M){let A=S.image;if(!(A&&(S.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;m===null&&(m=new Jd(n)),_.renderTarget=m.fromTexture(S,M,_.renderTarget),_.texture!==S&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),S.addEventListener("dispose",_.onTextureDispose),_.texture=S),_.version=S.pmremVersion,_.blurriness=M}return _.renderTarget.texture}function g(w){let S=!1,_=x(w);_===null?y(a,o):_&&_.isColor&&(y(_,1),S=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(w,S){let _=x(S);_&&_.isCubeTexture?(c===void 0&&(c=new Ot(new ci(1,1,1),new yi({name:"BackgroundCubeMaterial",uniforms:Us(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Rx.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(om),c.material.toneMapped=le.getTransfer(_.colorSpace)!==xe,(h!==_||u!==_.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ot(new ii(2,2),new yi({name:"BackgroundMaterial",uniforms:Us(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=le.getTransfer(_.colorSpace)!==xe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function y(w,S){w.getRGB(Nc,zd(n)),e.buffers.color.setClear(Nc.r,Nc.g,Nc.b,S,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),o=S,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,y(a,o)},render:g,addToRenderList:b,dispose:v}}function Px(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(R,P,L,F,H){let U=!1,D=u(R,F,L,P);r!==D&&(r=D,c(r.object)),U=p(R,F,L,H),U&&m(R,F,L,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,v(R,P,L,F),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return n.createVertexArray()}function c(R){return n.bindVertexArray(R)}function h(R){return n.deleteVertexArray(R)}function u(R,P,L,F){let H=F.wireframe===!0,U=i[P.id];U===void 0&&(U={},i[P.id]=U);let D=R.isInstancedMesh===!0?R.id:0,z=U[D];z===void 0&&(z={},U[D]=z);let G=z[L.id];G===void 0&&(G={},z[L.id]=G);let X=G[H];return X===void 0&&(X=d(l()),G[H]=X),X}function d(R){let P=[],L=[],F=[];for(let H=0;H<e;H++)P[H]=0,L[H]=0,F[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:F,object:R,attributes:{},index:null}}function p(R,P,L,F){let H=r.attributes,U=P.attributes,D=0,z=L.getAttributes();for(let G in z)if(z[G].location>=0){let tt=H[G],gt=U[G];if(gt===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(gt=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(gt=R.instanceColor)),tt===void 0||tt.attribute!==gt||gt&&tt.data!==gt.data)return!0;D++}return r.attributesNum!==D||r.index!==F}function m(R,P,L,F){let H={},U=P.attributes,D=0,z=L.getAttributes();for(let G in z)if(z[G].location>=0){let tt=U[G];tt===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(tt=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(tt=R.instanceColor));let gt={};gt.attribute=tt,tt&&tt.data&&(gt.data=tt.data),H[G]=gt,D++}r.attributes=H,r.attributesNum=D,r.index=F}function x(){let R=r.newAttributes;for(let P=0,L=R.length;P<L;P++)R[P]=0}function f(R){g(R,0)}function g(R,P){let L=r.newAttributes,F=r.enabledAttributes,H=r.attributeDivisors;L[R]=1,F[R]===0&&(n.enableVertexAttribArray(R),F[R]=1),H[R]!==P&&(n.vertexAttribDivisor(R,P),H[R]=P)}function b(){let R=r.newAttributes,P=r.enabledAttributes;for(let L=0,F=P.length;L<F;L++)P[L]!==R[L]&&(n.disableVertexAttribArray(L),P[L]=0)}function y(R,P,L,F,H,U,D){D===!0?n.vertexAttribIPointer(R,P,L,H,U):n.vertexAttribPointer(R,P,L,F,H,U)}function v(R,P,L,F){x();let H=F.attributes,U=L.getAttributes(),D=P.defaultAttributeValues;for(let z in U){let G=U[z];if(G.location>=0){let X=H[z];if(X===void 0&&(z==="instanceMatrix"&&R.instanceMatrix&&(X=R.instanceMatrix),z==="instanceColor"&&R.instanceColor&&(X=R.instanceColor)),X!==void 0){let tt=X.normalized,gt=X.itemSize,Et=t.get(X);if(Et===void 0)continue;let Y=Et.buffer,_t=Et.type,At=Et.bytesPerElement,Nt=_t===n.INT||_t===n.UNSIGNED_INT||X.gpuType===Zl;if(X.isInterleavedBufferAttribute){let xt=X.data,Bt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,Ie=X.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let zt=0;zt<G.locationSize;zt++)g(G.location+zt,xt.meshPerAttribute);R.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let zt=0;zt<G.locationSize;zt++)f(G.location+zt);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let zt=0;zt<G.locationSize;zt++)y(G.location+zt,gt/G.locationSize,_t,tt,Bt*At,(Ie+gt/G.locationSize*zt)*At,Nt)}else{if(X.isInstancedBufferAttribute){for(let xt=0;xt<G.locationSize;xt++)g(G.location+xt,X.meshPerAttribute);R.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let xt=0;xt<G.locationSize;xt++)f(G.location+xt);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let xt=0;xt<G.locationSize;xt++)y(G.location+xt,gt/G.locationSize,_t,tt,gt*At,gt/G.locationSize*xt*At,Nt)}}else if(D!==void 0){let tt=D[z];if(tt!==void 0)switch(tt.length){case 2:n.vertexAttrib2fv(G.location,tt);break;case 3:n.vertexAttrib3fv(G.location,tt);break;case 4:n.vertexAttrib4fv(G.location,tt);break;default:n.vertexAttrib1fv(G.location,tt)}}}}b()}function w(){A();for(let R in i){let P=i[R];for(let L in P){let F=P[L];for(let H in F){let U=F[H];for(let D in U)h(U[D].object),delete U[D];delete F[H]}}delete i[R]}}function S(R){if(i[R.id]===void 0)return;let P=i[R.id];for(let L in P){let F=P[L];for(let H in F){let U=F[H];for(let D in U)h(U[D].object),delete U[D];delete F[H]}}delete i[R.id]}function _(R){for(let P in i){let L=i[P];for(let F in L){let H=L[F];if(H[R.id]===void 0)continue;let U=H[R.id];for(let D in U)h(U[D].object),delete U[D];delete H[R.id]}}}function M(R){for(let P in i){let L=i[P],F=R.isInstancedMesh===!0?R.id:0,H=L[F];if(H!==void 0){for(let U in H){let D=H[U];for(let z in D)h(D[z].object),delete D[z];delete H[U]}delete L[F],Object.keys(L).length===0&&delete i[P]}}}function A(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:f,disableUnusedAttributes:b}}function Lx(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Dx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==tn&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let M=_===Qi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==bi&&_!==_i&&!M&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Vt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:v,maxSamples:w,samples:S}}function Ux(n){let t=this,e=null,i=0,s=!1,r=!1,a=new qi,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let m=u.clippingPlanes,x=u.clipIntersection,f=u.clipShadows,g=n.get(u);if(!s||m===null||m.length===0||r&&!f)r?h(null):c();else{let b=r?0:i,y=b*4,v=g.clippingState||null;l.value=v,v=h(m,d,y,p);for(let w=0;w!==y;++w)v[w]=e[w];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,m){let x=u!==null?u.length:0,f=null;if(x!==0){if(f=l.value,m!==!0||f===null){let g=p+x*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(f===null||f.length<g)&&(f=new Float32Array(g));for(let y=0,v=p;y!==x;++y,v+=4)a.copy(u[y]).applyMatrix4(b,o),a.normal.toArray(f,v),f[v+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}var Gp=256,Nx=3,Bx=20,lm=256,cm=16,Fx=3,Ox=new B,kx=new Ft,kc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Ox}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(kx));let f=new Tr(i,s,h);return f.position.copy(o),f.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Gp,Dc(t))}_fromTexture(t,e){t.mapping===Hn||t.mapping===as?this._setSize(t.image.length===0?Gp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Oc(t,!1,!1),i=Math.log2(t)-Nx;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Oc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=zx(),this._integrationMaterial=Hx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/cm);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Fx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(lm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Gx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function zx(){return Lr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lm}u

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
	`)}function Hx(){return Lr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cm}},`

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
	`)}function Gx(){return Lr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Bx}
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
	`)}function Vx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Ga||p===Va)if(t.has(d)){let m=t.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let x=new to(m.height);return x.fromEquirectangularTexture(n,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,m=p===Ga||p===Va,x=p===Hn||p===as;if(m||x){let f=e.get(d),g=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new kc(n)),f=m?i.fromEquirectangular(d,f):i.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),f.texture;if(f!==void 0)return f.texture;{let b=d.image;return m&&b&&b.height>0||x&&b&&l(b)?(i===null&&(i=new kc(n)),f=m?i.fromEquirectangular(d):i.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),d.addEventListener("dispose",h),f.texture):null}}}return d}function o(d,p){return p===Ga?d.mapping=Hn:p===Va&&(d.mapping=as),d}function l(d){let p=0,m=6;for(let x=0;x<m;x++)d[x]!==void 0&&p++;return p===m}function c(d){let p=d.target;p.removeEventListener("dispose",c);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Wx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&un("WebGLRenderer: "+i+" extension not supported."),s}}}function qx(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let f in m.attributes)t.remove(m.attributes[f]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(m){let x=m.attributes;for(let f in x)t.update(x[f],n.ARRAY_BUFFER)}function u(m){let x=m.index,f=m.attributes.position,g=0;if(f===void 0)return;let b=x!==null?x.count:f.count-1,y=f.count>=65535?vr:xr,v=new y(Math.ceil(b/3)*6,1),w=v.array;if(x!==null){let _=x.array;g=x.version;for(let M=0,A=0;M<b;M+=3){let E=_[M+0],R=_[M+1],P=_[M+2];w[A++]=E,w[A++]=R,w[A++]=R,w[A++]=P,w[A++]=P,w[A++]=E}}else{g=f.version;for(let _=0,M=0;_<b;_+=3){let A=_+0,E=_+1,R=_+2;w[M++]=A,w[M++]=E,w[M++]=E,w[M++]=R,w[M++]=R,w[M++]=A}}v.version=g;let S=r.get(m);S&&t.remove(S),r.set(m,v)}function d(m){let x=r.get(m);if(x){let f=m.index;f!==null&&x.version<f.version&&u(m)}else u(m);return r.get(m)}function p(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function Xx(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,u*a,p),e.update(d,i,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let x=0;for(let f=0;f<p;f++)x+=d[f];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function $x(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Gt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Yx(n,t,e){let i=new WeakMap,s=new we;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let A=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],y=0;p===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let v=o.attributes.position.count*y,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*w*4*u),_=new ga(S,v,w,u);_.type=_i,_.needsUpdate=!0;let M=y*4;for(let E=0;E<u;E++){let R=f[E],P=g[E],L=b[E],F=v*w*4*E;for(let H=0;H<R.count;H++){let U=H*M;p===!0&&(s.fromBufferAttribute(R,H),S[F+U+0]=s.x,S[F+U+1]=s.y,S[F+U+2]=s.z,S[F+U+3]=0),m===!0&&(s.fromBufferAttribute(P,H),S[F+U+4]=s.x,S[F+U+5]=s.y,S[F+U+6]=s.z,S[F+U+7]=0),x===!0&&(s.fromBufferAttribute(L,H),S[F+U+8]=s.x,S[F+U+9]=s.y,S[F+U+10]=s.z,S[F+U+11]=L.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new st(v,w)},i.set(o,d),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function jx(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Zx={[vd]:"LINEAR_TONE_MAPPING",[yd]:"REINHARD_TONE_MAPPING",[bd]:"CINEON_TONE_MAPPING",[Md]:"ACES_FILMIC_TONE_MAPPING",[wd]:"AGX_TONE_MAPPING",[Ed]:"NEUTRAL_TONE_MAPPING",[Sd]:"CUSTOM_TONE_MAPPING"};function Jx(n,t,e,i,s,r){let a=new Ai(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ue;h.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new kt([0,2,0,0,2,0],2));let u=new Pl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ot(h,u),p=new Fa(-1,1,1,-1,0,1),m=null,x=null,f=!1,g,b=null,y=[],v=!1,w=performance.now();this.setSize=function(S,_){a.setSize(S,_),o!==null&&o.setSize(S,_),l!==null&&l.setSize(S,_);for(let M=0;M<y.length;M++){let A=y[M];A.setSize&&A.setSize(S,_)}},this.setEffects=function(S){y=S,v=y.length>0&&y[0].isRenderPass===!0;let _=a.width,M=a.height;y.length>0&&o===null&&(o=new Ai(_,M,{type:Qi,depthBuffer:!1,stencilBuffer:!1}),l=new Ai(_,M,{type:Qi,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&y.some(E=>E.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&c===null&&(c=new kn(_,M),r===!0&&(c.format=yn,c.type=Ds)),a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let E=0;E<y.length;E++){let R=y[E];R.setSize&&R.setSize(_,M),A&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(S,_){if(f||S.toneMapping===vn&&y.length===0)return!1;if(b=_,_!==null){let M=_.width,A=_.height;(a.width!==M||a.height!==A)&&this.setSize(M,A)}return v===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=vn,!0},this.hasRenderPass=function(){return v},this.end=function(S){S.toneMapping=g,f=!0;let _=performance.now(),M=(_-w)/1e3;w=_;let A=a,E=o;for(let R=0;R<y.length;R++){let P=y[R];P.enabled!==!1&&(P.render(S,E,A,M),P.needsSwap!==!1&&(A=E,E=E===o?l:o))}if(m!==S.outputColorSpace||x!==S.toneMapping){m=S.outputColorSpace,x=S.toneMapping,u.defines={},le.getTransfer(m)===xe&&(u.defines.SRGB_TRANSFER="");let R=Zx[x];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=A.texture,S.setRenderTarget(b),S.render(d,p),b=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var hm=new mi,dm=new kn(1,1),um=new Ma(1),fm=new ga,pm=new vl,mm=new ba,Vp=[],Wp=[],qp=new Float32Array(16),Xp=new Float32Array(9),$p=new Float32Array(4);function Dr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Vp[s];if(r===void 0&&(r=new Float32Array(s),Vp[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function zc(n,t){let e=Wp[t];e===void 0&&(e=new Int32Array(t),Wp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Kx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Qx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2fv(this.addr,t),Je(e,t)}}function tv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;n.uniform3fv(this.addr,t),Je(e,t)}}function ev(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4fv(this.addr,t),Je(e,t)}}function iv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;$p.set(i),n.uniformMatrix2fv(this.addr,!1,$p),Je(e,i)}}function nv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;Xp.set(i),n.uniformMatrix3fv(this.addr,!1,Xp),Je(e,i)}}function sv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;qp.set(i),n.uniformMatrix4fv(this.addr,!1,qp),Je(e,i)}}function rv(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function av(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2iv(this.addr,t),Je(e,t)}}function ov(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3iv(this.addr,t),Je(e,t)}}function lv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4iv(this.addr,t),Je(e,t)}}function cv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function hv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2uiv(this.addr,t),Je(e,t)}}function dv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3uiv(this.addr,t),Je(e,t)}}function uv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4uiv(this.addr,t),Je(e,t)}}function Hc(n){return n.version===0&&(n.compareFunction=Bd,n.needsUpdate=!0),n}function fv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Hc(dm):r=hm,e.setTexture2D(t||r,s)}function pv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||pm,s)}function mv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Hc(um):r=mm,e.setTextureCube(t||r,s)}function gv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||fm,s)}function _v(n){switch(n){case 5126:return Kx;case 35664:return Qx;case 35665:return tv;case 35666:return ev;case 35674:return iv;case 35675:return nv;case 35676:return sv;case 5124:case 35670:return rv;case 35667:case 35671:return av;case 35668:case 35672:return ov;case 35669:case 35673:return lv;case 5125:return cv;case 36294:return hv;case 36295:return dv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return fv;case 35679:case 36299:case 36307:return pv;case 35680:case 36300:case 36308:case 36293:return mv;case 36289:case 36303:case 36311:case 36292:return gv}}function xv(n,t){n.uniform1fv(this.addr,t)}function vv(n,t){let e=Dr(t,this.size,2);n.uniform2fv(this.addr,e)}function yv(n,t){let e=Dr(t,this.size,3);n.uniform3fv(this.addr,e)}function bv(n,t){let e=Dr(t,this.size,4);n.uniform4fv(this.addr,e)}function Mv(n,t){let e=Dr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Sv(n,t){let e=Dr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function wv(n,t){let e=Dr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Ev(n,t){n.uniform1iv(this.addr,t)}function Tv(n,t){n.uniform2iv(this.addr,t)}function Av(n,t){n.uniform3iv(this.addr,t)}function Cv(n,t){n.uniform4iv(this.addr,t)}function Rv(n,t){n.uniform1uiv(this.addr,t)}function Iv(n,t){n.uniform2uiv(this.addr,t)}function Pv(n,t){n.uniform3uiv(this.addr,t)}function Lv(n,t){n.uniform4uiv(this.addr,t)}function Dv(n,t,e){let i=this.cache,s=t.length,r=zc(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Hc(dm):a=hm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Uv(n,t,e){let i=this.cache,s=t.length,r=zc(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||pm,r[a])}function Nv(n,t,e){let i=this.cache,s=t.length,r=zc(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Hc(um):a=mm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Bv(n,t,e){let i=this.cache,s=t.length,r=zc(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||fm,r[a])}function Fv(n){switch(n){case 5126:return xv;case 35664:return vv;case 35665:return yv;case 35666:return bv;case 35674:return Mv;case 35675:return Sv;case 35676:return wv;case 5124:case 35670:return Ev;case 35667:case 35671:return Tv;case 35668:case 35672:return Av;case 35669:case 35673:return Cv;case 5125:return Rv;case 36294:return Iv;case 36295:return Pv;case 36296:return Lv;case 35678:case 36198:case 36298:case 36306:case 35682:return Dv;case 35679:case 36299:case 36307:return Uv;case 35680:case 36300:case 36308:case 36293:return Nv;case 36289:case 36303:case 36311:case 36292:return Bv}}var Kd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=_v(e.type)}},Qd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fv(e.type)}},tu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},jd=/(\w+)(\])?(\[|\.)?/g;function Yp(n,t){n.seq.push(t),n.map[t.id]=t}function Ov(n,t,e){let i=n.name,s=i.length;for(jd.lastIndex=0;;){let r=jd.exec(i),a=jd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Yp(e,c===void 0?new Kd(o,n,t):new Qd(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new tu(o),Yp(e,u)),e=u}}}var Ir=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Ov(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function jp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var kv=37297,zv=0;function Hv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Zp=new $t;function Gv(n){le._getMatrix(Zp,le.workingColorSpace,n);let t=`mat3( ${Zp.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(n)){case fa:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Jp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Hv(n.getShaderSource(t),o)}else return r}function Vv(n,t){let e=Gv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Wv={[vd]:"Linear",[yd]:"Reinhard",[bd]:"Cineon",[Md]:"ACESFilmic",[wd]:"AgX",[Ed]:"Neutral",[Sd]:"Custom"};function qv(n,t){let e=Wv[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Bc=new B;function Xv(){le.getLuminanceCoefficients(Bc);let n=Bc.x.toFixed(4),t=Bc.y.toFixed(4),e=Bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $v(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qa).join(`
`)}function Yv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function jv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Qa(n){return n!==""}function Kp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Qp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Zv=/^[ \t]*#include +<([\w\d./]+)>/gm;function eu(n){return n.replace(Zv,Jv)}function Jv(n,t){let e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return eu(e)}var Kv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tm(n){return n.replace(Kv,Qv)}function Qv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function em(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var ty={[za]:"SHADOWMAP_TYPE_PCF",[Ar]:"SHADOWMAP_TYPE_VSM"};function ey(n){return ty[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var iy={[as]:"ENVMAP_MODE_REFRACTION"};function ny(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":iy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sy={[Yl]:"ENVMAP_BLENDING_MULTIPLY",[fp]:"ENVMAP_BLENDING_MIX",[pp]:"ENVMAP_BLENDING_ADD"};function ry(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":sy[n.combine]||"ENVMAP_BLENDING_NONE"}function ay(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=ey(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ny(e),u=ry(e),d=$v(e),p=Yv(r),m=s.createProgram(),x,f,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Qa).join(`
`),x.length>0&&(x+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Qa).join(`
`),f.length>0&&(f+=`
`)):(x=[em(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qa).join(`
`),f=[em(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vn?"#define TONE_MAPPING":"",e.toneMapping!==vn?Jt.tonemapping_pars_fragment:"",e.toneMapping!==vn?qv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Vv("linearToOutputTexel",e.outputColorSpace),Xv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qa).join(`
`)),a=eu(a),a=Kp(a,e),a=Qp(a,e),o=eu(o),o=Kp(o,e),o=Qp(o,e),a=tm(a),o=tm(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",e.glslVersion===Od?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Od?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=g+x+a,y=g+f+o,v=jp(s,s.VERTEX_SHADER,b),w=jp(s,s.FRAGMENT_SHADER,y);s.attachShader(m,v),s.attachShader(m,w),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(E){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(m)||"",P=s.getShaderInfoLog(v)||"",L=s.getShaderInfoLog(w)||"",F=R.trim(),H=P.trim(),U=L.trim(),D=!0,z=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,v,w);else{let G=Jp(s,v,"vertex"),X=Jp(s,w,"fragment");Gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+F+`
`+G+`
`+X)}else F!==""?Vt("WebGLProgram: Program Info Log:",F):(H===""||U==="")&&(z=!1);z&&(E.diagnostics={runnable:D,programLog:F,vertexShader:{log:H,prefix:x},fragmentShader:{log:U,prefix:f}})}s.deleteShader(v),s.deleteShader(w),_=new Ir(s,m),M=jv(s,m)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(m,kv)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=w,this}var oy=0,iu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new nu(t),e.set(t,i)),i}},nu=class{constructor(t){this.id=oy++,this.code=t,this.usedTimes=0}};function ly(n){return n===os||n===Ya||n===ja}function cy(n,t,e,i,s,r){let a=new _a,o=new iu,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,M,A,E,R,P){let L=E.fog,F=R.geometry,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,D=t.get(_.envMap||H,U),z=d[_.type],G=i.precision;_.precision!==null&&(G=i.getMaxPrecision(_.precision),G!==_.precision&&Vt("WebGLProgram.getParameters:",_.precision,"not supported, using",G,"instead."));let X=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,tt=X!==void 0?X.length:0,gt=0;F.morphAttributes.position!==void 0&&(gt=1),F.morphAttributes.normal!==void 0&&(gt=2),F.morphAttributes.color!==void 0&&(gt=3);let Et,Y,_t,At;if(z){let yt=Mn[z];Et=yt.vertexShader,Y=yt.fragmentShader}else{Et=_.vertexShader,Y=_.fragmentShader;let yt=o.getVertexShaderStage(_),Zt=o.getFragmentShaderStage(_);o.update(_,yt,Zt),_t=yt.id,At=Zt.id}let Nt=n.getRenderTarget(),xt=n.state.buffers.depth.getReversed(),Bt=R.isInstancedMesh===!0,Ie=R.isBatchedMesh===!0,zt=!!_.map,Kt=!!_.matcap,he=!!D,Q=he&&D.isPMREMTexture===!0,ct=!!_.aoMap,at=!!_.lightMap,Tt=!!_.bumpMap&&_.wireframe===!1,pt=!!_.normalMap,Yt=!!_.displacementMap,Dt=!!_.emissiveMap,ee=!!_.metalnessMap,ae=!!_.roughnessMap,me=_.anisotropy>0,k=_.clearcoat>0,Ve=_.diffuseRoughness>0,ie=_.dispersion>0,ve=_.retroreflectivity>0,ot=_.iridescence>0,Oe=_.sheen>0,Ht=_.transmission>0,Xt=me&&!!_.anisotropyMap,I=k&&!!_.clearcoatMap,T=k&&!!_.clearcoatNormalMap,V=k&&!!_.clearcoatRoughnessMap,et=Ve&&!!_.diffuseRoughnessMap,K=ot&&!!_.iridescenceMap,lt=ot&&!!_.iridescenceThicknessMap,dt=Oe&&!!_.sheenColorMap,Z=Oe&&!!_.sheenRoughnessMap,J=!!_.specularMap,ht=!!_.specularColorMap,Ct=!!_.specularIntensityMap,N=Ht&&!!_.transmissionMap,j=Ht&&!!_.thicknessMap,it=!!_.gradientMap,rt=!!_.alphaMap,mt=_.alphaTest>0,vt=!!_.alphaHash,Wt=!!_.extensions,nt=vn;_.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(nt=n.toneMapping);let jt=Q?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Lt={shaderID:z,shaderType:_.type,shaderName:_.name,vertexShader:Et,fragmentShader:Y,defines:_.defines,customVertexShaderID:_t,customFragmentShaderID:At,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:G,batching:Ie,batchingColor:Ie&&R._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&R.instanceColor!==null,instancingMorph:Bt&&R.morphTexture!==null,outputColorSpace:Nt===null?n.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:zt,matcap:Kt,envMap:he,envMapMode:he&&D.mapping,envMapPMREM:Q,envMapMaxLod:Q?jt.length-1:null,envMapSize:Q?jt[0].width:null,aoMap:ct,lightMap:at,bumpMap:Tt,normalMap:pt,displacementMap:Yt,emissiveMap:Dt,normalMapObjectSpace:pt&&_.normalMapType===_p,normalMapTangentSpace:pt&&_.normalMapType===Za,packedNormalMap:pt&&_.normalMapType===Za&&ly(_.normalMap.format),metalnessMap:ee,roughnessMap:ae,anisotropy:me,anisotropyMap:Xt,clearcoat:k,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:V,diffuseRoughness:Ve,diffuseRoughnessMap:et,dispersion:ie,retroreflection:ve,iridescence:ot,iridescenceMap:K,iridescenceThicknessMap:lt,sheen:Oe,sheenColorMap:dt,sheenRoughnessMap:Z,specularMap:J,specularColorMap:ht,specularIntensityMap:Ct,transmission:Ht,transmissionMap:N,thicknessMap:j,gradientMap:it,opaque:_.transparent===!1&&_.blending===Cr&&_.alphaToCoverage===!1,alphaMap:rt,alphaTest:mt,alphaHash:vt,combine:_.combine,mapUv:zt&&p(_.map.channel),aoMapUv:ct&&p(_.aoMap.channel),lightMapUv:at&&p(_.lightMap.channel),bumpMapUv:Tt&&p(_.bumpMap.channel),normalMapUv:pt&&p(_.normalMap.channel),displacementMapUv:Yt&&p(_.displacementMap.channel),emissiveMapUv:Dt&&p(_.emissiveMap.channel),metalnessMapUv:ee&&p(_.metalnessMap.channel),roughnessMapUv:ae&&p(_.roughnessMap.channel),anisotropyMapUv:Xt&&p(_.anisotropyMap.channel),clearcoatMapUv:I&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:K&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:Z&&p(_.sheenRoughnessMap.channel),specularMapUv:J&&p(_.specularMap.channel),specularColorMapUv:ht&&p(_.specularColorMap.channel),specularIntensityMapUv:Ct&&p(_.specularIntensityMap.channel),transmissionMapUv:N&&p(_.transmissionMap.channel),thicknessMapUv:j&&p(_.thicknessMap.channel),alphaMapUv:rt&&p(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(pt||me),vertexNormals:!!F.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!F.attributes.uv&&(zt||rt),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||F.attributes.normal===void 0&&pt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:gt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(yt=>yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:nt,decodeVideoTexture:zt&&_.map.isVideoTexture===!0&&le.getTransfer(_.map.colorSpace)===xe,decodeVideoTextureEmissive:Dt&&_.emissiveMap.isVideoTexture===!0&&le.getTransfer(_.emissiveMap.colorSpace)===xe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ge,flipSided:_.side===ni,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Wt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&_.extensions.multiDraw===!0||Ie)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function x(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let A in _.defines)M.push(A),M.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(f(M,_),g(M,_)),M.push(_.customProgramCacheKey),M.join()}function f(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function g(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function b(_){let M=d[_.type],A;if(M){let E=Mn[M];A=Bp.clone(E.uniforms)}else A=_.uniforms;return A}function y(_,M){let A=h.get(M);return A!==void 0?++A.usedTimes:(A=new ay(n,M,_,s),c.push(A),h.set(M,A)),A}function v(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:b,acquireProgram:y,releaseProgram:v,releaseShaderCache:w,programs:c,dispose:S}}function hy(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function dy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function im(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function nm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,m,x,f,g){let b=n[t];return b===void 0?(b={id:d.id,object:d,geometry:p,material:m,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:f,group:g},n[t]=b):(b.id=d.id,b.object=d,b.geometry=p,b.material=m,b.materialVariant=a(d),b.groupOrder=x,b.renderOrder=d.renderOrder,b.z=f,b.group=g),t++,b}function l(d,p,m,x,f,g,b){b.reversedDepth===!0&&(f=-f);let y=o(d,p,m,x,f,g);m.transmission>0?i.push(y):m.transparent===!0?s.push(y):e.push(y)}function c(d,p,m,x,f,g){let b=o(d,p,m,x,f,g);m.transmission>0?i.unshift(b):m.transparent===!0?s.unshift(b):e.unshift(b)}function h(d,p){e.length>1&&e.sort(d||dy),i.length>1&&i.sort(p||im),s.length>1&&s.sort(p||im)}function u(){for(let d=t,p=n.length;d<p;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function uy(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new nm,n.set(i,[a])):s>=r.length?(a=new nm,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function fy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new Ft};break;case"SpotLight":e={position:new B,direction:new B,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function py(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var my=0;function gy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function _y(n){let t=new fy,e=py(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new ce,a=new ce;function o(c){let h=0,u=0,d=0,p=0,m=0,x=0,f=0,g=0,b=0,y=0,v=0,w=0,S=0,_=0,M=0,A=0;c.sort(gy);for(let R=0,P=c.length;R<P;R++){let L=c[R],F=L.color,H=L.intensity,U=L.distance,D=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===os?D=L.shadow.map.texture:D=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=F.r*H,u+=F.g*H,d+=F.b*H;else if(L.isSunLight){let z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let G=L.shadow,X=e.get(L);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[m]=X,i.sunShadowMap[m]=D;let tt=G.getViewportCount();for(let gt=0;gt<tt;gt++)i.sunShadowMatrix[x+gt]=G.getMatrix(gt),i.sunShadowCascade[x+gt]=G._cascadeData[gt];x+=tt,m++}i.sun[p]=z,p++}else if(L.isDirectionalLight){let z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let G=L.shadow,X=e.get(L);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,i.directionalShadow[f]=X,i.directionalShadowMap[f]=D,i.directionalShadowMatrix[f]=L.shadow.matrix,w++}i.directional[f]=z,f++}else if(L.isSpotLight){let z=t.get(L);z.position.setFromMatrixPosition(L.matrixWorld),z.color.copy(F).multiplyScalar(H),z.distance=U,z.coneCos=Math.cos(L.angle),z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),z.decay=L.decay,i.spot[b]=z;let G=L.shadow;if(L.map&&(i.spotLightMap[M]=L.map,M++,G.updateMatrices(L),L.castShadow&&A++),i.spotLightMatrix[b]=G.matrix,L.castShadow){let X=e.get(L);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,i.spotShadow[b]=X,i.spotShadowMap[b]=D,_++}b++}else if(L.isRectAreaLight){let z=t.get(L);z.color.copy(F).multiplyScalar(H),z.halfWidth.set(L.width*.5,0,0),z.halfHeight.set(0,L.height*.5,0),i.rectArea[y]=z,y++}else if(L.isPointLight){let z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),z.distance=L.distance,z.decay=L.decay,L.castShadow){let G=L.shadow,X=e.get(L);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,X.shadowCameraNear=G.camera.near,X.shadowCameraFar=G.camera.far,i.pointShadow[g]=X,i.pointShadowMap[g]=D,i.pointShadowMatrix[g]=L.shadow.matrix,S++}i.point[g]=z,g++}else if(L.isHemisphereLight){let z=t.get(L);z.skyColor.copy(L.color).multiplyScalar(H),z.groundColor.copy(L.groundColor).multiplyScalar(H),i.hemi[v]=z,v++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let E=i.hash;(E.sunLength!==p||E.directionalLength!==f||E.pointLength!==g||E.spotLength!==b||E.rectAreaLength!==y||E.hemiLength!==v||E.numSunShadows!==m||E.numDirectionalShadows!==w||E.numPointShadows!==S||E.numSpotShadows!==_||E.numSpotMaps!==M)&&(i.sun.length=p,i.directional.length=f,i.spot.length=b,i.rectArea.length=y,i.point.length=g,i.hemi.length=v,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+M-A,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=A,E.sunLength=p,E.directionalLength=f,E.pointLength=g,E.spotLength=b,E.rectAreaLength=y,E.hemiLength=v,E.numSunShadows=m,E.numDirectionalShadows=w,E.numPointShadows=S,E.numSpotShadows=_,E.numSpotMaps=M,i.version=my++)}function l(c,h){let u=0,d=0,p=0,m=0,x=0,f=0,g=h.matrixWorldInverse;for(let b=0,y=c.length;b<y;b++){let v=c[b];if(v.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(g),u++}else if(v.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),d++}else if(v.isSpotLight){let w=i.spot[m];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),m++}else if(v.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let w=i.point[p];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),p++}else if(v.isHemisphereLight){let w=i.hemi[f];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(g),f++}}}return{setup:o,setupView:l,state:i}}function sm(n){let t=new _y(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function xy(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new sm(n),t.set(s,[o])):r>=a.length?(o=new sm(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var vy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yy=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,by=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],My=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],rm=new ce,Ka=new B,Zd=new B;function Sy(n,t,e){let i=new ts,s=new st,r=new st,a=new we,o=new Ll,l=new Dl,c={},h=e.maxTextureSize,u={[rs]:ni,[ni]:rs,[Ge]:Ge},d=new yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:vy,fragmentShader:yy}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new ue;m.setAttribute("position",new Se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ot(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=za;let g=this.type;this.render=function(S,_,M){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||S.length===0)return;this.type===$l&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=za);let A=n.getRenderTarget(),E=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Is),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let L=g!==this.type;L&&_.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(H=>H.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,H=S.length;F<H;F++){let U=S[F],D=U.shadow;if(D===void 0){Vt("WebGLShadowMap:",U,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let z=D.getFrameExtents();s.multiply(z),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,D.mapSize.y=r.y));let G=n.state.buffers.depth.getReversed();if(D.camera._reversedDepth=G,D.map===null||L===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Ar){if(U.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Ai(s.x,s.y,{format:os,type:Qi,minFilter:pi,magFilter:pi,generateMipmaps:!1}),D.map.texture.name=U.name+".shadowMap",D.map.depthTexture=new kn(s.x,s.y,_i),D.map.depthTexture.name=U.name+".shadowMapDepth",D.map.depthTexture.format=fn,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Be,D.map.depthTexture.magFilter=Be}else U.isPointLight?(D.map=new to(s.x),D.map.depthTexture=new Ma(s.x,Ki)):(D.map=new Ai(s.x,s.y),D.map.depthTexture=new kn(s.x,s.y,Ki)),D.map.depthTexture.name=U.name+".shadowMap",D.map.depthTexture.format=fn,this.type===za?(D.map.depthTexture.compareFunction=G?Nd:Ud,D.map.depthTexture.minFilter=pi,D.map.depthTexture.magFilter=pi):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Be,D.map.depthTexture.magFilter=Be);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let X=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();U.isPointLight!==!0&&D.updateMatrices(U,M);let tt=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:M.layers;for(let gt=0;gt<X;gt++){let Et=D.getCamera(gt);if(U.isPointLight){let Y=D.camera,_t=D.matrix,At=U.distance||Y.far;At!==Y.far&&(Y.far=At,Y.updateProjectionMatrix()),Ka.setFromMatrixPosition(U.matrixWorld),Y.position.copy(Ka),Zd.copy(Y.position),Zd.add(by[gt]),Y.up.copy(My[gt]),Y.lookAt(Zd),Y.updateMatrixWorld(),_t.makeTranslation(-Ka.x,-Ka.y,-Ka.z),rm.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),D._frustum.setFromProjectionMatrix(rm,Y.coordinateSystem,Y.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)n.setRenderTarget(D.map,gt),n.clear();else{gt===0&&(n.setRenderTarget(D.map),n.clear());let Y=D.getViewport(gt);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),P.viewport(a)}i=D.getFrustum(gt),v(_,M,Et,U,tt,this.type)}D.isPointLightShadow!==!0&&this.type===Ar&&b(D,M),D.needsUpdate=!1}g=this.type,f.needsUpdate=!1,n.setRenderTarget(A,E,R)};function b(S,_){let M=t.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new Ai(s.x,s.y,{format:os,type:Qi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(_,null,M,d,x,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(_,null,M,p,x,null)}function y(S,_,M,A){let E=null,R=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)E=R;else if(E=M.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let P=E.uuid,L=_.uuid,F=c[P];F===void 0&&(F={},c[P]=F);let H=F[L];H===void 0&&(H=E.clone(),F[L]=H,_.addEventListener("dispose",w)),E=H}if(E.visible=_.visible,E.wireframe=_.wireframe,A===Ar?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:u[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,M.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let P=n.properties.get(E);P.light=M}return E}function v(S,_,M,A,E,R){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===Ar)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let F=t.update(S),H=S.material;if(Array.isArray(H)){let U=F.groups;for(let D=0,z=U.length;D<z;D++){let G=U[D],X=H[G.materialIndex];if(X&&X.visible){let tt=y(S,X,A,R);S.onBeforeShadow(n,S,_,M,F,tt,G),n.renderBufferDirect(M,null,F,tt,S,G),S.onAfterShadow(n,S,_,M,F,tt,G)}}}else if(H.visible){let U=y(S,H,A,R);S.onBeforeShadow(n,S,_,M,F,U,null),n.renderBufferDirect(M,null,F,U,S,null),S.onAfterShadow(n,S,_,M,F,U,null)}}let L=S.children;for(let F=0,H=L.length;F<H;F++)v(L[F],_,M,A,E,R)}function w(S){S.target.removeEventListener("dispose",w);for(let M in c){let A=c[M],E=S.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}function wy(n,t){function e(){let N=!1,j=new we,it=null,rt=new we(0,0,0,0);return{setMask:function(mt){it!==mt&&!N&&(n.colorMask(mt,mt,mt,mt),it=mt)},setLocked:function(mt){N=mt},setClear:function(mt,vt,Wt,nt,jt){jt===!0&&(mt*=nt,vt*=nt,Wt*=nt),j.set(mt,vt,Wt,nt),rt.equals(j)===!1&&(n.clearColor(mt,vt,Wt,nt),rt.copy(j))},reset:function(){N=!1,it=null,rt.set(-1,0,0,0)}}}function i(){let N=!1,j=!1,it=null,rt=null,mt=null;return{setReversed:function(vt){if(j!==vt){let Wt=t.get("EXT_clip_control");vt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),j=vt;let nt=mt;mt=null,this.setClear(nt)}},getReversed:function(){return j},setTest:function(vt){vt?xt(n.DEPTH_TEST):Bt(n.DEPTH_TEST)},setMask:function(vt){it!==vt&&!N&&(n.depthMask(vt),it=vt)},setFunc:function(vt){if(j&&(vt=Ap[vt]),rt!==vt){switch(vt){case ol:n.depthFunc(n.NEVER);break;case ll:n.depthFunc(n.ALWAYS);break;case cl:n.depthFunc(n.LESS);break;case ur:n.depthFunc(n.LEQUAL);break;case hl:n.depthFunc(n.EQUAL);break;case dl:n.depthFunc(n.GEQUAL);break;case ul:n.depthFunc(n.GREATER);break;case fl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}rt=vt}},setLocked:function(vt){N=vt},setClear:function(vt){mt!==vt&&(mt=vt,j&&(vt=1-vt),n.clearDepth(vt))},reset:function(){N=!1,it=null,rt=null,mt=null,j=!1}}}function s(){let N=!1,j=null,it=null,rt=null,mt=null,vt=null,Wt=null,nt=null,jt=null;return{setTest:function(Lt){N||(Lt?xt(n.STENCIL_TEST):Bt(n.STENCIL_TEST))},setMask:function(Lt){j!==Lt&&!N&&(n.stencilMask(Lt),j=Lt)},setFunc:function(Lt,yt,Zt){(it!==Lt||rt!==yt||mt!==Zt)&&(n.stencilFunc(Lt,yt,Zt),it=Lt,rt=yt,mt=Zt)},setOp:function(Lt,yt,Zt){(vt!==Lt||Wt!==yt||nt!==Zt)&&(n.stencilOp(Lt,yt,Zt),vt=Lt,Wt=yt,nt=Zt)},setLocked:function(Lt){N=Lt},setClear:function(Lt){jt!==Lt&&(n.clearStencil(Lt),jt=Lt)},reset:function(){N=!1,j=null,it=null,rt=null,mt=null,vt=null,Wt=null,nt=null,jt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},p=new WeakMap,m=[],x=null,f=!1,g=null,b=null,y=null,v=null,w=null,S=null,_=null,M=new Ft(0,0,0),A=0,E=!1,R=null,P=null,L=null,F=null,H=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,z=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(G)[1]),D=z>=1):G.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),D=z>=2);let X=null,tt={},gt=n.getParameter(n.SCISSOR_BOX),Et=n.getParameter(n.VIEWPORT),Y=new we().fromArray(gt),_t=new we().fromArray(Et);function At(N,j,it,rt){let mt=new Uint8Array(4),vt=n.createTexture();n.bindTexture(N,vt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Wt=0;Wt<it;Wt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,rt,0,n.RGBA,n.UNSIGNED_BYTE,mt):n.texImage2D(j+Wt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,mt);return vt}let Nt={};Nt[n.TEXTURE_2D]=At(n.TEXTURE_2D,n.TEXTURE_2D,1),Nt[n.TEXTURE_CUBE_MAP]=At(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[n.TEXTURE_2D_ARRAY]=At(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Nt[n.TEXTURE_3D]=At(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(n.DEPTH_TEST),a.setFunc(ur),pt(!1),Yt(pd),xt(n.CULL_FACE),at(Is);function xt(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function Bt(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Ie(N,j){return N===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===j&&d[n.READ_FRAMEBUFFER]===j?!1:(n.bindFramebuffer(n.FRAMEBUFFER,j),d[n.DRAW_FRAMEBUFFER]=j,d[n.READ_FRAMEBUFFER]=j,!0):d[N]===j?!1:(n.bindFramebuffer(N,j),d[N]=j,!0)}function zt(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),d[N]||null}function Kt(N,j){let it=m,rt=!1;if(N){it=p.get(j),it===void 0&&(it=[],p.set(j,it));let mt=N.textures;if(it.length!==mt.length||it[0]!==n.COLOR_ATTACHMENT0){for(let vt=0,Wt=mt.length;vt<Wt;vt++)it[vt]=n.COLOR_ATTACHMENT0+vt;it.length=mt.length,rt=!0}}else it[0]!==n.BACK&&(it[0]=n.BACK,rt=!0);rt&&n.drawBuffers(it)}function he(N){return x!==N?(n.useProgram(N),x=N,!0):!1}let Q={[Ps]:n.FUNC_ADD,[Zf]:n.FUNC_SUBTRACT,[Jf]:n.FUNC_REVERSE_SUBTRACT};Q[Kf]=n.MIN,Q[Qf]=n.MAX;let ct={[tp]:n.ZERO,[ep]:n.ONE,[ip]:n.SRC_COLOR,[_d]:n.SRC_ALPHA,[lp]:n.SRC_ALPHA_SATURATE,[ap]:n.DST_COLOR,[sp]:n.DST_ALPHA,[np]:n.ONE_MINUS_SRC_COLOR,[xd]:n.ONE_MINUS_SRC_ALPHA,[op]:n.ONE_MINUS_DST_COLOR,[rp]:n.ONE_MINUS_DST_ALPHA,[cp]:n.CONSTANT_COLOR,[hp]:n.ONE_MINUS_CONSTANT_COLOR,[dp]:n.CONSTANT_ALPHA,[up]:n.ONE_MINUS_CONSTANT_ALPHA};function at(N,j,it,rt,mt,vt,Wt,nt,jt,Lt){if(N===Is){f===!0&&(Bt(n.BLEND),f=!1);return}if(f===!1&&(xt(n.BLEND),f=!0),N!==jf){if(N!==g||Lt!==E){if((b!==Ps||w!==Ps)&&(n.blendEquation(n.FUNC_ADD),b=Ps,w=Ps),Lt)switch(N){case Cr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ha:n.blendFunc(n.ONE,n.ONE);break;case md:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case gd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Gt("WebGLState: Invalid blending: ",N);break}else switch(N){case Cr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ha:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case md:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gd:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",N);break}y=null,v=null,S=null,_=null,M.set(0,0,0),A=0,g=N,E=Lt}return}mt=mt||j,vt=vt||it,Wt=Wt||rt,(j!==b||mt!==w)&&(n.blendEquationSeparate(Q[j],Q[mt]),b=j,w=mt),(it!==y||rt!==v||vt!==S||Wt!==_)&&(n.blendFuncSeparate(ct[it],ct[rt],ct[vt],ct[Wt]),y=it,v=rt,S=vt,_=Wt),(nt.equals(M)===!1||jt!==A)&&(n.blendColor(nt.r,nt.g,nt.b,jt),M.copy(nt),A=jt),g=N,E=!1}function Tt(N,j){N.side===Ge?Bt(n.CULL_FACE):xt(n.CULL_FACE);let it=N.side===ni;j&&(it=!it),pt(it),N.blending===Cr&&N.transparent===!1?at(Is):at(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let rt=N.stencilWrite;o.setTest(rt),rt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ee(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?xt(n.SAMPLE_ALPHA_TO_COVERAGE):Bt(n.SAMPLE_ALPHA_TO_COVERAGE)}function pt(N){R!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),R=N)}function Yt(N){N!==$f?(xt(n.CULL_FACE),N!==P&&(N===pd?n.cullFace(n.BACK):N===Yf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Bt(n.CULL_FACE),P=N}function Dt(N){N!==L&&(D&&n.lineWidth(N),L=N)}function ee(N,j,it){N?(xt(n.POLYGON_OFFSET_FILL),(F!==j||H!==it)&&(F=j,H=it,a.getReversed()&&(j=-j,it=-it),n.polygonOffset(j,it))):Bt(n.POLYGON_OFFSET_FILL)}function ae(N){N?xt(n.SCISSOR_TEST):Bt(n.SCISSOR_TEST)}function me(N){N===void 0&&(N=n.TEXTURE0+U-1),X!==N&&(n.activeTexture(N),X=N)}function k(N,j,it){it===void 0&&(X===null?it=n.TEXTURE0+U-1:it=X);let rt=tt[it];rt===void 0&&(rt={type:void 0,texture:void 0},tt[it]=rt),(rt.type!==N||rt.texture!==j)&&(X!==it&&(n.activeTexture(it),X=it),n.bindTexture(N,j||Nt[N]),rt.type=N,rt.texture=j)}function Ve(){let N=tt[X];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ie(){try{n.compressedTexImage2D(...arguments)}catch(N){Gt("WebGLState:",N)}}function ve(){try{n.compressedTexImage3D(...arguments)}catch(N){Gt("WebGLState:",N)}}function ot(){try{n.texSubImage2D(...arguments)}catch(N){Gt("WebGLState:",N)}}function Oe(){try{n.texSubImage3D(...arguments)}catch(N){Gt("WebGLState:",N)}}function Ht(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Gt("WebGLState:",N)}}function Xt(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Gt("WebGLState:",N)}}function I(){try{n.texStorage2D(...arguments)}catch(N){Gt("WebGLState:",N)}}function T(){try{n.texStorage3D(...arguments)}catch(N){Gt("WebGLState:",N)}}function V(){try{n.texImage2D(...arguments)}catch(N){Gt("WebGLState:",N)}}function et(){try{n.texImage3D(...arguments)}catch(N){Gt("WebGLState:",N)}}function K(N){return u[N]!==void 0?u[N]:n.getParameter(N)}function lt(N,j){u[N]!==j&&(n.pixelStorei(N,j),u[N]=j)}function dt(N){Y.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Y.copy(N))}function Z(N){_t.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),_t.copy(N))}function J(N,j){let it=c.get(j);it===void 0&&(it=new WeakMap,c.set(j,it));let rt=it.get(N);rt===void 0&&(rt=n.getUniformBlockIndex(j,N.name),n.uniformBlockBinding(j,rt,rt),it.set(N,rt))}function ht(N,j,it){let mt=c.get(j).get(N);l[mt]!==it&&(n.bindBufferBase(n.UNIFORM_BUFFER,mt,it),l[mt]=it)}function Ct(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},X=null,tt={},d={},l={},p=new WeakMap,m=[],x=null,f=!1,g=null,b=null,y=null,v=null,w=null,S=null,_=null,M=new Ft(0,0,0),A=0,E=!1,R=null,P=null,L=null,F=null,H=null,Y.set(0,0,n.canvas.width,n.canvas.height),_t.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:Bt,bindFramebuffer:Ie,getBoundFramebuffer:zt,drawBuffers:Kt,useProgram:he,setBlending:at,setMaterial:Tt,setFlipSided:pt,setCullFace:Yt,setLineWidth:Dt,setPolygonOffset:ee,setScissorTest:ae,activeTexture:me,bindTexture:k,unbindTexture:Ve,compressedTexImage2D:ie,compressedTexImage3D:ve,texImage2D:V,texImage3D:et,pixelStorei:lt,getParameter:K,updateUBOMapping:J,uniformBlockBinding:ht,texStorage2D:I,texStorage3D:T,texSubImage2D:ot,texSubImage3D:Oe,compressedTexSubImage2D:Ht,compressedTexSubImage3D:Xt,scissor:dt,viewport:Z,reset:Ct}}function Ey(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,h=new WeakMap,u=new Set,d,p=new WeakMap,m=new Set,x=new FinalizationRegistry(I=>m.delete(I)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return f?new OffscreenCanvas(I,T):pa("canvas")}function b(I,T,V){let et=1,K=Xt(I);if((K.width>V||K.height>V)&&(et=V/Math.max(K.width,K.height)),et<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let lt=Math.floor(et*K.width),dt=Math.floor(et*K.height);d===void 0&&(d=g(lt,dt));let Z=T?g(lt,dt):d;return Z.width=lt,Z.height=dt,Z.getContext("2d").drawImage(I,0,0,lt,dt),Vt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+lt+"x"+dt+")."),Z}else return"data"in I&&Vt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),I;return I}function y(I){return I.type===_i&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function v(I){n.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(I,T,V,et,K,lt=!1){if(I!==null){if(n[I]!==void 0)return n[I];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let dt;et&&(dt=t.get("EXT_texture_norm16"),dt||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=T;if(T===n.RED&&(V===n.FLOAT&&(Z=n.R32F),V===n.HALF_FLOAT&&(Z=n.R16F),V===n.UNSIGNED_BYTE&&(Z=n.R8),V===n.UNSIGNED_SHORT&&dt&&(Z=dt.R16_EXT),V===n.SHORT&&dt&&(Z=dt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.R8UI),V===n.UNSIGNED_SHORT&&(Z=n.R16UI),V===n.UNSIGNED_INT&&(Z=n.R32UI),V===n.BYTE&&(Z=n.R8I),V===n.SHORT&&(Z=n.R16I),V===n.INT&&(Z=n.R32I)),T===n.RG&&(V===n.FLOAT&&(Z=n.RG32F),V===n.HALF_FLOAT&&(Z=n.RG16F),V===n.UNSIGNED_BYTE&&(Z=n.RG8),V===n.UNSIGNED_SHORT&&dt&&(Z=dt.RG16_EXT),V===n.SHORT&&dt&&(Z=dt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RG8UI),V===n.UNSIGNED_SHORT&&(Z=n.RG16UI),V===n.UNSIGNED_INT&&(Z=n.RG32UI),V===n.BYTE&&(Z=n.RG8I),V===n.SHORT&&(Z=n.RG16I),V===n.INT&&(Z=n.RG32I)),T===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),V===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),V===n.UNSIGNED_INT&&(Z=n.RGB32UI),V===n.BYTE&&(Z=n.RGB8I),V===n.SHORT&&(Z=n.RGB16I),V===n.INT&&(Z=n.RGB32I)),T===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),V===n.UNSIGNED_INT&&(Z=n.RGBA32UI),V===n.BYTE&&(Z=n.RGBA8I),V===n.SHORT&&(Z=n.RGBA16I),V===n.INT&&(Z=n.RGBA32I)),T===n.RGB&&(V===n.UNSIGNED_SHORT&&dt&&(Z=dt.RGB16_EXT),V===n.SHORT&&dt&&(Z=dt.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),T===n.RGBA){let J=lt?fa:le.getTransfer(K);V===n.FLOAT&&(Z=n.RGBA32F),V===n.HALF_FLOAT&&(Z=n.RGBA16F),V===n.UNSIGNED_BYTE&&(Z=J===xe?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&dt&&(Z=dt.RGBA16_EXT),V===n.SHORT&&dt&&(Z=dt.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(I,T){let V;return I?T===null||T===Ki||T===Ds?V=n.DEPTH24_STENCIL8:T===_i?V=n.DEPTH32F_STENCIL8:T===Rr&&(V=n.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ki||T===Ds?V=n.DEPTH_COMPONENT24:T===_i?V=n.DEPTH_COMPONENT32F:T===Rr&&(V=n.DEPTH_COMPONENT16),V}function M(I,T){return y(I)===!0||I.isFramebufferTexture&&I.minFilter!==Be&&I.minFilter!==pi?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function A(I){let T=new WeakRef(I);i.get(I).__ref=T,m.add(T),x.register(I,T,T)}function E(I){let T=i.get(I).__ref;T!==void 0&&(m.delete(T),x.unregister(T))}function R(I){L(I.target)}function P(I){F(I.target)}function L(I){I.removeEventListener("dispose",R),E(I),U(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function F(I){I.removeEventListener("dispose",P),E(I),z(I)}function H(){for(let I of m){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?F(T):L(T))}m.clear(),u.clear()}function U(I){let T=i.get(I);if(T.__webglInit===void 0)return;let V=I.source,et=p.get(V);if(et){let K=et[T.__cacheKey];K.usedTimes--,K.usedTimes===0&&D(I),Object.keys(et).length===0&&p.delete(V)}i.remove(I)}function D(I){let T=i.get(I);n.deleteTexture(T.__webglTexture);let V=I.source,et=p.get(V);delete et[T.__cacheKey],a.memory.textures--}function z(I){let T=i.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let V=I.depthTexture;if(V&&V.renderTarget===I&&L(V),I.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(T.__webglFramebuffer[K]))for(let lt=0;lt<T.__webglFramebuffer[K].length;lt++)n.deleteFramebuffer(T.__webglFramebuffer[K][lt]);else n.deleteFramebuffer(T.__webglFramebuffer[K]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[K])}else{if(Array.isArray(T.__webglFramebuffer))for(let K=0;K<T.__webglFramebuffer.length;K++)n.deleteFramebuffer(T.__webglFramebuffer[K]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let K=0;K<T.__webglColorRenderbuffer.length;K++)T.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[K]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let et=I.textures;for(let K=0,lt=et.length;K<lt;K++){let dt=i.get(et[K]);dt.__webglTexture&&(n.deleteTexture(dt.__webglTexture),a.memory.textures--),i.remove(et[K])}i.remove(I)}let G=0;function X(){G=0}function tt(){return G}function gt(I){G=I}function Et(){let I=G;return I>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,I}function Y(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function _t(I,T){let V=i.get(I);if(I.isVideoTexture&&Oe(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&V.__version!==I.version){let et=I.image;if(et===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{at(V,I,T);return}}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+T)}function At(I,T){let V=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){at(V,I,T);return}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+T)}function Nt(I,T){let V=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){at(V,I,T);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+T)}function xt(I,T){let V=i.get(I);if(I.version>0&&V.__version!==I.version){Tt(V,I,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+T)}let Bt={[Xi]:n.REPEAT,[dn]:n.CLAMP_TO_EDGE,[pl]:n.MIRRORED_REPEAT},Ie={[Be]:n.NEAREST,[jl]:n.NEAREST_MIPMAP_NEAREST,[Ad]:n.NEAREST_MIPMAP_LINEAR,[pi]:n.LINEAR,[mp]:n.LINEAR_MIPMAP_NEAREST,[Ls]:n.LINEAR_MIPMAP_LINEAR},zt={[vp]:n.NEVER,[Bd]:n.ALWAYS,[yp]:n.LESS,[Ud]:n.LEQUAL,[bp]:n.EQUAL,[Nd]:n.GEQUAL,[Mp]:n.GREATER,[Sp]:n.NOTEQUAL};function Kt(I,T){let V=T.magFilter,et=T.minFilter;if(T.type===_i&&T.format!==fn&&T.format!==yn&&t.has("OES_texture_float_linear")===!1&&((V!==Be||et!==Be&&et!==jl)&&un("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Be,et=et!==Be&&et!==pi&&T.mipmaps.length>0?jl:Be),n.texParameteri(I,n.TEXTURE_WRAP_S,Bt[T.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Bt[T.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Bt[T.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Ie[V]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Ie[et]),T.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,zt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Be||T.minFilter!==Ad&&T.minFilter!==Ls||T.type===_i&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function he(I,T){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",R),A(T));let et=T.source,K=p.get(et);K===void 0&&(K={},p.set(et,K));let lt=Y(T);if(lt!==I.__cacheKey){K[lt]===void 0&&(K[lt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),K[lt].usedTimes++;let dt=K[I.__cacheKey];dt!==void 0&&(K[I.__cacheKey].usedTimes--,dt.usedTimes===0&&D(T)),I.__cacheKey=lt,I.__webglTexture=K[lt].texture}return V}function Q(I,T,V){return Math.floor(Math.floor(I/V)/T)}function ct(I,T,V,et){let lt=I.updateRanges;if(lt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,V,et,T.data);else{lt.sort((Ct,N)=>Ct.start-N.start);let dt=0;for(let Ct=1;Ct<lt.length;Ct++){let N=lt[dt],j=lt[Ct],it=N.start+N.count,rt=Q(j.start,T.width,4),mt=Q(N.start,T.width,4);j.start<=it+1&&rt===mt&&Q(j.start+j.count-1,T.width,4)===rt?N.count=Math.max(N.count,j.start+j.count-N.start):(++dt,lt[dt]=j)}lt.length=dt+1;let Z=e.getParameter(n.UNPACK_ROW_LENGTH),J=e.getParameter(n.UNPACK_SKIP_PIXELS),ht=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let Ct=0,N=lt.length;Ct<N;Ct++){let j=lt[Ct],it=Math.floor(j.start/4),rt=Math.ceil(j.count/4),mt=it%T.width,vt=Math.floor(it/T.width),Wt=rt,nt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(n.TEXTURE_2D,0,mt,vt,Wt,nt,V,et,T.data)}I.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Z),e.pixelStorei(n.UNPACK_SKIP_PIXELS,J),e.pixelStorei(n.UNPACK_SKIP_ROWS,ht)}}function at(I,T,V){let et=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(et=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(et=n.TEXTURE_3D);let K=he(I,T),lt=T.source;e.bindTexture(et,I.__webglTexture,n.TEXTURE0+V);let dt=i.get(lt);if(lt.version!==dt.__version||K===!0){if(e.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let nt=le.getPrimaries(le.workingColorSpace),jt=T.colorSpace===en?null:le.getPrimaries(T.colorSpace),Lt=T.colorSpace===en||nt===jt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let J=b(T.image,!1,s.maxTextureSize);J=Ht(T,J);let ht=r.convert(T.format,T.colorSpace),Ct=r.convert(T.type),N=S(T.internalFormat,ht,Ct,T.normalized,T.colorSpace,T.isVideoTexture);Kt(et,T);let j,it=T.mipmaps,rt=T.isVideoTexture!==!0,mt=dt.__version===void 0||K===!0,vt=lt.dataReady,Wt=M(T,J);if(T.isDepthTexture)N=_(T.format===yn,T.type),mt&&(rt?e.texStorage2D(n.TEXTURE_2D,1,N,J.width,J.height):e.texImage2D(n.TEXTURE_2D,0,N,J.width,J.height,0,ht,Ct,null));else if(T.isDataTexture)if(it.length>0){rt&&mt&&e.texStorage2D(n.TEXTURE_2D,Wt,N,it[0].width,it[0].height);for(let nt=0,jt=it.length;nt<jt;nt++)j=it[nt],rt?vt&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,j.width,j.height,ht,Ct,j.data):e.texImage2D(n.TEXTURE_2D,nt,N,j.width,j.height,0,ht,Ct,j.data);T.generateMipmaps=!1}else rt?(mt&&e.texStorage2D(n.TEXTURE_2D,Wt,N,J.width,J.height),vt&&ct(T,J,ht,Ct)):e.texImage2D(n.TEXTURE_2D,0,N,J.width,J.height,0,ht,Ct,J.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){rt&&mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Wt,N,it[0].width,it[0].height,J.depth);for(let nt=0,jt=it.length;nt<jt;nt++)if(j=it[nt],T.format!==tn)if(ht!==null)if(rt){if(vt)if(T.layerUpdates.size>0){let Lt=Vd(j.width,j.height,T.format,T.type);for(let yt of T.layerUpdates){let Zt=j.data.subarray(yt*Lt/j.data.BYTES_PER_ELEMENT,(yt+1)*Lt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,yt,j.width,j.height,1,ht,Zt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,j.width,j.height,J.depth,ht,j.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,nt,N,j.width,j.height,J.depth,0,j.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?vt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,j.width,j.height,J.depth,ht,Ct,j.data):e.texImage3D(n.TEXTURE_2D_ARRAY,nt,N,j.width,j.height,J.depth,0,ht,Ct,j.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{rt&&mt&&e.texStorage2D(n.TEXTURE_2D,Wt,N,it[0].width,it[0].height);for(let nt=0,jt=it.length;nt<jt;nt++)j=it[nt],T.format!==tn?ht!==null?rt?vt&&e.compressedTexSubImage2D(n.TEXTURE_2D,nt,0,0,j.width,j.height,ht,j.data):e.compressedTexImage2D(n.TEXTURE_2D,nt,N,j.width,j.height,0,j.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?vt&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,j.width,j.height,ht,Ct,j.data):e.texImage2D(n.TEXTURE_2D,nt,N,j.width,j.height,0,ht,Ct,j.data)}else if(T.isDataArrayTexture)if(rt){if(mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Wt,N,J.width,J.height,J.depth),vt)if(T.layerUpdates.size>0){let nt=Vd(J.width,J.height,T.format,T.type);for(let jt of T.layerUpdates){let Lt=J.data.subarray(jt*nt/J.data.BYTES_PER_ELEMENT,(jt+1)*nt/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,jt,J.width,J.height,1,ht,Ct,Lt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ht,Ct,J.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,N,J.width,J.height,J.depth,0,ht,Ct,J.data);else if(T.isData3DTexture)rt?(mt&&e.texStorage3D(n.TEXTURE_3D,Wt,N,J.width,J.height,J.depth),vt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ht,Ct,J.data)):e.texImage3D(n.TEXTURE_3D,0,N,J.width,J.height,J.depth,0,ht,Ct,J.data);else if(T.isFramebufferTexture){if(mt)if(rt)e.texStorage2D(n.TEXTURE_2D,Wt,N,J.width,J.height);else{let nt=J.width,jt=J.height;for(let Lt=0;Lt<Wt;Lt++)e.texImage2D(n.TEXTURE_2D,Lt,N,nt,jt,0,ht,Ct,null),nt>>=1,jt>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let nt=n.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==nt){nt.appendChild(J),u.add(T),nt.onpaint=Zt=>{let We=Zt.changedElements;for(let ki of u)We.includes(ki.image)&&(ki.needsUpdate=!0)},nt.requestPaint();return}let jt;try{jt=nt.getElementImageDefaultSize(J)}catch(Zt){if(Zt.name!=="InvalidStateError")throw Zt;nt.requestPaint();return}let Lt=Math.ceil(jt.width),yt=Math.ceil(jt.height);if(Lt===0||yt===0)return;(mt||I.__width!==Lt||I.__height!==yt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Lt,yt,0,n.RGBA,n.UNSIGNED_BYTE,null),I.__width=Lt,I.__height=yt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,J,{width:Lt,height:yt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(it.length>0){if(rt&&mt){let nt=Xt(it[0]);e.texStorage2D(n.TEXTURE_2D,Wt,N,nt.width,nt.height)}for(let nt=0,jt=it.length;nt<jt;nt++)j=it[nt],rt?vt&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,ht,Ct,j):e.texImage2D(n.TEXTURE_2D,nt,N,ht,Ct,j);T.generateMipmaps=!1}else if(rt){if(mt){let nt=Xt(J);e.texStorage2D(n.TEXTURE_2D,Wt,N,nt.width,nt.height)}vt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ht,Ct,J)}else e.texImage2D(n.TEXTURE_2D,0,N,ht,Ct,J);y(T)&&T.mipmapsAutoUpdate===!0&&v(et),dt.__version=lt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Tt(I,T,V){if(T.image.length!==6)return;let et=he(I,T),K=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+V);let lt=i.get(K);if(K.version!==lt.__version||et===!0){e.activeTexture(n.TEXTURE0+V);let dt=le.getPrimaries(le.workingColorSpace),Z=T.colorSpace===en?null:le.getPrimaries(T.colorSpace),J=T.colorSpace===en||dt===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ht=T.isCompressedTexture||T.image[0].isCompressedTexture,Ct=T.image[0]&&T.image[0].isDataTexture,N=[];for(let yt=0;yt<6;yt++)!ht&&!Ct?N[yt]=b(T.image[yt],!0,s.maxCubemapSize):N[yt]=Ct?T.image[yt].image:T.image[yt],N[yt]=Ht(T,N[yt]);let j=N[0],it=r.convert(T.format,T.colorSpace),rt=r.convert(T.type),mt=S(T.internalFormat,it,rt,T.normalized,T.colorSpace),vt=T.isVideoTexture!==!0,Wt=lt.__version===void 0||et===!0,nt=K.dataReady,jt=M(T,j);Kt(n.TEXTURE_CUBE_MAP,T);let Lt;if(T.isDepthTexture){if(mt=_(T.format===yn,T.type),Wt)if(vt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,mt,j.width,j.height);else for(let yt=0;yt<6;yt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,mt,j.width,j.height,0,it,rt,null)}else if(ht){vt&&Wt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,jt,mt,j.width,j.height);for(let yt=0;yt<6;yt++){Lt=N[yt].mipmaps;for(let Zt=0;Zt<Lt.length;Zt++){let We=Lt[Zt];T.format!==tn?it!==null?vt?nt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt,0,0,We.width,We.height,it,We.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt,mt,We.width,We.height,0,We.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt,0,0,We.width,We.height,it,rt,We.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt,mt,We.width,We.height,0,it,rt,We.data)}}}else{if(Lt=T.mipmaps,vt&&Wt){Lt.length>0&&jt++;let yt=Xt(N[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,jt,mt,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(Ct){vt?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,N[yt].width,N[yt].height,it,rt,N[yt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,mt,N[yt].width,N[yt].height,0,it,rt,N[yt].data);for(let Zt=0;Zt<Lt.length;Zt++){let ki=Lt[Zt].image[yt].image;vt?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt+1,0,0,ki.width,ki.height,it,rt,ki.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt+1,mt,ki.width,ki.height,0,it,rt,ki.data)}}else{vt?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,it,rt,N[yt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,mt,it,rt,N[yt]);for(let Zt=0;Zt<Lt.length;Zt++){let We=Lt[Zt];vt?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt+1,0,0,it,rt,We.image[yt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt+1,mt,it,rt,We.image[yt])}}}y(T)&&T.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),lt.__version=K.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function pt(I,T,V,et,K,lt){let dt=r.convert(V.format,V.colorSpace),Z=r.convert(V.type),J=S(V.internalFormat,dt,Z,V.normalized,V.colorSpace),ht=i.get(T),Ct=i.get(V);if(Ct.__renderTarget=T,!ht.__hasExternalTextures){let N=Math.max(1,T.width>>lt),j=Math.max(1,T.height>>lt);K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?e.texImage3D(K,lt,J,N,j,T.depth,0,dt,Z,null):e.texImage2D(K,lt,J,N,j,0,dt,Z,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),ot(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,K,Ct.__webglTexture,0,ve(T)):(K===n.TEXTURE_2D||K>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,et,K,Ct.__webglTexture,lt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Yt(I,T,V){if(n.bindRenderbuffer(n.RENDERBUFFER,I),T.depthBuffer){let et=T.depthTexture,K=et&&et.isDepthTexture?et.type:null,lt=_(T.stencilBuffer,K),dt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ot(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve(T),lt,T.width,T.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,ve(T),lt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,lt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,I)}else{let et=T.textures;for(let K=0;K<et.length;K++){let lt=et[K],dt=r.convert(lt.format,lt.colorSpace),Z=r.convert(lt.type),J=S(lt.internalFormat,dt,Z,lt.normalized,lt.colorSpace);ot(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve(T),J,T.width,T.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,ve(T),J,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,J,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Dt(I,T,V){let et=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=i.get(T.depthTexture);K.__renderTarget=T;let lt=et?T.depthTexture.image[0]:T.depthTexture.image;(!K.__webglTexture||lt.width!==T.width||lt.height!==T.height)&&(lt.width=T.width,lt.height=T.height,T.depthTexture.needsUpdate=!0),et?xt(T.depthTexture,0):_t(T.depthTexture,0);let dt=K.__webglTexture,Z=ve(T),J=et?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,ht=T.depthTexture.format===yn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===fn)ot(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,J,dt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ht,J,dt,0);else if(T.depthTexture.format===yn)ot(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,J,dt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ht,J,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ee(I){let T=i.get(I),V=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let et=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),et){let K=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,et.removeEventListener("dispose",K)};et.addEventListener("dispose",K),T.__depthDisposeCallback=K}T.__boundDepthTexture=et}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(V)for(let et=0;et<6;et++)Dt(T.__webglFramebuffer[et],I,et);else I.texture.mipmaps.length>0?Dt(T.__webglFramebuffer[0],I,0):Dt(T.__webglFramebuffer,I,0);else if(V){T.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[et]),T.__webglDepthbuffer[et]===void 0)T.__webglDepthbuffer[et]=n.createRenderbuffer(),Yt(T.__webglDepthbuffer[et],I,!1);else{let K=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=T.__webglDepthbuffer[et];n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,lt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Yt(T.__webglDepthbuffer,I,!1);else{let K=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,lt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(I,T,V){let et=i.get(I);T!==void 0&&pt(et.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&ee(I)}function me(I){let T=I.texture,V=i.get(I),et=i.get(T);I.addEventListener("dispose",P),A(I);let K=I.textures,lt=I.isWebGLCubeRenderTarget===!0,dt=K.length>1;if(dt||(et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture()),et.__version=T.version,a.memory.textures++),lt){V.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(T.mipmaps.length>0){V.__webglFramebuffer[Z]=[];for(let J=0;J<T.mipmaps.length;J++)V.__webglFramebuffer[Z][J]=n.createFramebuffer()}else V.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(T.mipmaps.length>0){V.__webglFramebuffer=[];for(let Z=0;Z<T.mipmaps.length;Z++)V.__webglFramebuffer[Z]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(dt)for(let Z=0,J=K.length;Z<J;Z++){let ht=i.get(K[Z]);ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&ot(I)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Z=0;Z<K.length;Z++){let J=K[Z];V.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[Z]);let ht=r.convert(J.format,J.colorSpace),Ct=r.convert(J.type),N=S(J.internalFormat,ht,Ct,J.normalized,J.colorSpace,I.isXRRenderTarget===!0),j=ve(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,N,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,V.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Yt(V.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(lt){e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture),Kt(n.TEXTURE_CUBE_MAP,T);for(let Z=0;Z<6;Z++)if(T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)pt(V.__webglFramebuffer[Z][J],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else pt(V.__webglFramebuffer[Z],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);y(T)?v(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let Z=0,J=K.length;Z<J;Z++){let ht=K[Z],Ct=i.get(ht),N=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(N=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(N,Ct.__webglTexture),Kt(N,ht),pt(V.__webglFramebuffer,I,ht,n.COLOR_ATTACHMENT0+Z,N,0),y(ht)&&v(N)}e.unbindTexture()}else{let Z=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Z=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Z,et.__webglTexture),Kt(Z,T),T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)pt(V.__webglFramebuffer[J],I,T,n.COLOR_ATTACHMENT0,Z,J);else pt(V.__webglFramebuffer,I,T,n.COLOR_ATTACHMENT0,Z,0);y(T)?v(Z):T.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&ee(I)}function k(I){let T=I.textures;for(let V=0,et=T.length;V<et;V++){let K=T[V];if(y(K)&&K.mipmapsAutoUpdate===!0){let lt=w(I),dt=i.get(K).__webglTexture;e.bindTexture(lt,dt),v(lt),e.unbindTexture()}}}let Ve=[];function ie(I){if(I.samples>0){if(ot(I)===!1){let T=I.textures,V=I.width,et=I.height,K=n.COLOR_BUFFER_BIT,lt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=i.get(I),Z=T.length>1;if(Z)for(let ht=0;ht<T.length;ht++)e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ht=0;ht<T.length;ht++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(K|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(K|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);let Ct=i.get(T[ht]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ct,0)}n.blitFramebuffer(0,0,V,et,0,0,V,et,K,n.NEAREST),l===!0&&(Ve.length=0,Ve.push(n.COLOR_ATTACHMENT0+ht),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Ve.push(lt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ve))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let ht=0;ht<T.length;ht++){e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);let Ct=i.get(T[ht]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,Ct,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let T=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function ve(I){return Math.min(s.maxSamples,I.samples)}function ot(I){let T=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Oe(I){let T=a.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function Ht(I,T){let V=I.colorSpace,et=I.format,K=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==ua&&V!==en&&(le.getTransfer(V)===xe?(et!==tn||K!==bi)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",V)),T}function Xt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Et,this.resetTextureUnits=X,this.getTextureUnits=tt,this.setTextureUnits=gt,this.setTexture2D=_t,this.setTexture2DArray=At,this.setTexture3D=Nt,this.setTextureCube=xt,this.rebindTextures=ae,this.setupRenderTarget=me,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=ot,this.dispose=H}function Ty(n,t){function e(i,s=en){let r,a=le.getTransfer(s);if(i===bi)return n.UNSIGNED_BYTE;if(i===Jl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Kl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Id)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Pd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Cd)return n.BYTE;if(i===Rd)return n.SHORT;if(i===Rr)return n.UNSIGNED_SHORT;if(i===Zl)return n.INT;if(i===Ki)return n.UNSIGNED_INT;if(i===_i)return n.FLOAT;if(i===Qi)return n.HALF_FLOAT;if(i===Ld)return n.ALPHA;if(i===Dd)return n.RGB;if(i===tn)return n.RGBA;if(i===fn)return n.DEPTH_COMPONENT;if(i===yn)return n.DEPTH_STENCIL;if(i===Ql)return n.RED;if(i===tc)return n.RED_INTEGER;if(i===os)return n.RG;if(i===ec)return n.RG_INTEGER;if(i===ic)return n.RGBA_INTEGER;if(i===Wa||i===qa||i===Xa||i===$a)if(a===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===nc||i===sc||i===rc||i===ac)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ac)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===oc||i===lc||i===cc||i===hc||i===dc||i===Ya||i===uc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===oc||i===lc)return a===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===cc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===hc)return r.COMPRESSED_R11_EAC;if(i===dc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ya)return r.COMPRESSED_RG11_EAC;if(i===uc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===fc||i===pc||i===mc||i===gc||i===_c||i===xc||i===vc||i===yc||i===bc||i===Mc||i===Sc||i===wc||i===Ec||i===Tc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===fc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===mc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_c)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Mc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Sc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ec)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Tc)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ac||i===Cc||i===Rc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ac)return a===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ic||i===Pc||i===ja||i===Lc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ic)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ds?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Ay=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cy=`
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

}`,su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Sa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new yi({vertexShader:Ay,fragmentShader:Cy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ot(new ii(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ru=class extends pn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,m=null,x=typeof XRWebGLBinding<"u",f=new su,g={},b=e.getContextAttributes(),y=null,v=null,w=[],S=[],_=new st,M=null,A=null,E=new ei;E.viewport=new we;let R=new ei;R.viewport=new we;let P=[E,R],L=new ql,F=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let _t=w[Y];return _t===void 0&&(_t=new gr,w[Y]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(Y){let _t=w[Y];return _t===void 0&&(_t=new gr,w[Y]=_t),_t.getGripSpace()},this.getHand=function(Y){let _t=w[Y];return _t===void 0&&(_t=new gr,w[Y]=_t),_t.getHandSpace()};function U(Y){let _t=S.indexOf(Y.inputSource);if(_t===-1)return;let At=w[_t];At!==void 0&&(At.update(Y.inputSource,Y.frame,c||a),At.dispatchEvent({type:Y.type,data:Y.inputSource}))}function D(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",z);for(let Y=0;Y<w.length;Y++){let _t=S[Y];_t!==null&&(S[Y]=null,w[Y].disconnect(_t))}F=null,H=null,f.reset();for(let Y in g)delete g[Y];if(t.setRenderTarget(y),p=null,d=null,u=null,s=null,v=null,Et.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(_.width,_.height,!1),A!==null){let Y=A.camera;Y.fov=A.fov,Y.zoom=A.zoom,Y.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",D),s.addEventListener("inputsourceschange",z),b.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Nt=null,xt=null;b.depth&&(xt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=b.stencil?yn:fn,Nt=b.stencil?Ds:Ki);let Bt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Bt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Ai(d.textureWidth,d.textureHeight,{format:tn,type:bi,depthTexture:new kn(d.textureWidth,d.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let At={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Ai(p.framebufferWidth,p.framebufferHeight,{format:tn,type:bi,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Et.setContext(s),Et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function z(Y){for(let _t=0;_t<Y.removed.length;_t++){let At=Y.removed[_t],Nt=S.indexOf(At);Nt>=0&&(S[Nt]=null,w[Nt].disconnect(At))}for(let _t=0;_t<Y.added.length;_t++){let At=Y.added[_t],Nt=S.indexOf(At);if(Nt===-1){for(let Bt=0;Bt<w.length;Bt++)if(Bt>=S.length){S.push(At),Nt=Bt;break}else if(S[Bt]===null){S[Bt]=At,Nt=Bt;break}if(Nt===-1)break}let xt=w[Nt];xt&&xt.connect(At)}}function G(Y,_t){_t===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(_t.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let _t=Y.near,At=Y.far;f.texture!==null&&(f.depthNear>0&&(_t=f.depthNear),f.depthFar>0&&(At=f.depthFar)),L.near=R.near=E.near=_t,L.far=R.far=E.far=At,(F!==L.near||H!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),F=L.near,H=L.far),L.layers.mask=Y.layers.mask|6,E.layers.mask=L.layers.mask&-5,R.layers.mask=L.layers.mask&-3;let Nt=Y.parent,xt=L.cameras;G(L,Nt);for(let Bt=0;Bt<xt.length;Bt++)G(xt[Bt],Nt);L.projectionMatrix.copy(E.projectionMatrix),L.projectionMatrixInverse.copy(E.projectionMatrixInverse),A===null&&Y.isPerspectiveCamera&&(A={camera:Y,fov:Y.fov,zoom:Y.zoom}),X(Y,L,Nt)};function X(Y,_t,At){At===null?Y.matrix.copy(_t.matrixWorld):(Y.matrix.copy(At.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(_t.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(_t.projectionMatrix),Y.projectionMatrixInverse.copy(_t.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=gl*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(L)},this.getCameraTexture=function(Y){return g[Y]};let tt=null;function gt(Y,_t){if(h=_t.getViewerPose(c||a),m=_t,h!==null){let At=h.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let Nt=!1;At.length!==L.cameras.length&&(L.cameras.length=0,Nt=!0);for(let zt=0;zt<At.length;zt++){let Kt=At[zt],he=null;if(p!==null)he=p.getViewport(Kt);else{let ct=u.getViewSubImage(d,Kt);he=ct.viewport,zt===0&&(t.setRenderTargetTextures(v,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(v))}let Q=P[zt];Q===void 0&&(Q=new ei,Q.layers.enable(zt),Q.viewport=new we,P[zt]=Q),Q.matrix.fromArray(Kt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Kt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(he.x,he.y,he.width,he.height),zt===0&&(L.matrix.copy(Q.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Nt===!0&&L.cameras.push(Q)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let zt=u.getDepthInformation(At[0]);zt&&zt.isValid&&zt.texture&&f.init(zt,s.renderState)}if(xt&&xt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let zt=0;zt<At.length;zt++){let Kt=At[zt].camera;if(Kt){let he=g[Kt];he||(he=new Sa,g[Kt]=he);let Q=u.getCameraImage(Kt);he.sourceTexture=Q}}}}for(let At=0;At<w.length;At++){let Nt=S[At],xt=w[At];Nt!==null&&xt!==void 0&&xt.update(Nt,_t,c||a)}tt&&tt(Y,_t),_t.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_t}),m=null}let Et=new am;Et.setAnimationLoop(gt),this.setAnimationLoop=function(Y){tt=Y},this.dispose=function(){}}},Ry=new ce,gm=new $t;gm.set(-1,0,0,0,1,0,0,0,1);function Iy(n,t){function e(f,g){f.matrixAutoUpdate===!0&&f.updateMatrix(),g.value.copy(f.matrix)}function i(f,g){g.color.getRGB(f.fogColor.value,zd(n)),g.isFog?(f.fogNear.value=g.near,f.fogFar.value=g.far):g.isFogExp2&&(f.fogDensity.value=g.density)}function s(f,g,b,y,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(f,g):g.isMeshLambertMaterial?(r(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(f,g),u(f,g)):g.isMeshPhongMaterial?(r(f,g),h(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(f,g),d(f,g),g.isMeshPhysicalMaterial&&p(f,g,v)):g.isMeshMatcapMaterial?(r(f,g),m(f,g)):g.isMeshDepthMaterial?r(f,g):g.isMeshDistanceMaterial?(r(f,g),x(f,g)):g.isMeshNormalMaterial?r(f,g):g.isLineBasicMaterial?(a(f,g),g.isLineDashedMaterial&&o(f,g)):g.isPointsMaterial?l(f,g,b,y):g.isSpriteMaterial?c(f,g):g.isShadowMaterial?(f.color.value.copy(g.color),f.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(f,g){f.opacity.value=g.opacity,g.color&&f.diffuse.value.copy(g.color),g.emissive&&f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.bumpMap&&(f.bumpMap.value=g.bumpMap,e(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===ni&&(f.bumpScale.value*=-1)),g.normalMap&&(f.normalMap.value=g.normalMap,e(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===ni&&f.normalScale.value.negate()),g.displacementMap&&(f.displacementMap.value=g.displacementMap,e(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias),g.emissiveMap&&(f.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,f.emissiveMapTransform)),g.specularMap&&(f.specularMap.value=g.specularMap,e(g.specularMap,f.specularMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest);let b=t.get(g),y=b.envMap,v=b.envMapRotation;y&&(f.envMap.value=y,f.envMapRotation.value.setFromMatrix4(Ry.makeRotationFromEuler(v)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(gm),f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio),g.lightMap&&(f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,f.lightMapTransform)),g.aoMap&&(f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,f.aoMapTransform))}function a(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform))}function o(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function l(f,g,b,y){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*b,f.scale.value=y*.5,g.map&&(f.map.value=g.map,e(g.map,f.uvTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function c(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function h(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,1e-4)}function u(f,g){g.gradientMap&&(f.gradientMap.value=g.gradientMap)}function d(f,g){f.metalness.value=g.metalness,g.metalnessMap&&(f.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,f.metalnessMapTransform)),f.roughness.value=g.roughness,g.roughnessMap&&(f.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,f.roughnessMapTransform)),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)}function p(f,g,b){f.ior.value=g.ior,g.diffuseRoughness>0&&(f.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),g.sheen>0&&(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(f.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,f.sheenColorMapTransform)),g.sheenRoughnessMap&&(f.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,f.sheenRoughnessMapTransform))),g.clearcoat>0&&(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(f.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,f.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(f.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ni&&f.clearcoatNormalScale.value.negate())),g.dispersion>0&&(f.dispersion.value=g.dispersion),g.retroreflectivity>0&&(f.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(f.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,f.iridescenceMapTransform)),g.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),g.transmission>0&&(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=b.texture,f.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(f.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,f.transmissionMapTransform)),f.thickness.value=g.thickness,g.thicknessMap&&(f.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(f.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap&&(f.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,f.specularColorMapTransform)),g.specularIntensityMap&&(f.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,f.specularIntensityMapTransform))}function m(f,g){g.matcap&&(f.matcap.value=g.matcap)}function x(f,g){let b=t.get(g).light;f.referencePosition.value.setFromMatrixPosition(b.matrixWorld),f.nearDistance.value=b.shadow.camera.near,f.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Py(n,t,e,i){let s={},r={};function a(b,y){let v=y.program;i.uniformBlockBinding(b,v,s[b.id])}function o(b,y){let v=s[b.id];v===void 0&&(m(b),v=l(b),s[b.id]=v,b.addEventListener("dispose",f));let w=y.program;i.updateUBOMapping(b,w);let S=t.render.frame;r[b.id]!==S&&(c(b),r[b.id]=S)}function l(b){let y=n.createBuffer(),v=b.__size,w=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,v,w),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(b){let y=s[b.id],v=b.uniforms,w=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let S=0,_=v.length;S<_;S++){let M=v[S];if(Array.isArray(M))for(let A=0,E=M.length;A<E;A++)h(M[A],S,A,w);else h(M,S,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(b,y,v,w){if(d(b,y,v,w)===!0){let S=b.__offset,_=b.value;if(Array.isArray(_)){let M=0;for(let A=0;A<_.length;A++){let E=_[A],R=x(E,!0);u(E,b.__data,M),M+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,b.__data)}}function u(b,y,v){typeof b=="number"||typeof b=="boolean"?y[v]=b:b.isMatrix3?(y[v]=b.elements[0],y[v+1]=b.elements[1],y[v+2]=b.elements[2],y[v+3]=0,y[v+4]=b.elements[3],y[v+5]=b.elements[4],y[v+6]=b.elements[5],y[v+7]=0,y[v+8]=b.elements[6],y[v+9]=b.elements[7],y[v+10]=b.elements[8],y[v+11]=0):ArrayBuffer.isView(b)?y.set(b.subarray(0,y.length-v),v):b.toArray(y,v)}function d(b,y,v,w){let S=b.value,_=y+"_"+v;if(Array.isArray(S)){w[_]===void 0&&(w[_]=[]);let M=w[_],A=!1;for(let E=0;E<S.length;E++)p(S[E],M,E)===!0&&(A=!0);return A}return p(S,w,_)}function p(b,y,v){if(y[v]===void 0)return typeof b=="number"||typeof b=="boolean"?y[v]=b:ArrayBuffer.isView(b)?y[v]=b.slice():y[v]=b.clone(),!0;{let w=y[v];if(typeof b=="number"||typeof b=="boolean"){if(w!==b)return y[v]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(w.equals(b)===!1)return w.copy(b),!0}}return!1}function m(b){let y=b.uniforms,v=0,w=16;for(let _=0,M=y.length;_<M;_++){let A=Array.isArray(y[_])?y[_]:[y[_]];for(let E=0,R=A.length;E<R;E++){let P=A[E],L=Array.isArray(P.value)?P.value:[P.value],F=Array.isArray(y[_])||Array.isArray(P.value),H=v;for(let D=0,z=L.length;D<z;D++){let G=L[D],X=x(G,F),tt=v%w,gt=tt%X.boundary,Et=tt+gt;v+=gt,Et!==0&&w-Et<X.storage&&(v+=w-Et),D===0&&(H=v),v+=X.storage}let U=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new U((v-H)/Float32Array.BYTES_PER_ELEMENT),P.__offset=H}}let S=v%w;return S>0&&(v+=w-S),b.__size=v,b.__cache={},this}function x(b,y){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=16,v.storage=48):b.isMatrix4?(v.boundary=16,v.storage=64):b.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(v.boundary=16,v.storage=b.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",b),y===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function f(b){let y=b.target;y.removeEventListener("dispose",f),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(let b in s)n.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:g}}var Ly=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bn=null;function Dy(){return bn===null&&(bn=new va(Ly,16,16,os,Qi),bn.name="DFG_LUT",bn.minFilter=pi,bn.magFilter=pi,bn.wrapS=dn,bn.wrapT=dn,bn.generateMipmaps=!1,bn.needsUpdate=!0),bn}var Pr=class{constructor(t={}){let{canvas:e=wp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=bi}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let x=p,f=new Set([ic,ec,tc]),g=new Set([bi,Ki,Rr,Ds,Jl,Kl]),b=new Uint32Array(4),y=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,_=[],M=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,R=!1,P=null,L=null,F=null,H=null;this._outputColorSpace=Xe;let U=0,D=0,z=null,G=-1,X=null,tt=new we,gt=new we,Et=null,Y=new Ft(0),_t=0,At=e.width,Nt=e.height,xt=1,Bt=null,Ie=null,zt=new we(0,0,At,Nt),Kt=new we(0,0,At,Nt),he=!1,Q=new ts,ct=new yl,at=!1,Tt=!1,pt=new ce,Yt=new B,Dt=new we,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function me(){return z===null?xt:1}let k=i;function Ve(C,O){return e.getContext(C,O)}let ie,ve,ot,Oe,Ht,Xt,I,T,V,et,K,lt,dt,Z,J,ht,Ct,N,j,it,rt,mt,vt;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),k===null){let O="webgl2";if(k=Ve(O,C),k===null)throw Ve(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(C){throw e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Gt("WebGLRenderer: "+C.message),C}function Wt(){ie=new Wx(k),ie.init(),rt=new Ty(k,ie),ve=new Dx(k,ie,t,rt),ot=new wy(k,ie),ve.reversedDepthBuffer&&d&&ot.buffers.depth.setReversed(!0),L=k.createFramebuffer(),F=k.createFramebuffer(),H=k.createFramebuffer(),Oe=new $x(k),Ht=new hy,Xt=new Ey(k,ie,ot,Ht,ve,rt,Oe),I=new Vx(E),T=new Xg(k),mt=new Px(k,T),V=new qx(k,T,Oe,mt),et=new jx(k,V,T,mt,Oe),N=new Yx(k,ve,Xt),J=new Ux(Ht),K=new cy(E,I,ie,ve,mt,J),lt=new Iy(E,Ht),dt=new uy,Z=new xy(ie),Ct=new Ix(E,I,ot,et,m,l),ht=new Sy(E,et,ve),vt=new Py(k,Oe,ve,ot),j=new Lx(k,ie,Oe),it=new Xx(k,ie,Oe),Oe.programs=K.programs,E.capabilities=ve,E.extensions=ie,E.properties=Ht,E.renderLists=dt,E.shadowMap=ht,E.state=ot,E.info=Oe}x!==bi&&(A=new Jx(x,e.width,e.height,o,s,r));let nt=new ru(E,k);this.xr=nt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let C=ie.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ie.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(C){C===void 0||C===xt||(xt=C,this.setSize(At,Nt,!1))},this.getSize=function(C){return C.set(At,Nt)},this.setSize=function(C,O,$=!0){if(nt.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}At=C,Nt=O,e.width=Math.floor(C*xt),e.height=Math.floor(O*xt),$===!0&&(e.style.width=C+"px",e.style.height=O+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,C,O)},this.getDrawingBufferSize=function(C){return C.set(At*xt,Nt*xt).floor()},this.setDrawingBufferSize=function(C,O,$){At=C,Nt=O,xt=$,e.width=Math.floor(C*$),e.height=Math.floor(O*$),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,C,O)},this.setEffects=function(C){if(x===bi){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let O=0;O<C.length;O++)if(C[O].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(tt)},this.getViewport=function(C){return C.copy(zt)},this.setViewport=function(C,O,$,W){C.isVector4?zt.set(C.x,C.y,C.z,C.w):zt.set(C,O,$,W),ot.viewport(tt.copy(zt).multiplyScalar(me()).round())},this.getScissor=function(C){return C.copy(Kt)},this.setScissor=function(C,O,$,W){C.isVector4?Kt.set(C.x,C.y,C.z,C.w):Kt.set(C,O,$,W),ot.scissor(gt.copy(Kt).multiplyScalar(me()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(C){ot.setScissorTest(he=C)},this.setOpaqueSort=function(C){Bt=C},this.setTransparentSort=function(C){Ie=C},this.getClearColor=function(C){return C.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(C=!0,O=!0,$=!0){let W=0;if(C){let q=!1;if(z!==null){let ut=z.texture.format;q=f.has(ut)}if(q){let ut=z.texture.type,Rt=g.has(ut),ft=Ct.getClearColor(),Mt=Ct.getClearAlpha(),Ut=ft.r,qt=ft.g,oe=ft.b;Rt?(b[0]=Ut,b[1]=qt,b[2]=oe,b[3]=Mt,k.clearBufferuiv(k.COLOR,0,b)):(y[0]=Ut,y[1]=qt,y[2]=oe,y[3]=Mt,k.clearBufferiv(k.COLOR,0,y))}else W|=k.COLOR_BUFFER_BIT}O&&(W|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),P=C},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),A!==null&&A.dispose(),Ct.dispose(),dt.dispose(),Z.dispose(),Xt.dispose(),Ht.dispose(),I.dispose(),et.dispose(),V.dispose(),mt.dispose(),vt.dispose(),K.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Nu),nt.removeEventListener("sessionend",Bu),ps.stop()};function jt(C){C.preventDefault(),ma("WebGLRenderer: Context Lost."),R=!0}function Lt(){ma("WebGLRenderer: Context Restored."),R=!1;let C=Oe.autoReset,O=ht.enabled,$=ht.autoUpdate,W=ht.needsUpdate,q=ht.type;Wt(),Oe.autoReset=C,ht.enabled=O,ht.autoUpdate=$,ht.needsUpdate=W,ht.type=q}function yt(C){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Zt(C){let O=C.target;O.removeEventListener("dispose",Zt),We(O)}function We(C){ki(C),Ht.remove(C)}function ki(C){let O=Ht.get(C).programs;O!==void 0&&(O.forEach(function($){K.releaseProgram($)}),(C.isShaderMaterial||C.isNodeMaterial)&&K.releaseShaderCache(C))}this.renderBufferDirect=function(C,O,$,W,q,ut){O===null&&(O=ee);let Rt=q.isMesh&&q.matrixWorld.determinantAffine()<0,ft=x0(C,O,$,W,q);ot.setMaterial(W,Rt);let Mt=$.index,Ut=1;if(W.wireframe===!0){if(Mt=V.getWireframeAttribute($),Mt===void 0)return;Ut=2}let qt=$.drawRange,oe=$.attributes.position,Pt=qt.start*Ut,ne=(qt.start+qt.count)*Ut;ut!==null&&(Pt=Math.max(Pt,ut.start*Ut),ne=Math.min(ne,(ut.start+ut.count)*Ut)),Mt!==null?(Pt=Math.max(Pt,0),ne=Math.min(ne,Mt.count)):oe!=null&&(Pt=Math.max(Pt,0),ne=Math.min(ne,oe.count));let ke=ne-Pt;if(ke<0||ke===1/0)return;mt.setup(q,W,ft,$,Mt);let Ce,ye=j;if(Mt!==null&&(Ce=T.get(Mt),ye=it,ye.setIndex(Ce)),q.isMesh)W.wireframe===!0?(ot.setLineWidth(W.wireframeLinewidth*me()),ye.setMode(k.LINES)):ye.setMode(k.TRIANGLES);else if(q.isLine){let si=W.linewidth;si===void 0&&(si=1),ot.setLineWidth(si*me()),q.isLineSegments?ye.setMode(k.LINES):q.isLineLoop?ye.setMode(k.LINE_LOOP):ye.setMode(k.LINE_STRIP)}else q.isPoints?ye.setMode(k.POINTS):q.isSprite&&ye.setMode(k.TRIANGLES);if(q.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))ye.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let si=q._multiDrawStarts,It=q._multiDrawCounts,ui=q._multiDrawCount,_e=Mt?T.get(Mt).bytesPerElement:1,ms=Ht.get(W).currentProgram.getUniforms();for(let ri=0;ri<ui;ri++)ms.setValue(k,"_gl_DrawID",ri),ye.render(si[ri]/_e,It[ri])}else if(q.isInstancedMesh)ye.renderInstances(Pt,ke,q.count);else if($.isInstancedBufferGeometry){let si=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,It=Math.min($.instanceCount,si);ye.renderInstances(Pt,ke,It)}else ye.render(Pt,ke)};function Uu(C,O,$,W){P!==null&&C.isNodeMaterial&&P.setObject(W,C),at===!0&&J.setState(C,$,!1),C.transparent===!0&&C.side===Ge&&C.forceSinglePass===!1?(C.side=ni,C.needsUpdate=!0,$r(C,O,W),C.side=rs,C.needsUpdate=!0,$r(C,O,W),C.side=Ge):$r(C,O,W)}this.compile=function(C,O,$=null){$===null&&($=C),P!==null&&P.renderStart(C,O,$),S=Z.get($),S.init(O),M.push(S),$.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),C!==$&&C.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),S.setupLights(),P!==null&&P.updateLights(S.state.lightsArray),Tt=this.localClippingEnabled,at=J.init(this.clippingPlanes,Tt),at===!0&&J.setGlobalState(this.clippingPlanes,O),P!==null&&ht.render(S.state.shadowsArray,$,O);let W=new Set;return C.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ut=q.material;if(ut)if(Array.isArray(ut))for(let Rt=0;Rt<ut.length;Rt++){let ft=ut[Rt];Uu(ft,$,O,q),W.add(ft)}else Uu(ut,$,O,q),W.add(ut)}),S=M.pop(),P!==null&&P.renderEnd(),W},this.compileAsync=function(C,O,$=null){let W=this.compile(C,O,$);return new Promise(q=>{function ut(){if(W.forEach(function(Rt){let Mt=Ht.get(Rt).currentProgram;(Mt===void 0||Mt.isReady())&&W.delete(Rt)}),W.size===0){q(C);return}setTimeout(ut,10)}ie.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let _h=null;function g0(C){_h&&_h(C)}function Nu(){ps.stop()}function Bu(){ps.start()}let ps=new am;ps.setAnimationLoop(g0),typeof self<"u"&&ps.setContext(self),this.setAnimationLoop=function(C){_h=C,nt.setAnimationLoop(C),C===null?ps.stop():ps.start()},nt.addEventListener("sessionstart",Nu),nt.addEventListener("sessionend",Bu),this.render=function(C,O){if(O!==void 0&&O.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;P!==null&&P.renderStart(C,O);let $=nt.enabled===!0&&nt.isPresenting===!0,W=A!==null&&(z===null||$)&&A.begin(E,z);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(O),O=nt.getCamera()),C.isScene===!0&&C.onBeforeRender(E,C,O,z),S=Z.get(C,M.length),S.init(O),S.state.textureUnits=Xt.getTextureUnits(),M.push(S),pt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ct.setFromArrayCamera(O):Q.setFromProjectionMatrix(pt,Di,O.reversedDepth),Tt=this.localClippingEnabled,at=J.init(this.clippingPlanes,Tt),w=dt.get(C,_.length),w.init(),_.push(w),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let Rt=E.xr.getDepthSensingMesh();Rt!==null&&xh(Rt,O,-1/0,E.sortObjects)}xh(C,O,0,E.sortObjects),w.finish(),P!==null&&P.updateLights(S.state.lightsArray),E.sortObjects===!0&&w.sort(Bt,Ie),ae=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,ae&&Ct.addToRenderList(w,C),this.info.autoReset===!0&&this.info.reset(),at===!0&&J.beginShadows();let q=S.state.shadowsArray;if(ht.render(q,C,O),at===!0&&J.endShadows(),(W&&A.hasRenderPass())===!1){let Rt=w.opaque,ft=w.transmissive;if(S.setupLights(),O.isArrayCamera){let Mt=O.cameras;if(ft.length>0)for(let Ut=0,qt=Mt.length;Ut<qt;Ut++){let oe=Mt[Ut];Ou(Rt,ft,C,oe)}ae&&Ct.render(C);for(let Ut=0,qt=Mt.length;Ut<qt;Ut++){let oe=Mt[Ut];Fu(w,C,oe,oe.viewport)}}else ft.length>0&&Ou(Rt,ft,C,O),ae&&Ct.render(C),Fu(w,C,O)}z!==null&&D===0&&(Xt.updateMultisampleRenderTarget(z),Xt.updateRenderTargetMipmap(z)),W&&A.end(E),C.isScene===!0&&C.onAfterRender(E,C,O),mt.resetDefaultState(),G=-1,X=null,M.pop(),M.length>0?(S=M[M.length-1],Xt.setTextureUnits(S.state.textureUnits),at===!0&&J.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,P!==null&&P.renderEnd()};function xh(C,O,$,W){if(C.visible===!1)return;if(C.layers.test(O.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(O);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){let Rt=O.isArrayCamera?ct:Q;if(!C.frustumCulled||C.intersectsFrustum(Rt)){W&&Dt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(pt);let ft=et.update(C),Mt=C.material;Mt.visible&&w.push(C,ft,Mt,$,Dt.z,null,O)}}else if(C.isMesh||C.isLine||C.isPoints){let Rt=O.isArrayCamera?ct:Q;if(!C.frustumCulled||C.intersectsFrustum(Rt)){let ft=et.update(C),Mt=C.material;if(W&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Dt.copy(C.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Dt.copy(ft.boundingSphere.center)),Dt.applyMatrix4(C.matrixWorld).applyMatrix4(pt)),Array.isArray(Mt)){let Ut=ft.groups;for(let qt=0,oe=Ut.length;qt<oe;qt++){let Pt=Ut[qt],ne=Mt[Pt.materialIndex];ne&&ne.visible&&w.push(C,ft,ne,$,Dt.z,Pt,O)}}else Mt.visible&&w.push(C,ft,Mt,$,Dt.z,null,O)}}}let ut=C.children;for(let Rt=0,ft=ut.length;Rt<ft;Rt++)xh(ut[Rt],O,$,W)}function Fu(C,O,$,W){let{opaque:q,transmissive:ut,transparent:Rt}=C;S.setupLightsView($),at===!0&&J.setGlobalState(E.clippingPlanes,$),W&&ot.viewport(tt.copy(W)),q.length>0&&vo(q,O,$),ut.length>0&&vo(ut,O,$),Rt.length>0&&vo(Rt,O,$),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function Ou(C,O,$,W){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let Pt=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new Ai(1,1,{generateMipmaps:!0,type:Pt?Qi:bi,minFilter:Ls,samples:Math.max(4,ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}let ut=S.state.transmissionRenderTarget[W.id],Rt=W.viewport||tt;ut.setSize(Rt.z*E.transmissionResolutionScale,Rt.w*E.transmissionResolutionScale);let ft=E.getRenderTarget(),Mt=E.getActiveCubeFace(),Ut=E.getActiveMipmapLevel();E.setRenderTarget(ut),E.getClearColor(Y),_t=E.getClearAlpha(),_t<1&&E.setClearColor(16777215,.5),E.clear(),ae&&Ct.render($);let qt=E.toneMapping;E.toneMapping=vn;let oe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),at===!0&&J.setGlobalState(E.clippingPlanes,W),vo(C,$,W),Xt.updateMultisampleRenderTarget(ut),Xt.updateRenderTargetMipmap(ut),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let ne=0,ke=O.length;ne<ke;ne++){let Ce=O[ne],{object:ye,geometry:si,material:It,group:ui}=Ce;if(It.side===Ge&&ye.layers.test(W.layers)){let _e=It.side;It.side=ni,It.needsUpdate=!0,ku(ye,$,W,si,It,ui),It.side=_e,It.needsUpdate=!0,Pt=!0}}Pt===!0&&(Xt.updateMultisampleRenderTarget(ut),Xt.updateRenderTargetMipmap(ut))}E.setRenderTarget(ft,Mt,Ut),E.setClearColor(Y,_t),oe!==void 0&&(W.viewport=oe),E.toneMapping=qt}function vo(C,O,$){let W=O.isScene===!0?O.overrideMaterial:null;for(let q=0,ut=C.length;q<ut;q++){let Rt=C[q],{object:ft,geometry:Mt,group:Ut}=Rt,qt=Rt.material;qt.allowOverride===!0&&W!==null&&(qt=W),ft.layers.test($.layers)&&ku(ft,O,$,Mt,qt,Ut)}}function ku(C,O,$,W,q,ut){P!==null&&q.isNodeMaterial&&P.setObject(C,q),C.onBeforeRender(E,O,$,W,q,ut),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),q.onBeforeRender(E,O,$,W,C,ut),q.transparent===!0&&q.side===Ge&&q.forceSinglePass===!1?(q.side=ni,q.needsUpdate=!0,E.renderBufferDirect($,O,W,q,C,ut),q.side=rs,q.needsUpdate=!0,E.renderBufferDirect($,O,W,q,C,ut),q.side=Ge):E.renderBufferDirect($,O,W,q,C,ut),C.onAfterRender(E,O,$,W,q,ut)}function zu(C){let O=0;for(let $ of C)$.texture!==null&&O++;return O}function $r(C,O,$){O.isScene!==!0&&(O=ee);let W=Ht.get(C),q=S.state.lights,ut=S.state.shadowsArray,Rt=q.state.version,ft=K.getParameters(C,q.state,ut,O,$,S.state.lightProbeGridArray),Mt=K.getProgramCacheKey(ft),Ut=W.programs;W.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let qt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;W.envMap=I.get(C.envMap||W.environment,qt),W.envMapRotation=W.environment!==null&&C.envMap===null?O.environmentRotation:C.envMapRotation,Ut===void 0&&(C.addEventListener("dispose",Zt),Ut=new Map,W.programs=Ut,W.programVariants=new Map);let oe=Ut.get(Mt);if(oe!==void 0){if(W.currentProgram===oe&&W.lightsStateVersion===Rt)return Gu(C,ft),oe}else ft.uniforms=K.getUniforms(C),P!==null&&C.isNodeMaterial&&P.build(C,$,ft),C.onBeforeCompile(ft,E),oe=K.acquireProgram(ft,Mt),Ut.set(Mt,oe),W.uniforms=ft.uniforms;let Pt=W.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Pt.clippingPlanes=J.uniform),Gu(C,ft),W.needsLights=y0(C),W.lightsStateVersion=Rt,W.needsLights&&(Pt.ambientLightColor.value=q.state.ambient,Pt.sunLights.value=q.state.sun,Pt.sunLightShadows.value=q.state.sunShadow,Pt.directionalLights.value=q.state.directional,Pt.directionalLightShadows.value=q.state.directionalShadow,Pt.spotLights.value=q.state.spot,Pt.spotLightShadows.value=q.state.spotShadow,Pt.rectAreaLights.value=q.state.rectArea,Pt.ltc_1.value=q.state.rectAreaLTC1,Pt.ltc_2.value=q.state.rectAreaLTC2,Pt.pointLights.value=q.state.point,Pt.pointLightShadows.value=q.state.pointShadow,Pt.hemisphereLights.value=q.state.hemi,Pt.sunShadowMatrix.value=q.state.sunShadowMatrix,Pt.sunShadowCascade.value=q.state.sunShadowCascade,Pt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Pt.spotLightMatrix.value=q.state.spotLightMatrix,Pt.spotLightMap.value=q.state.spotLightMap,Pt.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=zu(S.state.lightProbeGridArray),W.currentProgram=oe,W.uniformsList=null,oe}function _0(C,O,$,W,q){let ut=Ht.get(C),Rt=ut.currentProgram.id+","+W+","+q,ft=ut.programVariants.get(Rt);return ft===void 0?(ft=$r(C,O,$),ut.programVariants.set(Rt,ft)):(ut.currentProgram=ft,ut.uniformsList=null,ut.outputColorSpace=W,ut.toneMapping=q),ft}function Hu(C){if(C.uniformsList===null){let O=C.currentProgram.getUniforms();C.uniformsList=Ir.seqWithValue(O.seq,C.uniforms)}return C.uniformsList}function Gu(C,O){let $=Ht.get(C);$.outputColorSpace=O.outputColorSpace,$.batching=O.batching,$.batchingColor=O.batchingColor,$.instancing=O.instancing,$.instancingColor=O.instancingColor,$.instancingMorph=O.instancingMorph,$.skinning=O.skinning,$.morphTargets=O.morphTargets,$.morphNormals=O.morphNormals,$.morphColors=O.morphColors,$.morphTargetsCount=O.morphTargetsCount,$.numClippingPlanes=O.numClippingPlanes,$.numIntersection=O.numClipIntersection,$.vertexAlphas=O.vertexAlphas,$.vertexTangents=O.vertexTangents,$.toneMapping=O.toneMapping}function x0(C,O,$,W,q){O.isScene!==!0&&(O=ee),Xt.resetTextureUnits();let ut=O.fog,Rt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,ft=z===null?E.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:le.workingColorSpace,Mt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ut=I.get(W.envMap||Rt,Mt),qt=W.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,oe=!!$.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Pt=!!$.morphAttributes.position,ne=!!$.morphAttributes.normal,ke=!!$.morphAttributes.color,Ce=vn;W.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Ce=E.toneMapping);let ye=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,si=ye!==void 0?ye.length:0,It=Ht.get(W),ui=S.state.lights;if(at===!0&&(Tt===!0||C!==X)){let Pe=C===X&&W.id===G;J.setState(W,C,Pe)}let _e=!1,ms=!1;W.version===It.__version?It.needsLights&&It.lightsStateVersion!==ui.state.version||q.isBatchedMesh&&It.batching===!1||!q.isBatchedMesh&&It.batching===!0||q.isBatchedMesh&&It.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&It.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&It.instancing===!1||!q.isInstancedMesh&&It.instancing===!0||q.isSkinnedMesh&&It.skinning===!1||!q.isSkinnedMesh&&It.skinning===!0||q.isInstancedMesh&&It.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&It.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&It.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&It.instancingMorph===!1&&q.morphTexture!==null||It.envMap!==Ut||W.fog===!0&&It.fog!==ut||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==J.numPlanes||It.numIntersection!==J.numIntersection)||It.vertexAlphas!==qt||It.vertexTangents!==oe||It.morphTargets!==Pt||It.morphNormals!==ne||It.morphColors!==ke||It.morphTargetsCount!==si||It.numLightProbeGrids!==zu(S.state.lightProbeGridArray)?_e=!0:(It.outputColorSpace!==ft||It.toneMapping!==Ce)&&(ms=!0):(_e=!0,It.__version=W.version);let ri=It.currentProgram;(_e===!0||ms===!0)&&(ri=ms===!0?_0(W,O,q,ft,Ce):$r(W,O,q),P&&W.isNodeMaterial&&P.onUpdateProgram(W,ri,It));let yo=!1,Xn=!1,gs=!1,de=ri.getUniforms(),Qe=It.uniforms;if(ot.useProgram(ri.program)&&(yo=!0,Xn=!0,gs=!0),W.id!==G&&(G=W.id,Xn=!0),yo||X!==C){ot.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),de.setValue(k,"projectionMatrix",C.projectionMatrix),de.setValue(k,"viewMatrix",C.matrixWorldInverse);let Ye=de.map.cameraPosition;Ye!==void 0&&Ye.setValue(k,Yt.setFromMatrixPosition(C.matrixWorld)),ve.logarithmicDepthBuffer&&de.setValue(k,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&de.setValue(k,"isOrthographic",C.isOrthographicCamera===!0),X!==C&&(X=C,Xn=!0,gs=!0)}if(It.needsLights&&(ui.state.sunShadowMap.length>0&&de.setValue(k,"sunShadowMap",ui.state.sunShadowMap,Xt),ui.state.directionalShadowMap.length>0&&de.setValue(k,"directionalShadowMap",ui.state.directionalShadowMap,Xt),ui.state.spotShadowMap.length>0&&de.setValue(k,"spotShadowMap",ui.state.spotShadowMap,Xt),ui.state.pointShadowMap.length>0&&de.setValue(k,"pointShadowMap",ui.state.pointShadowMap,Xt)),q.isSkinnedMesh){de.setOptional(k,q,"bindMatrix"),de.setOptional(k,q,"bindMatrixInverse");let Pe=q.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),de.setValue(k,"boneTexture",Pe.boneTexture,Xt))}q.isBatchedMesh&&(de.setOptional(k,q,"batchingTexture"),de.setValue(k,"batchingTexture",q._matricesTexture,Xt),de.setOptional(k,q,"batchingIdTexture"),de.setValue(k,"batchingIdTexture",q._indirectTexture,Xt),de.setOptional(k,q,"batchingColorTexture"),q._colorsTexture!==null&&de.setValue(k,"batchingColorTexture",q._colorsTexture,Xt));let zi=$.morphAttributes;if((zi.position!==void 0||zi.normal!==void 0||zi.color!==void 0)&&N.update(q,$,ri),(Xn||It.receiveShadow!==q.receiveShadow)&&(It.receiveShadow=q.receiveShadow,de.setValue(k,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(Qe.envMapIntensity.value=O.environmentIntensity),Qe.dfgLUT!==void 0&&(Qe.dfgLUT.value=Dy()),Xn){if(de.setValue(k,"toneMappingExposure",E.toneMappingExposure),It.needsLights&&v0(Qe,gs),ut&&W.fog===!0&&lt.refreshFogUniforms(Qe,ut),lt.refreshMaterialUniforms(Qe,W,xt,Nt,S.state.transmissionRenderTarget[C.id]),It.needsLights&&It.numLightProbeGrids>0){let Pe=v,Ye=0;for(let on of S.state.lightProbeGridArray)on.texture!==null&&(Pe.textures[Ye]=on.texture,Pe.min[Ye]=on.boundingBox.min,Pe.max[Ye]=on.boundingBox.max,Pe.resolution[Ye]=on.resolution,Pe.intensity[Ye]=on.intensity,Ye++);for(let on in Pe)Pe[on].length=Ye;Qe.probesSH.value=Pe.textures,Qe.probesMin.value=Pe.min,Qe.probesMax.value=Pe.max,Qe.probesResolution.value=Pe.resolution,Qe.probesIntensity.value=Pe.intensity}Ir.upload(k,Hu(It),Qe,Xt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ir.upload(k,Hu(It),Qe,Xt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&de.setValue(k,"center",q.center),de.setValue(k,"modelViewMatrix",q.modelViewMatrix),de.setValue(k,"normalMatrix",q.normalMatrix),de.setValue(k,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let Pe=W.uniformsGroups;for(let Ye=0,on=Pe.length;Ye<on;Ye++){let Wu=Pe[Ye];vt.update(Wu,ri),vt.bind(Wu,ri)}}return ri}function v0(C,O){C.ambientLightColor.needsUpdate=O,C.sunLights.needsUpdate=O,C.sunLightShadows.needsUpdate=O,C.directionalLights.needsUpdate=O,C.directionalLightShadows.needsUpdate=O,C.pointLights.needsUpdate=O,C.pointLightShadows.needsUpdate=O,C.spotLights.needsUpdate=O,C.spotLightShadows.needsUpdate=O,C.rectAreaLights.needsUpdate=O,C.hemisphereLights.needsUpdate=O}function y0(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(C,O,$){let W=Ht.get(C);W.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ht.get(C.texture).__webglTexture=O,Ht.get(C.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:$,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,O){let $=Ht.get(C);$.__webglFramebuffer=O,$.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(C,O=0,$=0){z=C,U=O,D=$;let W=null,q=!1,ut=!1;if(C){let ft=Ht.get(C);if(ft.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(k.FRAMEBUFFER,ft.__webglFramebuffer),tt.copy(C.viewport),gt.copy(C.scissor),Et=C.scissorTest,ot.viewport(tt),ot.scissor(gt),ot.setScissorTest(Et),G=-1;return}else if(ft.__webglFramebuffer===void 0)Xt.setupRenderTarget(C);else if(ft.__hasExternalTextures)Xt.rebindTextures(C,Ht.get(C.texture).__webglTexture,Ht.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let qt=C.depthTexture;if(ft.__boundDepthTexture!==qt){if(qt!==null&&Ht.has(qt)&&(C.width!==qt.image.width||C.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(C)}}let Mt=C.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(ut=!0);let Ut=Ht.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ut[O])?W=Ut[O][$]:W=Ut[O],q=!0):C.samples>0&&Xt.useMultisampledRTT(C)===!1?W=Ht.get(C).__webglMultisampledFramebuffer:Array.isArray(Ut)?W=Ut[$]:W=Ut,tt.copy(C.viewport),gt.copy(C.scissor),Et=C.scissorTest}else tt.copy(zt).multiplyScalar(xt).round(),gt.copy(Kt).multiplyScalar(xt).round(),Et=he;if($!==0&&(W=L),ot.bindFramebuffer(k.FRAMEBUFFER,W)&&ot.drawBuffers(C,W),ot.viewport(tt),ot.scissor(gt),ot.setScissorTest(Et),q){let ft=Ht.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+O,ft.__webglTexture,$)}else if(ut){let ft=O;for(let Mt=0;Mt<C.textures.length;Mt++){let Ut=Ht.get(C.textures[Mt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Mt,Ut.__webglTexture,$,ft)}}else if(C!==null&&$!==0){let ft=Ht.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ft.__webglTexture,$)}G=-1};function Vu(C){let O=Ht.get(C);return(O.__readFormat!==C.format||O.__readType!==C.type)&&(O.__readFormat=C.format,O.__readType=C.type,O.__formatReadable=ve.textureFormatReadable(C.format),O.__typeReadable=ve.textureTypeReadable(C.type)),O}this.readRenderTargetPixels=function(C,O,$,W,q,ut,Rt,ft=0){if(!(C&&C.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Ht.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Rt!==void 0&&(Mt=Mt[Rt]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){let Ut=ot.getBoundFramebuffer(k.READ_FRAMEBUFFER);ot.bindFramebuffer(k.READ_FRAMEBUFFER,Mt);try{let qt=C.textures[ft],oe=qt.format,Pt=qt.type;C.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ft);let ne=Vu(qt);if(ne.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ne.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=C.width-W&&$>=0&&$<=C.height-q&&k.readPixels(O,$,W,q,rt.convert(oe),rt.convert(Pt),ut)}finally{ot.bindFramebuffer(k.READ_FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(C,O,$,W,q,ut,Rt,ft=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Ht.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Rt!==void 0&&(Mt=Mt[Rt]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(O>=0&&O<=C.width-W&&$>=0&&$<=C.height-q){let Ut=ot.getBoundFramebuffer(k.READ_FRAMEBUFFER);ot.bindFramebuffer(k.READ_FRAMEBUFFER,Mt);let qt=C.textures[ft],oe=qt.format,Pt=qt.type;C.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ft);let ne=Vu(qt);if(ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ke=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ke),k.bufferData(k.PIXEL_PACK_BUFFER,ut.byteLength,k.STREAM_READ),k.readPixels(O,$,W,q,rt.convert(oe),rt.convert(Pt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(k.READ_FRAMEBUFFER,Ut);let Ce=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Tp(k,Ce,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ke),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ut),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(ke),k.deleteSync(Ce),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,O=null,$=0){let W=Math.pow(2,-$),q=Math.floor(C.image.width*W),ut=Math.floor(C.image.height*W),Rt=O!==null?O.x:0,ft=O!==null?O.y:0;Xt.setTexture2D(C,0),ot.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,$,0,0,Rt,ft,q,ut),ot.unbindTexture()},this.copyTextureToTexture=function(C,O,$=null,W=null,q=0,ut=0){let Rt,ft,Mt,Ut,qt,oe,Pt,ne,ke,Ce=C.isCompressedTexture?C.mipmaps[ut]:C.image;if($!==null)Rt=$.max.x-$.min.x,ft=$.max.y-$.min.y,Mt=$.isBox3?$.max.z-$.min.z:1,Ut=$.min.x,qt=$.min.y,oe=$.isBox3?$.min.z:0;else{let de=Math.pow(2,-q);Rt=Math.floor(C.width*de),ft=Math.floor(C.height*de),C.isDataArrayTexture?Mt=Ce.depth:C.isData3DTexture?Mt=Math.floor(Ce.depth*de):Mt=1,Ut=0,qt=0,oe=0}W!==null?(Pt=W.x,ne=W.y,ke=W.z):(Pt=0,ne=0,ke=0);let ye=rt.convert(O.format),si=rt.convert(O.type),It;O.isData3DTexture?(Xt.setTexture3D(O,0),It=k.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Xt.setTexture2DArray(O,0),It=k.TEXTURE_2D_ARRAY):(Xt.setTexture2D(O,0),It=k.TEXTURE_2D),ot.activeTexture(k.TEXTURE0),ot.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,O.flipY),ot.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ot.pixelStorei(k.UNPACK_ALIGNMENT,O.unpackAlignment);let ui=ot.getParameter(k.UNPACK_ROW_LENGTH),_e=ot.getParameter(k.UNPACK_IMAGE_HEIGHT),ms=ot.getParameter(k.UNPACK_SKIP_PIXELS),ri=ot.getParameter(k.UNPACK_SKIP_ROWS),yo=ot.getParameter(k.UNPACK_SKIP_IMAGES);ot.pixelStorei(k.UNPACK_ROW_LENGTH,Ce.width),ot.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ce.height),ot.pixelStorei(k.UNPACK_SKIP_PIXELS,Ut),ot.pixelStorei(k.UNPACK_SKIP_ROWS,qt),ot.pixelStorei(k.UNPACK_SKIP_IMAGES,oe);let Xn=C.isDataArrayTexture||C.isData3DTexture,gs=O.isDataArrayTexture||O.isData3DTexture;if(C.isDepthTexture){let de=Ht.get(C),Qe=Ht.get(O),zi=Ht.get(de.__renderTarget),Pe=Ht.get(Qe.__renderTarget);ot.bindFramebuffer(k.READ_FRAMEBUFFER,zi.__webglFramebuffer),ot.bindFramebuffer(k.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ye=0;Ye<Mt;Ye++)Xn&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ht.get(C).__webglTexture,q,oe+Ye),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ht.get(O).__webglTexture,ut,ke+Ye)),k.blitFramebuffer(Ut,qt,Ut+Rt,qt+ft,Pt,ne,Pt+Rt,ne+ft,k.DEPTH_BUFFER_BIT,k.NEAREST);ot.bindFramebuffer(k.READ_FRAMEBUFFER,null),ot.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(q!==0||C.isRenderTargetTexture||Ht.has(C)){let de=Ht.get(C),Qe=Ht.get(O);ot.bindFramebuffer(k.READ_FRAMEBUFFER,F),ot.bindFramebuffer(k.DRAW_FRAMEBUFFER,H);for(let zi=0;zi<Mt;zi++)Xn?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,de.__webglTexture,q,oe+zi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,de.__webglTexture,q),gs?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Qe.__webglTexture,ut,ke+zi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Qe.__webglTexture,ut),q!==0?k.blitFramebuffer(Ut,qt,Ut+Rt,qt+ft,Pt,ne,Pt+Rt,ne+ft,k.COLOR_BUFFER_BIT,k.NEAREST):gs?k.copyTexSubImage3D(It,ut,Pt,ne,ke+zi,Ut,qt,Rt,ft):k.copyTexSubImage2D(It,ut,Pt,ne,Ut,qt,Rt,ft);ot.bindFramebuffer(k.READ_FRAMEBUFFER,null),ot.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else gs?C.isDataTexture||C.isData3DTexture?k.texSubImage3D(It,ut,Pt,ne,ke,Rt,ft,Mt,ye,si,Ce.data):O.isCompressedArrayTexture?k.compressedTexSubImage3D(It,ut,Pt,ne,ke,Ce.width,Ce.height,Mt,ye,Ce.data):k.texSubImage3D(It,ut,Pt,ne,ke,Rt,ft,Mt,ye,si,Ce):C.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ut,Pt,ne,Rt,ft,ye,si,Ce.data):C.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ut,Pt,ne,Ce.width,Ce.height,ye,Ce.data):k.texSubImage2D(k.TEXTURE_2D,ut,Pt,ne,Rt,ft,ye,si,Ce);ot.pixelStorei(k.UNPACK_ROW_LENGTH,ui),ot.pixelStorei(k.UNPACK_IMAGE_HEIGHT,_e),ot.pixelStorei(k.UNPACK_SKIP_PIXELS,ms),ot.pixelStorei(k.UNPACK_SKIP_ROWS,ri),ot.pixelStorei(k.UNPACK_SKIP_IMAGES,yo),ut===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&k.generateMipmap(It),ot.unbindTexture()},this.initRenderTarget=function(C){Ht.get(C).__webglFramebuffer===void 0&&Xt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Xt.setTextureCube(C,0):C.isData3DTexture?Xt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Xt.setTexture2DArray(C,0):Xt.setTexture2D(C,0),ot.unbindTexture()},this.resetState=function(){U=0,D=0,z=null,ot.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};function fe(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new ue;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0,p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let p=n[d].index;for(let m=0;m<p.count;++m)u.push(p.getX(m)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=_m(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let x=0;x<a[h].length;++x)p.push(a[h][x][d]);let m=_m(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function _m(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?_i:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Se(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,p=h.count;d<p;d++)for(let m=0;m<e;m++){let x=h.getComponent(d,m);o.setComponent(d+u,m,x)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Uy=new Float64Array(1),jS=new Int32Array(Uy.buffer);var io=(n,t,e=7,i=2)=>`<circle cx="${n}" cy="${t}" r="${e}" fill="#fff"/><circle cx="${n+i}" cy="${t+1}" r="${e*.55}" fill="#1b1512"/>`,Sn=(n=50,t=13,e,i)=>io(50-t,n,e,i)+io(50+t,n,e,i),eo=(n=66,t=12,e="#1b1512")=>`<path d="M${50-t} ${n}q${t} ${t*1.1} ${t*2} 0" fill="none" stroke="${e}" stroke-width="4" stroke-linecap="round"/>`,Gc=(n=63,t=13)=>`<path d="M${50-t} ${n}h${t*2}q-2 ${t*1.2} -${t} ${t*1.2}t-${t} -${t*1.2}z" fill="#5a1420"/><path d="M${50-t+2} ${n}h${t*2-4}v4h-${t*2-4}z" fill="#fff"/>`,xm=(n=62,t="#ff6b5e")=>`<circle cx="26" cy="${n}" r="5" fill="${t}" opacity=".5"/><circle cx="74" cy="${n}" r="5" fill="${t}" opacity=".5"/>`,vm=[{name:"Uva",bg:"#2f6b3c",art:`<path d="M50 22q-2-10 6-16" stroke="#7a4a22" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M52 18q14-14 28-4q-12 12-28 4z" fill="#6fae3a"/><circle cx="50" cy="56" r="35" fill="#c4e05a"/><ellipse cx="36" cy="37" rx="9" ry="5" fill="#eef9b0" transform="rotate(-32 36 37)"/>${Sn(54)}${Gc(66)}`},{name:"Gamba",bg:"#0f6c7a",art:`<path d="M36 26Q22 2 8 12M62 26Q78 0 92 14" stroke="#d8452e" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M50 18c26 0 34 20 32 42S64 92 44 90c10-6 10-10 6-14C28 76 18 62 18 48S30 18 50 18z" fill="#ff7a59"/><path d="M80 48q-10 6-24 4M80 62q-10 4-22 0M74 76q-8 0-16-6" stroke="#d8452e" stroke-width="4" fill="none" stroke-linecap="round"/>${io(34,42,8,-2)}${io(54,38,8,-2)}<path d="M28 58q10 8 20 0" stroke="#5a1420" stroke-width="4" fill="none" stroke-linecap="round"/>`},{name:"Corcho",bg:"#7b2436",art:`<path d="M24 34q0-20 26-20t26 20l-8 12H32z" fill="#e2b47c"/><path d="M32 46h36l6 40q-24 10-48 0z" fill="#d19a5b"/><path d="M30 44h40" stroke="#a9743a" stroke-width="4"/><g fill="#a9743a"><circle cx="40" cy="26" r="2.5"/><circle cx="60" cy="24" r="2"/><circle cx="34" cy="78" r="2.5"/><circle cx="66" cy="74" r="2.5"/></g>${Sn(56,11,7,0)}${eo(70,9)}`},{name:"Polvor\xF3n",bg:"#a63d6f",art:`<path d="M10 44l14 6-14 14zM90 44l-14 6 14 14z" fill="#fff3d6"/><rect x="18" y="26" width="64" height="56" rx="26" fill="#f7dfb0"/><path d="M24 38q26-16 52 0" stroke="#fff8e6" stroke-width="7" fill="none" stroke-linecap="round"/><g fill="#c98d4b"><circle cx="34" cy="74" r="2"/><circle cx="66" cy="72" r="2.4"/><circle cx="52" cy="78" r="2"/></g>${Sn(52,12)}${xm(62)}${eo(63,8)}`},{name:"Aceituna",bg:"#c94f2c",art:`<ellipse cx="50" cy="54" rx="31" ry="37" fill="#7d9a34"/><ellipse cx="50" cy="20" rx="10" ry="7" fill="#e2422f"/><ellipse cx="36" cy="34" rx="7" ry="4" fill="#b8cf70" transform="rotate(-35 36 34)"/>${Sn(50,12)}<path d="M31 40l12 4M69 40l-12 4" stroke="#35430f" stroke-width="4" stroke-linecap="round"/>${eo(68,9)}`},{name:"Turr\xF3n",bg:"#e0a92e",art:`<rect x="17" y="20" width="66" height="66" rx="9" fill="#8a4a24"/><rect x="17" y="20" width="66" height="14" rx="7" fill="#fff0d0"/><g fill="#f1cf94"><ellipse cx="29" cy="74" rx="6" ry="4"/><ellipse cx="73" cy="78" rx="6" ry="4" transform="rotate(-30 73 78)"/><ellipse cx="72" cy="42" rx="5" ry="3"/></g>${Sn(53,13)}${Gc(66,11)}`},{name:"Rosc\xF3n",bg:"#3d4fa3",art:`<circle cx="50" cy="52" r="36" fill="#dd9a4c"/><path d="M20 38a36 36 0 0 1 60 0l-8 4a26 26 0 0 0-44 0z" fill="#fff4dc"/><g><circle cx="30" cy="28" r="5" fill="#e2422f"/><circle cx="50" cy="20" r="5" fill="#5fae48"/><circle cx="70" cy="28" r="5" fill="#f28a1e"/></g>${Sn(54,13)}<circle cx="50" cy="72" r="7" fill="#5a1420"/>`},{name:"Burbuja",bg:"#174f73",art:`<circle cx="50" cy="52" r="36" fill="#9fdcee"/><path d="M24 44a28 28 0 0 1 18-20" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="83" cy="20" r="7" fill="#9fdcee"/><circle cx="93" cy="36" r="4" fill="#9fdcee"/>${Sn(52,13,8)}${eo(68,8)}${xm(66,"#ff9ec0")}`},{name:"Croqueta",bg:"#2d7d6b",art:`<rect x="22" y="14" width="56" height="76" rx="28" fill="#c97a26"/><g fill="#eaa94c"><circle cx="34" cy="30" r="3"/><circle cx="52" cy="22" r="3"/><circle cx="68" cy="34" r="3"/><circle cx="30" cy="66" r="3"/><circle cx="70" cy="70" r="3"/><circle cx="50" cy="82" r="3"/><circle cx="60" cy="40" r="2"/></g>${Sn(48,11)}${Gc(62,10)}`},{name:"Carb\xF3n",bg:"#d9d2c3",art:`<path d="M28 22l26-10 26 18 8 32-18 24-36 4-22-22 2-28z" fill="#2c2a33"/><path d="M28 22l14 14 38-6M42 36l-8 20" stroke="#4d4a58" stroke-width="4" fill="none"/>${Sn(54,13,8)}<path d="M38 74q12-9 24 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`},{name:"Mandarina",bg:"#5b3a8c",art:`<circle cx="50" cy="56" r="34" fill="#ff9326"/><path d="M50 24q-10-16-26-10q6 14 26 10z" fill="#4c9a3c"/><g fill="#d96f0c"><circle cx="28" cy="70" r="2"/><circle cx="72" cy="72" r="2"/><circle cx="64" cy="34" r="2"/></g>${io(37,52)}<path d="M57 53q7-7 14 0" stroke="#1b1512" stroke-width="4" fill="none" stroke-linecap="round"/>${eo(66,12)}`},{name:"Campana",bg:"#1f7f8e",art:`<circle cx="50" cy="84" r="8" fill="#b57a10"/><path d="M50 12c22 0 26 20 27 38l10 24q-37 12-74 0l10-24c1-18 5-38 27-38z" fill="#f4c23c"/><path d="M34 26q-6 8-6 20" stroke="#fff0b8" stroke-width="6" fill="none" stroke-linecap="round"/>${Sn(48,12)}${Gc(60,10)}`}],Ns=n=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="256" height="256"><circle cx="50" cy="50" r="50" fill="${vm[n].bg}"/><g transform="translate(9 9) scale(.82)">${vm[n].art}</g></svg>`,Bs=n=>"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(n),ym=["#e4412f","#f2b632","#3fa7d6","#7fc241","#f277a8","#ff8330","#8f6be0","#20b39a","#f5efe0","#c23b78","#4c66d9","#a3642f"],Wc=[{name:"Rojos",c:"#e4412f"},{name:"Dorados",c:"#f2b632"},{name:"Azules",c:"#3fa7d6"},{name:"Verdes",c:"#7fc241"}],He=n=>n.team>=0?Wc[n.team].c:ym[n.n%ym.length],Gn=(n,t)=>`<path d="${n}" fill="${t}" stroke="#fff" stroke-width="4" stroke-linejoin="round" paint-order="stroke"/>`,Ny={cava:`${Gn("M32 5l22 22v13L32 19 10 40V27z","#ffd23f")}${Gn("M32 25l22 22v13L32 39 10 60V47z","#ff7a2f")}`,uva:'<circle cx="32" cy="34" r="23" fill="none" stroke="#fff" stroke-width="9"/><circle cx="32" cy="34" r="23" fill="none" stroke="#1b1512" stroke-width="4"/><path d="M32 2v16M32 50v14M0 34h16M48 34h16" stroke="#fff" stroke-width="9"/><path d="M32 4v13M32 51v11M2 34h13M49 34h13" stroke="#1b1512" stroke-width="4"/><circle cx="32" cy="35" r="12.5" fill="#b6dc3c"/><ellipse cx="27.5" cy="30" rx="4" ry="2.4" fill="#f3fbc4" transform="rotate(-35 27.500 30)"/><path d="M32 23q0-6 6-7" stroke="#6a3f1c" stroke-width="3.5" fill="none" stroke-linecap="round"/>',turron:`${Gn("M8 47q-6-9 5-11 2-9 12-6 7-7 15-1 11-3 12 7 11 3 5 12-3 8-12 6-7 7-15 2-9 5-13-2-7 1-9-7z","#8a4a24")}<path d="M16 26l17-9 16 8-17 9z" fill="#fff0d0"/><path d="M16 26l16 8v13l-16-8z" fill="#c9884c"/><path d="M32 34l17-9v13l-17 9z" fill="#a9693d"/><g fill="#fff0d0"><circle cx="22" cy="35" r="2.4"/><circle cx="28" cy="41" r="2"/><circle cx="41" cy="36" r="2.4"/></g><path d="M9 14l5 6M32 5v7M55 14l-5 6" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>`,confeti:`${Gn("M3 33q13-18 29-18t29 18q-13 18-29 18T3 33z","#fff")}<circle cx="32" cy="33" r="12" fill="#2b2a33"/><circle cx="36" cy="29" r="3.5" fill="#fff"/><path d="M9 58L55 8" stroke="#fff" stroke-width="13" stroke-linecap="round"/><path d="M9 58L55 8" stroke="#e4412f" stroke-width="7" stroke-linecap="round"/><g><rect x="8" y="9" width="8" height="8" fill="#ffd23f" transform="rotate(20 12 13)"/><rect x="50" y="48" width="8" height="8" fill="#5ec8ff" transform="rotate(35 54 52)"/><circle cx="26" cy="7" r="4" fill="#ff8ac0"/><circle cx="38" cy="58" r="4" fill="#8fe04a"/></g>`,burbuja:`${Gn("M32 4l23 8v18q0 20-23 31Q9 50 9 30V12z","#38b6ff")}<path d="M32 10l17 6v14q0 15-17 24z" fill="#1d8fe0"/><path d="M17 19v10q0 7 5 13" stroke="#d9f5ff" stroke-width="5" fill="none" stroke-linecap="round"/>`,campana:`${Gn("M5 55q0-7 7-7h30q9 0 9-9V24q0-7 6-7t6 7q0 7-1 12-3 21-20 21H8q-3 0-3-2z","#f4c26a")}<circle cx="25" cy="32" r="20" fill="#e4572f" stroke="#fff" stroke-width="4"/><path d="M25 33q0-5 5-4 6 2 3 9-5 7-13 3-9-7-3-17 8-9 18-3" fill="none" stroke="#ffd9a8" stroke-width="4" stroke-linecap="round"/><path d="M54 19l-3-11M60 19l3-11" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M54 19l-3-11M60 19l3-11" stroke="#c98d3a" stroke-width="2.5" stroke-linecap="round"/><circle cx="57" cy="25" r="2.4" fill="#1b1512"/>`,cohete:`<g transform="rotate(45 32 32)">${Gn("M25 48q7 22 14 0z","#ffd23f")}${Gn("M20 32L8 47v8l14-6zM44 32l12 15v8l-14-6z","#c92f20")}${Gn("M32-3q15 12 13 33 0 12-4 20H23q-4-8-4-20Q17 9 32-3z","#ff5140")}<path d="M32-3q9 7 12 18H20q3-11 12-18z" fill="#fff"/><circle cx="32" cy="27" r="7" fill="#7fd0ff" stroke="#fff" stroke-width="3"/></g>`},no=n=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-3 -3 70 70">${Ny[n]||""}</svg>`,qc=(()=>{let n="",t=0;return[3,4,3,2].forEach((e,i)=>{for(let s=0;s<e;s++){let r=50+(s-(e-1)/2)*19.5,a=36+i*16.3;n+=`<g class="g" style="--i:${t++}"><circle cx="${r}" cy="${a}" r="10.6" fill="#c4e05a"/><ellipse cx="${r-3.6}" cy="${a-4}" rx="3.4" ry="1.9" fill="#f3fbc4" transform="rotate(-35 ${r-3.6} ${a-4})"/></g>`}}),`<svg xmlns="http://www.w3.org/2000/svg" viewBox="8 0 86 98"><path d="M50 30Q48 14 58 6" stroke="#a9743a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M54 20q18-20 36-6q-14 18-36 6z" fill="#6fae3a"/>${n}</svg>`})(),wn=(n,t)=>n.ph&&n.ph!==!0&&t?`/api/r/${t}/photo?id=${n.id}&v=${n.ph}`:n.photo||Bs(Ns(n.av||0)),Vc=new Map;function Ur(n){return Vc.has(n)||Vc.set(n,new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>{Vc.delete(n),e()},i.src=n})),Vc.get(n)}var Mi=n=>{let t=document.createElement("template");return t.innerHTML=n.trim(),t.content.firstElementChild},ge=n=>String(n).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Xc=n=>{let t=Math.floor(n/6e4),e=n%6e4/1e3;return(t?t+":"+e.toFixed(2).padStart(5,"0"):e.toFixed(2)).replace(".",",")};var so=new B;function Bi(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;so.copy(t),so[i]=0,so.normalize();let c=.5*a/(a+o),h=1-so.angleTo(n)/l;return Math.sign(so[e])===1?h*c:o/(a+o)+c+c*(1-h)}var $c=class n extends ci{constructor(t=1,e=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new B,c=new B,h=new B(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,m=u.length/6,x=new B,f=.5/a;for(let g=0,b=0;g<u.length;g+=3,b+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*f,c.y-=Math.sign(c.y)*f,c.z-=Math.sign(c.z)*f,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/m)){case 0:x.set(1,0,0),p[b+0]=Bi(x,c,"z","y",r,i),p[b+1]=1-Bi(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),p[b+0]=1-Bi(x,c,"z","y",r,i),p[b+1]=1-Bi(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),p[b+0]=1-Bi(x,c,"x","z",r,t),p[b+1]=Bi(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),p[b+0]=1-Bi(x,c,"x","z",r,t),p[b+1]=1-Bi(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),p[b+0]=1-Bi(x,c,"x","y",r,t),p[b+1]=1-Bi(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),p[b+0]=Bi(x,c,"x","y",r,t),p[b+1]=1-Bi(x,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var bm=new B,Mm=new Ti,Sm=new $i(0,0,0,"YXZ"),ou=new B(1,1,1),lu=new ce,Yc=new ce,jc=new ce().makeScale(0,0,0),te=(n,t,e=0)=>{n=n.index?n.toNonIndexed():n;let i=n.attributes.position.count,s=new Float32Array(i*3),r=new Ft(t),a=new Float32Array(i).fill(e);for(let o=0;o<i;o++)r.toArray(s,o*3);return n.setAttribute("color",new Se(s,3)),n.setAttribute("tint",new Se(a,1)),n.deleteAttribute("uv"),n},wm=(n,t,e,i,s,r,a,o=2)=>new $c(n,t,e,o,i).translate(s,r,a),Em=(n,t,e,i,s,r=1,a=1,o=0)=>{let l=n.attributes.position;for(let c=0;c<l.count;c++){let h=Math.max(0,Math.min(1,(l.getZ(c)-t)/(e-t)));l.setX(c,l.getX(c)*(i+(s-i)*h)),l.setY(c,o+(l.getY(c)-o)*(r+(a-r)*h))}return n.computeVertexNormals(),n},By=(n,t,e,i=8)=>{let s=new B().subVectors(t,n),r=new Fe(e,e,s.length(),i);return r.applyQuaternion(new Ti().setFromUnitVectors(new B(0,1,0),s.clone().normalize())),r.translate((n.x+t.x)/2,(n.y+t.y)/2,(n.z+t.z)/2)},Tm=(n,t,e)=>new B(n,t,e),Nr="#25242d",hu="#d5dbe2",Fs="#fff4dc",Cm="#ffc93c";function du(n,t,e){if(e>1)return fe([te(new Fe(n,n,t,12).rotateZ(Math.PI/2),Nr),te(new Fe(n*.55,n*.55,t*1.03,8).rotateZ(Math.PI/2),hu)]);let i=t/2,s=e?14:26,r=[[.55,-i],[.86,-i],[.97,-i*.72],[1,-i*.3],[1,i*.3],[.97,i*.72],[.86,i],[.55,i]].map(([o,l])=>new st(o*n,l)),a=[te(new Rs(r,s).rotateZ(Math.PI/2),Nr),te(new Fe(n*.56,n*.56,t*.82,s).rotateZ(Math.PI/2),hu),te(new Fe(n*.2,n*.2,t*1.06,8).rotateZ(Math.PI/2),Cm)];for(let o=0;o<5;o++)a.push(te(new ci(t*.94,n*.5,n*.13).translate(0,n*.32,0).rotateX(o/5*6.283),"#8d949e"));return fe(a)}var Rm=[[-1.03,.43,-1.2,.43,.44],[1.03,.43,-1.2,.43,.44],[-1.12,.54,1.12,.54,.62],[1.12,.54,1.12,.54,.62]];function Im(n){let t=n?1:3,e=[],i=n>1?(s,r,a,o,l,c,h)=>Math.min(s,r,a)<.33?new ci(s,r,a).translate(l,c,h):wm(s,r,a,o,l,c,h,1):wm;e.push(te(i(1.75,.16,3.5,.07,0,.3,0,t),Nr)),e.push(te(Em(i(1.28,.5,1.75,.2,0,.58,-1.12,t),-2,-.25,.62,1.05,.62,1.12,.34),"#fff",1)),e.push(te(Em(i(.36,.06,1.7,.03,0,.86,-1.1,t),-2,-.25,.7,1.1,1,1).rotateX(.115).translate(0,-.075,0),Fs)),e.push(te(i(2,.2,.3,.1,0,.34,-2.02,t),Fs),te(i(1.2,.12,.34,.06,0,.5,-2.02,t),"#fff",1));for(let s of[-1,1])e.push(te(i(.5,.42,1.35,.19,s*.86,.5,0,t),"#fff",1),te(i(.1,.1,1.05,.05,s*1.1,.58,0,t),Fs)),e.push(te(new Fe(.15,.19,.95,n?8:14).rotateX(1.25).translate(s*.36,.82,1.72),hu),te(new Fe(.11,.11,.04,8).rotateX(1.25).translate(s*.36,.975,2.17),"#3a3036")),e.push(te(new vi(.13,n?6:12,n?5:8).translate(s*.4,.66,-1.83),Cm)),e.push(te(i(.09,.55,.3,.04,s*.55,1.12,1.55,t),Nr)),e.push(te(By(Tm(s*.42,1.36,.32),Tm(s*.3,1.12,-.34),.1,n?6:10),"#fff",1),te(new vi(.15,n?6:12,n?5:8).translate(s*.27,1.12,-.38),Fs));return e.push(te(i(1.1,.95,.3,.14,0,.98,.92,t).rotateX(-.1),Nr),te(i(.9,.5,.75,.14,0,.66,1.38,t),"#4b4a57")),e.push(te(i(1.95,.1,.48,.05,0,1.42,1.62,t),"#fff",1),te(i(.09,.32,.56,.04,-.98,1.45,1.62,t),Fs),te(i(.09,.32,.56,.04,.98,1.45,1.62,t),Fs)),e.push(te(new Ji(.27,.05,n?5:8,n?10:20).rotateX(-.45).translate(0,1.08,-.44),Nr)),e.push(te(new zn(.36,.42,n?4-n:6,n?8:16).translate(0,1.18,.4),"#fff",1),te(new Fe(.24,.28,.14,12).translate(0,1.66,.38),Fs)),e}var Am=n=>fe([...Im(n),...Rm.map(([t,e,i,s,r])=>du(s,r,n).translate(t,e,i))]),Fy,Pm=()=>Fy||={fleet:Am(1),far:Am(2),hero:fe(Im(!1)),wf:du(.43,.44),wr:du(.54,.62),flame:fe([-1,1].flatMap(n=>[te(new Zi(.24,1.5,8).rotateX(Math.PI/2).translate(n*.36,1,2.9),"#ff8a1e"),te(new Zi(.13,1,8).rotateX(Math.PI/2).translate(n*.36,1,2.68),"#fff2b0")])),bub:new vi(2.5,20,14).translate(0,1.4,0),sh:new ii(4.6,5.8).rotateX(-Math.PI/2)},Zc;function Oy(){if(Zc)return Zc;let n=document.createElement("canvas");n.width=n.height=256;let t=n.getContext("2d"),e=t.createLinearGradient(0,0,0,256);return e.addColorStop(0,"#ffffff"),e.addColorStop(.45,"#d2d2d8"),e.addColorStop(.62,"#8f8c9c"),e.addColorStop(1,"#4e4a60"),t.fillStyle=e,t.fillRect(0,0,256,256),e=t.createRadialGradient(92,66,2,92,66,70),e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.28,"rgba(255,255,255,.75)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,256,256),e=t.createRadialGradient(128,128,96,128,128,128),e.addColorStop(0,"rgba(255,220,190,0)"),e.addColorStop(1,"rgba(255,220,190,.5)"),t.fillStyle=e,t.fillRect(0,0,256,256),Zc=new Ni(n),Zc}function Qc(n={},t=null){let e=new Ri({matcap:Oy(),vertexColors:!0,...n});return e.onBeforeCompile=i=>{i.uniforms.uT={value:t||new Ft("#fff")},i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute float tint;
uniform vec3 uT;`).replace("#include <color_vertex>",`vColor = vec4(1.0);
#ifdef USE_INSTANCING_COLOR
 vec3 tc = instanceColor.rgb;
#else
 vec3 tc = uT;
#endif
 vColor.rgb = color * mix(vec3(1.0), tc, tint);`),i.fragmentShader=i.fragmentShader.replace("vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;","vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb * 1.35 + smoothstep(.9, 1.0, matcapColor.g) * .5;")},e.customProgramCacheKey=()=>"kart"+(n.transparent?"t":""),e}var cu,Lm=()=>{if(cu)return cu;let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,14,64,64,62);return e.addColorStop(0,"rgba(0,0,0,.62)"),e.addColorStop(.6,"rgba(0,0,0,.34)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),cu=new Ni(n)},cs=192,hs=264;function Br(n,t,e,i,s){n.clearRect(t,e,cs,hs),n.save(),n.translate(t,e),n.scale(.75,.75),n.save(),n.beginPath(),n.arc(128,224,118,0,7),n.fillStyle="#fff",n.fill(),n.beginPath(),n.arc(128,224,112,0,7),n.fillStyle=i,n.fill(),n.beginPath(),n.arc(128,224,101,0,7),n.clip(),s&&n.drawImage(s,27,123,202,202),n.restore(),n.save(),n.translate(128,122),n.rotate(-.12),n.beginPath(),n.moveTo(0,-104),n.lineTo(54,8),n.quadraticCurveTo(0,28,-54,8),n.closePath(),n.fillStyle=i,n.fill(),n.save(),n.clip(),n.strokeStyle="rgba(255,244,220,.95)",n.lineWidth=13;for(let r=-1;r<4;r++)n.beginPath(),n.moveTo(-60,-60+r*34),n.lineTo(60,-92+r*34),n.stroke();n.restore(),n.strokeStyle="#fff",n.lineWidth=5,n.lineJoin="round",n.stroke(),n.restore(),n.beginPath(),n.arc(114,21,18,0,7),n.fillStyle="#fff4dc",n.fill(),n.restore()}var th=(n,t)=>Ur(wn(n,t)).catch(()=>Ur(Bs(Ns(n.av||0)))),ky=`attribute vec3 iPos; attribute vec4 iInfo; varying vec2 vUv; uniform vec2 uGrid; uniform float uSize;
void main(){ float c = mod(iInfo.x, uGrid.x), r = floor(iInfo.x / uGrid.x); vUv = vec2((c + uv.x) / uGrid.x, 1.0 - (r + 1.0 - uv.y) / uGrid.y);
 vec4 mv = viewMatrix * vec4(iPos, 1.0); vec2 q = position.xy * vec2(1.85 / iInfo.z, 2.55 * iInfo.z) * uSize * iInfo.w; float s = sin(iInfo.y), k = cos(iInfo.y); mv.xy += vec2(q.x * k - q.y * s, q.x * s + q.y * k); gl_Position = projectionMatrix * mv; }`,zy=`uniform sampler2D map; uniform float uA; varying vec2 vUv; void main(){ vec4 c = texture2D(map, vUv); if (c.a < .4) discard; gl_FragColor = vec4(c.rgb, uA); #include <colorspace_fragment>
}`.replace("uA); #include",`uA);
#include`),Jc=class{constructor(t,e,{code:i,big:s,opacity:r=1}){let a=this.n=Math.max(1,e.length),o=Pm(),l=r<1,c=s?o.fleet:o.far;this.i=new Map(e.map((y,v)=>[y.id,v])),this.m=[];let h=(y,v,w=0)=>{let S=new Yi(y,v,a);S.frustumCulled=!1,S.renderOrder=w,S.instanceMatrix.setUsage(Ja);for(let _=0;_<a;_++)S.setMatrixAt(_,jc);return t.add(S),this.m.push(S),S};this.sh=h(o.sh,new De({map:Lm(),transparent:!0,depthWrite:!1,opacity:l?.5:1}),1),l&&(this.pre=h(c,new De({colorWrite:!1,transparent:!0}),2)),this.body=h(c,Qc(l?{transparent:!0,opacity:r,depthWrite:!1}:{}),3),this.pre&&(this.pre.instanceMatrix=this.body.instanceMatrix);let u=new Ft;e.forEach((y,v)=>this.body.setColorAt(v,u.set(He(y)))),this.fl=h(o.flame,new De({vertexColors:!0,transparent:l,opacity:l?.7:1}),4),this.bub=h(o.bub,new De({color:"#8fe0ff",transparent:!0,opacity:l?.16:.3,depthWrite:!1}),6);let d=Math.min(a,8),p=Math.ceil(a/d),m=document.createElement("canvas");m.width=d*cs,m.height=p*hs;let x=m.getContext("2d"),f=this.tex=new Ni(m);f.colorSpace=Xe,f.anisotropy=2,e.forEach((y,v)=>{let w=S=>{Br(x,v%d*cs,Math.floor(v/d)*hs,He(y),S),clearTimeout(this.up),this.up=setTimeout(()=>{f.needsUpdate=!0},60)};w(),th(y,i).then(w).catch(()=>{})});let g=new ii(1,1),b=new ka;b.index=g.index,b.setAttribute("position",g.attributes.position),b.setAttribute("uv",g.attributes.uv),b.instanceCount=a,this.hp=new On(new Float32Array(a*3),3).setUsage(Ja),this.hi=new On(new Float32Array(a*4),4).setUsage(Ja),b.setAttribute("iPos",this.hp),b.setAttribute("iInfo",this.hi),this.head=new Ot(b,new yi({vertexShader:ky,fragmentShader:zy,transparent:l,uniforms:{map:{value:f},uGrid:{value:new st(d,p)},uSize:{value:1},uA:{value:l?Math.min(1,r+.22):1}}})),this.head.frustumCulled=!1,this.head.renderOrder=5,t.add(this.head)}set(t,e,i,s){let r=this.i.get(t);if(r==null)return;if(e.hide){for(let l of this.m)l!==this.pre&&l.setMatrixAt(r,jc);this.hi.setXYZW(r,r,0,1,0);return}lu.compose(bm.set(i.x,i.y+e.lift,i.z),Mm.setFromEuler(Sm.set(e.pitch,e.ry,e.roll)),ou.set(1,1,1)),this.body.setMatrixAt(r,lu);let o=e.hy<-.2?0:Math.max(.45,1-e.hy*.05);Yc.compose(bm.set(i.x,e.gy+.12,i.z),Mm.setFromEuler(Sm.set(Math.atan(i.ty),e.ry,0)),ou.set(o,1,o)),ou.set(1,1,1),this.sh.setMatrixAt(r,Yc),e.hot?this.fl.setMatrixAt(r,Yc.copy(lu).multiply(new ce().makeScale(e.rk?1.5:1,1,1+(e.rk?.35:.05)+Math.random()*.16))):this.fl.setMatrixAt(r,jc),e.sh?this.bub.setMatrixAt(r,Yc.makeScale(1,1,1).setPosition(i.x,i.y,i.z)):this.bub.setMatrixAt(r,jc),this.hp.setXYZ(r,i.x+e.bx*.3,i.y+2.62+e.lift,i.z+e.bz*.3),this.hi.setXYZW(r,r,e.hr,e.sq,1)}flush(){for(let t of this.m)t!==this.pre&&(t.instanceMatrix.needsUpdate=!0);this.hp.needsUpdate=this.hi.needsUpdate=!0}},Kc=class{constructor(t,e,i){let s=Pm(),r=He(e),a=Qc({},new Ft(r));this.g=new je,this.b=new je,this.b.rotation.order="YXZ",this.g.add(this.b),this.b.add(new Ot(s.hero,a)),this.w=Rm.map(([h,u,d],p)=>{let m=new je,x=new Ot(p<2?s.wf:s.wr,a);return m.position.set(h,u,d),m.add(x),this.b.add(m),{s:m,m:x}}),this.sh=new Ot(s.sh,new De({map:Lm(),transparent:!0,depthWrite:!1})),this.sh.rotation.order="YXZ",this.sh.position.y=.11,this.sh.renderOrder=1,this.g.add(this.sh),this.fl=new Ot(s.flame,new De({vertexColors:!0})),this.b.add(this.fl),this.bub=new Ot(s.bub,new De({color:"#8fe0ff",transparent:!0,opacity:.3,depthWrite:!1})),this.bub.renderOrder=6,this.g.add(this.bub);let o=document.createElement("canvas");o.width=cs,o.height=hs;let l=o.getContext("2d"),c=new Ni(o);c.colorSpace=Xe,Br(l,0,0,r),th(e,i).then(h=>{Br(l,0,0,r,h),c.needsUpdate=!0}).catch(()=>{}),this.head=new Fn(new _n({map:c,alphaTest:.4})),this.g.add(this.head),t.add(this.g),this.spin=0}set(t,e,i,s,r){this.g.visible=!t.hide,this.g.position.set(e.x,e.y,e.z),this.b.position.y=t.lift,this.b.rotation.set(t.pitch,t.ry,t.roll),this.sh.rotation.set(Math.atan(e.ty),t.ry,0),this.sh.position.y=.12-t.hy,this.sh.visible=t.hy>-.2,this.sh.scale.setScalar(Math.max(.45,1-t.hy*.05)),this.spin=(this.spin+s*i*1.4)%6.283,this.w.forEach(({s:a,m:o},l)=>{o.rotation.x=-this.spin,l<2&&(a.rotation.y=-(r||0)*.5)}),this.fl.visible=t.hot,t.hot&&this.fl.scale.set(t.rk?1.5:1,1,1+(t.rk?.35:.05)+Math.random()*.16),this.bub.visible=t.sh,this.head.scale.set(1.6/t.sq,2.2*t.sq,1),this.head.material.rotation=t.hr,this.head.position.set(t.bx*.3,2.5+t.lift,t.bz*.3)}};function Dm(n,t,e,i,s){let r=t.fl|0,a=r&Me.DRIFTL?-1:r&Me.DRIFTR?1:0,o=h=>1-Math.exp(-i*h);n.yaw+=((t.h||0)+a*.19-n.yaw)*o(9),n.rl+=((a?-a*.05:-(t.st||0)*.05)-n.rl)*o(9),r&Me.SPIN?n.spin+=i*13:n.spin&&(n.spin=n.spin%6.283+i*13,n.spin>=6.283&&(n.spin=0)),n.ry=Math.atan2(-e.tx,-e.tz)-n.yaw-n.spin;let l=t.y||0,c=i>0?(l-(n.py??l))/i:0;return n.py=l,n.tilt=(n.tilt||0)+(Math.max(-.5,Math.min(.5,c*.035))-(n.tilt||0))*o(8),r&Me.TRICK?n.flip=Math.min(1,(n.flip||0)+i*1.9):n.flip=0,n.pitch=Math.atan(e.ty)+n.tilt,n.roll=n.rl+(r&Me.OFF?Math.sin(s*38+n.bob)*.04:0),n.flip&&(n.roll+=n.flip*6.283),n.lift=(n.flip?Math.sin(n.flip*Math.PI)*.9:0)+Math.abs(Math.sin(s*15+n.bob))*.035+(r&Me.SPIN?Math.abs(Math.sin(n.spin))*.5:0),n.sq=1+Math.sin(s*9+n.bob)*.03,n.hr=-n.yaw*.22+(r&Me.SPIN?Math.sin(n.spin*2)*.5:0),n.hot=!!(r&(Me.BOOST|Me.ROCKET)),n.rk=!!(r&Me.ROCKET),n.sh=!!(r&Me.SHIELD),n.bx=-e.tx*1.25,n.bz=-e.tz*1.25,n.dr=a,n}var Hy={city:{sky:["#0b1a3a","#28397a","#e07a5a"],fog:"#43467a",fogD:[100,350],ground:"#1d434a",road:"#3a3d52",side:"#24564a",curb:["#e4412f","#fff4dc"],wall:"#f2c14e",wall2:"#e4412f",skirt:"#4b4f6b",sun:["#ffe2b8",2],amb:["#a4b4ff","#4a6a60",2.1],stars:!0},snow:{sky:["#3f9fd0","#9fdcf0","#fff1dc"],fog:"#d9eef2",fogD:[110,380],ground:"#eef6f7",road:"#7a6a72",side:"#fbf4ea",curb:["#c8324a","#ffffff"],wall:"#8a4a24",wall2:"#f1cf94",skirt:"#a9693d",sun:["#fff6e0",2.4],amb:["#d8f2ff","#e8dccb",1.8]},harbor:{sky:["#4a2a6e","#e8596a","#ffc46b"],fog:"#f08a6a",fogD:[120,420],ground:"#1f6f86",road:"#5b4a5e",side:"#d9a066",curb:["#fff4dc","#1f7f8e"],wall:"#fff4dc",wall2:"#e4412f",skirt:"#7a4a3a",sun:["#ffd09a",2.3],amb:["#ffc0b0","#4a5a80",1.7]}},ds=n=>new Ft(n),En=(n,t)=>{n=n.index?n.toNonIndexed():n;let e=n.attributes.position.count,i=new Float32Array(e*3),s=ds(t);for(let r=0;r<e;r++)s.toArray(i,r*3);return n.setAttribute("color",new Se(i,3)),n.deleteAttribute("uv"),n},Ke=(n,t,e,i,s,r,a,o=0)=>{let l=new ci(n,t,e);return o&&l.rotateX(o),l.translate(i,s,r),En(l,a)},Ee=(n,t,e,i,s,r,a,o=10,l)=>{let c=new Fe(n,t,e,o);return l&&c.rotateZ(Math.PI/2),c.translate(i,s,r),En(c,a)},Re=(n,t,e,i,s,r=1)=>{let a=new es(n,r);return a.translate(t,e,i),En(a,s)};var uu=n=>()=>(n=n*16807%2147483647)/2147483647,ti=(n,t,e)=>{let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new Ni(i);return s.colorSpace=Xe,s};function Fr(n,t,e,i,s,r,a,o,l=0){let c=n.L;o&&(o=c/Math.round(c/o));let h=[],u=[],d=[],p=[],m={};for(let g=0;g<=c;g++){let b=g%c;se(n,b,0,m);let y=typeof e=="function"?e(m.y,b):m.y+e,v=typeof s=="function"?s(m.y,b):m.y+s;if(h.push(m.x-m.tz*t,y,m.z+m.tx*t,m.x-m.tz*i,v,m.z+m.tx*i),r){let w=ds(r(b));u.push(w.r,w.g,w.b,w.r,w.g,w.b)}if(l?d.push(-l*g/o,l<0?1:0,-l*g/o,l<0?0:1):o&&d.push(0,g/o,1,g/o),g<c&&!n.inGap(g)&&!n.inGap(g+1)){let w=g*2;p.push(w,w+1,w+2,w+1,w+3,w+2)}}let x=new ue;x.setAttribute("position",new kt(h,3)),r&&x.setAttribute("color",new kt(u,3)),o&&x.setAttribute("uv",new kt(d,2)),x.setIndex(p),x.computeVertexNormals();let f=new Ot(x,a);return f.matrixAutoUpdate=!1,f}function Gy(n,t){return ti(512,112,e=>{e.font='800 60px "Figtree Variable", sans-serif';let i=Math.min(490,e.measureText(n).width+56);e.fillStyle="rgba(14,42,34,.9)",e.beginPath(),e.roundRect(256-i/2,12,i,86,43),e.fill(),e.fillStyle=t,e.beginPath(),e.arc(256-i/2+28,55,10,0,7),e.fill(),e.fillStyle="#fff4dc",e.textAlign="center",e.textBaseline="middle",e.fillText(n,266,58,i-50)})}var eh=class n{constructor(t,e,{code:i="",big:s=!1,dpr:r=2}={}){this.T=e,this.code=i,this.big=s,this.karts=new Map,this.fc=0,this.th=Hy[e.theme];let a=this.r=new Pr({canvas:t,antialias:!0,powerPreference:"high-performance"});this.maxPR=Math.min(devicePixelRatio||1,r),this.pr=this.maxPR,a.setPixelRatio(this.pr),this.scene=new Ts,this.cam=new ei(70,1,.3,900),this.tmp={},this.v=new B,this.look=new B,this.stat=[],this.build(),this.sc(new Ot(fe(this.stat),this.vc)).receiveShadow=!0,this.stat=null,this.parts(),this.resize(),a.compile(this.scene,this.cam)}resize(){let t=this.r.domElement,e=t.clientWidth||innerWidth,i=t.clientHeight||innerHeight;e===this.w&&i===this.hh||(this.w=e,this.hh=i,this.r.setSize(e,i,!1),this.cam.aspect=e/i,this.cam.updateProjectionMatrix())}people(t,e){let i=t.find(s=>s.id===e);i&&(this.hero=new Kc(this.scene,i,this.code)),this.fleet=new Jc(this.scene,t.filter(s=>s!==i),{code:this.code,big:this.big,opacity:this.big?1:.38});for(let s of t){let r={p:s,c:He(s),spin:0,yaw:0,rl:0,bob:Math.random()*9};this.karts.set(s.id,r),this.big&&this.label(r)}this.big&&(this.fleet.body.castShadow=!0,this.gm.castShadow=!0,this.fleet.sh.material.opacity=.45),this.r.compile(this.scene,this.cam)}streaks(t,e){if(!this.sl){let a=new Float32Array(204),o=new ue;o.setAttribute("position",new Se(a,3)),this.sl=new ya(o,new Mr({color:"#ffffff",transparent:!0,opacity:0,fog:!1,depthTest:!1})),this.sl.frustumCulled=!1,this.sl.renderOrder=9,this.sl.q=Array.from({length:34},()=>({a:Math.random()*6.28,r:1.5+Math.random()*1.6,z:Math.random()*14})),this.cam.add(this.sl),this.scene.add(this.cam)}let i=this.sl.material;if(i.opacity+=((t?.55:0)-i.opacity)*Math.min(1,e*8),this.sl.visible=i.opacity>.02,!this.sl.visible)return;let s=this.sl.geometry.attributes.position;this.sl.q.forEach((r,a)=>{r.z-=e*38,r.z<1&&(r.z=14,r.a=Math.random()*6.28);let o=Math.cos(r.a)*r.r,l=Math.sin(r.a)*r.r*1.5;s.setXYZ(a*2,o,l,-r.z),s.setXYZ(a*2+1,o,l,-r.z-1.7)}),s.needsUpdate=!0}near(t){let e=this.T.L;this.cm.visible=be(t+110,e)<175||be(t-this.ms+110,e)<150}sc(t){return t.matrixAutoUpdate=!1,t.updateMatrix(),this.scene.add(t),t}pace(t){t>.4||(this.ft=(this.ft||16)*.95+t*1e3*.05,!(++this.fc<70||this.lock)&&(this.fc=0,this.try&&(this.ft>this.try*.9&&(this.pr=this.old,this.lock=!0,this.r.setPixelRatio(this.pr)),this.try=0),this.ft>20&&this.pr>1&&!this.lock&&(this.old=this.pr,this.try=this.ft,this.pr=Math.max(1,this.pr*.78),this.r.setPixelRatio(this.pr))))}build(){let t=this.T,e=this.th,i=this.scene,s=uu(77+t.L);i.fog=new Es(e.fog,...e.fogD);let r=new vi(700,24,14),a=r.attributes.position,o=[],[l,c,h]=e.sky.map(ds);for(let U=0;U<a.count;U++){let D=a.getY(U)/700,z=new Ft;D>.34?z.copy(c).lerp(l,Math.min(1,(D-.34)*1.8)):z.copy(h).lerp(c,Math.max(0,(D+.02)/.36)),o.push(z.r,z.g,z.b)}if(r.setAttribute("color",new kt(o,3)),this.sky=new Ot(r,new De({vertexColors:!0,side:ni,fog:!1,depthWrite:!1})),this.sky.renderOrder=-1,i.add(this.sky),e.stars){let U=[];for(let z=0;z<420;z++){let G=s()*6.28,X=.18+s()*.8,tt=Math.sqrt(1-X*X);U.push(Math.cos(G)*tt*640,X*640,Math.sin(G)*tt*640)}let D=new ue;D.setAttribute("position",new kt(U,3)),this.stars=new xn(D,new ji({color:"#fff4dc",size:2.2,sizeAttenuation:!1,fog:!1})),i.add(this.stars)}i.add(new Na(...e.amb));let u=new Oa(...e.sun);u.position.set(-60,90,40),i.add(u),this.sun=u,this.big&&(this.r.shadowMap.enabled=!0,this.r.shadowMap.type=$l,u.castShadow=!0,u.shadow.mapSize.set(2048,2048),Object.assign(u.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:10,far:260}),u.shadow.bias=-.0012,i.add(u.target));let d=new Ot(new As(700,40).rotateX(-Math.PI/2),new gi({map:this.floor(s)}));d.position.y=t.theme==="harbor"?-2.2:-.05,i.add(d);let p=d.position.y,m=new gi({vertexColors:!0,side:Ge});this.vc=m;let x=ti(512,512,U=>{U.fillStyle=e.road,U.fillRect(0,0,512,512);for(let D=0;D<5200;D++){U.fillStyle=`rgba(${s()>.5?"255,255,255":"0,0,0"},${s()*.075})`;let z=1+s()*3;U.fillRect(s()*512,s()*512,z,z)}for(let[D,z]of[[150,44],[362,44]]){let G=U.createLinearGradient(D-z,0,D+z,0);G.addColorStop(0,"rgba(0,0,0,0)"),G.addColorStop(.5,"rgba(0,0,0,.2)"),G.addColorStop(1,"rgba(0,0,0,0)"),U.fillStyle=G,U.fillRect(D-z,0,z*2,512)}U.fillStyle="rgba(255,244,220,.92)",U.beginPath(),U.roundRect(249,20,14,210,7),U.fill(),U.fillRect(12,0,9,512),U.fillRect(491,0,9,512)});x.wrapT=Xi,x.anisotropy=8,this.sc(Fr(t,-8,0,8,0,null,new gi({map:x,side:Ge}),14)).receiveShadow=!0;let f=U=>e.curb[Math.floor(U/3)%2],g=U=>ds(e.side).offsetHSL(0,0,Math.floor(U/8)%2?.025:0),b=U=>Math.floor(U/6)%4?e.wall:e.wall2,y=11.8+1.1,v=ti(1024,64,U=>{[["UVALIMPIADAS","#e4412f","#fff4dc"],["\xA1FELIZ 2027!","#fff4dc","#a92619"],["12 UVAS, 12 VUELTAS","#1f6b43","#d8f07a"],["CAVA & TURR\xD3N","#f2b632","#4a2408"]].forEach(([z,G,X],tt)=>{U.fillStyle=G,U.fillRect(tt*256,0,256,64),U.fillStyle=X,U.fillRect(tt*256,0,256,5),U.fillRect(tt*256,59,256,5),U.font='30px "Bowlby One", sans-serif',U.textAlign="center",U.textBaseline="middle",U.fillText(z,tt*256+128,34,226)})});v.wrapS=v.wrapT=Xi,v.anisotropy=8;let w=new gi({map:v,side:Ge});for(let U of[-1,1]){let D=(z,G,X,tt,gt)=>this.stat.push((U>0?Fr(t,z,G,X,tt,gt,m):Fr(t,-X,tt,-z,G,gt,m)).geometry.toNonIndexed());D(8-.05,.02,8+.3,.14,f),D(8+.3,.14,8+1.05,.02,f),D(8+1.05,.02,y,.02,g),U<0&&i.add(Fr(t,-y,1.05,-y,-.02,null,w,34,-1),Fr(t,y,-.02,y,1.05,null,w,34,1)),D(y,1.05,y+.35,1.05,()=>e.wall2),D(y+.35,1.05,y+.35,z=>z>4?z-1.3:p-.5,()=>e.skirt)}this.stat.push(Fr(t,y+.35,U=>U>4?U-1.3:p,-y-.35,U=>U>4?U-1.3:p,()=>e.skirt,m).geometry.toNonIndexed());let S=(U,D)=>{let z=1e9;for(let G=0;G<t.L;G+=3){let X=t.p[G];z=Math.min(z,(X[0]-U)**2+(X[2]-D)**2)}return Math.sqrt(z)},_=[];for(let U=0;U<t.L;U+=16)if(t.p[U][1]>4&&!t.inGap(U))for(let D of[-1,1]){let z=se(t,U,D*(y-.5)),G=!0;for(let X=0;X<t.L;X+=2)Math.abs(t.p[X][1]-z.y)>4&&Math.hypot(t.p[X][0]-z.x,t.p[X][2]-z.z)<y+2&&(G=!1);G&&_.push(Ee(.9,1.2,z.y-p,z.x,(z.y+p)/2-.6,z.z,e.skirt,8))}this.stat.push(..._);let M=ti(256,64,U=>{for(let D=0;D<16;D++)for(let z=0;z<4;z++)U.fillStyle=(D+z)%2?"#1b1512":"#fff4dc",U.fillRect(D*16,z*16,16,16)}),A=(U,D,z,G=0)=>(se(t,D,z,this.tmp),U.position.set(this.tmp.x,this.tmp.y+G,this.tmp.z),U.rotation.y=Math.atan2(-this.tmp.tx,-this.tmp.tz),U);i.add(A(new Ot(new ii(16,3.4).rotateX(-Math.PI/2),new gi({map:M})),0,0,.05));let E=(U,D,z,G)=>{let X=new je,tt=y+.8;X.add(new Ot(fe([Ee(.55,.7,11,-tt,5,0,z),Ee(.55,.7,11,tt,5,0,z),Ke(tt*2+2,3.6,.8,0,11.2,0,z),Re(1,-tt-1,13.6,0,G),Re(1,tt+1,13.6,0,G)]),m));let gt=ti(1024,150,Et=>{Et.fillStyle=z,Et.fillRect(0,0,1024,150),Et.fillStyle=G,Et.font='104px "Bowlby One", sans-serif',Et.textAlign="center",Et.textBaseline="middle",Et.fillText(D,512,82,980)});for(let Et of[0,Math.PI]){let Y=new Ot(new ii(tt*2,3.5),new De({map:gt,fog:!1}));Y.position.set(0,11.2,Et?-.42:.42),Y.rotation.y=Et,X.add(Y)}i.add(A(X,U,0))};E(0,"UVALIMPIADAS","#e4412f","#fff4dc");let R=t.L*.5|0,P=U=>t.inGap(U)||t.ramps.some(D=>be(U-D.s+18,t.L)<60)||t.obst.some(D=>be(U-D.s+16,t.L)<32)||t.tunnel&&be(U-t.tunnel.a+8,t.L)<t.tunnel.b-t.tunnel.a+16||t.cannon&&be(U-t.cannon.a+24,t.L)<t.cannon.b-t.cannon.a+48;for(;P(R);)R++;this.ms=R,this.hard=P,E(R,"\xA1FELIZ 2027!","#0e2a22","#c4e05a");let L=["#ffd45e","#ff6b5e","#8fe07a","#7fd0ff","#ff9ec0"],F=[];for(let U=30;U<t.L;U+=42){if(Math.abs(U-R)<14||P(U))continue;let D=se(t,U,-y,{}),z=se(t,U,y,{}),G=!1;for(let X=0;X<t.L;X+=2)t.p[X][1]-D.y>5&&Math.hypot(t.p[X][0]-(D.x+z.x)/2,t.p[X][2]-(D.z+z.z)/2)<26&&(G=!0);if(!G){for(let X of[D,z])F.push(Ee(.16,.22,9.4,X.x,X.y+4.4,X.z,"#4a3a34",6));for(let X=1;X<12;X++){let tt=X/12;F.push(Re(.27,D.x+(z.x-D.x)*tt,D.y+9-Math.sin(tt*Math.PI)*1.7,D.z+(z.z-D.z)*tt,L[X%5],1))}}}this.sc(new Ot(fe(F),new De({vertexColors:!0}))),this.crowd(s,y),this.features(y,p,A,s),this.decor(s,S,p),t.theme==="snow"&&this.clouds(s,"#ffffff"),t.theme==="harbor"&&this.clouds(s,"#ffb38a"),this.padTex=ti(128,128,U=>{U.fillStyle="#ff5a2c",U.fillRect(0,0,128,128),U.fillStyle="#ffe27a";for(let D of[0,64])U.beginPath(),U.moveTo(8,D+52),U.lineTo(64,D+8),U.lineTo(120,D+52),U.lineTo(120,D+28+24-24),U.lineTo(64,D-16),U.lineTo(8,D+28),U.fill()}),this.padTex.wrapT=Xi,this.padTex.repeat.set(1,1.5);for(let U of t.pads){let D=A(new Ot(new ii(4.6,6).rotateX(-Math.PI/2),new De({map:this.padTex})),U.s,U.d,.08);se(t,U.s,0,this.tmp),D.rotation.order="YXZ",D.rotation.x=Math.atan(this.tmp.ty),i.add(D)}let H=fe([Ke(1.75,1.6,1.75,0,0,0,"#ffffff"),Ke(1.95,.42,1.95,0,.78,0,"#ffffff"),Ke(.44,2.06,1.99,0,.02,0,"#fff4dc"),Ke(1.99,2.06,.44,0,.02,0,"#fff4dc"),Re(.36,-.34,1.26,0,"#ffe08a",1),Re(.36,.34,1.26,0,"#ffe08a",1)]);this.gm=new Yi(H,m,t.boxes.length),this.gm.frustumCulled=!1,i.add(this.gm),this.gp=t.boxes.map((U,D)=>(se(t,U.s,U.d,this.tmp),this.gm.setColorAt(D,ds(["#ff4a36","#ffc22e","#2fb4ff","#7ed83a"][D%4])),{x:this.tmp.x,y:this.tmp.y+1.75,z:this.tmp.z,on:1,z0:1})),this.go=new ze,this.traps=new Map,this.trapG=fe([Ke(2,.5,2,0,.25,0,"#8a4a24"),Ke(2.02,.16,2.02,0,.56,0,"#fff0d0"),Re(.24,.5,.62,.3,"#f1cf94",0),Re(.24,-.4,.62,-.5,"#f1cf94",0),Ee(1.7,1.9,.08,0,.05,0,"#b0703a",12)]),this.shots=[]}inst(t,e,i=this.vc){if(!e.length)return;let s=new Yi(t,i,e.length),r=new ze;return e.forEach((a,o)=>{r.position.set(a.x,a.y||0,a.z),r.rotation.y=a.r||0,r.scale.set(a.s||1,a.h||a.s||1,a.s||1),r.updateMatrix(),s.setMatrixAt(o,r.matrix),a.c&&s.setColorAt(o,ds(a.c))}),s.frustumCulled=!1,this.scene.add(s),s}decor(t,e,i){let s=this.T.gaps.map(l=>{let c=se(this.T,(l.a+l.b)/2,0,{}),h=this.T.cannon&&l.a>this.T.cannon.a;return{m:c,l:(l.b-l.a)/2+(h?34:38),w:h?52:33}}),r=l=>!s.some(({m:c,l:h,w:u})=>{let d=l.x-c.x,p=l.z-c.z;return Math.abs(d*c.tx+p*c.tz)<h&&Math.abs(-d*c.tz+p*c.tx)<u}),a=this.T,o=(l,c,h,u=0)=>{let d=[],p=0;for(;d.length<l&&p++<l*30;){let m=t()*a.L,x=(t()>.5?1:-1)*(c+t()*(h-c)),f=se(a,m,x,{});r(f)&&e(f.x,f.z)>c-1&&!d.some(g=>Math.hypot(g.x-f.x,g.z-f.z)<u)&&d.push({x:f.x,z:f.z,y:i,r:Math.atan2(-f.tx,-f.tz)})}return d};if(a.theme==="city"){let l=ti(128,256,m=>{m.fillStyle="#fff",m.fillRect(0,0,128,256);for(let x=0;x<6;x++)for(let f=0;f<12;f++)m.fillStyle=t()>.45?"#ffe09a":"#2c3158",m.fillRect(8+x*20,8+f*21,12,13)}),c=o(74,25,80,13).map(m=>({...m,s:9+t()*4,h:14+t()*34,c:["#7a5a8c","#a8576a","#4c6a94","#c08a5a","#5a8a86"][t()*5|0]}));c.forEach(m=>m.y=m.h/2-1);let h=new ci(1,1,1),u=[];for(let m=0;m<24;m++){let x=h.attributes.position.getY(m)<0?.42:1.1;u.push(x*.95,x*.92,x)}h.setAttribute("color",new kt(u,3)),this.inst(h,c,new gi({map:l,vertexColors:!0,emissive:"#6a5648",emissiveMap:l})),this.inst(fe([Ke(1.12,.02,1.12,0,.505,0,"#fff4dc"),Ke(.5,.06,.4,.1,.53,.1,"#e4412f")]),c),this.inst(fe([Ee(.3,.4,2.4,0,1.2,0,"#6b4530",6),Re(2,0,3.8,0,"#2f7a4a"),Re(1.4,.9,5,.3,"#3f9a55")]),o(46,15,23,6).map(m=>({...m,s:.9+t()*.5})));let d=[Ee(.35,.5,3,0,13.6,0,"#7a4a22",6)],p=[[4,11],[6,9],[5,6.6],[3,4.4],[1,2.4]];for(let[m,x]of p)for(let f=0;f<m;f++){let g=f/m*6.28+x,b=m>1?.5+m*.33:0;d.push(Re(1.55,Math.cos(g)*b,x,Math.sin(g)*b,f%2?"#c4e05a":"#aacb3e"))}this.inst(fe(d),o(9,17,24,30).map(m=>({...m,s:1+t()*.5})))}else if(a.theme==="snow"){let l=fe([Ee(.35,.45,1.6,0,.8,0,"#6b4530",6),Ee(0,2.3,3,0,2.8,0,"#2d7d6b",8),Ee(0,1.8,2.6,0,4.4,0,"#36927c",8),Ee(0,1.2,2.2,0,5.9,0,"#fff",8)]);this.inst(l,o(150,15,80,5).map(d=>({...d,s:.9+t()*1.1})));let c=[Ke(9,3,6,0,1.5,0,"#a9693d"),Ke(9.1,.7,6.1,0,3.2,0,"#fff6e2")];for(let d=0;d<16;d++){let p=Re(.5,(t()-.5)*8,.5+t()*2,(t()>.5?1:-1)*3,"#f4d9a4",0);c.push(p)}this.inst(fe(c),o(16,22,50,16).map(d=>({...d,r:t()*6,s:1+t()*.9})));let h=[];for(let d=0;d<14;d++){let p=d>8?(d-8)/5*Math.PI:0;h.push(Re(.62,d>8?1.5-Math.cos(p)*1.5:0,d>8?7.4+Math.sin(p)*1.5:.4+d*.82,0,d%2?"#e4412f":"#fff"))}this.inst(fe(h),o(22,14.5,17,16));let u=[];for(let d=0;d<22;d++){let p=d/22*6.28+t()*.2,m=250+t()*80;u.push({x:Math.cos(p)*m,z:Math.sin(p)*m,y:0,s:60+t()*50,h:50+t()*70,r:t()*6})}this.inst(fe([Ee(0,1,1,0,.5,0,"#a9d3df",6),Ee(0,.42,.42,0,.8,0,"#fff",6)]),u)}else{let l=[Ee(.25,.42,7,0,3.5,0,"#8a5a3a",6)];for(let m=0;m<7;m++){let x=new Zi(.7,4.6,4);x.scale(1,1,.25),x.rotateX(Math.PI/2+.5),x.translate(0,6.6,1.9),x.rotateY(m/7*6.28),l.push(En(x,m%2?"#2f8a5a":"#3fa76a"))}let c=o(56,15,22,7).map(m=>({...m,s:.9+t()*.5}));this.inst(fe(l),c),this.inst(Ee(3.2,4,2,0,.4,0,"#e3b475",10),c.map(m=>({...m,s:1})));let h=fe([Ee(2.4,2.4,9,0,4.5,0,"#1f5a3c",14),Ee(1,2.4,3.4,0,10.7,0,"#1f5a3c",14),Ee(.95,1,4.4,0,14.6,0,"#1f5a3c",12),Ee(1.1,1.05,2.8,0,16,0,"#f2c14e",12),Ee(2.46,2.46,4,0,5,0,"#fff4dc",14),Ee(2.5,2.5,.5,0,6.4,0,"#e4412f",14)]);this.inst(h,o(16,19,34,18).map(m=>({...m,s:1+t()*.7})));let u=fe([Ke(5,5,12,0,2.5,0,"#ffffff"),Ke(5.1,.3,12.1,0,5,0,"#dddddd")]);this.inst(u,o(40,24,52,13).flatMap(m=>{let x=1+t()*3|0;return[...Array(x)].map((f,g)=>({...m,y:i+g*5.2,c:["#e4412f","#1f7f8e","#f2b632","#5b3a8c","#e8e0cc"][t()*5|0]}))}));let d=fe([Ke(4,1.6,11,0,.6,0,"#fff4dc"),Ke(4.1,.5,11.1,0,1.3,0,"#e4412f"),Ke(2.6,2,3,0,2.4,1.5,"#fff"),Ee(.12,.16,11,0,7,-1,"#6b4530",6),(()=>{let m=new ue;return m.setAttribute("position",new kt([0,12,-1,0,3,-1,0,3,5],3)),m.computeVertexNormals(),En(m,"#f2c14e")})()]);this.boats=this.inst(d,o(22,55,130,24).map(m=>({...m,s:1+t(),r:t()*6})));let p=new Ot(new As(62,40),new De({color:"#fff0b0",fog:!1}));p.position.set(-420,70,-460),p.lookAt(0,20,0),this.scene.add(p)}}floor(t){let e=this.T.theme,i=ti(256,256,s=>{if(s.fillStyle=this.th.ground,s.fillRect(0,0,256,256),e==="harbor"){s.lineCap="round";for(let r=0;r<46;r++){let a=t()*256,o=t()*256,l=12+t()*34;s.strokeStyle=`rgba(${t()>.45?"190,240,240":"8,60,80"},${.12+t()*.22})`,s.lineWidth=2+t()*3;for(let[c,h]of[[0,0],[256,0],[-256,0]])s.beginPath(),s.moveTo(a+c,o+h),s.quadraticCurveTo(a+c+l/2,o+h-7,a+c+l,o+h),s.stroke()}}else if(e==="snow")for(let r=0;r<60;r++)s.fillStyle=`rgba(150,190,215,${t()*.16})`,s.beginPath(),s.ellipse(t()*256,t()*256,8+t()*26,5+t()*12,t(),0,7),s.fill();else{s.strokeStyle="rgba(255,255,255,.07)",s.lineWidth=3;for(let r=0;r<8;r++)for(let a=0;a<8;a++)s.fillStyle=`rgba(${t()>.5?"255,255,255":"0,0,0"},${t()*.07})`,s.fillRect(r*32,a*32,32,32),s.strokeRect(r*32,a*32,32,32)}});return i.wrapS=i.wrapT=Xi,i.repeat.set(70,70),i.anisotropy=4,e==="harbor"&&(this.water=i),i}features(t,e,i,s){let r=this.T,a=this.scene,o={},l=ti(256,128,f=>{f.fillStyle="#1b1512",f.fillRect(0,0,256,128),f.fillStyle="#ffc22e";for(let g=-1;g<5;g++)f.beginPath(),f.moveTo(g*64,128),f.lineTo(g*64+64,0),f.lineTo(g*64+96,0),f.lineTo(g*64+32,128),f.fill()}),c=ti(256,256,f=>{f.fillStyle="#e4412f",f.fillRect(0,0,256,256),f.fillStyle="#fff4dc";for(let g of[18,100,182])f.beginPath(),f.moveTo(30,g+56),f.lineTo(128,g),f.lineTo(226,g+56),f.lineTo(226,g+26+56-26),f.lineTo(226,g+56),f.lineTo(196,g+64),f.lineTo(128,g+28),f.lineTo(60,g+64),f.fill()}),h=(f,g)=>{let b=f.big?9:6,y=f.big?t-.2:f.w,v=[],w=[],S=(E,R,P)=>(se(r,E,R,o),[o.x,o.y+P,o.z]),_=(E,R,P,L,F)=>{v.push(...E,...R,...P,...R,...L,...P),w.push(...F||[0,0,1,0,0,1,1,0,1,1,0,1])};for(let E=0;E<b;E++){let R=E/b,P=(E+1)/b,L=f.s-f.len*(1-R),F=f.s-f.len*(1-P),H=f.d-y,U=f.d+y,D=f.big?3:1;_(S(L,H,f.h*R+.06),S(L,U,f.h*R+.06),S(F,H,f.h*P+.06),S(F,U,f.h*P+.06),[0,R,D,R,0,P,D,R,D,P,0,P]);for(let z of[H,U])_(S(L,z,0),S(F,z,0),S(L,z,f.h*R+.06),S(F,z,f.h*P+.06),Array(12).fill(.02))}_(S(f.s,f.d-y,-.1),S(f.s,f.d+y,-.1),S(f.s,f.d-y,f.h+.06),S(f.s,f.d+y,f.h+.06),Array(12).fill(.02));let M=new ue;M.setAttribute("position",new kt(v,3)),M.setAttribute("uv",new kt(w,2)),M.computeVertexNormals(),g.wrapS=Xi;let A=this.sc(new Ot(M,new gi({map:g,side:Ge,emissive:"#ffffff",emissiveMap:g,emissiveIntensity:.35})));A.receiveShadow=!0};for(let f of r.ramps)h(f,c);for(let f of r.gaps)for(let[g,b]of[[Math.floor(f.a),-1],[Math.ceil(f.b)+1,1]]){se(r,g,0,o);let y=o.y>4?1.7:o.y-e+.4,v=new Ot(new ii(t*2+.7,y),new gi({map:l.clone(),side:Ge,emissive:"#7a5a10",emissiveIntensity:.5}));v.material.map.wrapS=Xi,v.material.map.repeat.set(7,1),i(v,g,0,-y/2+.03),a.add(v)}if(r.cannon){let f=new je,g=new gi({color:"#2c8a55",transparent:!0,opacity:.5,side:Ge,depthWrite:!1}),b=S=>new gi({side:Ge,...S}),y=(S,_,M,A,E)=>{let R=new Ot(new Fe(S,_,M,28,1,!0).rotateX(-Math.PI/2),E);return R.position.z=A,f.add(R),R};y(t,t,15,-6,g),y(6.2,t,8,-17.5,g),y(5.6,6.2,7,-25,b({color:"#f2c14e"})),y(6.6,6.6,1.6,-28.6,b({color:"#d99a24"})),y(t+.15,t+.15,1,1.5,b({color:"#f2c14e"}));let v=ti(1024,256,S=>{S.fillStyle="#fff4dc",S.fillRect(0,0,1024,256),S.fillStyle="#a92619",S.fillRect(0,14,1024,12),S.fillRect(0,230,1024,12),S.font='120px "Bowlby One", sans-serif',S.textAlign="center",S.textBaseline="middle";for(let _ of[256,768])S.fillText("\xA1DESCORCHE!",_,134,480)}),w=new Ot(new Fe(t+.12,t+.12,6.4,40,1,!0).rotateY(Math.PI/2).rotateZ(Math.PI/2).rotateY(Math.PI/2),b({map:v}));w.position.z=-6,f.add(w),i(f,r.cannon.a+2,0,1.6),f.rotateX(.13),a.add(f),this.bottle=f}if(this.ob=r.obst.map(f=>{let g=new je,b;f.t==="roll"?r.theme==="snow"?b=fe([Re(f.r,0,0,0,"#ffffff",2),...[...Array(12)].map(()=>{let S=new B(s()-.5,s()-.5,s()-.5).setLength(f.r*.93);return Re(.55,S.x,S.y,S.z,"#c9e3ef",0)})]):b=fe([Re(f.r,0,0,0,"#b9d940",3),Re(f.r*.32,-.9,1.6,.9,"#ecf7b0",1),Ee(.24,.36,1.8,0,f.r+.6,0,"#7a4a22",7),(()=>{let S=new es(1,1);return S.scale(1.5,.22,.7),S.rotateZ(.35),S.translate(1.4,f.r+.75,0),En(S,"#5fae48")})(),...[-1,1].flatMap(S=>[Re(.55,S*.85,.35,f.r*.86,"#ffffff",1),Re(.27,S*.85,.3,f.r*1.06,"#1b1512",1)])]):b=fe([Re(f.r,0,0,0,"#e4412f",3),(()=>{let S=new Ji(f.r+.02,.24,6,30).rotateX(Math.PI/2);return En(S,"#f2c14e")})(),Ee(.5,.6,.8,0,f.r+.2,0,"#f2c14e",10)]);let y=new Ot(b,this.vc);y.castShadow=this.big,g.add(y);let v=null;if(f.t==="pend"){v=new Ot(new Fe(.13,.13,10,6).translate(0,5,0),new De({color:"#3a2a24"})),g.add(v);let S=new Ot(fe([Ee(.6,.8,15.5,-t-1.2,7,0,"#e08a1e",8),Ee(.6,.8,15.5,t+1.2,7,0,"#e08a1e",8),Ke(t*2+5,1.5,1.5,0,14.6,0,"#f2a93a"),Ke(3,1.2,2.2,0,13.6,0,"#4a3a34")]),this.vc);i(S,f.s,0),a.add(S)}let w=new Ot(new As(f.r,20).rotateX(-Math.PI/2),new De({color:"#000",transparent:!0,opacity:.34,depthWrite:!1}));return g.add(w),a.add(g),se(r,f.s,0,o),{o:f,g,m:y,sh:w,rope:v,ry:Math.atan2(-o.tx,-o.tz)}}),r.tunnel){this.rings=[];let f=["#ff5a7a","#ffc22e","#5ad0ff","#8fe04a"];for(let g=0,b=r.tunnel.a;b<r.tunnel.b;b+=4.6,g++){let y=new Ot(n.ring||=new Ji(t+.6,.34,6,26,Math.PI),new De({color:f[g%4],fog:!1}));i(y,b,0,.2),y.scale.y=.8,a.add(y),this.rings.push({m:y,i:g,c:new Ft(f[g%4])})}}let u=ti(256,128,f=>{f.fillStyle="#e4412f",f.fillRect(0,0,256,128),f.strokeStyle="#fff4dc",f.lineWidth=26,f.lineJoin="miter";for(let g of[40,120,200])f.beginPath(),f.moveTo(g-16,14),f.lineTo(g+26,64),f.lineTo(g-16,114),f.stroke()}),d=[],p=[];for(let f=0;f<r.L;f+=6){let g=r.k[f];if(Math.abs(g)<.026||r.inGap(f)||this.hard(f))continue;let b=se(r,f,-Math.sign(g)*(t+.9),{});(g>0?p:d).push({x:b.x,y:b.y+2.3,z:b.z,r:Math.atan2(-b.tx,-b.tz)+Math.sign(g)*.35})}let m=f=>{let g=new ii(4.4,2.1);if(f){let b=g.attributes.uv;for(let y=0;y<b.count;y++)b.setX(y,1-b.getX(y))}return g},x=new De({map:u,side:Ge});this.inst(m(!1),p,x),this.inst(m(!0),d,x)}animate(t,e){this.water&&this.water.offset.set(t*.012,Math.sin(t*.4)*.02);for(let i of this.ob){let s=qs(i.o,e,this.oq||={}),r=se(this.T,i.o.s,s.d,this.tmp);if(i.g.position.set(r.x,r.y+s.y+i.o.r,r.z),i.sh.position.y=-s.y-i.o.r+.12,i.m.rotation.set(0,i.ry,0),i.rope){let a=i.rope;a.position.y=i.o.r*.9,a.rotation.order="YXZ",a.rotation.set(0,i.ry,s.a),i.m.rotation.order="YXZ",i.m.rotation.z=s.a}else this.T.theme==="snow"?(i.m.rotation.order="YXZ",i.m.rotation.z=s.a):(i.m.position.y=Math.abs(Math.sin(t*4))*.3,i.m.rotation.set(0,i.ry,Math.sin(t*4)*.16))}if(this.rings)for(let i of this.rings){let s=.35+.9*Math.pow(Math.max(0,Math.sin(t*5-i.i*.55)),2);i.m.material.color.copy(i.c).multiplyScalar(s)}}crowd(t,e){let i=this.T,s=fe([(()=>{let l=new zn(.42,.75,2,6);return l.translate(0,.8,0),En(l,"#ffffff")})(),En(new vi(.36,7,5).translate(0,1.85,0),"#f0b98c"),(()=>{let l=new Zi(.24,.6,7);return l.translate(0,2.42,0),En(l,"#fff4dc")})()]),r=[];for(let[l,c]of[[-46,44],[this.ms-20,this.ms+20]])for(let h=l;h<c;h+=1.15)for(let u of[-1,1])for(let d=0;d<(this.big?3:2);d++){if(t()<.18)continue;let p=se(i,h+t()*.5,u*(e+1.4+d*1.35),{});p.y>4||i.inGap(h)||r.push({x:p.x,y:p.y+.1+d*.5,z:p.z,r:Math.atan2(p.tx*0-p.tz*-u,p.tx*-u),s:.92+t()*.2,c:["#e4412f","#f2b632","#3fa7d6","#7fc241","#f277a8","#8f6be0","#20b39a"][t()*7|0]})}let a=new gi({vertexColors:!0});this.cu={value:0},a.onBeforeCompile=l=>{l.uniforms.uTime=this.cu,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.y += abs(sin(uTime * 5.5 + instanceMatrix[3].x * 1.7 + instanceMatrix[3].z * 2.3)) * .42;`)},this.cm=this.inst(s,r,a);let o=[];for(let[l,c]of[[-46,44],[this.ms-20,this.ms+20]])for(let h=l;h<c;h+=6)for(let u of[-1,1]){let d=se(i,h+3,u*(e+2.9),{});if(d.y>4||i.inGap(h+3))continue;let p=Ke(4.6,1.1,6.2,0,-.55,0,"#6b4a3a");p.rotateY(Math.atan2(-d.tx,-d.tz)),p.translate(d.x,d.y,d.z),o.push(p)}o.length&&this.stat.push(...o)}clouds(t,e){let i=fe([Re(5,0,0,0,e,2),Re(3.8,5,-.6,.6,e,2),Re(3.4,-5,-.8,0,e,2),Re(2.8,8.5,-1.6,0,e,1),Re(2.4,-8,-1.6,.4,e,1)]),s=[];for(let r=0;r<16;r++){let a=t()*6.28,o=230+t()*130;s.push({x:Math.cos(a)*o,z:Math.sin(a)*o,y:75+t()*75,r:-a,s:2.2+t()*2.6,h:1.4+t()*1.2})}this.inst(i,s,new De({vertexColors:!0,fog:!1}))}parts(){let t=this.N=this.big?900:380;this.pp=new Float32Array(t*3).fill(-999),this.pc=new Float32Array(t*3),this.pv=Array.from({length:t},()=>({l:0})),this.pi=0;let e=new ue;e.setAttribute("position",new Se(this.pp,3)),e.setAttribute("color",new Se(this.pc,3)),this.pts=new xn(e,new ji({size:.5,map:ti(32,32,s=>{s.fillStyle="#fff",s.beginPath(),s.arc(16,16,15,0,7),s.fill()}),alphaTest:.4,vertexColors:!0})),this.pts.frustumCulled=!1,this.scene.add(this.pts);let i=new ue;this.fN=this.big?700:260,this.fp=new Float32Array(this.fN*3).fill(-999),this.fc2=new Float32Array(this.fN*3),this.fv=Array.from({length:this.fN},()=>({l:0})),this.fi=0,i.setAttribute("position",new Se(this.fp,3)),i.setAttribute("color",new Se(this.fc2,3)),this.fire=new xn(i,new ji({size:this.big?5:4,sizeAttenuation:!1,vertexColors:!0,transparent:!0,fog:!1,depthWrite:!1,blending:Ha})),this.fire.frustumCulled=!1,this.scene.add(this.fire),this.nextFire=1}puff(t,e,i,s,r=6,a=4,o=4,l=.6){let c=ds(s);for(let h=0;h<r;h++){let u=this.pi=(this.pi+1)%this.N,d=this.pv[u];d.l=d.m=l*(.6+Math.random()*.7),d.x=(Math.random()-.5)*a,d.y=Math.random()*o,d.z=(Math.random()-.5)*a,this.pp.set([t,e,i],u*3),this.pc.set([c.r,c.g,c.b],u*3)}}burst(t,e,i){let s=ds(["#ffd45e","#ff6b5e","#8fe07a","#7fd0ff","#ff9ec0"][Math.random()*5|0]);for(let r=0;r<(this.big?64:34);r++){let a=this.fi=(this.fi+1)%this.fN,o=this.fv[a],l=Math.random()*6.28,c=Math.acos(2*Math.random()-1),h=26+Math.random()*8;o.l=o.m=1.5+Math.random()*.5,o.x=Math.sin(c)*Math.cos(l)*h,o.y=Math.cos(c)*h,o.z=Math.sin(c)*Math.sin(l)*h,o.c=s,this.fp.set([t,e,i],a*3)}}label(t){let e=t.lab=new Fn(new _n({map:Gy(t.p.name,t.c),depthTest:!this.big,transparent:!0}));return e.scale.set(5.2,1.14,1),e.renderOrder=8,this.scene.add(e),e}setKart(t,e,i,s,r=!1){let a=this.karts.get(t);if(!a)return;let o=se(this.T,e.s,e.d,this.tmp),l=e.fl|0,c=e.y||0;if(a.gy=o.y,a.hy=c,o.y+=c,a.x=o.x,a.y=o.y,a.z=o.z,a.s=e.s,a.hide=r,Dm(a,e,o,i,s),l&Me.SLOW&&(o.x+=Math.sin(s*50)*.08),this.hero&&!this.fleet.i.has(t)?this.hero.set(a,o,i,e.v||0,e.st):this.fleet.set(t,a,o,s),a.lab&&a.lab.position.set(o.x,o.y+(a.ly||4.7),o.z),r||c>.3||c<0)return;let h=o.x-o.tx*1.5,u=o.z-o.tz*1.5;if(a.dr&&Math.random()<i*45)for(let p of[-1,1])this.puff(h-o.tz*p*1.1,o.y+.25,u+o.tx*p*1.1,e.hot===2?"#ffd23f":e.hot?"#4fd0ff":"#fff4dc",e.hot?2:1,3.4,3.4,.36);l&Me.OFF&&e.v>8&&Math.random()<i*24&&this.puff(h,o.y+.3,u,this.th.side,2,3,3.4,.5),l&Me.ROCKET&&Math.random()<i*50&&this.puff(h,o.y+.9,u,"#ff8330",3,3,2,.5)}trap(t){if(this.traps.has(t.id))return;let e=se(this.T,t.s,t.d,this.tmp),i=new Ot(this.trapG,this.vc);i.position.set(e.x,e.y+.02,e.z),i.rotation.y=t.id,this.scene.add(i),this.traps.set(t.id,i)}untrap(t){let e=this.traps.get(t);e&&(this.puff(e.position.x,e.position.y+.5,e.position.z,"#a9693d",14,9,7),this.scene.remove(e),this.traps.delete(t))}shot(t){n.uv||=fe([Re(.75,0,0,0,"#c4e05a"),Re(.25,.3,.5,.2,"#f3fbc4",0),Ee(.07,.09,.5,0,.9,0,"#7a4a22",5)]);let e=new Ot(n.uv,this.vc);this.scene.add(e),this.shots.push({...t,g:e})}boxVisible(t,e){this.gp[t].on=e?1:0}tick(t,e,i,s){this.padTex.offset.y=-e*1.6,this.gp.forEach((a,o)=>{a.z0+=(a.on-a.z0)*Math.min(1,t*14);let l=this.go;l.position.set(a.x,a.y+Math.sin(e*2.4+o*.8)*.22,a.z),l.rotation.set(.12,e*1.5+o,0),l.scale.setScalar(Math.max(.001,a.z0)),l.updateMatrix(),this.gm.setMatrixAt(o,l.matrix)}),this.gm.instanceMatrix.needsUpdate=!0,this.cu&&(this.cu.value=e),this.animate(e,i);for(let a=this.shots.length-1;a>=0;a--){let o=this.shots[a],l=(i-o.at)/(o.hit-o.at);if(l>=1){this.scene.remove(o.g),this.shots.splice(a,1),this.puff(o.g.position.x,o.g.position.y,o.g.position.z,"#c4e05a",14,9,8);continue}let c=o.to&&s(o.to),h=Math.max(0,l),u=c?c.s:o.s+60,d=c?c.d:0,p=se(this.T,o.s+2+(u-o.s-2)*h,o.d+(d-o.d)*h*h,this.tmp);o.g.position.set(p.x,p.y+1+Math.abs(Math.sin(e*9))*1.1,p.z),o.g.rotation.x+=t*12,Math.random()<t*30&&this.puff(p.x,p.y+1,p.z,"#aacb3e",1,1,1,.4)}let r=!1;for(let a=0;a<this.N;a++){let o=this.pv[a];if(o.l<=0)continue;r=!0,o.l-=t,o.y-=14*t;let l=a*3;if(o.l<=0){this.pp[l+1]=-999;continue}this.pp[l]+=o.x*t,this.pp[l+1]+=o.y*t,this.pp[l+2]+=o.z*t}if((r||this.anyP)&&(this.pts.geometry.attributes.position.needsUpdate=!0,this.pts.geometry.attributes.color.needsUpdate=!0),this.anyP=r,this.T.theme!=="snow"){if((this.nextFire-=t)<0){this.nextFire=this.party?.35:1+Math.random()*1.6;let a=Math.random()*6.28,o=230;this.burst(Math.cos(a)*o,95+Math.random()*60,Math.sin(a)*o)}for(let a=0;a<this.fN;a++){let o=this.fv[a];if(o.l<=0)continue;o.l-=t;let l=a*3;if(o.l<=0){this.fp[l+1]=-999;continue}o.y-=9*t;let c=1-t*.9;o.x*=c,o.y*=c,o.z*=c,this.fp[l]+=o.x*t,this.fp[l+1]+=o.y*t,this.fp[l+2]+=o.z*t;let h=Math.min(1,o.l/o.m*1.5);this.fc2[l]=o.c.r*h,this.fc2[l+1]=o.c.g*h,this.fc2[l+2]=o.c.b*h}this.fire.geometry.attributes.position.needsUpdate=!0,this.fire.geometry.attributes.color.needsUpdate=!0}}camAt(t,e,i,s,r,a,o,l=0){this.cam.position.set(t,e,i),this.cam.lookAt(s,r,a),l&&this.cam.rotateZ(l),o&&Math.abs(o-this.cam.fov)>.05&&(this.cam.fov=o,this.cam.updateProjectionMatrix())}light(t,e,i){this.sun.target.position.set(t,e,i),this.sun.position.set(t-60,e+95,i+40)}render(){this.fleet?.flush(),this.sky.position.copy(this.cam.position),this.sky.position.y=0,this.stars&&this.stars.position.copy(this.sky.position),this.r.render(this.scene,this.cam)}dispose(){this.r.setAnimationLoop(null),this.scene.traverse(t=>{t.isInstancedMesh&&t.dispose();let e=t.material;e&&(e.map?.dispose?.(),e.dispose?.())}),this.r.dispose(),this.r.forceContextLoss?.()}},ro=class{constructor(){this.m=new Map}push(t){for(let[e,i,s,r,a,o,l=0]of t.k){let c=this.m.get(e);c||this.m.set(e,c={s:i,d:s,h:r,v:a,y:l,fl:o,cs:i,T:0}),Object.assign(c,{ts:i,td:s,th:r,tv:a,ty:l,fl:o,T:t.T})}}step(t,e){for(let i of this.m.values()){let s=Math.min(.45,Math.max(0,(e-i.T)/1e3)),r=i.ts+i.tv*s,a=r-i.s;Math.abs(a)>14?i.s=r:i.s+=i.tv*t+a*Math.min(1,t*6),i.d+=(i.td-i.d)*Math.min(1,t*8),i.h+=(i.th-i.h)*Math.min(1,t*10),i.v=i.tv,i.y+=((i.ty||0)-i.y)*Math.min(1,t*11),!i.ty&&Math.abs(i.y)<.05&&(i.y=0)}}get(t){return this.m.get(t)}};var Te,ks,Vn,pu=!1,ih=0,Os=0,Um,nh=null,fu;function sh(){if(!Te){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Te=new n,ks=Te.createGain();let t=Te.createDynamicsCompressor();ks.connect(t).connect(Te.destination),Vn=Te.createGain(),Vn.gain.value=.32,Vn.connect(ks),fu=Te.createBuffer(1,Te.sampleRate,Te.sampleRate);let e=fu.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=Math.random()*2-1}Te.state!=="running"&&Te.resume().catch(()=>{})}var Nm=n=>{pu=n,ks&&(ks.gain.value=n?0:1)},mu=()=>pu,nn=n=>440*2**((n-69)/12);function pe(n,t,e,i="square",s=.12,r=null,a=ks){let o=Te.createOscillator(),l=Te.createGain();o.type=i,o.frequency.setValueAtTime(n,t),r&&o.frequency.exponentialRampToValueAtTime(r,t+e),l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(s,t+.008),l.gain.exponentialRampToValueAtTime(8e-4,t+e),o.connect(l).connect(a),o.start(t),o.stop(t+e+.02)}function xi(n,t,e=.2,i=3e3,s="highpass",r=ks){let a=Te.createBufferSource(),o=Te.createGain(),l=Te.createBiquadFilter();a.buffer=fu,l.type=s,l.frequency.value=i,o.gain.setValueAtTime(e,n),o.gain.exponentialRampToValueAtTime(8e-4,n+t),a.connect(l).connect(o).connect(r),a.start(n,Math.random()*.5),a.stop(n+t)}function re(n){if(!Te||pu||Te.state!=="running")return;let t=Te.currentTime+.005;({beep:()=>pe(440,t,.22,"square",.16),go:()=>{pe(880,t,.6,"square",.16),pe(1318,t,.6,"triangle",.16)},box:()=>[76,79,84].forEach((e,i)=>pe(nn(e),t+i*.05,.12,"square",.07)),got:()=>[72,84].forEach((e,i)=>pe(nn(e),t+i*.09,.2,"triangle",.2)),pad:()=>{pe(220,t,.4,"sawtooth",.12,900),xi(t,.35,.12,1200)},mini:()=>{pe(330,t,.25,"sawtooth",.09,990),xi(t,.2,.08,2e3)},cava:()=>{pe(160,t,.08,"sine",.5,700),xi(t+.04,.5,.18,4e3)},wall:()=>{pe(110,t,.16,"square",.18,50),xi(t,.12,.2,500,"lowpass")},hurt:()=>{[70,66,62,57].forEach((e,i)=>pe(nn(e),t+i*.09,.14,"sawtooth",.12)),xi(t,.2,.2,800,"lowpass")},block:()=>{pe(1200,t,.25,"sine",.2,2400)},uva:()=>pe(900,t,.35,"triangle",.2,250),warn:()=>{pe(1046,t,.09,"square",.12),pe(1046,t+.14,.09,"square",.12)},trap:()=>pe(200,t,.18,"sine",.35,70),confeti:()=>{xi(t,.6,.2,2500),[84,88,91].forEach((e,i)=>pe(nn(e),t+i*.06,.2,"triangle",.1))},campana:()=>[1,2.01,2.99,4.2].forEach((e,i)=>pe(220*e,t,2.2/(i+1),"sine",.3/(i+1))),cohete:()=>{pe(120,t,1.2,"sawtooth",.16,700),xi(t,1.2,.18,900)},lap:()=>[79,83,86].forEach((e,i)=>pe(nn(e),t+i*.08,.2,"square",.09)),spark1:()=>pe(1400,t,.08,"square",.05),spark2:()=>pe(2e3,t,.1,"square",.06),join:()=>{pe(nn(72+Math.floor(Math.random()*5)*2),t,.14,"triangle",.25),pe(nn(84),t+.08,.16,"triangle",.18)},flap:()=>pe(300,t,.1,"triangle",.16,560),gate:()=>pe(988,t,.07,"square",.035),uvita:()=>{pe(1046,t,.07,"square",.07),pe(1568,t+.06,.12,"square",.07)},puff:()=>xi(t,.16,.12,900,"bandpass"),wind:()=>{xi(t,1.9,.26,700,"bandpass"),pe(260,t,1.6,"sine",.07,520)},fin:()=>[67,72,76,79,84].forEach((e,i)=>pe(nn(e),t+i*.1,i===4?.7:.14,"square",.1)),drum:()=>{for(let e=0;e<22;e++)xi(t+e*.055,.05,.04+e*.008,900,"bandpass");xi(t+1.25,.9,.35,5e3)},boom:()=>{xi(t,.9,.35,260,"lowpass"),xi(t+.1,.7,.07,5e3)}}[n]||(()=>{}))()}var Vy={lobby:{bpm:112,ch:[[60,64,67],[57,60,64],[65,69,72],[55,59,62]],mel:[0,-1,2,-1,1,-1,2,3,-1,2,-1,1,0,-1,-1,-1],bass:[1,0,0,1,0,0,1,0,1,0,0,1,0,0,1,0]},fly:{bpm:138,ch:[[62,66,69],[59,62,66],[55,59,62],[57,61,64]],mel:[2,-1,1,2,-1,3,-1,2,1,-1,2,-1,0,1,2,-1],bass:[1,0,0,1,0,0,1,0,1,0,1,0,1,0,0,1]},geo:{bpm:96,ch:[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],mel:[0,-1,-1,2,-1,-1,1,-1,-1,3,-1,-1,2,-1,-1,-1],bass:[1,0,0,0,0,0,1,0,1,0,0,0,0,0,1,0]},price:{bpm:124,ch:[[60,64,67],[65,69,72],[62,65,69],[67,71,74]],mel:[0,-1,1,2,-1,1,-1,3,-1,2,1,-1,2,-1,-1,1],bass:[1,0,0,1,0,0,1,0,1,0,0,1,0,1,0,0]},race:{bpm:158,ch:[[57,60,64],[53,57,60],[60,64,67],[55,59,62],[57,60,64],[53,57,60],[50,53,57],[52,56,59]],mel:[0,1,2,-1,3,-1,2,1,2,-1,1,0,1,2,1,-1],bass:[1,0,1,0,1,0,1,1,1,0,1,0,1,0,1,0]}};function Wn(n,t=!1){if(nh===n){Wn.k=t?1.14:1;return}if(nh=n,Wn.k=1,clearInterval(Um),!n||!Te){Te||(nh=null);return}ih=0,Os=Te.currentTime+.1,Um=setInterval(()=>{if(Te.state!=="running"){Os=Te.currentTime+.1;return}Os<Te.currentTime-.3&&(Os=Te.currentTime+.05);let e=Vy[nh];if(e)for(;Os<Te.currentTime+.18;){let i=60/e.bpm/4/Wn.k,s=ih%16,r=Math.floor(ih/16),a=e.ch[r%e.ch.length],o=Os;e.bass[s]&&pe(nn(a[0]-24+(s%8===7?7:0)),o,i*1.7,"triangle",.42,null,Vn);let l=e.mel[(s+(r%4===3?3:0))%16];l>=0&&r%8!==7&&pe(nn(a[l%3]+(l>2?12:0)+12),o,i*1.5,"square",.1,null,Vn),s%4===2&&a.forEach(c=>pe(nn(c),o,i*1.1,"sawtooth",.035,null,Vn)),s%8===0&&pe(120,o,.13,"sine",.6,42,Vn),s%8===4&&xi(o,.12,.22,1800,"highpass",Vn),s%2===0&&xi(o,.03,.08,8e3,"highpass",Vn),ih++,Os+=i}},60)}var yw=Object.keys(So);function gu(n,t,e,i){let s=n.width,r=n.getContext("2d");if(n.T!==t){n.T=t;let o=1e9,l=-1e9,c=1e9,h=-1e9;for(let x of t.p)o=Math.min(o,x[0]),l=Math.max(l,x[0]),c=Math.min(c,x[2]),h=Math.max(h,x[2]);let u=(s-34)/Math.max(l-o,h-c);n.f=(x,f)=>[s/2+(x-(o+l)/2)*u,s/2+(f-(c+h)/2)*u];let d=n.bg=document.createElement("canvas");d.width=d.height=s;let p=d.getContext("2d");p.lineJoin="round";for(let[x,f]of[[s*.06,"rgba(10,30,24,.85)"],[s*.034,"#fff4dc"]])p.lineWidth=x,p.strokeStyle=f,p.beginPath(),t.p.forEach((g,b)=>{let y=n.f(g[0],g[2]);b?p.lineTo(...y):p.moveTo(...y)}),p.closePath(),p.stroke();let m=n.f(t.p[0][0],t.p[0][2]);p.fillStyle="#e4412f",p.save(),p.translate(...m),p.rotate(Math.atan2(t.tan[0][2],t.tan[0][0])),p.fillRect(-s*.011,-s*.045,s*.022,s*.09),p.restore()}r.clearRect(0,0,s,s),r.drawImage(n.bg,0,0);let a={};for(let[o,l,c,h]of e){se(t,l,c,a);let u=n.f(a.x,a.z),d=s*(o===i?.05:.034);r.beginPath(),r.arc(...u,d+2,0,7),r.fillStyle=o===i?"#fff":"#10291f",r.fill(),r.beginPath(),r.arc(...u,d,0,7),r.fillStyle=h,r.fill()}}var Bm=n=>n.circuit+(n.mirror?"-":"+"),Tn=null;function _u(n,t,e=!1){if(Tn&&Tn.key===Bm(n))return;xu();let i=document.createElement("canvas");i.className="gl",i.style.cssText="position:fixed;left:0;top:0;width:100%;height:100%;visibility:hidden;z-index:-2",document.body.append(i);try{Tn={key:Bm(n),cv:i,w:new eh(i,Ws(n.circuit,n.mirror),{code:t,big:e,dpr:e?1.75:2})}}catch{i.remove(),Tn=null}}function Fm(n,t,e){_u(n,t,e);let i=Tn;return Tn=null,i}function xu(){Tn&&(Tn.w.dispose(),Tn.cv.remove(),Tn=null)}var kr=n=>{if(n<=0)return 0;let t=24/.6;return n<t?33*n+.3*n*n:33*t+.3*t*t+57*(n-t)},qy=n=>()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Or=new Map;function zr(n){if(Or.has(n))return Or.get(n);let t=qy(n),e=[],i=62,s=46;for(let a=0;a<160;a++){let o=Math.max(19.6,30.5-a*.45),l=a>11&&a%5===2&&!e[a-1].twin,c=!l&&a>6&&t()<Math.min(.55,.2+a*.012)?{a:4+t()*Math.min(6,2+a*.12),w:1.6+t()*1.1,p:t()*6}:null,h=(c?c.a:0)+7+o/2,u=l?8:Math.min(32,17+a*1.2),d=(t()<.5?-1:1)*u*(l?t():.35+t()*.65),p=s+d;(p<h||p>91-h)&&(p=s-d),p=Math.max(h,Math.min(91-h,p)),a&&(i+=l?25:45+Math.min(11,a*.3)),e.push({i:a,x:i,c:p,gap:c?o+1.5:o,mv:c,twin:l}),s=p}let r={g:e};return Or.set(n,r),Or.size>6&&Or.delete(Or.keys().next().value),r}var ao=(n,t)=>n.mv?n.c+Math.sin(t*n.mv.w+n.mv.p)*n.mv.a:n.c,bu={NECK:2.9,BODY:6.2,NL:15},Om=()=>({a:1,y:46,v:0,t:0,fly:!1,dead:!1,g:0,scores:[],far:0,st:{flaps:0}});function vu(n,t,e,i=()=>{}){if(n.dead){n.v+=262*t,n.y+=n.v*t;return}if(!n.fly)return;n.t+=t,n.v=Math.min(105,n.v+262*t),n.y+=n.v*t;let s=kr(n.t),{NECK:r,BODY:a,NL:o}=bu;for(n.y<3.3&&(n.y=3.3,n.v=Math.max(0,n.v));e.g[n.g].x+r<s;)n.g++,i("gate");let l=n.y>91-3.3;for(let c=Math.max(0,n.g-1);c<=n.g+1;c++){let h=e.g[c],u=Math.abs(h.x-s);if(u>a+3.3)continue;let d=Math.abs(n.y-ao(h,n.t))-h.gap/2;(d+3.3>0&&u<r+3.3*.72||d+3.3>o&&u<a+3.3*.72)&&(l=!0)}l&&Mu(n,i)}function Mu(n,t=()=>{}){n.dead||!n.fly||(n.dead=!0,n.fly=!1,n.v=-62,n.scores.push(n.g),n.far=Math.max(n.far,kr(n.t)),t("crash"))}function yu(n,t=()=>{}){n.dead||(n.fly=!0,n.v=-73,n.st.flaps++,t("flap"))}function km(n){return n.a>=3?!1:(n.a++,n.y=46,n.v=0,n.t=0,n.g=0,n.dead=!1,n.fly=!1,!0)}var rh=class{constructor(t,e,{now:i,startAt:s,send:r}){this.C=zr(t),this.now=i,this.startAt=s,this.send=r,this.b=e.map(({id:a},o)=>({id:a,k:Om(),t0:0,wait:.2+Math.random()*1.2,err:0,et:0,cd:0,skill:(o*.618+Math.random()*.35)%1}))}fx(){}step(t){let e=(this.now()-this.startAt)/1e3;if(!(e<0))for(let i of this.b){let s=i.k;if(s.end)continue;if(e>120&&s.fly&&Mu(s,()=>this.crash(i)),s.dead||!s.fly){if(s.dead&&vu(s,t,this.C),(i.wait-=t)>0||e>120)continue;if(s.dead&&!km(s)){s.end=!0;continue}yu(s),i.t0=Math.round(e*1e3)}if(vu(s,t,this.C,l=>{l==="crash"&&this.crash(i)}),!s.fly)continue;(i.et-=t)<0&&(i.et=.35+Math.random()*.6,i.err=(Math.random()-.5)*(5.5+s.g*.42)*(2.1-1.35*i.skill));let r=this.C.g[s.g],a=kr(s.t),o=ao(r,s.t+.08)+4.6+i.err;i.cd-=t,s.y>o&&s.v>-14&&i.cd<=0&&(r.x-a<40||s.y>52)&&(yu(s),i.cd=.1)}}crash(t){t.wait=1.5+Math.random(),this.send(t.id,{t:"crash",a:t.k.a,g:t.k.scores.at(-1),d:Math.round(kr(t.k.t)*10)/10,y:Math.round(t.k.y),st:t.k.st})}pack(){let t=Math.round(this.now());return this.b.filter(e=>!e.k.end&&!e.k.dead).map(({id:e,k:i,t0:s})=>[e,+i.y.toFixed(1),Math.round(i.v),i.a,i.fly?Math.max(1,s):0,i.g,t])}};var ah=n=>50-n,Si=n=>new Ft(n),Hr=210,Xy=2*Math.atan(50/Hr)*180/Math.PI,$y=[{a:"#4a5fd0",b:"#f08fb0",c:"#ffdba6",cl:"#fff0e2",f:"#f9bda6",s:"#fff1c0",g:1,st:0,y:30},{a:"#2a2478",b:"#b4489a",c:"#ff9a72",cl:"#f6b3cc",f:"#d8739c",s:"#ffb27a",g:1,st:.25,y:2},{a:"#050a28",b:"#1c2c78",c:"#5c62c4",cl:"#96a2ea",f:"#3f4aa0",s:"#eef0ff",g:.3,st:1,y:34},{a:"#2a86cc",b:"#8fd6ea",c:"#fff2bd",cl:"#ffffff",f:"#cdebf0",s:"#fffbe0",g:1,st:0,y:24}],Su=$y.map(n=>({...n,a:Si(n.a),b:Si(n.b),c:Si(n.c),cl:Si(n.cl),f:Si(n.f),s:Si(n.s)})),Yy,jy,Gm=n=>{let t=ti(256,256,n);return t.colorSpace=en,t},oo=()=>Yy||=Gm(n=>{let t=n.createLinearGradient(0,0,0,256);t.addColorStop(0,"#fff"),t.addColorStop(.3,"#f6eff6"),t.addColorStop(.56,"#cfbfe0"),t.addColorStop(1,"#7f6fb4"),n.fillStyle=t,n.fillRect(0,0,256,256),t=n.createRadialGradient(96,60,4,96,60,120),t.addColorStop(0,"rgba(255,255,255,.95)"),t.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=t,n.fillRect(0,0,256,256)}),zm=()=>jy||=Gm(n=>{let t=n.createLinearGradient(0,0,256,0);t.addColorStop(0,"#e9fff2"),t.addColorStop(.07,"#8d9a92"),t.addColorStop(.2,"#c4cfc8"),t.addColorStop(.27,"#ffffff"),t.addColorStop(.34,"#ffffff"),t.addColorStop(.4,"#b0bcb4"),t.addColorStop(.72,"#5c6660"),t.addColorStop(.9,"#8c9a92"),t.addColorStop(1,"#f4fff9"),n.fillStyle=t,n.fillRect(0,0,256,256),t=n.createLinearGradient(0,0,0,256),t.addColorStop(0,"rgba(255,255,255,.35)"),t.addColorStop(.5,"rgba(255,255,255,0)"),t.addColorStop(1,"rgba(0,0,30,.3)"),n.fillStyle=t,n.fillRect(0,0,256,256)}),Hm=(n,t=.55)=>(n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;",`vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb * 1.3 + smoothstep(.86, 1.0, matcapColor.g) * ${t.toFixed(2)};`)},n.customProgramCacheKey=()=>"gl"+t,n);function Zy(n,t){return ti(512,384,e=>{n&&(e.translate(512,384),e.rotate(Math.PI)),e.fillStyle=t[0],e.fillRect(0,0,512,384),e.strokeStyle=t[1],e.lineWidth=7,e.strokeRect(150,20,212,344),e.lineWidth=2.5,e.strokeRect(162,32,188,320),e.fillStyle=t[1],e.textAlign="center",e.textBaseline="middle",e.font='52px "Bowlby One", sans-serif',e.fillText("CAVA",256,92,170),e.font='800 22px "Figtree Variable", sans-serif',e.fillText("GRAN RESERVA",256,134,166);let i=[[3,0],[4,1],[3,2],[2,3]];for(let[s,r]of i)for(let a=0;a<s;a++)e.beginPath(),e.arc(256+(a-(s-1)/2)*23,180+r*20,11,0,7),e.fillStyle=r%2?"#a9c93e":"#c4e05a",e.fill();e.fillStyle=t[1],e.font='50px "Bowlby One", sans-serif',e.fillText("2027",256,306,170)})}var Jy,Ky=()=>Jy||=(()=>{let{NECK:n,BODY:t,NL:e}=bu,i=(a,o)=>new st(a,o),s=(a,o=34)=>new Rs(a,o),r=[];for(let a=0;a<=12;a++){let o=a/12,l=o*o*(3-2*o);r.push(i(n*.92+(t-n*.92)*l,-e*.78-o*e*.72))}return{glass:s([i(n*.92,-e*.45),...r,i(t,-120)]),foil:s([i(0,.02),i(n*.8,0),i(n*1.14,-.35),i(n*1.2,-1),i(n*1.14,-1.8),i(n*.98,-2.2),i(n*.96,-e*.5),i(n*1.06,-e*.52),i(n*1.06,-e*.57),i(n*.93,-e*.6)]),label:new Fe(t+.06,t+.06,19,40,1,!0,0,Math.PI*2).rotateY(Math.PI).translate(0,-e*1.5-14,0),ring:new Fe(t+.1,t+.1,1,40,1,!0).translate(0,-e*1.5-3.4,0)}})(),Qy,tb=()=>Qy||=(()=>{let n=[te(new zn(1.75,3.4,6,18).rotateZ(Math.PI/2),"#dba56a"),te(new Fe(1.95,1.95,.8,20).rotateZ(Math.PI/2).translate(1.5,0,0),"#c48a4e"),te(new vi(1.7,18,10,0,6.3,0,1.4).rotateZ(-Math.PI/2).translate(2.25,0,0),"#ffc93c"),te(new Ji(1.82,.13,6,22).rotateY(Math.PI/2).translate(-.2,0,0),"#fff4dc"),te(new Ji(1.82,.13,6,22).rotateY(Math.PI/2).translate(-1.4,0,0),"#fff4dc")];for(let[i,s,r]of[[-.8,.9,1.45],[.5,-.8,1.55],[-2.2,-.5,1.5],[-.1,1.3,1.1]])n.push(te(new vi(.2,6,5).translate(i,s,r),"#a9743a"));n.push(te(new Fe(.62,.95,1.1,14).rotateZ(-Math.PI/2).translate(-3.9,0,0),"#d5dbe2"));let t=new wr;t.moveTo(0,0),t.quadraticCurveTo(.4,2.6,-1.6,4.9),t.quadraticCurveTo(-3.1,4.6,-2.8,3.4),t.quadraticCurveTo(-3.9,3.1,-3.3,1.9),t.quadraticCurveTo(-3.7,.9,-2.4,0),t.closePath();let e=new La(t,{depth:.3,bevelEnabled:!0,bevelSize:.16,bevelThickness:.14,bevelSegments:2,curveSegments:8}).translate(1.1,0,-.15);return{body:fe(n),wing:te(e,"#ffffff",0),tip:te(e.clone().scale(.74,.66,1.25).translate(-.05,.1,0),"#ffffff",1)}})(),lo=class{constructor(t,e,{code:i="",tv:s=!1}={}){this.C=zr(e),this.tv=s,this.code=i,this.k=new Map,this.t=0,this.X=0,this.cy=0,this.sh=0,this.sg=0;let r=this.rnd=uu(31),a=this.r=new Pr({canvas:t,antialias:!0,powerPreference:"high-performance"});this.max=Math.min(devicePixelRatio||1,s?1.75:2),this.pr=this.max,a.setPixelRatio(this.pr),this.fc=0;let o=this.scene=new Ts;this.cam=new ei(Xy,1,40,1500),o.fog=new Es("#f9bda6",Hr+10,Hr+620),this.u={a:{value:Si("#000")},b:{value:Si("#000")},c:{value:Si("#000")},sun:{value:new st(.7,.6)},s:{value:Si("#fff")},g:{value:1},asp:{value:1}};let l=new Ot(new ii(2,2),new yi({depthWrite:!1,depthTest:!1,uniforms:this.u,vertexShader:"varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 1., 1.); }",fragmentShader:`varying vec2 v; uniform vec3 a, b, c, s; uniform vec2 sun; uniform float g, asp; void main(){ float h = v.y; vec3 k = mix(c, b, smoothstep(.12, .52, h)); k = mix(k, a, smoothstep(.46, 1.02, h)); vec2 q = (v - sun) * vec2(asp, 1.); float d = length(q); k += s * (exp(-d * 3.2) * .42 * g + exp(-d * 11.) * .35 * g); k = mix(k, s, smoothstep(.083, .078, d)); gl_FragColor = vec4(k, 1.);
#include <colorspace_fragment>
}`}));l.frustumCulled=!1,l.renderOrder=-10,o.add(l);let c=[];for(let u=0;u<260;u++)c.push((r()-.5)*1500,r()*420-30,-900);let h=new ue;h.setAttribute("position",new kt(c,3)),this.stars=new xn(h,new ji({color:"#fff4dc",size:s?3:2.6*Math.min(2,devicePixelRatio||1)*.6,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:0,depthWrite:!1})),o.add(this.stars),this.clouds(r),this.balloons(r),this.bottles(),this.particles(),this.resize(),this.mood(0,1)}resize(){let t=this.r.domElement,e=t.clientWidth||innerWidth,i=t.clientHeight||innerHeight;e===this.w&&i===this.h||(this.w=e,this.h=i,this.r.setSize(e,i,!1),this.cam.aspect=e/i,this.cam.updateProjectionMatrix(),this.W=100*e/i,this.u.asp.value=e/i,this.off=this.tv?this.W*.12:this.W*.235)}pace(t){t>.4||(this.ft=(this.ft||16)*.95+t*50,!(++this.fc<70||this.lock)&&(this.fc=0,this.try&&(this.ft>this.try*.9&&(this.pr=this.old,this.lock=!0,this.r.setPixelRatio(this.pr)),this.try=0),this.ft>20&&this.pr>1&&!this.lock&&(this.old=this.pr,this.try=this.ft,this.pr=Math.max(1,this.pr*.78),this.r.setPixelRatio(this.pr))))}clouds(t){let e=new es(1,3),i=[[this.tv?92:46,-34,13,-47,6,7,12,.72],[this.tv?70:40,-150,-50,-48,12,15,26,.7],[this.tv?70:44,-420,-190,-62,24,34,64,.5]];this.cl=i.map(([r,a,o,l,c,h,u,d],p)=>{let m=new Ri({matcap:oo()}),x=new Yi(e,m,r);x.frustumCulled=!1;let f=(Hr-a)/Hr*(this.tv?100:46)+u*1.6,g=f*2,b=Array.from({length:r},(y,v)=>({x:(v+t())/r*g,y:l+(t()-.6)*c,z:a+t()*(o-a),s:h+t()*(u-h),w:1.15+t()*.9,fl:d,a:t()*6}));return this.scene.add(x),{im:x,q:b,P:g,half:f,L:p}});let s=[];for(let r=0;r<22;r++)s.push({x:r/22*1100+t()*26,h:70+t()*100,w:62+t()*60,z:-460-t()*70});this.mt={q:s,P:1100,half:420,im:new Yi((()=>{let r=new Zi(1,1,9,5).translate(0,.5,0),a=r.attributes.position;for(let l=0;l<a.count;l++){let c=a.getY(l),h=Math.atan2(a.getZ(l),a.getX(l)),u=1+Math.sin(h*3+c*7)*.13+Math.sin(h*5-c*4)*.07;a.setX(l,a.getX(l)*u),a.setZ(l,a.getZ(l)*u)}let o=r.toNonIndexed();return o.computeVertexNormals(),o})(),new Ri({matcap:oo(),color:"#8d7fc0"}),s.length)},this.mt.im.frustumCulled=!1,this.scene.add(this.mt.im),this.o=new ze}balloons(t){let e=[["#e4412f","#fff4dc"],["#f2b632","#a92619"],["#3fa7d6","#fff4dc"],["#7fc241","#f2c14e"],["#f277a8","#8f6be0"]];this.ba=e.map(([i,s],r)=>{let a=new vi(8,24,16),o=a.attributes.position;for(let x=0;x<o.count;x++){let f=o.getY(x);if(f<0){let g=1+f/8*.42*Math.min(1,-f/5);o.setX(x,o.getX(x)*g),o.setZ(x,o.getZ(x)*g),o.setY(x,f*1.28)}}let l=a.toNonIndexed();l.computeVertexNormals();let c=[],h=Si(i),u=Si(s);for(let x=0;x<l.attributes.position.count;x+=3){let f=l.attributes.position.getX(x)+l.attributes.position.getX(x+1)+l.attributes.position.getX(x+2),g=l.attributes.position.getZ(x)+l.attributes.position.getZ(x+1)+l.attributes.position.getZ(x+2),b=Math.floor((Math.atan2(g,f)+Math.PI)/6.2832*12)%2?h:u;for(let y=0;y<3;y++)c.push(b.r,b.g,b.b)}l.setAttribute("color",new kt(c,3)),l.deleteAttribute("uv");let d=new ci(3,2.4,3).translate(0,-15,0).toNonIndexed();d.deleteAttribute("uv");let p=[];for(let x=0;x<d.attributes.position.count;x++)p.push(.35,.2,.1);d.setAttribute("color",new kt(p,3));let m=new Ot(fe([l,d]),new Ri({matcap:oo(),vertexColors:!0}));return m.scale.setScalar(.8+t()*.8),this.scene.add(m),{m,x:r*118+t()*50,y:-6+t()*36,z:-110-t()*170,a:t()*6,P:590}})}bottles(){let t=Ky(),e=[["#1f7a48",["#fff4dc","#a92619"]],["#b52c48",["#ffe9ec","#7b1a30"]],["#2a6fb0",["#eef8ff","#1b3f78"]]],i=Hm(new Ri({matcap:zm(),color:"#f6bb35",side:Ge}),.35);this.mt3=e.map(([s,r])=>({gl:Hm(new Ri({matcap:zm(),color:s}),.5),l:[!1,!0].map(a=>new Ri({matcap:oo(),map:Zy(a,r)})),r:new Ri({matcap:oo(),color:r[1]})})),this.bp=Array.from({length:this.tv?10:5},()=>{let s=r=>{let a=new je,o=new Ot(t.glass),l=new Ot(t.label),c=new Ot(t.ring),h=new Ot(t.ring);return h.position.y=-21.2,a.add(o,new Ot(t.foil,i),l,c,h),r&&(a.rotation.x=Math.PI),this.scene.add(a),{q:a,set:u=>{let d=this.mt3[u];o.material=d.gl,l.material=d.l[r?1:0],c.material=h.material=d.r}}};return{d:s(!1),u:s(!0),i:-1}})}particles(){let t=this.N=this.tv?700:300;this.pp=new Float32Array(t*3).fill(-9999),this.pc=new Float32Array(t*3),this.pv=Array.from({length:t},()=>({l:0})),this.pi=0;let e=new ue;e.setAttribute("position",new Se(this.pp,3)),e.setAttribute("color",new Se(this.pc,3)),this.pts=new xn(e,new ji({size:2,map:ti(32,32,i=>{i.fillStyle="#fff",i.beginPath(),i.arc(16,16,15,0,7),i.fill()}),alphaTest:.4,vertexColors:!0,fog:!1})),this.pts.frustumCulled=!1,this.scene.add(this.pts)}puff(t,e,i,s=10,r=26,{vx:a=0,vy:o=0,g:l=60,l:c=.7,z:h=3}={}){for(let u=0;u<s;u++){let d=this.pi=(this.pi+1)%this.N,p=this.pv[d],m=Math.random()*6.28,x=r*(.25+Math.random()),f=Si(i[Math.random()*i.length|0]);p.l=c*(.5+Math.random()*.8),p.x=Math.cos(m)*x+a,p.y=Math.sin(m)*x+o,p.g=l,this.pp.set([t,ah(e),h+(Math.random()-.5)*5],d*3),this.pc.set([f.r,f.g,f.b],d*3)}}mood(t,e){this.sg+=(t/11-this.sg)*e;let i=Math.min(Su.length-1.001,Math.max(0,this.sg)),s=Math.floor(i),r=i-s,a=r*r*(3-2*r),o=Su[s],l=Su[s+1],c=(h,u)=>h.copy(o[u]).lerp(l[u],a);c(this.u.a.value,"a"),c(this.u.b.value,"b"),c(this.u.c.value,"c"),c(this.u.s.value,"s"),c(this.scene.fog.color,"f"),this.u.g.value=o.g+(l.g-o.g)*a,this.night=o.st+(l.st-o.st)*a,this.stars.material.opacity=this.night,this.u.sun.value.set(.74,(62+o.y+(l.y-o.y)*a)/124);for(let h of this.cl)c(h.im.material.color,"cl");this.mt.im.material.color.copy(this.scene.fog.color).lerp(this.u.a.value,.38);for(let h of this.ba)c(h.m.material.color,"cl")}add(t,{ghost:e=!1}={}){let i=He(t),s=tb(),r=new je,a=e?{transparent:!0,opacity:.34}:{},o=Qc(a,Si(i)),l=new Ot(s.body,o);r.add(l);let c=[1,-1].map(x=>{let f=new je;return f.add(new Ot(s.wing,o),new Ot(s.tip,o)),f.position.set(-1.7,.6,x*1.5),r.add(f),f}),h=document.createElement("canvas");h.width=cs,h.height=hs;let u=h.getContext("2d"),d=new Ni(h);d.colorSpace=Xe,d.anisotropy=4,Br(u,0,0,i),th(t,this.code).then(x=>{Br(u,0,0,i,x),d.needsUpdate=!0}).catch(()=>{});let p=new Ot(new ii(7.4,7.4*hs/cs).translate(0,7.4*hs/cs*.135,0),new De({map:d,transparent:!0,alphaTest:e?.05:.3,opacity:e?.5:1,fog:!1,depthWrite:!e}));p.position.set(.5,1.5,6.5),p.renderOrder=e?1:3,r.add(p),l.position.y=c[0].position.y=c[1].position.y=-2,l.scale.setScalar(.86),e&&r.traverse(x=>{x.material&&(x.renderOrder||=1)}),this.scene.add(r);let m={p:t,c:i,G:r,h:p,W:c,cv:h,r:0,f:Math.random()*6};return this.k.set(t.id,m),m}label(t,e){let i=ti(512,110,r=>{r.font='800 58px "Figtree Variable", sans-serif',r.textAlign="center",r.textBaseline="middle",r.lineWidth=13,r.lineJoin="round",r.strokeStyle="rgba(20,20,60,.85)",r.strokeText(e,256,56,490),r.fillStyle="#fff4dc",r.fillText(e,256,56,490)}),s=new Fn(new _n({map:i,fog:!1,depthTest:!1}));s.scale.set(19,4.1,1),s.position.set(0,-6.6,4),s.renderOrder=6,t.G.add(s)}bird(t,e,i,s,r,{idle:a=!1,dead:o=!1,show:l=!0}={}){let c=this.k.get(t);if(!c||(c.G.visible=l&&i<135,!c.G.visible))return;let h=s<6&&!a&&!o;c.f+=r*(h?40:a?15:11);let u=Math.sin(c.f)*(h?.85:.42)+(h?.1:.5);if(c.W[0].rotation.x=u,c.W[1].rotation.x=-u,o)c.r-=r*11;else{let d=a?0:Math.max(-.95,Math.min(.42,-s/105));c.r+=(d-c.r)*(1-Math.exp(-r*(s<0?22:9)))}c.G.position.set(e,ah(i),0),c.G.rotation.z=c.r,!o&&!a&&Math.random()<r*(h?46:16)&&this.puff(e-4.2,i+2.4+Math.sin(-c.r)*3,["#ffffff","#fff4dc","#ffe9b0"],1,5,{vx:14,vy:-12,g:8,l:.55,z:0})}frame(t,e,i,s,r,a=()=>0){this.t+=s,this.X=t,this.resize(),this.mood(r,1-Math.exp(-s*1.4));let o=t+this.off,l=this.o;this.cy+=(e-this.cy)*(1-Math.exp(-s*4)),this.sh=Math.max(0,this.sh-s*2.2);let c=this.sh*this.sh;this.cam.position.set(o+Math.sin(this.t*71)*c*2.6,this.cy*.1+Math.cos(this.t*83)*c*2.6,Hr),this.cam.lookAt(o+Math.sin(this.t*71)*c*2.6,this.cy*.02,0),this.stars.position.x=o*.985,this.stars.material.size=this.stars.material.size;let h=(x,f,g,b)=>{let y=x-b+g;return b-g+(y%f+f)%f};for(let{im:x,q:f,P:g,half:b,L:y}of this.cl)f.forEach((v,w)=>{let S=h(v.x+this.t*(y+1)*.8,g,b,o);l.position.set(S,v.y+Math.sin(this.t*.7+v.a)*.5,v.z),l.rotation.set(0,v.a,0),l.scale.set(v.s*v.w,v.s*v.fl,v.s),l.updateMatrix(),x.setMatrixAt(w,l.matrix)}),x.instanceMatrix.needsUpdate=!0;this.mt.q.forEach((x,f)=>{l.position.set(h(x.x,this.mt.P,this.mt.half+130,o),-96,x.z),l.rotation.set(0,f*1.7,0),l.scale.set(x.w,x.h,x.w*.7),l.updateMatrix(),this.mt.im.setMatrixAt(f,l.matrix)}),this.mt.im.instanceMatrix.needsUpdate=!0;for(let x of this.ba)x.m.position.set(h(x.x-this.t*2,x.P,x.P/2,o),x.y+Math.sin(this.t*.5+x.a)*4,x.z),x.m.rotation.set(0,this.t*.2+x.a,Math.sin(this.t*.4+x.a)*.06);let u=o-this.W/2-14,d=o+this.W/2+14,p=0;for(let x of this.C.g){if(x.x<u)continue;if(x.x>d||p>=this.bp.length)break;let f=this.bp[p++],g=ao(x,a(x)),b=x.mv?1:x.twin||this.C.g[x.i+1]?.twin?2:0;f.i!==x.i&&(f.i=x.i,f.d.set(b),f.u.set(b)),f.d.q.visible=f.u.q.visible=!0;let y=f.hop=Math.max(0,this.hit?.i===x.i?1-(this.t-this.hit.t)*3:0);f.d.q.position.set(x.x,ah(g+x.gap/2)-y*.6,0),f.u.q.position.set(x.x,ah(g-x.gap/2)+y*.6,0),f.d.q.rotation.y=.14,f.u.q.rotation.y=-.14,Math.random()<s*5&&this.puff(x.x,g+x.gap/2-.4,["#ffffff","#fff4dc"],1,2,{vy:9,g:-3,l:1,z:0})}for(;p<this.bp.length;p++){let x=this.bp[p];x.i=-1,x.d.q.visible=x.u.q.visible=!1}if(this.night>.5&&Math.random()<s*1.5){let x=o+(Math.random()-.5)*this.W*1.1,f=8+Math.random()*34,g=["#ffd45e","#ff6b7e","#8fe07a","#7fd0ff","#ff9ee0"][Math.random()*5|0];this.puff(x,f,[g,g,"#ffffff"],this.tv?46:26,30,{g:20,l:1.1,z:-60})}let m=this.pp;for(let x=0;x<this.N;x++){let f=this.pv[x];if(f.l<=0)continue;f.l-=s;let g=x*3;if(f.l<=0){m[g+1]=-9999;continue}f.y-=f.g*s,m[g]+=f.x*s,m[g+1]+=f.y*s}this.pts.geometry.attributes.position.needsUpdate=!0,this.pts.geometry.attributes.color.needsUpdate=!0,this.r.render(this.scene,this.cam)}dispose(){this.scene.traverse(t=>{t.isInstancedMesh&&t.dispose();let e=t.material;e&&!e.isDead&&(e.isDead=!0,e.map?.dispose?.(),e.dispose?.())}),this.r.dispose(),this.r.forceContextLoss?.()}};var ib=["#ffffff","#fff4dc","#ffe9b0"];var wu=class{constructor(){this.m=new Map}push(t,e){for(let[i,s,r,a,o,l]of t){let c=this.m.get(i);if(c||this.m.set(i,c={b:[],a:0,t0:0,dead:0}),!a){c.end=!0;continue}(c.a!==a||!c.t0&&o)&&c.a!==a&&(c.dead=0,c.b=[]),c.a=a,c.dead||(c.t0=o);let h=(l-e)/1e3;l&&(!c.b.length||h>c.b[c.b.length-1][0])&&(c.b.push([h,s,r]),c.b.length>24&&c.b.shift())}}at(t,e){let i=this.m.get(t);if(!i)return null;if(i.dead){let o=e-i.dt;return o>1.3?null:{x:i.dx+o*9,y:i.dy-62*o+131*o*o,v:60,dead:!0,a:i.a}}if(i.end)return null;if(!i.t0)return{x:0,y:46,v:0,idle:!0,a:i.a};let s=i.b,r=46,a=0;if(s.length){let o=s.length-1;if(e>=s[o][0]){let l=Math.min(.3,e-s[o][0]);r=s[o][1]+s[o][2]*l+131*l*l,a=s[o][2]+262*l}else{for(;o>0&&s[o-1][0]>e;)o--;let l=s[Math.max(0,o-1)],c=s[o],h=c[0]>l[0]?Math.max(0,(e-l[0])/(c[0]-l[0])):0;r=l[1]+(c[1]-l[1])*h,a=l[2]+(c[2]-l[2])*h}}return{x:kr(e-i.t0/1e3),y:Math.min(r,90),v:a,t:e-i.t0/1e3,a:i.a}}crash(t,e){let i=this.m.get(t.id);i&&(i.dead=1,i.dt=e,i.dx=t.d,i.dy=t.y,t.end&&(i.end=!0))}};var oh=class{constructor(t,{P:e,now:i,send:s,code:r,before:a}){this.race=t,this.now=i,this.P=e,this.count=9,this.tr=new wu,this.ids=t.ids,this.C=zr(t.seed),this.root=Mi('<div id="tv" class="ftv"><canvas class="gl"></canvas><div class="lap"></div><div class="feed"></div><div class="big"></div><canvas class="strip"></canvas></div>'),document.body.insertBefore(this.root,a),this.q=l=>this.root.querySelector(l),this.w=new lo(this.q(".gl"),t.seed,{code:r,tv:!0});for(let l of t.ids){let c=this.w.add(e(l));t.ids.length<=16&&this.w.label(c,e(l).name)}this.w.r.compile(this.w.scene,this.w.cam),this.x=0,this.y=46,this.lead=null;let o=t.ids.filter(l=>e(l).bot).map(l=>({id:l}));o.length&&(this.bd=new rh(t.seed,o,{now:i,startAt:t.startAt,send:(l,c)=>s({t:"bot",id:l,m:c})})),this.lb=Date.now(),this.iv=setInterval(()=>{if(!this.bd)return;let l=Date.now(),c=Math.min(1,(l-this.lb)/1e3);for(this.lb=l;c>0;){let h=Math.min(c,.016666666666666666);this.bd.step(h),c-=h}l-(this.bs||0)>95&&(this.bs=l,s({t:"bots",k:this.bd.pack()}))},40),this.last=performance.now(),this.w.r.setAnimationLoop(()=>{!this.dead&&!this.pause&&this.frame()})}destroy(){this.dead=!0,clearInterval(this.iv),this.w.r.setAnimationLoop(null),this.w.dispose(),this.root.remove()}feed(t){let e=this.q(".feed"),i=Mi(`<div>${t}</div>`);for(e.prepend(i);e.children.length>4;)e.lastChild.remove();setTimeout(()=>i.remove(),4200)}big(t,e=""){this.q(".big").innerHTML=t?`<div class="${e}">${t}</div>`:""}time(){return(this.now()-this.race.startAt)/1e3}msg(t){if(t.t==="s")this.tr.push(t.k,this.race.startAt);else if(t.t==="fx"&&t.f==="crash"){let e=this.P(t.id);if(this.tr.crash(t,this.time()-.2),this.w.puff(t.d,t.y,[...ib,"#ffd23f",He(e)],40,52,{l:1.1}),Math.abs(t.d-this.x)<110){re("hurt"),this.w.sh=Math.max(this.w.sh,t.id===this.lead?.85:.35);let i=this.C.g.find(s=>Math.abs(s.x-t.d)<11);i&&(this.w.hit={i:i.i,t:this.w.t})}t.end&&this.feed(`<b style="color:${He(e)}">${ge(e.name)}</b> agota sus intentos`)}}frame(){let t=performance.now(),e=(t-this.last)/1e3,i=Math.min(.1,e);this.last=t;let s=this.time(),r=this.w,a=[],o=0,l=Math.max(0,Math.ceil(-s));l!==this.count&&(l<=3&&l>0&&(this.big(l),re("beep")),l<=0&&this.count>0&&this.count<9&&(this.big("\xA1YA!","go"),re("go"),setTimeout(()=>this.big(""),800)),this.count=Math.max(0,l));let c=0;for(let g of this.ids){let b=s<0?{x:0,y:46,v:0,idle:!0,a:1}:this.tr.at(g,s-.2);b&&!b.dead&&o++,b&&a.push([g,b])}let h=a.filter(([,g])=>!g.idle&&!g.dead).sort((g,b)=>b[1].x-g[1].x),u=h.find(([g])=>g===this.lead);(!u||h[0]&&h[0][1].x>u[1].x+24)&&(this.hold>0&&!u?this.hold-=i:(u=h[0],u&&this.lead!==u[0]&&(this.lead=u[0]),this.hold=.9));let d=u?u[1].x:h[0]?h[0][1].x:a.length&&!a.some(([,g])=>g.dead)?0:this.x,p=Math.abs(d-this.x);this.x+=u&&p<6?d-this.x:(d-this.x)*(1-Math.exp(-i*(p>200?9:5))),u&&(this.y+=(u[1].y-this.y)*i*4,this.ct=u[1].t);let m=new Map;for(let[g,b]of a){let y=b.x,v=b.y;if(b.idle){let w=c++,S=Math.floor(w/6);y=-12-w%6*13-S%2*6,v=46+(S+1>>1)*(S%2?-13:13)+Math.sin(t/300+w)*1.6}m.set(g,[y,v]),r.bird(g,y,v,b.v,i,{idle:b.idle,dead:b.dead,show:Math.abs(y-this.x-r.off)<r.W/2+12})}for(let g of this.ids)m.has(g)||r.bird(g,0,300,0,i);r.frame(this.x,50-this.y,s,i,Math.max(0,this.C.g.findIndex(g=>g.x>this.x)),()=>this.ct||0),r.pace(e);let x=120-s,f=s<0?"":x<20?`Quedan ${Math.max(0,Math.ceil(x))} segundos`:o?`${o} ${o===1?"sigue":"siguen"} en juego`:"";if(this.s!==f){this.s=f;let g=this.q(".lap");g.textContent=f,g.hidden=!f,g.classList.toggle("hot",x<20)}this.strip(a)}strip(t){let e=this.q(".strip"),i=Math.min(2,devicePixelRatio||1),s=e.clientWidth*i,r=e.clientHeight*i;e.width!==Math.round(s)&&(e.width=s,e.height=r);let a=e.getContext("2d"),o=Math.max(this.mx||0,this.C.g[11].x,...t.map(([,u])=>u.x*1.08));this.mx=o;let l=r*.68,c=r*.4,h=s-r*.5;a.clearRect(0,0,s,r),a.lineCap="round",a.lineWidth=r*.13,a.strokeStyle="rgba(14,30,60,.55)",a.beginPath(),a.moveTo(c,l),a.lineTo(h,l),a.stroke(),a.fillStyle="rgba(255,244,220,.75)";for(let u of this.C.g){if(u.x>o)break;a.beginPath(),a.arc(c+(h-c)*u.x/o,l,r*.035,0,7),a.fill()}for(let[u,d]of[...t].sort((p,m)=>p[1].x-m[1].x)){if(d.idle)continue;let p=this.w.k.get(u),m=r*.92;p&&(a.globalAlpha=d.dead?.5:1,a.drawImage(p.cv,c+(h-c)*Math.min(1,d.x/o)-m*.36,l-m*.66,m*192/264,m))}a.globalAlpha=1}};function Vm(n,t,e,i){let s=new lo(n,t,{code:i,tv:!0}),r=zr(t);e.forEach(l=>s.add(l));let a=performance.now(),o=0;s.r.setAnimationLoop(()=>{if(!n.isConnected){s.r.setAnimationLoop(null),s.dispose();return}let l=performance.now(),c=Math.min(.05,(l-a)/1e3);a=l,o+=c,s.off=0;let h=40+o*26;s.off=0,e.forEach((u,d)=>{let p=h+14-d*13,m=r.g.find(y=>y.x>p)||r.g[0],x=m.i?r.g[m.i-1]:{x:0,c:46},f=Math.max(0,Math.min(1,(p-x.x)/(m.x-x.x))),g=f*f*(3-2*f),b=Math.sin(o*9+d*1.3);s.bird(u.id,p,x.c+(m.c-x.c)*g+b*1.8,b*26-5,c)}),s.frame(h,0,o,c,4+o*.7,()=>0)})}var nb=[["eiffel","Torre Eiffel, Par\xEDs","Francia","FR",48.85908,2.29287,5760,"5/5a/Mapillary_%284jQnB8XkNUM3E59wDzG1Io%29_%28Harsake%29_2024-06-10_06H23M43S000.jpg","Harsake","CC BY-SA 4.0","En verano el hierro se dilata y la torre crece unos 15 cent\xEDmetros."],["louvre","Louvre, Par\xEDs","Francia","FR",48.86169,2.33342,12864,"d/d6/Louvre_panosphere_20200303.jpg","Daniel Kraft","CC BY-SA 3.0","Antes de ser museo fue fortaleza y palacio de los reyes de Francia."],["londres","Puente de Westminster, Londres","Reino Unido","GB",51.50076,-.12121,12750,"6/6f/Westminster_Bridge_panosphere_20250522.jpg","Domob","CC BY-SA 4.0","Big Ben es el nombre de la campana, no el de la torre."],["roma","Coliseo, Roma","Italia","IT",41.89,12.49115,7680,"b/b8/Mapillary_%28cbpvK42wjRoZV3Tri0Iaxy%29_%28mapconcierge%29_2025-03-06_07H17M12S505.jpg","mapconcierge","CC BY-SA 4.0","Cab\xEDan unas 50.000 personas y la entrada era gratis."],["vaticano","Plaza de San Pedro","Ciudad del Vaticano","VA",41.90206,12.45747,7680,"c/c8/Mapillary_%28mapconcierge%29_2025-04-21_14H36M30S514_%282112408869182068_at_m2eOt8RdrXv9nx3oSl6ZgJ_with_RICOH_RICOH_THETA_X%29.jpg","mapconcierge","CC BY-SA 4.0","Es la plaza principal del pa\xEDs m\xE1s peque\xF1o del mundo."],["venecia","Plaza de San Marcos, Venecia","Italia","IT",45.43428,12.33846,16384,"4/43/Piazza_san_marco_%E2%80%93_Panorama_%28Greg_Zaal_and_Rico_Cilliers_via_Poly_Haven%29.jpg","Greg Zaal y Rico Cilliers","CC0","La ciudad se reparte en m\xE1s de cien islas unidas por puentes."],["berlin","Puerta de Brandeburgo, Berl\xEDn","Alemania","DE",52.51631,13.37809,7296,"4/40/2024-03-19_192645_Berlin_Brandenburger_Tor.jpg","Tim Rademacher","CC BY-SA 4.0","Durante casi treinta a\xF1os qued\xF3 encerrada junto al Muro."],["bruselas","Grand-Place, Bruselas","B\xE9lgica","BE",50.84668,4.35269,8704,"6/6a/Grand-Place%2C_Brussels%2C_photosphere.jpg","Sdkb","CC BY-SA 4.0","Cada dos veranos la cubren con una alfombra de flores gigante."],["santorini","Imerovigli, Santorini","Grecia","GR",36.43105,25.42463,1e4,"b/b3/Imerovigli_Panoramic_360_View_-_Santorini.jpg","Anna Tsolidou","CC BY-SA 4.0","La bah\xEDa es el cr\xE1ter de un volc\xE1n que se hundi\xF3 en el mar."],["reikiavik","Hallgr\xEDmskirkja, Reikiavik","Islandia","IS",64.14251,-21.92743,5760,"d/d3/Hallgr%C3%ADmskirkja_Reykjavik_Iceland_360_degree_panorama_2026-02-08_08-00-31_1.jpg","G. Edward Johnson","CC BY 4.0","La fachada imita las columnas de basalto de los volcanes."],["geysir","G\xE9iser Strokkur","Islandia","IS",64.31276,-20.30035,5760,"8/8d/Strokkur_Geysir_Iceland_360_degree_panorama_2026-02-06_07-59-00_1.jpg","G. Edward Johnson","CC BY 4.0","La palabra g\xE9iser viene de aqu\xED: de Geysir, su vecino."],["alpes","Gornergrat, frente al Cervino","Suiza","CH",45.98219,7.78225,19218,"4/48/Gornergrat_360_Grad_Panorama.jpg","Daniel Reust","CC BY-SA 4.0","Se llega en un tren cremallera que sube hasta los 3.089 metros."],["bombay","Puerta de la India, Bombay","India","IN",18.9225,72.8341,6528,"b/bc/Pano-20230403-Gateway-of-India.jpg","Fuzheado","CC BY-SA 4.0","Se levant\xF3 para recordar la visita del rey Jorge V en 1911."],["katmandu","Swayambhunath, Katmand\xFA","Nepal","NP",27.71626,85.28392,8704,"4/4e/Swayambhunath_Area_01_360.jpg","Acharya Bipin","CC BY-SA 4.0","Lo llaman el templo de los monos, y se entiende al llegar."],["ruta66","Roy\u2019s Motel, Ruta 66","Estados Unidos","US",34.55858,-115.74333,5760,"0/07/360_degree_panorama_Roys_Motel_Amboy_CA_2026-04-05_12-43-59_1.jpg","G. Edward Johnson","CC BY 4.0","Est\xE1 en Amboy, un pueblo casi vac\xEDo del desierto de Mojave."],["washington","Monumento a Lincoln, Washington","Estados Unidos","US",38.8892,-77.05007,6720,"e/ed/Lincoln_Memorial_Interior%2C_360_degrees_%28acf47c1c-9601-4b1b-9225-cf25f6a89bf9%29.jpg","NPS","dominio p\xFAblico","En esta escalinata dijo Martin Luther King que ten\xEDa un sue\xF1o."],["canon","Gran Ca\xF1\xF3n del Colorado","Estados Unidos","US",36.04419,-111.82615,5376,"8/8a/Grand_Canyon_National_Park-_Desert_View_Point_and_Watchtower.jpg","Grand Canyon NPS","CC BY 2.0","Mide unos 446 kil\xF3metros de largo."],["niagara","Cataratas del Ni\xE1gara","Canad\xE1","CA",43.0796,-79.07825,5760,"e/e9/360_photo_between_Horseshoe_and_American_Falls_Niagara_Falls_Canada_2025-09-06_19-12-46_1.jpg","G. Edward Johnson","CC BY 4.0","El agua hace de frontera entre Canad\xE1 y Estados Unidos."],["mexico","Z\xF3calo, Ciudad de M\xE9xico","M\xE9xico","MX",19.43275,-99.13332,12e3,"b/b4/Panorama_esf%C3%A9rico_de_la_Plaza_de_la_Constituci%C3%B3n_de_la_Ciudad_de_M%C3%A9xico.jpg","ProtoplasmaKid","CC BY-SA 4.0","Debajo est\xE1n los restos de Tenochtitlan, la capital azteca."],["teotihuacan","Pir\xE1mides de Teotihuac\xE1n","M\xE9xico","MX",19.69899,-98.84415,6528,"0/06/Teotihuacan_Mexico_20251126_panorama_360.jpg","Fuzheado","CC0","Cuando llegaron los aztecas ya llevaba siglos abandonada."],["iguazu","Cataratas del Iguaz\xFA","Brasil y Argentina","BR",-25.69098,-54.43704,7168,"f/f5/Cataratas_do_Igua%C3%A7u_-_Panorama_360.jpg","Ricardo de Sampaio Dagnino","CC BY-SA 4.0","Son unos 275 saltos de agua en fila."],["cabo","Monta\xF1a de la Mesa, Ciudad del Cabo","Sud\xE1frica","ZA",-33.95855,18.40561,16384,"d/da/Table_mountain_1_%E2%80%93_Panorama_%28Greg_Zaal_and_Rico_Cilliers_via_Poly_Haven%29.jpg","Greg Zaal y Rico Cilliers","CC0","A la nube que la cubre la llaman el mantel."],["muralla","Gran Muralla, Mutianyu","China","CN",40.4329,116.57,8192,"b/b7/Mutianyu_%E2%80%93_Panorama_%28Greg_Zaal_via_Poly_Haven%29.jpg","Greg Zaal","CC0","Est\xE1s dentro de una de sus torres de vigilancia."],["shanghai","El Bund, Shangh\xE1i","China","CN",31.24168,121.48601,16384,"8/88/Shanghai_bund_%E2%80%93_Panorama_%28Greg_Zaal_via_Poly_Haven%29.jpg","Greg Zaal","CC0","Los rascacielos de enfrente eran campos y almacenes hasta los noventa."],["pekin","Puerta de Zhengyang, Pek\xEDn","China","CN",39.90098,116.39789,16384,"3/3d/Zhengyang_gate_%E2%80%93_Panorama_%28Greg_Zaal_via_Poly_Haven%29.jpg","Greg Zaal","CC0","Est\xE1 al sur de Tiananm\xE9n, en el eje de la Ciudad Prohibida."],["tokio","Shinjuku, Tokio","Jap\xF3n","JP",35.69186,139.70128,4992,"3/3d/360_panorama_-_Japan_-_Shinjuku_Station_-_east_exit_-_Nov_1_2016.jpg","nesnad","CC BY-SA 3.0","Es la estaci\xF3n con m\xE1s viajeros del mundo."],["retiro","Parque del Retiro, Madrid","Espa\xF1a","ES",40.41721,-3.6831,5760,"f/fc/360_panorama_Monument_to_Alfonso_XII_Madrid_2026-08-15_04-29-59_1.jpg","G. Edward Johnson","CC BY 4.0","El monumento que mira al estanque es el de Alfonso XII."],["sol","Puerta del Sol, Madrid","Espa\xF1a","ES",40.4169,-3.70262,5660,"4/4b/Mapillary_%28brnojom78tgxkhnpwfg7n9%29_%28ccossio%29_2017-05-19_05H27M24S000.jpg","ccossio","CC BY-SA 4.0","En Nochevieja, de aqu\xED salen las doce campanadas."],["moscu","Catedral de San Basilio, Mosc\xFA","Rusia","RU",55.75278,37.62367,5760,"0/05/Mapillary_%28maxfromh%29_2020-07-01_05H16M14S000_%28266815358527665_at_qc19xszhiv5ttybu453get_with_GoPro_GoPro_Max%29.jpg","maxfromh","CC BY-SA 4.0","La mand\xF3 construir Iv\xE1n el Terrible en el siglo XVI."],["amsterdam","Canales de \xC1msterdam","Pa\xEDses Bajos","NL",52.37463,4.88807,8e3,"3/33/Mapillary_%28MOhnWRiMH9YywAA_l23Ydg%29_%28amsterdam%29_2016-08-17_05H57M48S454.jpg","amsterdam","CC BY-SA 4.0","Tiene m\xE1s de mil puentes y m\xE1s bicis que habitantes."],["bangkok","Columpio Gigante, Bangkok","Tailandia","TH",13.752,100.50132,7680,"7/76/Mapillary_%28JIgtm4r7flTEpoxc28sjDG%29_%28mapconcierge%29_2024-12-18_02H00M32S034.jpg","mapconcierge","CC BY-SA 4.0","Los valientes se columpiaban en \xE9l para atrapar una bolsa de monedas."],["habana","Gran Teatro, La Habana","Cuba","CU",23.13627,-82.35962,5660,"a/a7/Mapillary_16H47M30S000_La_Habana_cu_%28_0ELnhDot6i_VZAi5SR1sA%2C_469586530822344%29_%28gyllen%29_2016-12-20.jpg","gyllen","CC BY-SA 4.0","Es la sede del Ballet Nacional de Cuba, al lado del Capitolio."],["times","Times Square, Nueva York","Estados Unidos","US",40.75851,-73.98558,5760,"7/74/Mapillary_%2850GnIhPjvNzgDSRtlBMafH%29_%28CartographDots%29_2022-06-28_12H31M20S000.jpg","CartographDots","CC BY-SA 4.0","En Nochevieja baja aqu\xED una bola luminosa, seis horas m\xE1s tarde que en Espa\xF1a."],["machu","Machu Picchu","Per\xFA","PE",-13.16339,-72.54451,4096,"b/b0/Mapillary_%2838thnbClp0kOZUc5WNDfYK%29_%28jaderbavaresco%29_2023-12-29_09H43M52S178_%287324758794221145_via_GoPro_GoPro_Max%29.jpg","jaderbavaresco","CC BY-SA 4.0","Las piedras encajan sin cemento."],["everest","Campo base del Everest","Nepal","NP",28.00443,86.85711,7680,"8/84/Mapillary_%28gallimaps%29_2024-04-30_06H50M25S000_%281133332504454607_at_rRikwTcQ7W9zA8F5x4SpIe_with_Labpano_Pilot_Era%29.jpg","gallimaps","CC BY-SA 4.0","Est\xE1 a m\xE1s de 5.300 metros: aqu\xED falta la mitad del aire."]],sb=nb.map(([n,t,e,i,s,r,a,o,l,c,h])=>({k:n,n:t,c:e,cc:i,la:s,lo:r,w:a,u:o,by:l,lic:c,fact:h})),lh=Object.fromEntries(sb.map(n=>[n.k,n])),Wm="https://upload.wikimedia.org/wikipedia/commons/",qm=(n,t)=>{let e=lh[n];return e&&(t?`${Wm}thumb/${e.u}/${t}px-${e.u.slice(5)}`:Wm+e.u)},Fw=Math.PI/180;var Xm=n=>n<1?"en el sitio exacto":`a ${co(n<100?Math.round(n):Math.round(n/10)*10)} km`,co=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,n<1e4?"":".");var Gr=new Map,rb=n=>new Promise(t=>setTimeout(t,n));async function ab(n,t){for(let e=0;e<4;e++){try{let i=await fetch(e%2?qm(n,t):`/api/geo/${n}/${t}`);if(i.ok)return await createImageBitmap(await i.blob())}catch{}await rb(500*e)}throw Error("foto")}function ho(n,t){let e=n+t;if(!Gr.has(e)){let i=ab(n,t);i.catch(()=>Gr.delete(e)),Gr.set(e,i)}return Gr.get(e)}function Eu(n=[]){for(let[t,e]of Gr)n.some(i=>t.startsWith(i))||(Gr.delete(t),e.then(i=>i.close?.(),()=>{}))}var ob=`#version 300 es
precision highp float;in vec2 p;out vec4 o;uniform sampler2D t;uniform vec4 v;uniform float a;
void main(){vec3 d=normalize(vec3(p.x*v.w*v.z,p.y*v.z,-1.));float c=cos(v.y),s=sin(v.y);d=vec3(d.x,d.y*c-d.z*s,d.y*s+d.z*c);float l=atan(d.x,-d.z)+v.x;o=vec4(texture(t,vec2(l*.15915494+.5,.5-asin(clamp(d.y,-1.,1.))*.31830989)).rgb*a,1.);}`,ch=class{constructor(t,{fov:e=74,spin:i=0,touch:s=!0,onLook:r}={}){Object.assign(this,{cv:t,fov:e,spin:i,yaw:0,pitch:0,vy:0,vp:0,a:0,ready:!1,dirty:!0,onLook:r});let a=this.g=t.getContext("webgl2",{antialias:!1,alpha:!1,powerPreference:"high-performance"});if(!a)return;let o=(h,u)=>{let d=a.createShader(h);return a.shaderSource(d,u),a.compileShader(d),d},l=a.createProgram();a.attachShader(l,o(a.VERTEX_SHADER,`#version 300 es
out vec2 p;void main(){p=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;gl_Position=vec4(p,0.,1.);}`)),a.attachShader(l,o(a.FRAGMENT_SHADER,ob)),a.linkProgram(l),a.useProgram(l),this.uv=a.getUniformLocation(l,"v"),this.ua=a.getUniformLocation(l,"a"),this.max=a.getParameter(a.MAX_TEXTURE_SIZE);let c=a.createTexture();a.bindTexture(a.TEXTURE_2D,c);for(let[h,u]of[[a.TEXTURE_WRAP_S,a.REPEAT],[a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE],[a.TEXTURE_MIN_FILTER,a.LINEAR],[a.TEXTURE_MAG_FILTER,a.LINEAR]])a.texParameteri(a.TEXTURE_2D,h,u);s&&this.touch()}async show(t,e=0,i=0){if(this.k=t,this.ready=!1,this.a=0,this.yaw=e,this.pitch=0,this.vy=this.vp=0,this.dirty=!0,!!this.g)for(let s of i?[1920,3840,0]:[1920,3840])try{let r=await ho(t,s);if(this.k!==t||this.dead||r.width>this.max)return;let a=this.g;a.texImage2D(a.TEXTURE_2D,0,a.RGB,a.RGB,a.UNSIGNED_BYTE,r),this.ready=!0,this.dirty=!0}catch{if(this.k!==t)return}}touch(){let t=this.cv,e=new Map,i=0,s=0,r=()=>2*Math.tan(this.fov*Math.PI/360)/t.clientHeight;t.addEventListener("pointerdown",o=>{try{t.setPointerCapture(o.pointerId)}catch{}e.set(o.pointerId,[o.clientX,o.clientY]),i=0,this.held=!0,this.vy=this.vp=0}),t.addEventListener("pointermove",o=>{let l=e.get(o.pointerId);if(!l)return;let c=performance.now(),h=Math.max(.008,(c-s)/1e3);s=c;let u=r()/e.size,d=(o.clientX-l[0])*u,p=(o.clientY-l[1])*u;if(this.turn(-d,p),e.size===1&&(this.vy=this.vy*.5-d/h*.5,this.vp=this.vp*.5+p/h*.5),e.set(o.pointerId,[o.clientX,o.clientY]),e.size===2){let[m,x]=[...e.values()],f=Math.hypot(m[0]-x[0],m[1]-x[1]);i&&this.zoom(i/f),i=f}this.spin=0,this.onLook?.()});let a=o=>{e.delete(o.pointerId),i=0,e.size||(this.held=!1,performance.now()-s>80&&(this.vy=this.vp=0))};t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a),t.addEventListener("wheel",o=>{o.preventDefault(),this.zoom(1+Math.sign(o.deltaY)*.08)},{passive:!1})}zoom(t){this.fov=Math.max(28,Math.min(100,this.fov*t)),this.dirty=!0}turn(t,e){this.yaw+=t,this.pitch=Math.max(-1.45,Math.min(1.45,this.pitch+e)),this.dirty=!0}frame(t){let e=this.g,i=this.cv;if(!e)return;let s=Math.min(2,devicePixelRatio||1),r=Math.round(i.clientWidth*s),a=Math.round(i.clientHeight*s);if(!(!r||!a)){if((i.width!==r||i.height!==a)&&(i.width=r,i.height=a,this.dirty=!0),!this.held&&Math.abs(this.vy)+Math.abs(this.vp)>.01){this.turn(this.vy*t,this.vp*t);let o=Math.exp(-t*4.5);this.vy*=o,this.vp*=o}this.spin&&(this.yaw+=this.spin*t,this.dirty=!0),this.ready&&this.a<1&&(this.a=Math.min(1,this.a+t*3),this.dirty=!0),!this.ready&&this.a&&(this.a=0,this.dirty=!0),this.dirty&&(this.dirty=!1,e.viewport(0,0,r,a),e.uniform4f(this.uv,this.yaw,this.pitch,Math.tan(this.fov*Math.PI/360),r/a),e.uniform1f(this.ua,this.a),e.drawArrays(e.TRIANGLES,0,3))}}dispose(){this.dead=!0,this.g?.getExtension("WEBGL_lose_context")?.loseContext()}};var An=Math.PI*2,lb=["#fbe9bd","#dfe79b","#f6cf92","#f3bfae","#cfe0b4"],cb="#8fc7cf",$m,dh=()=>$m||=fetch("/world.json").then(n=>n.json()).catch(n=>{throw $m=null,n}),zs=n=>(n+180)/360,Wr=n=>.5-Math.log(Math.tan(Math.PI/4+Math.max(-85,Math.min(85,n))*Math.PI/360))/An,hb=n=>(Math.atan(Math.exp((.5-n)*An))*2-Math.PI/2)*180/Math.PI,Vr=(n,t,e)=>Math.max(t,Math.min(e,n));function Ym(n,t){let e=new Path2D,i=[9e9,9e9,-9e9,-9e9];for(let s of n){let r=0,a=0;for(let o=0;o<s.length;o+=2){r+=s[o],a+=s[o+1];let l=zs(r/t)*4096,c=Wr(a/t)*4096;o?e.lineTo(l,c):e.moveTo(l,c),l<i[0]&&(i[0]=l),c<i[1]&&(i[1]=c),l>i[2]&&(i[2]=l),c>i[3]&&(i[3]=c)}e.closePath()}return{p:e,b:i}}var hh,jm,db=n=>{hh||(hh=n.C.map(t=>({cc:t[0],n:t[1],x:zs(t[2])*4096,y:Wr(t[3])*4096,a:Math.sqrt(t[4]),c:lb[t[5]],lo:Ym(t[6],20),hr:t[7]})).sort((t,e)=>e.a-t.a),jm=n.T.map(t=>({n:t[0],x:zs(t[1])*4096,y:Wr(t[2])*4096,r:t[3],cap:t[4]})).sort((t,e)=>e.r-t.r))},uo=class n{constructor(t,{pick:e=null,big:i=1,small:s=1}={}){Object.assign(this,{cv:t,pick:e,big:i,small:s,x:.53,y:.4,z:0,marks:[],target:null,dirty:!0,t:0}),this.c=t.getContext("2d"),dh().then(r=>{db(r),this.ok=!0,this.dirty=!0},()=>{}),e&&this.touch()}size(){let t=this.cv,e=Math.min(2,devicePixelRatio||1),i=t.clientWidth,s=t.clientHeight;if(i&&(this.W!==i||this.H!==s||this.r!==e)){let r=this.W;if(this.W=i,this.H=s,this.r=e,t.width=Math.round(i*e),t.height=Math.round(s*e),(!r||!this.z)&&(this.z=this.min()),this.lim(),this.dirty=!0,this.refit){let a=this.refit;this.fit(...a)}}return i>0}min(){return Math.max(this.W*this.small,this.H/.62)}lim(){this.z=Vr(this.z,this.min(),9e4);let t=this.H/2/this.z;this.y=t*2>.7?.41:Vr(this.y,.06+t,.76-t),this.x-=Math.floor(this.x)}home(){this.an=null,this.refit=null,this.x=.53,this.y=.4,this.W&&(this.z=this.min(),this.lim()),this.dirty=!0}to(t,e,i,s=.9){this.an={x0:this.x,y0:this.y,z0:this.z,x:this.x+((t-this.x+1.5)%1+1)%1-.5,y:e,z:i,t:0,d:s}}fit(t,e=[40,40,40,40],i=7e3,s=1.1){if(this.refit=[t,e,i,0],!this.W||!t.length)return;let r=zs(t[0][1]),a=9,o=9,l=-9,c=-9;for(let[p,m]of t){let x=zs(m);x+=Math.round(r-x);let f=Wr(p);a=Math.min(a,x),l=Math.max(l,x),o=Math.min(o,f),c=Math.max(c,f)}let h=this.W-e[1]-e[3],u=this.H-e[0]-e[2],d=Vr(Math.min(h/Math.max(1e-6,l-a),u/Math.max(1e-6,c-o)),Math.min(this.min(),1e9),i);this.to((a+l)/2+(e[1]-e[3])/2/d,(o+c)/2+(e[2]-e[0])/2/d,d,s),s||(Object.assign(this,{x:this.an.x,y:this.an.y,z:d}),this.an=null,this.lim())}zoom(t,e=this.W/2,i=this.H/2){this.an=this.refit=null;let s=Vr(this.z*t,this.min(),9e4),r=this.x+(e-this.W/2)/this.z,a=this.y+(i-this.H/2)/this.z;this.z=s,this.x=r-(e-this.W/2)/s,this.y=a-(i-this.H/2)/s,this.lim(),this.dirty=!0}step(t){this.refit=null,this.to(this.x,this.y,Vr(this.z*t,this.min(),9e4),.3)}at(t,e){return[hb(this.y+(e-this.H/2)/this.z),((this.x+(t-this.W/2)/this.z)%1+1)%1*360-180]}touch(){let t=this.cv,e=new Map,i=0,s=0,r=0,a=!1,o=[0,0],l=0,c=0,h=d=>{let p=t.getBoundingClientRect();return[d.clientX-p.left,d.clientY-p.top]};t.addEventListener("pointerdown",d=>{try{t.setPointerCapture(d.pointerId)}catch{}e.size?a=!0:(s=0,a=!1,r=performance.now()),e.set(d.pointerId,h(d)),i=0,this.an=this.gl=null}),t.addEventListener("pointermove",d=>{let p=e.get(d.pointerId);if(!p)return;let m=h(d),x=m[0]-p[0],f=m[1]-p[1];if(s+=Math.hypot(x,f),e.set(d.pointerId,m),s<7&&!a){e.set(d.pointerId,m),this.x-=0;return}let g=1/this.z/e.size,b=performance.now(),y=Math.max(8,b-l);if(l=b,this.refit=null,this.x-=x*g,this.y-=f*g,o=[o[0]*.5-x/y*.5,o[1]*.5-f/y*.5],e.size===2){let[v,w]=[...e.values()],S=Math.hypot(v[0]-w[0],v[1]-w[1]);i&&this.zoom(S/i,(v[0]+w[0])/2,(v[1]+w[1])/2),i=S}this.lim(),this.dirty=!0});let u=d=>{let p=e.get(d.pointerId);if(!p||(e.delete(d.pointerId),i=0,e.size))return;let m=performance.now();if(d.type==="pointerup"&&!a&&s<7&&m-r<600)if(m-c<280){c=0;let[x,f]=this.at(...p);this.to(zs(f),Wr(x),Math.min(9e4,this.z*2.6),.35)}else c=m,this.pick(...this.at(...p));else!a&&m-l<60&&(this.gl=o);o=[0,0]};t.addEventListener("pointerup",u),t.addEventListener("pointercancel",u),t.addEventListener("wheel",d=>{d.preventDefault(),this.zoom(Math.exp(-d.deltaY*(d.ctrlKey?.01:.0022)),...h(d))},{passive:!1})}spread(){let t=this.marks.filter(a=>a.im||a.dot===void 0),e=this.big*(t.some(a=>a.name)?58:42);for(let a of t)a.dx=0,a.dy=0;if(t.length<2)return;let i=t.map(a=>[this.sx(a.lo),this.sy(a.la)]),s=this.z,r=this.target&&[this.sx(this.target.lo),this.sy(this.target.la)];for(let a=0;a<60;a++)for(let o=0;o<t.length;o++){for(let l=o+1;l<t.length;l++){let c=t[o],h=t[l],u=i[o][0]+c.dx-i[l][0]-h.dx,d=i[o][1]+c.dy-i[l][1]-h.dy,p=Math.hypot(u,d);if(p>=e)continue;if(p<.5){let x=(o*7+l*3)%12/12*An;u=Math.cos(x),d=Math.sin(x),p=1}let m=(e-p)/2/p*.6;c.dx+=u*m,c.dy+=d*m,h.dx-=u*m,h.dy-=d*m}if(r){let l=t[o],c=i[o][0]+l.dx-r[0],h=i[o][1]+l.dy-e*.55-r[1]+e*.4,u=Math.hypot(c,h)||1;if(u<e*1.05){let d=(e*1.05-u)/u*.5;l.dx+=(c||1)*d,l.dy+=h*d}}}}sx(t){let e=zs(t)-this.x;return e-=Math.round(e),this.W/2+e*this.z}sy(t){return this.H/2+(Wr(t)-this.y)*this.z}frame(t){if(!this.size())return;this.t+=t;let e=this.an;if(e){e.t=Math.min(1,e.t+t/e.d);let s=e.t<.5?4*e.t**3:1-(2-2*e.t)**3/2,r=e.z0*(e.z/e.z0)**s,a=Math.abs(e.z-e.z0)<1?s:(1/e.z0-1/r)/(1/e.z0-1/e.z);this.z=r,this.x=e.x0+(e.x-e.x0)*a,this.y=e.y0+(e.y-e.y0)*a,this.lim(),this.dirty=!0,e.t>=1&&(this.an=null,this.spread())}if(this.gl){this.x+=this.gl[0]/this.z*t*1e3,this.y+=this.gl[1]/this.z*t*1e3;let s=Math.exp(-t*6);this.gl=[this.gl[0]*s,this.gl[1]*s],Math.hypot(...this.gl)<.02&&(this.gl=null),this.lim(),this.dirty=!0}for(let s of this.marks)s.u<1&&(s.u=Math.min(1,s.u+Math.max(0,t-(s.w>0?t:0))*3.2),s.w>0&&(s.w-=t),this.dirty=!0);let i=this.target;i&&(i.w>0?i.w-=t:i.u=Math.min(1,(i.u||0)+t*2.4),this.dirty=!0),this.dirty&&(this.dirty=!1,this.draw())}draw(){let{c:t,W:e,H:i,r:s,z:r,big:a}=this;if(t.setTransform(s,0,0,s,0,0),t.fillStyle=cb,t.fillRect(0,0,e,i),!this.ok)return;let o=r/4096,l=r>2600,c=(this.x-e/2/r)*4096,h=(this.x+e/2/r)*4096,u=(this.y-i/2/r)*4096,d=(this.y+i/2/r)*4096,p=[];for(let x=Math.floor(c/4096)-1;x<=Math.floor(h/4096);x++)p.push(x);t.lineJoin="round";for(let x of p){t.setTransform(s*o,0,0,s*o,(x*4096-c)*o*s,-u*o*s),t.lineWidth=(l?1:.7)/o,t.strokeStyle="rgba(94,84,52,.55)";for(let f of hh){let g=f.lo.b,b=x*4096;if(g[0]+b>h||g[2]+b<c||g[1]>d||g[3]<u)continue;let y=l?f.hi||=Ym(f.hr,100):f.lo;t.fillStyle=f.c,t.fill(y.p),t.stroke(y.p)}}t.setTransform(s,0,0,s,0,0),this.labels(p,o,c,u);let m=this.target;if(m&&m.u>0)for(let x of this.marks){if(x.u<1||x.noline)continue;let[f,g]=[this.sx(x.lo),this.sy(x.la)],b=this.sx(m.lo),y=this.sy(m.la),v=m.lo-x.lo;v-=Math.round(v/360)*360,b=f+v/360*r;let w=Math.min(1,m.u);t.beginPath(),t.moveTo(b,y),t.lineTo(b+(f-b)*w,y+(g-y)*w),t.lineWidth=2.4*a,t.setLineDash([7*a,6*a]),t.strokeStyle=x.c||"#1b1512",t.stroke(),t.setLineDash([])}for(let x of this.marks)this.pin(x);m&&m.u>0&&this.star(m)}pin(t){if(!(t.u>0))return;let{c:e,big:i}=this,s=t.u,r=1+2.2*(s-1)**3+1.2*(s-1)**2,a=this.sx(t.lo),o=this.sy(t.la);if(t.dot!==void 0){e.beginPath(),e.arc(a,o,5*i,0,An),e.fillStyle=t.c,e.fill(),e.lineWidth=1.5*i,e.strokeStyle="#fff",e.stroke();return}let l=(t.r||18)*i*Math.max(.01,r),c=a+(t.dx||0),h=o+(t.dy||0)-l*1.5-(1-s)*60*i;e.beginPath(),e.arc(a,o,3.2*i,0,An),e.fillStyle="#1b1512",e.fill(),e.beginPath();let u=Math.atan2(o-h,a-c),d=.62;e.moveTo(c+Math.cos(u-d)*l,h+Math.sin(u-d)*l),e.lineTo(a,o),e.lineTo(c+Math.cos(u+d)*l,h+Math.sin(u+d)*l),e.fillStyle=t.c,e.fill(),e.beginPath(),e.arc(c,h,l,0,An),e.fillStyle=t.c,e.fill(),e.lineWidth=1.4*i,e.strokeStyle="rgba(27,21,18,.55)",e.stroke(),t.im&&(e.save(),e.beginPath(),e.arc(c,h,l*.86,0,An),e.clip(),e.drawImage(t.im,c-l*.86,h-l*.86,l*1.72,l*1.72),e.restore()),t.name&&(e.font=`800 ${13*i}px "Figtree Variable",sans-serif`,e.textAlign="center",e.lineWidth=4*i,e.lineJoin="round",e.strokeStyle="rgba(255,250,235,.95)",e.strokeText(t.name,c,h-l-5*i),e.fillStyle="#1b1512",e.fillText(t.name,c,h-l-5*i))}star(t){let{c:e,big:i}=this,s=t.u,r=this.sx(t.lo),a=this.sy(t.la),o=1+2.7*(s-1)**3+1.7*(s-1)**2,l=this.t*.9%1;s>=1&&(e.beginPath(),e.arc(r,a,(12+26*l)*i,0,An),e.lineWidth=3*i,e.strokeStyle=`rgba(228,65,47,${.75*(1-l)})`,e.stroke());let c=16*i*Math.max(.01,o);e.beginPath(),e.arc(r,a,c,0,An),e.fillStyle="#e4412f",e.fill(),e.lineWidth=3*i,e.strokeStyle="#fff",e.stroke(),e.beginPath();for(let h=0;h<10;h++){let u=h*Math.PI/5-Math.PI/2,d=c*(h%2?.28:.66);e.lineTo(r+Math.cos(u)*d,a+Math.sin(u)*d)}e.closePath(),e.fillStyle="#ffd23f",e.fill()}labels(t,e,i,s){let{c:r,W:a,H:o,big:l}=this,c=[],h=this.z/l,u=(m,x,f,g)=>{if(m<-f||x<0||m>a+f||x>o)return!0;for(let b of c)if(Math.abs(b[0]-m)*2<b[2]+f&&Math.abs(b[1]-x)*2<b[3]+g)return!0;return c.push([m,x,f,g]),!1};r.textAlign="center",r.textBaseline="middle",r.lineJoin="round";let d=(m,x,f,g,b,y)=>{let v=y*l;r.font=`${g} ${v}px "Figtree Variable",sans-serif`;let w=(d.m[m]??=r.measureText(m).width/v)*v;return u(x,f,w+8*l,v*1.15)?!1:(r.lineWidth=3*l,r.strokeStyle="rgba(255,250,235,.85)",r.strokeText(m,x,f),r.fillStyle=b,r.fillText(m,x,f),!0)};d.m=n.m||={};for(let m of t)for(let x of hh){if(!x.n)continue;let f=x.a*h/360;if(f<17&&h<22e3&&(x.a>1||f<7))break;f>900||d(x.n,(x.x+m*4096-i)*e,(x.y-s)*e,800,"#3a3322",Vr(9+f/16,10,17))}if(h<1500){r.textBaseline="alphabetic";return}let p=72-6.2*Math.log2(h/1500);for(let m of t)for(let x of jm){if(x.r<p)break;let f=(x.x+m*4096-i)*e,g=(x.y-s)*e;f<-40||f>a+40||g<0||g>o||d(x.n,f,g-9*l,x.cap?700:600,"#5d2417",x.cap?12.5:11.5)&&(r.beginPath(),r.arc(f,g,(x.cap?3:2.3)*l,0,An),r.fillStyle=x.cap?"#a92619":"#5d2417",r.fill())}r.textBaseline="alphabetic"}};var fb=(n,t)=>n%628/100+t*2.1,Zm=(n,t,e)=>{let i={c:He(n),u:0,...e};return Ur(wn(n,t)).catch(()=>Ur(Bs(Ns(n.av||0)))).then(s=>{i.im=s,i.map&&(i.map.dirty=!0)},()=>{}),i},Tu=n=>{dh().catch(()=>{}),ho(n[0],1920).catch(()=>{})},pb=n=>`Foto: ${ge(n.by)}, ${n.lic}, Wikimedia Commons`;var uh=class{constructor(t,{P:e,now:i,code:s,before:r}){Object.assign(this,{race:t,P:e,now:i,code:s}),this.i=-1,this.ph="",this.count=9,this.root=Mi(`<div id="tv" class="gtv pre"><canvas class="pan"></canvas><div class="tm"><canvas></canvas></div><div class="lap" hidden></div><b class="gt" hidden></b><div class="gload" hidden>Cargando la foto\u2026</div><div class="wall2">${t.ids.map(o=>`<img data-id="${o}" data-av="${e(o).av}" class="face" style="--c:${He(e(o))}" src="${wn(e(o),s)}" alt="">`).join("")}</div><section class="info" hidden></section><div class="big"></div>${t.dbl?'<div class="x2">Puntos dobles</div>':""}</div>`),document.body.insertBefore(this.root,r),this.q=o=>this.root.querySelector(o),this.pano=new ch(this.q(".pan"),{fov:68,spin:.1,touch:!1}),this.map=new uo(this.q(".tm canvas"),{big:Math.max(1,innerHeight/640),small:.64}),Tu(t.places),this.last=performance.now();let a=()=>{this.dead||(this.raf=requestAnimationFrame(a),this.pause||this.frame())};a()}destroy(){this.dead=!0,cancelAnimationFrame(this.raf),this.pano.dispose(),this.root.remove(),Eu()}msg(t){if(t.t==="s")if(this.from=t.from,this.until=t.until,(t.i!==this.i||t.ph==="look"&&this.ph==="show")&&this.next(t.i),t.ph==="look"){let e=new Set(t.k),i=!1;for(let s of this.root.querySelectorAll(".wall2 img")){let r=e.has(s.dataset.id);r&&!s.classList.contains("ok")&&(i=!0),s.classList.toggle("ok",r)}i&&re("join")}else this.ph!=="show"&&t.g&&this.reveal(t.g)}next(t){let e=this.race.places,i=e[t],s=lh[i];this.i=t,this.ph="look",this.root.classList.remove("show"),this.q(".info").hidden=!0,this.map.marks=[],this.map.target=null;for(let a of this.root.querySelectorAll(".wall2 img"))a.classList.remove("ok");Eu(e.slice(t,t+2)),this.pano.show(i,fb(this.race.seed,t),s.w>4200&&s.w<=Math.min(8704,this.pano.max||0)),this.pre=e[t+1];let r=this.q(".lap");r.hidden=!1,r.textContent=`Sitio ${t+1} de ${e.length}`}reveal(t){this.ph="show";let e=lh[this.race.places[this.i]],i=this.map,s=[...t].sort((d,p)=>d[3]-p[3]),r=t.length<=14;this.root.classList.add("show"),i.refit=null,i.an=null,i.home(),i.marks=s.map(([d,p,m],x)=>Zm(this.P(d),this.code,{la:p,lo:m,r:t.length>18?17:21,w:.7+x*Math.min(.12,1.6/s.length),map:i,name:r||x<3?this.P(d).name:""})).reverse(),i.target={la:e.la,lo:e.lo,u:0,w:2.6};let a=s[0],o=this.q(".info");o.hidden=!1,o.innerHTML=`<h2>${ge(e.n)}</h2><h3>${ge(e.c)}</h3><p>${ge(e.fact)}</p>${a?`<div class="near"><img class="face" data-av="${this.P(a[0]).av}" style="--c:${He(this.P(a[0]))}" src="${wn(this.P(a[0]),this.code)}" alt=""><span>Quien m\xE1s se acerca<b>${ge(this.P(a[0]).name)}</b>${Xm(a[3])}</span></div>`:"<p><b>Nadie ha marcado nada.</b></p>"}<small>${pb(e)}</small>`;let l=[[e.la,e.lo],...s.map(d=>[d[1],d[2]])],c=()=>{let d=innerHeight,p=innerWidth;return[d*.15,p*.06,d*.12,p*.34]},h=this.i;setTimeout(()=>{!this.dead&&this.i===h&&i.fit(l,c(),4200,1.3)},350),setTimeout(()=>re("drum"),900),setTimeout(()=>{this.dead||re("fin")},2700);let u=s.filter((d,p)=>p<6&&d[3]<Math.max(400,a[3]*3)).map(d=>[d[1],d[2]]);s.length>1&&u.length&&s.at(-1)[3]>1200&&setTimeout(()=>{!this.dead&&this.i===h&&this.ph==="show"&&i.fit([[e.la,e.lo],...u],c(),9e3,1.6)},6e3)}frame(){let t=performance.now(),e=Math.min(.1,(t-this.last)/1e3);this.last=t;let i=this.now(),s=(i-this.race.startAt)/1e3,r=Math.max(0,Math.ceil(-s));if(r!==this.count){let h=this.q(".big");r>3?h.firstChild||(h.innerHTML='<div class="win">\xBFD\xF3nde estamos?</div>'):r>0?(h.innerHTML=`<div>${r}</div>`,re("beep")):(this.root.classList.remove("pre"),h.innerHTML="",this.count<9&&re("go")),this.count=r}this.ph==="look"&&(this.pano.pitch=Math.sin(t/9e3)*.1,this.pano.frame(e)),this.ph==="show"&&this.map.frame(e);let a=this.q(".gt"),o=Math.max(0,Math.ceil((this.until-i)/1e3)),l=this.ph==="look"&&s>=0&&i>=this.from;a.hidden===l&&(a.hidden=!l),l&&this.sec!==o&&(this.sec=o,a.textContent=o,a.classList.toggle("hot",o<=10),o<=10&&o>0&&re("beep"));let c=l&&!this.pano.ready;if(this.q(".gload").hidden===c&&(this.q(".gload").hidden=!c),this.pre&&this.pano.ready&&i>this.from+4e3){let h=this.pre;this.pre=null,ho(h,1920).then(()=>ho(h,3840)).catch(()=>{})}}};function Jm(n,t,e){let i=new uo(n,{big:Math.max(1,innerHeight/700)}),s=[[40.4,-3.7],[-13.2,-72.5],[35.7,139.7],[40.7,-74],[-34,18.4],[64.1,-21.9],[55.7,37.6],[-33.9,151.2],[19.4,-99.1],[27.2,78]],r=performance.now(),a=0;dh().then(()=>{i.marks=t.slice(0,10).map((l,c)=>Zm(l,e,{la:s[c][0],lo:s[c][1],r:22,w:.5+c*.25,map:i}))},()=>{});let o=()=>{if(!n.isConnected)return;requestAnimationFrame(o);let l=performance.now(),c=Math.min(.05,(l-r)/1e3);r=l,a+=c,i.x+=c*.012,i.dirty=!0,i.frame(c)};o()}var St="Mercadona, diciembre de 2026",$e="IKEA, diciembre de 2026",Ae="Numbeo, media de Barcelona, 2026",sn="OCU, Navidad de 2026",fo="OCU, precio habitual, 2024",qn="Bodas.net, media en Espa\xF1a",po="idealista, 2026",mo="Fotocasa, media de Espa\xF1a, 2026",Cn="precio oficial, diciembre de 2026",go="OCU, encuesta de Navidad de 2026",Km=[["Una docena de huevos grandes","talla L","\u{1F95A}",3.05,"s",St],["Un litro de leche entera","marca blanca","\u{1F95B}",.96,"s",St],["Tres litros de aceite de oliva virgen extra","una garrafa, marca blanca","\u{1FAD2}",11,"s",St],["Una barra de pan rebanada","250 gramos","\u{1F956}",.5,"s",St],["Un pan de molde familiar","un paquete de 820 gramos","\u{1F35E}",1.15,"s",St],["Un cruas\xE1n de mantequilla","una pieza, de la panader\xEDa del s\xFAper","\u{1F950}",.55,"s",St],["Un kilo de arroz redondo","marca blanca","\u{1F35A}",1.15,"s",St],["Un kilo de espaguetis","marca blanca","\u{1F35D}",1.2,"s",St],["Un kilo de az\xFAcar","marca blanca","\u{1F36C}",.85,"s",St],["Un kilo de sal fina","marca blanca","\u{1F9C2}",.45,"s",St],["Un kilo de harina de trigo","marca blanca","\u{1F33E}",.72,"s",St],["Medio kilo de caf\xE9 molido","marca blanca","\u2615",4.4,"s",St],["Un bote grande de ColaCao","2,2 kilos","\u{1F95B}\u{1F36B}",17,"s",St],["Un tarro de Nutella","350 gramos","\u{1F36B}\u{1F330}",4,"s",St],["Un kilo de miel de flores","marca blanca","\u{1F36F}",5,"s",St],["Una caja de Corn Flakes","Kellogg\u2019s, medio kilo","\u{1F963}\u{1F33D}",3,"s",St],["Galletas Mar\xEDa","un paquete de 800 gramos, marca blanca","\u{1F36A}",1.35,"s",St],["Una tableta de chocolate con leche","Nestl\xE9, 125 gramos","\u{1F36B}",1.5,"s",St],["Una bolsa de patatas fritas onduladas","150 gramos, marca blanca","\u{1F954}\u{1F35F}",1.15,"s",St],["Un tubo de Pringles","165 gramos","\u{1F954}",1.9,"s",St],["Pistachos tostados","una bolsa de 250 gramos","\u{1F95C}",3.4,"s",St],["Una pizza de pepperoni","fresca, 410 gramos, marca blanca","\u{1F355}",2.9,"s",St],["Una tortilla de patata con cebolla","envasada, 600 gramos","\u{1F373}\u{1F954}",2.7,"s",St],["Una bandeja grande de sushi","un surtido del s\xFAper, 310 gramos","\u{1F363}",10.75,"s",St],["Un kilo de limones","en malla","\u{1F34B}",1.9,"s",St],["Un kilo de zanahorias","en bolsa","\u{1F955}",1.2,"s",St],["Un mel\xF3n piel de sapo entero","de unos 3 kilos","\u{1F348}",6.34,"s",St,"el mel\xF3n entero"],["Una pi\xF1a entera","de casi 2 kilos","\u{1F34D}",3.02,"s",St,"la pi\xF1a entera"],["Una caja de fresones","440 gramos, en diciembre","\u{1F353}",5.28,"s",St],["Un aguacate","una pieza","\u{1F951}",1.23,"s",St],["Un pl\xE1tano de Canarias","una pieza","\u{1F34C}",.39,"s",St],["Una lechuga iceberg","una pieza","\u{1F96C}",.9,"s",St],["Uvas blancas sin semillas","un envase de 600 gramos","\u{1F347}",3.36,"s",St],["Un pollo entero","de 1,8 kilos","\u{1F357}",6.44,"s",St,"el pollo entero"],["Un kilo de carne picada de vacuno","marca blanca","\u{1F969}",10.8,"s",St],["Un pulpo crudo congelado","de 1,3 kilos","\u{1F419}",22.8,"s",St,"el pulpo entero"],["Un kilo de filete de salm\xF3n","fresco","\u{1F41F}",20,"s",St],["Un kilo de mejillones vivos","en malla","\u{1F9AA}",2.95,"s",St],["Medio kilo de croquetas de jam\xF3n","congeladas, una bolsa","\u{1F356}",1.4,"s",St],["Un fuet","entero, 240 gramos","\u{1F953}",2.5,"s",St],["Un queso viejo entero","de kilo y medio","\u{1F9C0}",20.94,"s",St,"el queso entero"],["Una pata de jam\xF3n ib\xE9rico de cebo","entera, de unos 8,5 kilos","\u{1F356}\u{1F416}",153,"s",St,"la pata entera"],["Una botella de cava brut","la m\xE1s barata del s\xFAper","\u{1F37E}",2.8,"s",St],["Una botella de Anna de Codorn\xEDu","cava brut","\u{1F37E}",8,"s",St],["Una botella de Rioja reserva","vino tinto del s\xFAper","\u{1F377}",4,"s",St],["Una lata de cerveza Heineken","33 centilitros","\u{1F37A}",.74,"s",St],["Una botella de ginebra Seagram\u2019s","70 centilitros","\u{1F378}",15.45,"s",St],["Una botella de ron Barcel\xF3","70 centilitros","\u{1F943}",15.75,"s",St],["Una botella de Johnnie Walker rojo","70 centilitros","\u{1F943}",13.5,"s",St],["Una bolsa de hielo","2 kilos","\u{1F9CA}",1.5,"s",St],["Una garrafa de agua","8 litros","\u{1F4A7}",.95,"s",St],["Una botella de tinto de verano","litro y medio, Don Sim\xF3n","\u{1F379}",1.5,"s",St],["Turr\xF3n blando de almendra","una tableta de 250 gramos, marca blanca","\u{1F330}\u{1F36F}",2.4,"s",St],["Turr\xF3n de chocolate Suchard","una tableta de 230 gramos","\u{1F36B}\u{1F384}",3.95,"s",St],["Un rosc\xF3n de Reyes con crema","800 gramos, congelado","\u{1F451}\u{1F369}",9.3,"s",St],["Una tarta de queso congelada","880 gramos","\u{1F370}",10,"s",St],["Papel higi\xE9nico de doble hoja","un paquete de 12 rollos, marca blanca","\u{1F9FB}",2.45,"s",St],["Un bote de lej\xEDa perfumada","2 litros","\u{1F9FC}\u{1F4A7}",1.15,"s",St],["Tres litros de detergente para la ropa","marca blanca","\u{1F9FA}\u{1FAE7}",3.6,"s",St],["Una fregona de microfibra","solo el recambio","\u{1FAA3}",3.5,"s",St],["Una escoba","solo el cepillo, sin palo","\u{1F9F9}",1.8,"s",St],["Un rollo de papel de aluminio","30 metros","\u{1F37D}\uFE0F\u2728",2.25,"s",St],["Un tubo de pasta de dientes","Colgate Triple Acci\xF3n, 100 mililitros","\u{1FAA5}",1.95,"s",St],["Un cepillo de dientes","uno, manual, marca blanca","\u{1FAA5}",1.35,"s",St],["Un desodorante roll-on","50 mililitros, marca blanca","\u{1F9F4}\u{1F338}",.9,"s",St],["Una caja de 12 preservativos","Durex","\u{1F388}\u{1F48B}",7.1,"s",St],["Un paquete de pa\xF1ales","108 unidades, talla 5","\u{1F476}\u{1F9F7}",20,"s",St],["Un protector solar","un bote de 250 mililitros, factor 50","\u{1F9F4}\u2600\uFE0F",7.5,"s",St],["Un pintalabios","marca blanca","\u{1F484}",4.5,"s",St],["Un saco de 18 kilos de pienso","para perro","\u{1F436}\u{1F963}",16.5,"s",St],["Un sobrecito de azafr\xE1n en hebra","0,4 gramos","\u{1F337}\u2728",1.95,"s",St],["Leche de beb\xE9 en polvo","un bote de 800 gramos, Nestl\xE9","\u{1F37C}",12.95,"s",St],["Una librer\xEDa alta y blanca","la BILLY de IKEA, 80 \xD7 202 cent\xEDmetros","\u{1F4DA}",59.99,"h",$e],["Una mesa de centro peque\xF1a","la LACK de IKEA, blanca, 90 \xD7 55 cent\xEDmetros","\u{1F6CB}\uFE0F\u2615",19.99,"h",$e],["Un sof\xE1 cama con chaiselongue","el FRIHETEN de IKEA","\u{1F6CB}\uFE0F\u{1F6CF}\uFE0F",499,"h",$e],["Una silla de oficina","la MARKUS de IKEA","\u{1F4BA}",159,"h",$e],["Una silla gaming","la L\xD6PARBANA de IKEA","\u{1F4BA}\u{1F3AE}",99,"h",$e],["Una silla plegable","la VIHALS de IKEA","\u{1FA91}",14.99,"h",$e],["Un armario enorme","un PAX de IKEA con puertas, 2,5 metros de ancho","\u{1F6AA}\u{1F457}",591,"h",$e],["Una c\xF3moda de seis cajones","la STORKLINTA de IKEA, 140 cent\xEDmetros de ancho","\u{1F5C4}\uFE0F",149,"h",$e],["Un colch\xF3n de matrimonio","el VALEV\xC5G de IKEA, 140 \xD7 200 cent\xEDmetros","\u{1F6CF}\uFE0F",259,"h",$e],["Un edred\xF3n de plumas c\xE1lido","de matrimonio, el FJ\xC4LLARNIKA de IKEA","\u{1F6CF}\uFE0F\u{1FAB6}",69.99,"h",$e],["Un juego de funda n\xF3rdica","de matrimonio, con dos fundas de almohada, IKEA","\u{1F6CF}\uFE0F\u{1F33C}",19.99,"h",$e],["Unas cortinas","las dos, de 145 \xD7 150 cent\xEDmetros cada una, IKEA","\u{1FA9F}",12.99,"h",$e,"las dos"],["Una bombilla LED","una, de luz media, IKEA","\u{1F4A1}",2.99,"h",$e],["Una cuberter\xEDa de 24 piezas","para 6 personas, de acero, IKEA","\u{1F374}",9.99,"h",$e,"las 24 piezas"],["Un plato blanco llano","uno solo, el OFTAST de IKEA","\u{1F37D}\uFE0F",.69,"h",$e],["Un cubo de basura con pedal","el KN\xD6CKLA de IKEA, 50 litros","\u{1F5D1}\uFE0F",39.99,"h",$e],["Unas tijeras de cocina","acero inoxidable, IKEA","\u2702\uFE0F",3.99,"h",$e],["Ocho perchas","de madera, IKEA","\u{1F454}\u{1FA9D}",5.99,"h",$e,"las ocho"],["Una lavadora","7 kilos, la m\xE1s barata de IKEA","\u{1F455}\u{1FAE7}",349,"h",$e],["Una lavadora secadora","la UDDARP de IKEA","\u{1F455}\u{1F300}",799,"h",$e],["Una PlayStation 5","nueva, con lector de discos y mando","\u{1F3AE}\u{1F4FA}",649.99,"h",Cn],["Una PS5 Pro","nueva, la de 2 teras","\u{1F3AE}\u{1F680}",899.99,"h",Cn],["Una Nintendo Switch 2","nueva, sin juego","\u{1F3AE}",499.99,"h",Cn],["Un iPhone 17e","el iPhone nuevo m\xE1s barato, libre, 256 GB","\u{1F4F1}\u{1F34E}",859,"h",Cn],["Un m\xF3vil plegable","el Samsung Galaxy Z Fold8, libre","\u{1F4F1}\u{1F4D6}",1989,"h",Cn],["Un Samsung Galaxy S26","el normal, libre, 256 GB","\u{1F4F1}",899,"h",Cn],["El port\xE1til m\xE1s barato de Apple","un MacBook Neo","\u{1F4BB}\u{1F34E}",799,"h",Cn],["Un patinete el\xE9ctrico","el Xiaomi Electric Scooter 6","\u{1F6F4}\u26A1",379.99,"h",Cn],["Un reloj para correr","el Garmin Forerunner 165","\u231A\u{1F3C3}",229.99,"h",Cn],["Un dron peque\xF1o","el DJI Neo 2","\u{1F681}\u{1F4F7}",239,"h",Cn],["Un men\xFA del d\xEDa sencillo","comer una persona en un sitio barato de Barcelona","\u{1F37D}\uFE0F\u{1F957}",16,"c",Ae],["Una cena de tres platos para dos","en un restaurante normal de Barcelona, sin bebida","\u{1F37D}\uFE0F\u{1F56F}\uFE0F",60,"c",Ae,"los dos juntos"],["Un men\xFA de hamburgueser\xEDa","para una persona, con patatas y bebida","\u{1F354}\u{1F35F}",12,"c",Ae],["Un capuchino","en una cafeter\xEDa de Barcelona","\u2615",2.55,"c",Ae],["Medio litro de cerveza","en un bar de Barcelona","\u{1F37A}",4,"c",Ae],["Un refresco","en un bar de Barcelona","\u{1F964}",2.3,"c",Ae],["Una botella peque\xF1a de agua","en un bar de Barcelona","\u{1F4A7}",1.67,"c",Ae],["Un paquete de Marlboro","20 cigarrillos","\u{1F6AC}",6.25,"c",Ae],["Un billete sencillo de metro","un solo viaje, en Barcelona","\u{1F687}\u{1F3AB}",2.65,"c",Ae],["Un litro de gasolina","media en Barcelona","\u26FD",1.53,"c",Ae],["Una hora de taxi parado","el taxi te espera una hora sin moverse, en Barcelona","\u{1F695}\u23F3",29.95,"c",Ae],["Una entrada de cine","una persona adulta, en Barcelona","\u{1F3AC}\u{1F37F}",10,"c",Ae],["Un mes de gimnasio","la cuota de una persona, en Barcelona","\u{1F3CB}\uFE0F",47.64,"c",Ae,"al mes"],["Una hora de pista de tenis","la pista entera, en fin de semana, en Barcelona","\u{1F3BE}",18.12,"c",Ae,"la pista"],["Unos vaqueros Levi\u2019s 501","nuevos, precio medio en Barcelona","\u{1F456}",71.88,"c",Ae],["Un vestido de verano","uno, en una cadena tipo Zara o H&M","\u{1F457}",32.71,"c",Ae],["Unas zapatillas Nike de correr","nuevas, de gama media","\u{1F45F}",90.62,"c",Ae],["Unos zapatos de vestir de cuero","de hombre, nuevos","\u{1F45E}",100.79,"c",Ae],["Una tarifa de m\xF3vil","una l\xEDnea con llamadas y 10 gigas o m\xE1s","\u{1F4F1}\u{1F4F6}",17.62,"c",Ae,"al mes"],["Internet en casa","la cuota de la fibra, precio medio en Barcelona","\u{1F310}\u{1F3E0}",33.21,"c",Ae,"al mes"],["Luz, agua, gas y basura","todas las facturas juntas de un piso de 85 metros en Barcelona","\u{1F4A1}\u{1F6BF}",156.22,"c",Ae,"al mes"],["Entrar a la Sagrada Fam\xEDlia","la entrada normal de un adulto, sin torre","\u26EA\u{1F39F}\uFE0F",26,"c","tarifa oficial, 2026"],["La Sagrada Fam\xEDlia con subida a la torre","la entrada de un adulto","\u26EA\u{1F5FC}",36,"c","tarifa oficial, 2026"],["Entrar al Park G\xFCell","la entrada de un adulto a la zona de pago","\u{1F98E}\u{1F333}",18,"c","tarifa oficial, 2026"],["Un kilo de percebes gallegos","precio medio de esta Navidad, sin cocinar","\u{1F99E}\u{1F30A}",68.8,"c",sn],["Un kilo de jam\xF3n ib\xE9rico de cebo","ya cortado, precio medio de esta Navidad","\u{1F356}\u{1F52A}",72.86,"c",sn],["Una docena de ostras","las doce, precio medio de esta Navidad","\u{1F9AA}",24.67,"c",sn],["Un kilo de besugo","precio medio de esta Navidad, sin cocinar","\u{1F41F}",43.09,"c",sn],["Un kilo de cordero lechal","precio medio de esta Navidad, sin cocinar","\u{1F411}\u{1F356}",23.66,"c",sn],["Un kilo de cochinillo","precio medio de esta Navidad, sin cocinar","\u{1F437}",19.11,"c",sn],["Un kilo de almejas","precio medio de esta Navidad, sin cocinar","\u{1F41A}",31.27,"c",sn],["Un kilo de langostinos","precio medio de esta Navidad","\u{1F990}",11.2,"c",sn],["Un kilo de pavo","precio medio de esta Navidad, sin cocinar","\u{1F983}",7.08,"c",sn],["Alquilar una plaza de garaje","para un coche, precio medio en Espa\xF1a","\u{1F17F}\uFE0F\u{1F697}",74.95,"c","Fotocasa, 2025","al mes"],["Un kilo de angulas","precio medio de esta Navidad","\u{1F41F}\u{1F451}",1321.2,"v",sn],["Un vestido de novia","lo que gasta de media una novia en Espa\xF1a","\u{1F470}",2150,"v",qn],["Un traje de novio","lo que gasta de media un novio en Espa\xF1a","\u{1F935}",1020,"v",qn],["Un fot\xF3grafo de boda","el reportaje de una boda entera, media en Espa\xF1a","\u{1F4F8}\u{1F48D}",1500,"v",qn],["El v\xEDdeo de una boda","grabar una boda entera, media en Espa\xF1a","\u{1F3A5}\u{1F48D}",1200,"v",qn],["Las flores y el ramo de una boda","ramo, centros de mesa y decoraci\xF3n, media en Espa\xF1a","\u{1F490}",950,"v",qn,"todo junto"],["Peluquer\xEDa y maquillaje de la novia","solo la novia, con las pruebas, media en Espa\xF1a","\u{1F487}\u{1F484}",250,"v",qn],["Alquilar el coche de los novios","para el d\xEDa de la boda, media en Espa\xF1a","\u{1F698}\u{1F492}",385,"v",qn],["Los detalles para los invitados","los regalitos de todos los invitados de una boda","\u{1F381}\u{1F492}",275,"v",qn,"todos juntos"],["El banquete de una boda","lo que pagan los novios por cada persona en el banquete","\u{1F942}\u{1F492}",225,"v",qn,"por persona"],["La tasa del examen de conducir","solo la tasa de Tr\xE1fico del coche, sin autoescuela","\u{1F697}\u{1F4DD}",94.05,"v","DGT, 2026"],["Renovar el carnet de conducir","solo la tasa de Tr\xE1fico, sin el certificado m\xE9dico","\u{1F697}\u{1FAAA}",24.58,"v","DGT, 2026"],["El permiso internacional de conducir","la tasa para sacarlo en Tr\xE1fico","\u{1F30D}\u{1F697}",10.51,"v","DGT, 2026"],["Una limpieza dental","una visita al dentista, lo habitual en Espa\xF1a","\u{1F9B7}\u2728",60,"v",fo],["Un empaste","un solo diente, lo habitual en Espa\xF1a","\u{1F9B7}",80,"v",fo],["Sacarte una muela","una sola muela, lo habitual en Espa\xF1a","\u{1F9B7}\u{1F631}",110,"v",fo],["Una endodoncia","matar el nervio de un diente, lo habitual en Espa\xF1a","\u{1F9B7}\u{1F489}",250,"v",fo],["Un blanqueamiento dental","en el dentista, lo habitual en Espa\xF1a","\u{1F601}\u2728",300,"v",fo],["Lo que gastamos en Navidad","sumando regalos, comidas, viajes, fiestas y loter\xEDa, media en Espa\xF1a","\u{1F384}\u{1F4B8}",818,"v",go,"por persona"],["Lo que gastamos en regalos de Navidad","sumando los de Nochebuena y los de Reyes, media en Espa\xF1a","\u{1F381}",367,"v",go,"por persona"],["Lo que gastamos en loter\xEDa de Navidad","media en Espa\xF1a","\u{1F3B0}\u{1F384}",72,"v",go,"por persona"],["Lo que gastamos en decorar por Navidad","\xE1rbol, luces y adornos, media en Espa\xF1a","\u{1F384}\u2728",35,"v",go,"por persona"],["Lo que gastamos en comidas y cenas de Navidad","todas las comidas y cenas de las fiestas, media en Espa\xF1a","\u{1F37D}\uFE0F\u{1F384}",134,"v",go,"por persona"],["Criar a un hijo","todos los gastos de un ni\xF1o, media en Espa\xF1a","\u{1F476}\u{1F4B8}",758,"v","Save the Children, 2024","al mes"],["Una guarder\xEDa privada","un ni\xF1o, todo el d\xEDa, de lunes a viernes, en Barcelona","\u{1F9F8}\u{1F3EB}",659.44,"v",Ae,"al mes"],["Lo que gasta una familia en gafas y lentillas","toda la familia, contando solo a las que compraron","\u{1F453}",361,"v","OCU, 2026","al a\xF1o"],["Tener un perro el primer a\xF1o","comida, veterinario, vacunas, esterilizarlo y lo b\xE1sico","\u{1F436}\u{1F4B8}",2656,"v","Uni\xF3n de Consumidores, 2026","todo el a\xF1o"],["El sueldo neto medio","lo que cobra limpio una persona en Barcelona","\u{1F4B6}\u{1F4BC}",2130.32,"v",Ae,"al mes"],["Alquilar un piso de 80 metros","precio medio en Espa\xF1a","\u{1F3E2}\u{1F511}",1131,"v",mo,"al mes"],["Alquilar un piso de 80 metros en Madrid","precio medio de la Comunidad de Madrid","\u{1F3D9}\uFE0F\u{1F511}",1542,"v",mo,"al mes"],["Alquilar un piso de una habitaci\xF3n","en el centro de Barcelona, el piso entero","\u{1F3D9}\uFE0F\u{1F6CF}\uFE0F",1409.35,"v",Ae,"al mes"],["Comprar un piso de 100 metros en Sarri\xE0","en Barcelona, precio medio de los anuncios","\u{1F3E1}\u{1F333}",714600,"g",po],["Comprar un piso de 80 metros en el Eixample","en Barcelona, precio medio de los anuncios","\u{1F3E2}\u{1F306}",531840,"g",po],["Comprar un piso de 80 metros en Nou Barris","en Barcelona, precio medio de los anuncios","\u{1F3E2}",265440,"g",po],["Comprar un piso de 80 metros en Barcelona","media de toda la ciudad","\u{1F3D9}\uFE0F",435280,"g",po],["Comprar un piso de 80 metros en el barrio de Salamanca","en Madrid, precio medio de los anuncios","\u{1F3DB}\uFE0F\u{1F48E}",796e3,"g",po],["Comprar un piso de 80 metros en Espa\xF1a","de segunda mano, media del pa\xEDs","\u{1F3E0}\u{1F1EA}\u{1F1F8}",252320,"g",mo],["Comprar una plaza de garaje","para un coche, precio medio en Espa\xF1a","\u{1F17F}\uFE0F",14033,"g",mo],["Un coche nuevo cualquiera","la media de todos los coches nuevos a la venta en Espa\xF1a","\u{1F697}\u2728",43557,"g","coches.com, octubre de 2026"],["Un coche de segunda mano cualquiera","la media de todos los coches usados a la venta en Espa\xF1a","\u{1F699}",17153,"g","coches.net, octubre de 2026"],["Un coche de m\xE1s de 20 a\xF1os","de segunda mano, precio medio en Espa\xF1a","\u{1F697}\u{1F4A8}",6014,"g","El Independiente, 2026"],["Un Seat Ibiza nuevo","la versi\xF3n b\xE1sica","\u{1F697}",18520,"g","precio recomendado, 2026"],["Un Volkswagen Golf nuevo","la versi\xF3n normal, precio medio en Barcelona","\u{1F698}",31500,"g",Ae],["Una boda en Espa\xF1a","unos 80 a 120 invitados, todo menos la luna de miel y el anillo","\u{1F492}\u{1F470}",25183,"g","Bodas.net, 2026","la boda entera"],["Criar a un hijo hasta que se independiza","todos los gastos desde que nace hasta los 30 a\xF1os, media en Espa\xF1a","\u{1F476}\u{1F393}",346586,"g","Raisin, 2026","en total"],["Un curso en un colegio internacional","un ni\xF1o de primaria, un curso entero, en Barcelona","\u{1F3EB}\u{1F30D}",13948,"g",Ae,"al a\xF1o"],["Reformar un piso entero de 75 metros","obra completa, con cocina y ba\xF1o, precio orientativo en Espa\xF1a","\u{1F477}\u{1F3E0}",67500,"g","Qu\xE9!, septiembre de 2026"],["El sueldo de un a\xF1o entero","lo que cobra limpio una persona en Barcelona","\u{1F4B6}\u{1F4C5}",25564,"g",Ae,"al a\xF1o"],["El alquiler de un a\xF1o entero","un piso de 80 metros, los 12 meses juntos, media en Espa\xF1a","\u{1F3E2}\u{1F4C5}",13572,"g",mo,"al a\xF1o"],["Diez kilos de angulas","precio medio de esta Navidad","\u{1F41F}\u{1F4B0}",13212,"g",sn]];var Qm={"Una docena de huevos grandes":["5/56/Eierdoosmet10eierengevuld2010.jpg",3072,2304,"Ischa1, dominio p\xFAblico",1],"Un litro de leche entera":["off:848/000/010/3796/front_es.3",228,400,"Open Food Facts, CC BY-SA 3.0"],"Tres litros de aceite de oliva virgen extra":["off:840/200/102/0629/front_es.3",185,400,"Open Food Facts, CC BY-SA 3.0"],"Una barra de pan rebanada":["4/40/Baguette_de_pain%2C_WikiCheese_Lausanne.jpg",4032,1958,"Yann Forget, CC BY-SA 4.0"],"Un pan de molde familiar":["off:848/000/082/3243/front_es.38",151,400,"Open Food Facts, CC BY-SA 3.0"],"Un cruas\xE1n de mantequilla":["2/2a/Croissant-Petr_Kratochvil.jpg",1280,853,"Petr Kratochvil, CC0"],"Un kilo de arroz redondo":["7/71/Bomba-Rice.jpg",1096,776,"J.P.Lon, CC BY-SA 4.0"],"Un kilo de espaguetis":["off:848/000/006/2680/front_es.26",224,400,"Open Food Facts, CC BY-SA 3.0"],"Un kilo de az\xFAcar":["off:840/200/100/1765/front_es.3",267,400,"Open Food Facts, CC BY-SA 3.0"],"Un kilo de sal fina":["off:848/000/019/7313/front_es.49",300,400,"Open Food Facts, CC BY-SA 3.0"],"Un kilo de harina de trigo":["off:848/000/029/1004/front_es.35",331,400,"Open Food Facts, CC BY-SA 3.0"],"Medio kilo de caf\xE9 molido":["off:848/000/011/7021/front_es.21",230,400,"Open Food Facts, CC BY-SA 3.0"],"Un bote grande de ColaCao":["off:841/001/491/5009/front_es.8",188,400,"Open Food Facts, CC BY-SA 3.0"],"Un tarro de Nutella":["off:17722278/front_es.3",294,400,"Open Food Facts, CC BY-SA 3.0"],"Un kilo de miel de flores":["off:000/000/117/9137/front_es.3",214,400,"Open Food Facts, CC BY-SA 3.0"],"Una caja de Corn Flakes":["off:615/400/010/1022/front_en.10",267,400,"Open Food Facts, CC BY-SA 3.0",1],"Galletas Mar\xEDa":["off:848/000/014/1880/front_es.4",400,300,"Open Food Facts, CC BY-SA 3.0"],"Una tableta de chocolate con leche":["2/21/Feastables_milk_chocolate_bar_%28upright%29.jpg",2030,3075,"Yuet Man Lee, CC BY-SA 4.0",1],"Una bolsa de patatas fritas onduladas":["off:848/000/015/5894/front_es.24",238,400,"Open Food Facts, CC BY-SA 3.0"],"Un tubo de Pringles":["off:003/800/018/4932/front_es.8",166,400,"Open Food Facts, CC BY-SA 3.0"],"Pistachos tostados":["off:848/000/034/0368/front_es.40",225,400,"Open Food Facts, CC BY-SA 3.0",1],"Una pizza de pepperoni":["f/f5/Pepperoni_pizza_0730.jpg",3e3,4e3,"Tishialens, CC BY 4.0"],"Una tortilla de patata con cebolla":["8/86/Tortilla_de_patatas_de_15_huevos.jpg",6380,5203,"El Mono Espa\xF1ol, CC BY-SA 4.0"],"Una bandeja grande de sushi":["off:843/655/054/1687/front_es.12",400,300,"Open Food Facts, CC BY-SA 3.0"],"Un kilo de limones":["e/e4/Lemon.jpg",1200,848,"Andr\xE9 Karwath, CC BY-SA 2.5"],"Un kilo de zanahorias":["e/e6/Carrots.JPG",3888,2592,"Kander, dominio p\xFAblico"],"Un mel\xF3n piel de sapo entero":["4/4d/Piel_de_Sapo_%28Santa_Claus_melon%29_grown_in_Astrakhan%2C_Russia_-_Sep_2025_02.jpg",2400,1800,"Retired electrician, CC0"],"Una pi\xF1a entera":["7/7b/Owoce_Ananas.jpg",1024,1024,"Agnieszka Kwiecie\u0144, GFDL"],"Una caja de fresones":["https://live.staticflickr.com/8560/15548601038_b4100f8db4_b.jpg",1024,683,"garryknight (Flickr), CC BY 2.0"],"Un aguacate":["https://live.staticflickr.com/8212/29215779510_6fe096ab24_b.jpg",1024,683,"Kjokkenutstyr.net (Flickr), CC BY-SA 2.0"],"Un pl\xE1tano de Canarias":["9/98/Bananas_on_black_background_02.jpg",4890,3122,"Krzysztof Golik, CC BY-SA 4.0"],"Una lechuga iceberg":["6/69/Iceberg1.jpg",1024,1022,"Yorvik, GPL"],"Uvas blancas sin semillas":["4/49/Liat_Portal_for_Foodie_Disorder_-_Green_grapes.jpg",3024,4032,"HaJunkiyada, CC BY-SA 4.0"],"Un pollo entero":["f/f5/Whole_raw_chicken_-_Japan_Dec_22_2019.jpeg",1383,1383,"Nesnad, CC BY 4.0"],"Un kilo de carne picada de vacuno":["6/65/Hakket-oksekoed.jpg",1277,916,"Gajda-13, CC BY-SA 3.0"],"Un pulpo crudo congelado":["3/3d/Octopus%2C_Borough_Market%2C_London_SE1_-_geograph.org.uk_-_4725665.jpg",1400,1050,"Christine Matthews, CC BY-SA 2.0"],"Un kilo de filete de salm\xF3n":["8/82/CSIRO_ScienceImage_7904_Atlantic_salmon_processing.jpg",2382,1848,"CSIRO, CC BY 3.0"],"Un kilo de mejillones vivos":["4/45/CornishMussels.JPG",2500,1875,"Wilson44691, dominio p\xFAblico"],"Medio kilo de croquetas de jam\xF3n":["off:848/000/063/4009/front_es.42",400,366,"Open Food Facts, CC BY-SA 3.0"],"Un fuet":["off:848/000/055/1085/front_en.81",91,400,"Open Food Facts, CC BY-SA 3.0"],"Un queso viejo entero":["5/59/Manchego.jpg",757,600,"Zerohund, CC BY-SA 3.0"],"Una pata de jam\xF3n ib\xE9rico de cebo":["f/fb/Jam%C3%B3n_ib%C3%A9rico%2C_Set%C3%BAbal%2C_Portugal%2C_2012-05-11%2C_DD_01.JPG",3907,2358,"Diego Delso, CC BY-SA 3.0"],"Una botella de cava brut":["off:066/794/689/0005/front_en.3",137,400,"Open Food Facts, CC BY-SA 3.0"],"Una botella de Anna de Codorn\xEDu":["off:841/001/301/0996/front_es.3",114,400,"Open Food Facts, CC BY-SA 3.0"],"Una botella de Rioja reserva":["off:841/142/308/0609/front_fr.11",119,400,"Open Food Facts, CC BY-SA 3.0",1],"Una lata de cerveza Heineken":["b/bc/Heineken_-_Can_-_Canette.jpg",4032,3024,"Moktarama, CC BY 3.0"],"Una botella de ginebra Seagram\u2019s":["b/bb/Seagram%27s_Extra_Dry_Gin_%2853074621048%29.jpg",3888,2592,"Tony Webster, CC BY 2.0"],"Una botella de ron Barcel\xF3":["f/f6/Ron_Barcel%C3%B3_A%C3%B1ejo.png",729,1278,"Olecrab, CC BY-SA 3.0"],"Una botella de Johnnie Walker rojo":["off:500/026/701/4203/front_fr.35",300,400,"Open Food Facts, CC BY-SA 3.0"],"Una bolsa de hielo":["c/c0/Cloudy_ice_cubes.jpg",3200,2128,"liz west, CC BY 2.0"],"Una garrafa de agua":["c/ca/Garrafa_agua_8L.jpg",2448,3264,"Xavigivax, CC BY-SA 3.0"],"Una botella de tinto de verano":["f/f6/Tinto_de_verano_-_Denia.jpg",1600,1200,"sporras, CC BY-SA 2.0"],"Turr\xF3n blando de almendra":["3/31/Corte_de_turr%C3%B3n_de_Jijona_-_2012.jpg",612,408,"Randalfino, CC BY 2.0"],"Turr\xF3n de chocolate Suchard":["off:762/220/203/6835/front_es.22",400,168,"Open Food Facts, CC BY-SA 3.0"],"Un rosc\xF3n de Reyes con crema":["5/55/Three_King%27s_cake_%28rosc%C3%B3n_de_Reyes%29%2C_typical_Spanish_Christmas_dessert.jpg",3024,4032,"El Mono Espa\xF1ol, CC BY-SA 4.0"],"Una tarta de queso congelada":["4/47/Past%C3%ADs_de_formatge_-_Oga%C3%B1o.jpg",12e3,9e3,"Francesc Fort, CC BY-SA 4.0"],"Papel higi\xE9nico de doble hoja":["c/cf/SZ_%E6%B7%B1%E5%9C%B3_Shenzhen_%E5%85%89%E6%98%8E%E6%96%B0%E5%8D%80_Guangming_District_N_%E6%AC%A1%E6%96%B9%E5%85%AC%E5%9C%92%E5%95%86%E5%A0%B4_N_Square_Park_shop_%E8%8F%AF%E6%BD%A4%E8%90%AC%E5%AE%B6%E8%B6%85%E5%B8%82_China_Resources_Vanguard_Supermarket_goods_toilet_paper_tissue_rolls_November_2025_R12S.jpg",4e3,3e3,"OPSQ MMSYEEO HAO 528, CC0"],"Un bote de lej\xEDa perfumada":["a/a0/Gustoi_gel_domestos.jpg",1e3,903,"Unilever, CC BY-SA 3.0",1],"Tres litros de detergente para la ropa":["a/a0/Dreft_laundry_detergent.jpeg",1944,2592,"Semenko, CC BY-SA 3.0",1],"Una fregona de microfibra":["6/63/Mop_and_bucket.jpg",1330,2001,"W.carter, CC BY-SA 4.0",1],"Una escoba":["1/18/Miotla_przyklad_01.JPG",2880,4443,"Szlomo Lejb, CC BY-SA 3.0",1],"Un rollo de papel de aluminio":["d/dc/Aluminio.jpg",1500,831,"MdeVicente, CC0"],"Un tubo de pasta de dientes":["0/0b/2022_Colgate_Toothpaste_for_Russia_market_assorted.jpg",3900,2796,"Nord794ub, CC BY-SA 4.0",1],"Un cepillo de dientes":["6/69/Toothbrush_BNC.jpg",3e3,2e3,"Prathyush Thomas, GFDL 1.2"],"Un desodorante roll-on":["8/85/Deoroller_DB.jpg",850,1900,"Dickbauch, dominio p\xFAblico",1],"Una caja de 12 preservativos":["c/cc/Condom_rolled.jpg",759,422,"MyName (Tomhannen), dominio p\xFAblico"],"Un paquete de pa\xF1ales":["d/d8/Disposablediaper.JPG",2048,1536,"Coop41, dominio p\xFAblico",1],"Un protector solar":["b/bd/LRP_sunscreen_bottle.jpg",1872,2834,"Netstars22, CC BY-SA 4.0",1],"Un pintalabios":["1/16/MAC_pink_lipstick_%281%29.jpg",2664,3824,"Jen, CC BY-SA 3.0",1],"Un saco de 18 kilos de pienso":["8/8d/Dog_food_203365.jpg",4272,2848,"Anne Hornyak, CC BY-SA 2.0",1],"Un sobrecito de azafr\xE1n en hebra":["6/68/Saffron_-_premium_spice.jpg",4e3,6e3,"Shaharbano, CC BY 4.0"],"Leche de beb\xE9 en polvo":["2/29/Infant_formula.jpg",1200,800,"\uAD6D\uB9BD\uAD6D\uC5B4\uC6D0, CC BY-SA 2.0 KR",1],"Una librer\xEDa alta y blanca":["f/fb/Billy_Bookcase.jpg",960,1280,"Nathan Kramer, CC BY-SA 4.0"],"Una mesa de centro peque\xF1a":["1/15/IKEA_Lack.jpg",1050,1198,"Juhan Sonin, CC BY 3.0",1],"Un sof\xE1 cama con chaiselongue":["f/fb/Friheten_sofa_bed_at_IKEA_Beijing_Siyuanqiao_Store%2C_bed_status_%2820210418125907%29.jpg",4032,2688,"N509FZ, CC BY-SA 4.0"],"Una silla de oficina":["e/ea/Sihoo_M57_mesh_office_chair_06.jpg",3e3,4e3,"Waldyrious, CC BY-SA 4.0",1],"Una silla gaming":["1/17/Aorus_gaming_chair_on_the_stage_20230205.jpg",1440,1920,"Solomon203, CC BY-SA 4.0",1],"Una silla plegable":["2/28/Elios_folding_chairs_by_Fontoni_and_Geraci_for_L%C3%BCbke_%28Yaz_Vintage%29.jpg",1440,1800,"Yaz Vintage, yazsanat.com, CC BY 4.0",1],"Un armario enorme":["2/26/PAX_wardrobe_at_IKEA_Xihongmen_%2820150423113022%29.jpg",3264,2278,"N509FZ, CC BY-SA 4.0",1],"Una c\xF3moda de seis cajones":["2/27/Dragkista.jpg",1e3,741,"Dnor, dominio p\xFAblico",1],"Un colch\xF3n de matrimonio":["b/b3/Pillowtop-mattress.jpg",1487,1451,"Jeffrey M. Vinocur, CC BY 2.5",1],"Un edred\xF3n de plumas c\xE1lido":["6/6a/Karo-Duvet.jpg",1200,1200,"Duvet&Pillow-Expert, CC BY-SA 4.0",1],"Un juego de funda n\xF3rdica":["3/3d/Bettwaesche.jpg",2960,2097,"Monster4711, CC0",1],"Unas cortinas":["6/6a/Gordijnen_aan_venster.JPG",2560,1920,"Nieuw, CC BY-SA 3.0",1],"Una bombilla LED":["e/e1/Led-lampa.jpg",5184,3456,"Z\xE1tonyi S\xE1ndor, CC BY 3.0",1],"Una cuberter\xEDa de 24 piezas":["2/2b/Wagenfeld_wmf_besteck.jpg",2392,2e3,"Defa, CC BY-SA 2.0 DE",1],"Un plato blanco llano":["5/5d/Empty_table_setting_plate_fork_knife_%2842585288225%29.jpg",4841,3227,"Stock Catalog, CC BY 2.0",1],"Un cubo de basura con pedal":["d/d1/Dinged-up%2C_rusty_pedal_bin_in_the_corner_of_the_bathroom_at_Rocklands_BBQ%2C_Arlington%2C_Virginia.jpg",1617,1973,"Ser Amantio di Nicolao, CC BY-SA 4.0",1],"Unas tijeras de cocina":["b/b9/Kitchen-Scissors.jpg",2950,1650,"Evan-Amos, dominio p\xFAblico",1],"Ocho perchas":["4/4d/Clothes_hangers_on_railing_%28Unsplash%29.jpg",5902,3935,"Christian Fregnan, CC0",1],"Una lavadora":["8/87/Japanese_washing_machine_-_Denryokukan.jpg",2848,2136,"Peter Van den Bossche, CC BY-SA 2.0",1],"Una lavadora secadora":["d/d3/Electric_Clothes_dryer.jpg",582,680,"Somebody in the WWW, CC BY-SA 3.0",1],"Una PlayStation 5":["7/77/Black_and_white_Playstation_5_base_edition_with_controller.png",1941,3515,"Howardcorn33, CC0"],"Una PS5 Pro":["8/82/PlayStation_5_Pro_no_disc_drive.jpg",1536,2160,"BeatEmUps, CC BY 3.0"],"Una Nintendo Switch 2":["8/89/Nintendo_Switch_2_console_in_handheld_mode.png",1589,741,"AOMAF2024, CC0"],"Un iPhone 17e":["3/39/IPhone_17e_backside.jpg",4284,5712,"\u8305\u91CE\u3075\u305F\u3070, CC BY-SA 4.0"],"Un m\xF3vil plegable":["b/b5/Samsung_Galaxy_Z_Fold_7_Unfolded.jpg",3e3,4e3,"Matabalt, CC0",1],"Un Samsung Galaxy S26":["7/72/%E6%9D%A5%E4%BA%86%EF%BC%81%E7%AC%AC%E4%B8%80%E6%89%8B%E6%8B%BF%E5%88%B0Samsung_S26%E5%85%A8%E7%B3%BB%E5%88%97%EF%BC%81%E8%BF%995%E4%BB%B6%E4%BA%8B%E4%B8%80%E5%AE%9A%E8%A6%81%E7%9F%A5%E9%81%93%EF%BC%9A%E6%9C%80%E8%96%84Ultra%EF%BC%8C60W%E5%BF%AB%E5%85%85%E3%80%81%E6%8E%B0%E6%8E%B0titanium%EF%BC%81_%2820260225%29-00.00.12.719.png",3840,2160,"\u53EF\u6069Ke En, CC BY 4.0"],"El port\xE1til m\xE1s barato de Apple":["6/63/MacBook_Neo-5594.jpg",4820,4997,"GodeNehler, CC BY-SA 4.0"],"Un patinete el\xE9ctrico":["2/29/Elektrische-tretroller.jpg",4032,3024,"Ubahnverleih, CC0",1],"Un reloj para correr":["4/47/Garmin_Forerunner_165.jpg",2027,2421,"Ed Crystal, CC0"],"Un dron peque\xF1o":["4/47/DJI_Neo_2_%28cropped%29.jpg",2700,2708,"MspreilsCN, CC0"],"Un men\xFA del d\xEDa sencillo":["d/d3/Paella_amb_caragols_a_un_restaurant_de_la_Patacona%2C_Alboraia.jpg",4e3,2876,"Joanbanjo, CC BY-SA 4.0"],"Una cena de tres platos para dos":["4/46/Restaurant_-TCH.jpg",3838,4445,"Lindy Neefjes, CC BY-SA 3.0"],"Un men\xFA de hamburgueser\xEDa":["4/42/Fast_Food_for_Lunch_%28Unsplash%29.jpg",5518,3409,"Christopher Flowers, CC0"],"Un capuchino":["c/c8/Cappuccino_at_Sightglass_Coffee.jpg",4642,3095,"Jonathan McIntosh, CC BY-SA 4.0"],"Medio litro de cerveza":["e/e3/NCI_Visuals_Food_Beer.jpg",2700,1800,"Len Rizzi, dominio p\xFAblico"],"Un refresco":["c/cf/Tumbler_of_cola_with_ice.jpg",489,670,"Simon Cousins, CC BY 2.0"],"Una botella peque\xF1a de agua":["6/68/Kirkland_Signature_Drinking_Water_1.5L_20050508.jpg",960,1280,"Jm51, CC BY-SA 3.0",1],"Un paquete de Marlboro":["b/b3/Marlboro_cigarette_pack_%282010%29_from_US_duty-free_shop_without_any_warnings_etc._%28edited%2C_white_background%29.jpg",1600,2200,"Jared Preston, CC BY-SA 3.0"],"Un billete sencillo de metro":["c/c0/Metro_Barcelona_train_type_2100.jpg",2272,1704,"Carlos L\xB4H, CC BY-SA 3.0"],"Un litro de gasolina":["3/3f/WaynePump-sm.jpg",720,1080,"Aaron Lawrence, CC BY-SA 3.0"],"Una hora de taxi parado":["f/fa/Prius_Taxi_Barcelona.jpg",2048,1536,"Javiergp89, CC BY-SA 3.0"],"Una entrada de cine":["3/30/Cinemaaustralia.jpg",600,900,"Fernando de Sousa, CC BY-SA 2.0"],"Un mes de gimnasio":["f/f0/Salle_de_musculation_de_l%27%C3%89cole_polytechnique.jpg",1536,1024,"\xC9cole Polytechnique / J\xE9r\xE9my Barande, CC BY-SA 3.0"],"Una hora de pista de tenis":["c/c4/Universityofbath_indoor_tennis_courts_arp.jpg",2135,1385,"Adrian Pingstone, dominio p\xFAblico"],"Unos vaqueros Levi\u2019s 501":["2/2c/Levi%27s_506_front.jpg",633,1268,"M62, CC BY-SA 3.0",1],"Un vestido de verano":["e/e2/Green_summer_dress_%2839651654903%29.jpg",4e3,6e3,"Thomas Quine, CC BY 2.0"],"Unas zapatillas Nike de correr":["c/c0/Nike_Zoom_Pegasus_38_running_shoe.jpg",3539,2654,"Ssu, CC BY-SA 4.0"],"Unos zapatos de vestir de cuero":["8/82/Halfbrogue_%28Grenson%29.jpg",784,723,"Rainer Ersfeld, CC BY-SA 2.5"],"Una tarifa de m\xF3vil":["8/81/Formats_de_cartes_SIM.jpg",3264,2448,"Bidouille82, CC BY-SA 3.0"],"Internet en casa":["0/0d/Modern_wifi_6_router.jpg",1200,800,"Pascal2187, CC BY-SA 4.0"],"Luz, agua, gas y basura":["2/2b/BESCOM_street_light_electricity_meter_%28Mfd.Dec_2014%29%2C_Bengaluru_01.jpg",3072,3708,"Gpkp, CC BY-SA 4.0"],"Entrar a la Sagrada Fam\xEDlia":["8/81/Interior_of_the_Sagrada_Fam%C3%ADlia_%2814%29.jpg",5472,3648,"Joseolgon, CC BY-SA 4.0"],"La Sagrada Fam\xEDlia con subida a la torre":["7/76/Sagrada_Familia%2C_December_2025%2C_Day.jpg",5792,9528,"Hendrik Manuels Stoops Lugo, CC BY 4.0"],"Entrar al Park G\xFCell":["d/da/Reptil_Parc_Guell_Barcelona.jpg",2288,1247,"Baikonur, CC BY-SA 3.0"],"Un kilo de percebes gallegos":["4/47/Pouce-pied_Raz_01.jpg",640,480,"Jymm, dominio p\xFAblico"],"Un kilo de jam\xF3n ib\xE9rico de cebo":["3/35/Jamon_iberico_de_bellota_2_%28cinco_jotas%29.jpg",4032,3024,"Cantabrucu, CC0"],"Una docena de ostras":["3/3b/Platte_Zeeuwse_oester_Yerseke.jpg",2500,1995,"Takeaway, CC BY-SA 3.0"],"Un kilo de besugo":["b/bb/Ollomol_02-01.JPG",4272,2848,"P.Lameiro, CC BY-SA 3.0"],"Un kilo de cordero lechal":["a/a5/Cocina_Palentina_-_Cordero_Asado_001.JPG",4e3,3e3,"Valdavia, CC BY-SA 3.0"],"Un kilo de cochinillo":["e/e2/%C3%81vila_cochinillo_asado.jpg",3e3,4e3,"Xemenendura, CC BY-SA 4.0"],"Un kilo de almejas":["a/ab/Almejas_cocinadas_al_vapor%2C_gastronom%C3%ADa_de_Espa%C3%B1a.jpg",5184,3888,"Juan Emilio Prades Bel, CC BY-SA 4.0"],"Un kilo de langostinos":["1/19/Langostinos_cocidos.JPG",4e3,3e3,"Basotxerri, CC BY-SA 4.0"],"Un kilo de pavo":["f/fb/2021_roast_turkey.jpg",6e3,4e3,"Mark Miller, CC BY-SA 4.0"],"Alquilar una plaza de garaje":["8/8a/Parkeergarage_Delft.jpg",2272,1704,"M.Minderhoud, CC BY-SA 3.0"],"Un kilo de angulas":["8/89/Etxebarri_angulas_%28cropped%29.jpg",768,576,"Krista, CC BY 2.0"],"Un vestido de novia":["c/c0/Vay-cuoi.jpg",3467,5200,"Lilybridal.vn, CC BY-SA 4.0"],"Un traje de novio":["a/a3/Morning_suit_MET_56.55.16a-c_CP2.jpg",675,1536,"Museo Metropolitano de Nueva York, CC0",1],"Un fot\xF3grafo de boda":["3/31/Wedding_photographer_at_work.jpg",5262,3186,"Daniel Case, CC BY-SA 3.0"],"El v\xEDdeo de una boda":["a/a8/2023-07-12._%D0%9B%D0%B5%D0%B3%D0%BE%D1%83_DSC_2322.jpg",3264,4928,"Andrew Butko, CC BY-SA 4.0"],"Las flores y el ramo de una boda":["7/75/Bridal_bouquet_white_pink_rose_stephanotis.jpg",1100,1100,"Jina Lee, CC BY-SA 3.0"],"Peluquer\xEDa y maquillaje de la novia":["b/bc/Cosmetics.JPG",640,465,"Jacek Halicki, CC BY-SA 3.0"],"Alquilar el coche de los novios":["b/b8/Royale_Windsor_Wedding_Car_-_geograph.org.uk_-_4245050.jpg",640,480,"David Dixon, CC BY-SA 2.0"],"Los detalles para los invitados":["0/09/Pot_de_miel_de_bapt%C3%AAme_personnalis%C3%A9_Beely.jpg",1102,1102,"Jardinj, CC BY 4.0"],"El banquete de una boda":["e/e2/Irish_wedding_reception.jpg",3488,2616,"horslips5, CC BY 2.0"],"La tasa del examen de conducir":["f/f7/Autoescuela_rayo_Congosto_coche_1600x1040.jpg",1600,1040,"Autoescuelas Rayo, CC BY-SA 4.0"],"Renovar el carnet de conducir":["d/df/Permiso_de_conducir_plastificado.jpg",722,832,"Joaquinceb, dominio p\xFAblico"],"El permiso internacional de conducir":["d/d3/ROC-MOTC_International_Driving_Permit_2006-03-20.jpg",805,580,"Ywang.tw, dominio p\xFAblico"],"Una limpieza dental":["f/f6/US_Navy_051026-N-2209D-014_U.S._Navy_Lt._Cmdr._Orbito_I._Patangan_of_Jacksonville%2C_Fla.%2C_performs_a_routine_semi-annual_teeth_cleaning.jpg",1335,2199,"Lawrence J. Davis, U.S. Navy, dominio p\xFAblico"],"Un empaste":["5/55/Tetric_Ceram_Composite_20090914_01.JPG",4272,2848,"Politikaner, dominio p\xFAblico"],"Sacarte una muela":["7/7d/Extraktionszange_OK_20090401_006.JPG",4272,2848,"Politikaner, CC BY-SA 3.0"],"Una endodoncia":["b/b7/Endo_TX.jpg",952,756,"Captain Iglu, CC BY-SA 2.0 DE"],"Un blanqueamiento dental":["d/db/06-10-06smile.jpg",1430,822,"dozenist, CC BY-SA 3.0"],"Lo que gastamos en Navidad":["1/10/Porto_-_Avenida_dos_aliados_-_Cap_d%27any.JPG",3008,2e3,"Josep Renalias, CC BY-SA 3.0"],"Lo que gastamos en regalos de Navidad":["7/75/Geschenke-2007.JPG",1984,1488,"Sigismund von Dobsch\xFCtz, CC BY-SA 4.0"],"Lo que gastamos en loter\xEDa de Navidad":["b/b6/Madrid_-_Loter%C3%ADa_Navidad_-_141203_110431.jpg",5332,3555,"Barcex, CC BY-SA 3.0"],"Lo que gastamos en decorar por Navidad":["d/d5/A1_Christmas_Tree_photo.jpg",2676,4200,"William Warby, CC BY 2.0"],"Lo que gastamos en comidas y cenas de Navidad":["9/98/Christmas_Dinner_Setting.jpg",3504,2336,"Austin McGee, CC BY-SA 2.0"],"Criar a un hijo":["2/2e/Baby.jpg",1280,854,"Carin Araujo, uso libre"],"Una guarder\xEDa privada":["6/68/Boxwood_PS_kindergarten_classroom.jpg",1200,900,"ChinaFlag, dominio p\xFAblico"],"Lo que gasta una familia en gafas y lentillas":["d/d9/HK_KTD_%E8%A7%80%E5%A1%98_Kwun_Tong_%E8%A3%95%E6%B0%91%E9%87%8C%E5%95%86%E5%A0%B4_YM2_Yue_Man_Square_Lane_Shopping_Mall_shop_%E5%9E%8B%E7%9B%AE_%E7%9C%BC%E9%8F%A1%E5%BA%97_VCareOptik_Store_glasses_display_January_2026_N13P_10.jpg",3060,4080,"MAISONWM 6628 LSINGAOR, CC0"],"Tener un perro el primer a\xF1o":["7/74/Puppy_filtered.jpg",5760,3840,"Pixabay, CC0"],"El sueldo neto medio":["4/4b/Euro_banknotes_2002.png",800,587,"Blackfish, CC BY-SA 3.0"],"Alquilar un piso de 80 metros":["c/c0/Apartment_buildings_from_the_1980s_by_Paseo_Juan_Aparicio_in_Torrevieja%2C_Alicante%2C_Spain%2C_2022_January.jpg",4200,3425,"Ximonic (Simo R\xE4s\xE4nen), CC BY-SA 4.0"],"Alquilar un piso de 80 metros en Madrid":["8/88/Calle_de_Alcal%C3%A1%2C_Madrid%2C_edificio_con_balcones%2C_Espa%C3%B1a%2C_2015.JPG",4e3,3e3,"Benjam\xEDn N\xFA\xF1ez Gonz\xE1lez, CC BY-SA 4.0"],"Alquilar un piso de una habitaci\xF3n":["3/30/Barcelona_-_Barri_Gotic._Carrer_dels_Arcs_%2811%29.jpg",5184,3456,"Fred Romero, CC BY 2.0"],"Comprar un piso de 100 metros en Sarri\xE0":["e/e5/Carrer_Major_de_Sarri%C3%A0_%28Barcelona%29_02.jpg",6e3,4e3,"Joe Mabel, CC BY-SA 4.0"],"Comprar un piso de 80 metros en el Eixample":["d/d3/ESP_Barcelona%2C_Corts_Catalanes_001.jpg",3264,2448,"-wuppertaler, CC BY-SA 4.0"],"Comprar un piso de 80 metros en Nou Barris":["0/00/Avenue_in_Nou_Barris_%287371201948%29.jpg",4608,3072,"Oh-Barcelona.com, CC BY 2.0"],"Comprar un piso de 80 metros en Barcelona":["d/dd/Barcelona_skyline.jpg",4724,3138,"frank m\xFCller, CC BY-SA 2.0"],"Comprar un piso de 80 metros en el barrio de Salamanca":["7/7d/Madrid_-_Calle_de_Serrano%2C_76_%281%29.JPG",1536,2048,"Zarateman, CC0"],"Comprar un piso de 80 metros en Espa\xF1a":["d/d5/Bloque_de_pisos_%28Sevilla%29_02.jpg",3240,4320,"CarlosVdeHabsburgo, CC BY-SA 4.0"],"Comprar una plaza de garaje":["1/16/Microcar-sized_lots_in_underground_parking_garage.png",1024,768,"Trio3D, CC BY-SA 3.0"],"Un coche nuevo cualquiera":["b/ba/Hyundai_Tucson_Plug-in_N-Line_Auto_Zuerich_2021_IMG_0366.jpg",4480,2766,"Alexander Migl, CC BY-SA 4.0",1],"Un coche de segunda mano cualquiera":["2/23/SEAT_Le%C3%B3n_III_Style..JPG",3104,1746,"Joseluismalaga, CC BY-SA 4.0",1],"Un coche de m\xE1s de 20 a\xF1os":["9/92/Seat_Ibiza_Wild_Wind_%281999%29_front.jpg",1914,1299,"Rudolf Stricker, CC BY-SA 3.0",1],"Un Seat Ibiza nuevo":["7/7e/Seat_Ibiza_6F_Facelift_IMG_5541.jpg",4659,2743,"Alexander Migl, CC BY-SA 4.0",1],"Un Volkswagen Golf nuevo":["e/ed/Volkswagen_Golf_VIII_R_20_Years_Auto_Zuerich_2023_1X7A1358.jpg",4104,2395,"Alexander-93, CC BY-SA 4.0",1],"Una boda en Espa\xF1a":["8/8e/A_pair_of_wedding_rings.jpg",2659,2075,"Mauro Cateb, CC BY-SA 4.0"],"Criar a un hijo hasta que se independiza":["6/6f/U.S._Naval_Academy_graduates_toss_their_caps_after_the_graduation_and_commissioning_ceremony_in_Annapolis%2C_Md.%2C_May_24%2C_2013_130524-N-OA833-368.jpg",4288,2848,"Chad Runge, U.S. Navy, dominio p\xFAblico"],"Un curso en un colegio internacional":["c/cf/DVC_classroom.JPG",1536,2048,"Annekingsley, CC BY-SA 4.0"],"Reformar un piso entero de 75 metros":["d/d4/Framing_of_walls._home_renovation.jpg",4080,3072,"Kurtkaiser, CC0"],"El sueldo de un a\xF1o entero":["2/20/Euro_coins_and_banknotes_%28cropped%29.jpg",2272,1515,"Avij, dominio p\xFAblico"],"El alquiler de un a\xF1o entero":["0/03/Hand_holds_house_keys_near_door_lock%2C_symbolizing_new_beginnings_and_homeownership_journey_in_a_modern_setting.jpg",4160,6240,"Shixart1985, CC BY 2.0"],"Diez kilos de angulas":["5/57/Angulas_al_ajillo%2C_Bilbao_%2832941326932%29.jpg",3264,2448,"Dan, CC BY-SA 2.0"]};var mb=n=>{let t=5381;for(let e of n)t=(t*33^e.codePointAt(0))>>>0;return t.toString(36)},t0=Km.map(([n,t,e,i,s,r,a=""])=>({k:mb(n),n,d:t,ic:e,p:i,g:s,src:r,u:a,f:Qm[n]})),Rn=Object.fromEntries(t0.map(n=>[n.k,n])),Au=n=>[...new Intl.Segmenter("es",{granularity:"grapheme"}).segment(n)].map(({segment:t})=>`/p/${[...t].map(e=>e.codePointAt(0).toString(16)).filter(e=>e!=="fe0f").join("-")}.webp`),Cu=(n,t)=>{let e=Rn[n]?.f;if(!e)return null;let[i,s]=e;if(i.startsWith("off:"))return`https://images.openfoodfacts.org/images/products/${i.slice(4)}.${t>500?"full":"400"}.jpg`;if(i.startsWith("https:"))return i;let r="https://upload.wikimedia.org/wikipedia/commons/";return s>t?`${r}thumb/${i}/${t}px-${i.split("/")[2]}`:r+i},qr=n=>{let t=Math.round(n*100)/100,e=Math.trunc(t),i=Math.round((t-e)*100);return co(e)+(i&&e<1e4?","+String(i).padStart(2,"0"):"")};var us=.0101,Ru=n=>{if(n==null)return 0;if(Math.abs(n)<us)return 5e3;let t=5e3*Math.exp(-Math.abs(Math.log(Math.max(1e-4,1+n)))*1.9);return Math.round(n>0?t/2:t)},gb=n=>{for(let t=n.length-1;t>0;t--){let e=Math.random()*(t+1)|0;[n[t],n[e]]=[n[e],n[t]]}return n};var _b=t0.filter((n,t)=>t%7===3).map(n=>n.k),e0=n=>{let t=e=>{let i=_b.filter(o=>Rn[o].g===e),s=i.filter(o=>!n.includes(o)),r=s.length?s[Math.random()*s.length|0]:n.find(o=>Rn[o].g===e),a=n.indexOf(r);return a>=0&&n.splice(a,1),n.push(r),r};return[...gb(["s","c","h","v"]),"g"].map(t)};var i0=[],xb=(n,t)=>{let e=(s,r)=>{let a=new Image;a.onerror=r,a.src=s,i0.push(a)},i=()=>Au(Rn[n].ic).forEach(s=>e(s));Rn[n].f?e(`/api/foto/${n}/${t}`,()=>e(Cu(n,t),i)):i()},Iu=(n,t=500)=>{i0.length=0,n.forEach(e=>xb(e,t))},n0=n=>{let t=Au(n.ic);return`<div class="pic n${t.length}">${t.map(e=>`<img src="${e}" alt="">`).join("")}</div>`},s0=(n,t=500)=>n.f?`<div class="pic ph" style="--r:${(n.f[1]/n.f[2]).toFixed(3)}"><div class="snap"><img src="/api/foto/${n.k}/${t}" data-k="${n.k}" data-w="${t}" alt="">${n.f[4]?"<small>Foto de ejemplo</small>":""}</div></div>`:n0(n);typeof addEventListener=="function"&&addEventListener("error",n=>{let t=n.target;!t?.dataset?.k||!t.closest(".snap")||(t.dataset.x?t.closest(".pic").outerHTML=n0(Rn[t.dataset.k]):(t.dataset.x=1,t.src=Cu(t.dataset.k,+t.dataset.w)))},!0);function vb(n,t,e=900){let i=performance.now(),s=()=>{if(!n.isConnected)return;let r=Math.min(1,(performance.now()-i)/e),a=1-(1-r)**3;n.textContent=r<1?qr(t>100?Math.round(t*a):t*a):qr(t),r<1&&requestAnimationFrame(s)};s()}var fh=class{constructor(t,{P:e,now:i,code:s,before:r}){Object.assign(this,{race:t,P:e,now:i,code:s}),this.i=-1,this.ph="",this.count=9,Iu(t.places,960);let a=l=>`class="face" data-av="${e(l).av}" style="--c:${He(e(l))}" src="${wn(e(l),s)}" alt=""`;this.f0=a,this.root=Mi(`<div id="tv" class="ptv pre"><div class="rays"></div><div class="lap" hidden></div><b class="gt" hidden></b><section class="what"></section><section class="cost"><small></small><div class="tag"><b>?</b><span>\u20AC</span></div><p class="src"></p></section><section class="line"></section><div class="wall2${t.ids.length>14?" many":""}">${t.ids.map(l=>`<img data-id="${l}" ${a(l)}>`).join("")}</div><div class="big"></div>${t.dbl?'<div class="x2">Puntos dobles</div>':""}</div>`),document.body.insertBefore(this.root,r),this.q=l=>this.root.querySelector(l);let o=()=>{this.dead||(this.raf=requestAnimationFrame(o),this.pause||this.frame())};o()}destroy(){this.dead=!0,cancelAnimationFrame(this.raf),this.root.remove()}msg(t){if(t.t==="s")if(this.from=t.from,this.until=t.until,(t.i!==this.i||t.ph==="look"&&this.ph==="show")&&this.next(t.i),t.ph==="look"){let e=new Set(t.k),i=!1;for(let s of this.root.querySelectorAll(".wall2 img")){let r=e.has(s.dataset.id);r&&!s.classList.contains("ok")&&(i=!0),s.classList.toggle("ok",r)}i&&re("join")}else this.ph!=="show"&&t.g&&this.reveal(t.g)}next(t){let e=Rn[this.race.places[t]];this.i=t,this.ph="look",this.root.classList.remove("show","told");for(let r of this.root.querySelectorAll(".wall2 img"))r.classList.remove("ok");let i=this.q(".what");i.innerHTML=`${s0(e,960)}<h2>${ge(e.n)}</h2><p>${ge(e.d)}</p>`,i.className="what",i.offsetWidth,i.className="what in",this.q(".cost small").innerHTML=`\xBFCu\xE1nto cuesta?${e.u?`<em>${ge(e.u)}</em>`:""}`,this.q(".tag b").textContent="?",this.q(".src").innerHTML=e.f?`<small class="cr">Foto: ${ge(e.f[3])}</small>`:"",this.q(".line").innerHTML="";let s=this.q(".lap");s.hidden=!1,s.textContent=`Precio ${t+1} de ${this.race.places.length}`}reveal(t){this.ph="show";let e=this.i,i=Rn[this.race.places[e]],s=this.q(".line"),r=w=>50+Math.max(-1,Math.min(1,Math.log(Math.max(1e-4,1+w))/Math.log(4)))*45,a=parseFloat(getComputedStyle(document.documentElement).fontSize),o=innerWidth,l=Math.max(t.filter(w=>w[2]<=us).length,t.filter(w=>w[2]>us).length),c=l<=8?0:l<=18?1:2,h=!c,u=[8.2,5,4][c],d=[7.6,4.8,3.9][c],p=[2,3,4][c],m=[...t].sort((w,S)=>w[2]-S[2]),x=[...t].sort((w,S)=>Ru(S[2])-Ru(w[2]))[0];this.root.classList.add("show"),this.q(".src").textContent="";let f=u*a/(o-6*a)*100,g=new Map,b=(w,S)=>{let _=Array.from({length:p},()=>[]),M=S<0?50-f*.4:50+f*.7,A=S<0?f/2:100-f/2;for(let E of w){let R=r(E[2]),P=_.map(H=>H.length?H.at(-1)[1]+S*f:M),L=P.findIndex(H=>(R-H)*S>=0),F=R;L<0&&(L=P.indexOf(S<0?Math.max(...P):Math.min(...P)),F=P[L]),_[L].push([E[0],F])}_.forEach((E,R)=>{for(let P=E.length-1,L=A;P>=0;P--,L-=S*f)(E[P][1]-L)*S>0&&(E[P][1]=L),g.set(E[P][0],[E[P][1],R])})};b(m.filter(w=>w[2]<=us).reverse(),-1),b(m.filter(w=>w[2]>us),1);let y=m.map(([w,S,_],M)=>{let[A,E]=g.get(w);return`<div class="pin m${c}${_>us?" over":""}${w===x[0]?" best":""}" style="left:${A.toFixed(2)}%;bottom:${(1+E*d).toFixed(1)}rem;--i:${M}"><img ${this.f0(w)}>${h?`<span>${qr(S)} \u20AC</span>`:""}</div>`});s.innerHTML=`<div class="bar"><i></i><i></i></div><div class="mk"><b>${qr(i.p)} \u20AC</b></div><span class="l">Cortos</span><span class="r">Se han pasado</span>${y.join("")}`,t.length||s.insertAdjacentHTML("beforeend",'<p class="nada">Nadie ha dicho nada</p>'),re("drum");let v=()=>!this.dead&&this.i===e&&this.ph==="show";setTimeout(()=>{v()&&(this.q(".cost small").innerHTML=`Cuesta${i.u?`<em>${ge(i.u)}</em>`:""}`,vb(this.q(".tag b"),i.p,850))},1300),setTimeout(()=>{v()&&(this.root.classList.add("told"),re("fin"),this.q(".src").innerHTML=`${x?`<img ${this.f0(x[0])}><span>Quien m\xE1s se acerca<b>${ge(this.P(x[0]).name)}</b>${Math.abs(x[2])<us?"lo ha clavado":`con ${qr(x[1])} \u20AC`}</span>`:""}`,this.q(".src").dataset.s=i.src)},2250)}frame(){let t=this.now(),e=(t-this.race.startAt)/1e3,i=Math.max(0,Math.ceil(-e));if(i!==this.count){let o=this.q(".big");i>3?o.firstChild||(o.innerHTML='<div class="win">\xBFCu\xE1nto cuesta?</div>'):i>0?(o.innerHTML=`<div>${i}</div>`,re("beep")):(this.root.classList.remove("pre"),o.innerHTML="",this.count<9&&re("go")),this.count=i}let s=this.q(".gt"),r=Math.max(0,Math.ceil((this.until-t)/1e3)),a=this.ph==="look"&&e>=0&&t>=this.from;s.hidden===a&&(s.hidden=!a),a&&this.sec!==r&&(this.sec=r,s.textContent=r,s.classList.toggle("hot",r<=10),r<=10&&r>0&&re("beep"))}};function r0(n){let t=e0([]).map(r=>Rn[r]),e=0,i=()=>{if(!n.isConnected)return clearInterval(s);let r=t[e++%t.length];n.innerHTML=`<div class="rays"></div><div class="what in">${s0(r)}<div class="tag"><b>?</b><span>\u20AC</span></div></div>`},s=setInterval(i,2e3);i()}matchMedia("(pointer:coarse)").matches&&Math.min(innerWidth,innerHeight)<600&&!location.hash&&location.replace("/j");var Ue=n=>document.querySelector(n),Oi=Ue("#app"),Fi,wt=null,fs=_s.get("room"),Xr=null,Pi=null,In="",a0=new Set,_o=null;addEventListener("error",n=>{let t=n.target;t?.dataset?.av!=null&&!t.dataset.f&&(t.dataset.f=1,t.src=Bs(Ns(+t.dataset.av)))},!0);document.fonts?.load('800 20px "Figtree Variable"');document.fonts?.load('20px "Bowlby One"');var di=n=>wt.players.find(t=>t.id===n)||{id:n,name:"\u2014",n:0,av:0,team:-1},Hs=(n,t="")=>`<img class="face" style="--c:${He(n)};${t}" src="${wn(n,wt.code)}" alt="" data-av="${n.av}">`,rn=(n,t={})=>Fi?.send({t:"cmd",c:n,...t}),h0={vuelo:"fly",geo:"geo",precio:"price"};function Lu(n=""){In="cover",Oi.className="cover",Oi.innerHTML=`<div class="logo">${qc}</div><h1>Uvalimpiadas</h1><p>Los juegos ol\xEDmpicos de tu Nochevieja</p><div class="row"><button class="btn" data-x="new">Abrir una sala</button>${fs?`<button class="btn alt" data-x="back">Seguir en la sala ${fs.code}</button>`:""}</div><p class="err">${n}</p>`}Oi.addEventListener("click",async n=>{let t=n.target.closest("[data-x]");if(t){if(sh(),t.dataset.x==="new"){t.disabled=!0;try{let e=await fetch("/api/rooms",{method:"POST",body:JSON.stringify({seen:_s.get("vistos")||[]})});if(!e.ok)throw 0;fs=await e.json(),_s.set("room",fs),o0()}catch{Lu("No se ha podido abrir la sala. Comprueba la conexi\xF3n y vuelve a probar.")}}else if(t.dataset.x==="back"){try{if((await fetch(`/api/r/${fs.code}/ws`)).status===404)return _s.set("room",null),fs=null,Lu("Esa sala ha caducado. Abre una nueva.")}catch{}o0()}}});function o0(){Fi=new bo(fs.code,"?host="+fs.token,yb);try{document.documentElement.requestFullscreen?.().catch(()=>{})}catch{}navigator.wakeLock?.request("screen").catch(()=>{}),document.addEventListener("visibilitychange",()=>{document.hidden||navigator.wakeLock?.request("screen").catch(()=>{})}),Ue("#bar").hidden=!1}function yb(n){if(n.t==="open")Ue("#off").hidden=!0;else if(n.t==="down")n.n>1&&(Ue("#off").hidden=!1);else if(n.t==="state"){let t=!wt;wt=n;let e=new Set(n.players.map(i=>i.id));if(!t)for(let i of n.players)!a0.has(i.id)&&!i.bot&&re("join");a0=e,Pi&&wt.phase!=="race"&&(Pi.destroy(),Pi=null,Xr=null),wt.phase!=="intro"&&wt.phase!=="race"&&xu(),bb()}else if(n.t==="race"){if(Xr=n,n.places){let e=(_s.get("vistos")||[]).filter(i=>!n.places.includes(i));_s.set("vistos",[...e,...n.places].slice(-240))}Pi&&(Pi.destroy(),Pi=null);let t={vuelo:oh,geo:uh,precio:fh}[Xr.game];Pi=t?new t(Xr,{P:di,now:()=>Fi.now(),send:e=>Fi.send(e),code:wt.code,before:Ue("#bar")}):new Du(Xr),t&&Wn(h0[Xr.game]),In="race"}else n.t==="kicked"||n.t==="nope"||Pi&&Pi.msg(n)}function bb(){if(m0(),document.body.classList.toggle("uvas",wt.mid),wt.mid){Db();return}_o&&(cancelAnimationFrame(_o),_o=null,In="");let n={lobby:Sb,intro:ph,results:Ib,ranking:Pb,podium:Lb}[wt.phase];if(wt.phase==="race"){Oi.className="race",Oi.innerHTML="",Wn(h0[wt.intro?.game]||"race");return}Oi.classList.remove("race"),Wn("lobby"),n?.()}function an(n,t){let e=In!==n;return(e||an.h!==t)&&(In=n,an.h=t,Oi.className=n+(e?" in":""),Oi.innerHTML=t),e}var d0=()=>`${location.origin}/j?${wt.code}`;function Mb(n){let t=Yu(0,"M");t.addData(n),t.make();let e=t.getModuleCount(),i="";for(let s=0;s<e;s++)for(let r=0;r<e;r++)t.isDark(s,r)&&(i+=`M${r} ${s}h1v1h-1z`);return`<svg viewBox="-3 -3 ${e+6} ${e+6}" shape-rendering="crispEdges"><path d="${i}" fill="#0e2a22"/></svg>`}function Sb(){let n=wt.players.filter(h=>!h.bot),t=n.length,e=wt.set.bots,i=t<=6?8.6:t<=12?6.8:t<=20?5.4:4.3,s=wt.set.teams,r=s?Math.ceil(t/s):0,a=s===2?r<=9?5:3.6:s===3?r<=6?4.4:2.7:r<=6?3.1:2.4,o=wt.set.teams?`<div class="tw" style="--n:${wt.set.teams}">${Wc.slice(0,wt.set.teams).map((h,u)=>`<div style="--t:${h.c}"><h3>${h.name}</h3><div class="wall" style="--z:${a}rem">${n.filter(d=>d.team===u).map(l0).join("")}</div></div>`).join("")}</div>`:`<div class="wall" style="--z:${i}rem">${n.map(l0).join("")}</div>`;In!=="lobby"&&an("lobby",`<section class="qr">${Mb(d0())}<h2>Escanea y juega</h2><p>${ge(location.host)}/j<br>C\xF3digo <b>${wt.code}</b></p></section><section class="who"><header><div class="logo">${qc}</div><div><h1>Uvalimpiadas</h1><p class="cnt"></p></div></header><div class="ws"></div></section>`),Ue(".cnt").textContent=t?`${t} ${t===1?"piloto":"pilotos"} en la parrilla${e?` y ${e} bots`:""}`:e?`${e} bots esperando rival`:"Coge el m\xF3vil, ponte un mote y a jugar";let l=Ue(".ws"),c=new Set([...l.querySelectorAll("[data-p]")].map(h=>h.dataset.p));l.innerHTML=t?o:`<div class="wall void" style="--z:8.6rem">${"<i></i>".repeat(6)}</div>`,l.querySelectorAll("[data-p]").forEach(h=>{c.has(h.dataset.p)||h.classList.add("new")})}var l0=n=>`<button class="p${n.on?"":" off"}" data-p="${n.id}" title="Opciones de ${ge(n.name)}">${Hs(n)}<b>${ge(n.name)}</b>${n.cap?"<em>Mando</em>":""}</button>`,wb=[["Toca para subir","Si no tocas, caes"],["Un punto por obst\xE1culo","Rozar una botella acaba el vuelo"],["Tres intentos","Solo cuenta el mejor"],["Dos minutos","Quien no apure, se queda sin tiempo"]];function Eb(){let n=wt.intro;an("intro",`<div class="mapw fv"><canvas></canvas></div><div><p class="rd">${wt.dbl?"Gran final: puntos dobles":"Prueba "+wt.round}</p><h1>Vuelo entre botellas</h1><p class="tg">Gana quien llegue m\xE1s lejos.</p><div class="its two">${wb.map(([t,e])=>`<div><span><b>${t}</b>${e}</span></div>`).join("")}</div><p class="cd"><span>Salimos en</span> <b></b></p></div>`)&&(re("campana"),Vm(Ue(".fv canvas"),n.seed,wt.players.filter(t=>t.on).slice(0,5),wt.code)),gh(n)}var Tb=[["Mira alrededor","Arrastra la foto en 360\xB0 y busca pistas"],["Toca el mapa","Pon tu chincheta y confirma"],["Cinco sitios","45 segundos cada uno, o menos si contest\xE1is todos"],["Cuanto m\xE1s cerca, mejor","Al acabar cada sitio se ve qui\xE9n se ha acercado"]];function Ab(){let n=wt.intro;an("intro",`<div class="mapw fv"><canvas></canvas></div><div><p class="rd">${wt.dbl?"Gran final: puntos dobles":"Prueba "+wt.round}</p><h1>\xBFD\xF3nde estamos?</h1><p class="tg">Cinco fotos de sitios reales y un mapa.</p><div class="its two">${Tb.map(([t,e])=>`<div><span><b>${t}</b>${e}</span></div>`).join("")}</div><p class="cd"><span>Salimos en</span> <b></b></p></div>`)&&(re("campana"),Jm(Ue(".fv canvas"),wt.players.filter(t=>t.on),wt.code),Tu(n.places)),gh(n)}var Cb=[["Di un precio","Un objeto, un piso, una boda, un empaste\u2026"],["Ac\xE9rcate sin pasarte","Si te pasas, vale la mitad"],["Cinco precios","35 segundos cada uno, y el \xFAltimo siempre es gordo"],["Precios de verdad","De tiendas y estudios reales, con su fuente"]];function Rb(){let n=wt.intro;an("intro",`<div class="mapw pv"></div><div><p class="rd">${wt.dbl?"Gran final: puntos dobles":"Prueba "+wt.round}</p><h1>\xBFCu\xE1nto cuesta?</h1><p class="tg">Gana quien tenga mejor ojo para los precios.</p><div class="its two">${Cb.map(([t,e])=>`<div><span><b>${t}</b>${e}</span></div>`).join("")}</div><p class="cd"><span>Salimos en</span> <b></b></p></div>`)&&(re("campana"),r0(Ue(".pv")),Iu(n.places,960)),gh(n)}var gh=n=>{clearInterval(ph.t);let t=()=>{let e=Ue(".cd b");if(!e||wt.phase!=="intro")return clearInterval(ph.t);e.textContent=Math.max(0,Math.ceil((n.until-Fi.now())/1e3))};ph.t=setInterval(t,200),t()};function ph(){if(wt.intro.game==="vuelo")return Eb();if(wt.intro.game==="geo")return Ab();if(wt.intro.game==="precio")return Rb();let n=wt.intro,t=Vs.find(e=>e.id===n.circuit);an("intro",`<div class="mapw"><canvas width="900" height="900"></canvas></div><div><p class="rd">${wt.dbl?"Gran final: puntos dobles":"Prueba "+wt.round}</p><h1>${t.name}${n.mirror?" al rev\xE9s":""}</h1><p class="tg">${t.tag}. ${n.laps} ${n.laps===1?"vuelta":"vueltas"}.</p><div class="its">${Object.entries(So).map(([e,i])=>`<div><i class="${i.kind}">${no(e)}</i><span><b>${i.verb}</b>${i.hint}</span></div>`).join("")}</div><p class="cd"><span>Salimos en</span> <b></b></p></div>`)&&(gu(Ue(".mapw canvas"),Ws(n.circuit,n.mirror),[]),re("campana"),setTimeout(()=>{wt.phase==="intro"&&_u(n,wt.code,!0)},700)),gh(n)}function Ib(){let n=wt.results,t=Vs.find(s=>s.id===n.circuit),e=t?"en "+t.name.replace(/^(Avenida|Puerto|Muelle)/,s=>({Avenida:"la Avenida",Puerto:"el Puerto",Muelle:"el Muelle"})[s]):n.game==="geo"||n.game==="precio"?`con un ${n.rows[0]?.txt||""}`:`el vuelo con ${n.rows[0]?.txt||""}`,i=n.rows.length>10;an("results",`<section><h1>${ge(di(n.rows[0]?.id).name)} gana ${e}</h1><ol class="${i?"two":""}" style="--r:${i?Math.ceil(n.rows.length/2):n.rows.length};--rh:${Math.min(3.7,27/(i?Math.ceil(n.rows.length/2):n.rows.length)-.5).toFixed(2)}rem">${n.rows.map((s,r)=>{let a=di(s.id);return`<li style="--i:${r}"><span class="n">${s.pos}</span>${Hs(a)}<b>${ge(a.name)}</b><span class="t">${s.n??s.txt??(s.ms?Xc(s.ms):s.pct+" %")}</span><span class="g">${a.bot?"bot":"+"+s.gain}</span></li>`}).join("")}</ol></section><aside><h2>Premios especiales</h2>${n.fast?`<div class="aw" style="--i:0">${Hs(di(n.fast.id))}<div><b>Vuelta r\xE1pida</b><span>${ge(di(n.fast.id).name)}, ${Xc(n.fast.ms)}</span></div></div>`:""}${n.awards.map((s,r)=>`<div class="aw" style="--i:${r+1}">${Hs(di(s.id))}<div><b>${ge(s.title)}</b><span>${ge(di(s.id).name)}. ${ge(s.why)}</span></div></div>`).join("")}${!n.fast&&!n.awards.length?"<p>Hoy nadie ha hecho m\xE9ritos.</p>":""}</aside>`)&&re("fin")}var u0=()=>wt.players.filter(n=>!n.bot).sort((n,t)=>t.pts-n.pts||t.wins-n.wins),f0=()=>wt.set.teams?Wc.slice(0,wt.set.teams).map((n,t)=>{let e=wt.players.filter(i=>!i.bot&&i.team===t&&i.played);return{...n,i:t,pts:e.length?Math.round(e.reduce((i,s)=>i+s.pts,0)/e.length):0}}).sort((n,t)=>t.pts-n.pts):[];function Pb(){let n=u0(),t=Math.max(1,n[0]?.pts||1),e=n.length>11?Math.ceil(n.length/2):n.length,i=[...n].sort((a,o)=>o.pts-o.last-(a.pts-a.last)),s=f0();if(an("ranking",`<header><h1>Clasificaci\xF3n general</h1><p>${wt.round} ${wt.round===1?"prueba disputada":"pruebas disputadas"}</p></header>${s.length?`<div class="teams">${s.map(a=>`<div style="--t:${a.c}"><b>${a.name}</b><span>${a.pts}</span></div>`).join("")}<p>Media de puntos por equipo</p></div>`:""}<ol class="${e<n.length?"two":""}" style="--r:${e};--rh:${Math.min(4,(s.length?24:29)/Math.max(1,e)-.5).toFixed(2)}rem">${n.map((a,o)=>`<li data-id="${a.id}"><span class="n">${o+1}</span>${Hs(a)}<div class="bar"><b>${ge(a.name)}</b><i style="width:${Math.max(3,a.pts/t*100)}%;--c:${He(a)}"></i></div><span class="pt">${a.pts}</span></li>`).join("")}</ol>${n.length?"":'<p class="none">A\xFAn no hay puntos: falta la primera prueba.</p>'}`)&&n.some(a=>a.last)){let a=Object.fromEntries([...Oi.querySelectorAll("li")].map(h=>[h.dataset.id,h])),o=n.map(h=>a[h.id].getBoundingClientRect());i.forEach((h,u)=>{let d=n.indexOf(h),p=a[h.id],m=o[u],x=o[d];p.querySelector(".pt").textContent=h.pts-h.last,p.animate([{transform:`translate(${m.left-x.left}px,${m.top-x.top}px)`},{transform:`translate(${m.left-x.left}px,${m.top-x.top}px)`,offset:.45},{transform:"none"}],{duration:2200,easing:"cubic-bezier(.3,0,.2,1)"})});let l=performance.now(),c=()=>{let h=Math.min(1,Math.max(0,(performance.now()-l-250)/900));In==="ranking"&&(n.forEach(u=>{let d=Oi.querySelector(`li[data-id="${u.id}"] .pt`);d&&(d.textContent=Math.round(u.pts-u.last*(1-h)))}),h<1&&requestAnimationFrame(c))};c()}}function Lb(){let n=u0().slice(0,3),t=f0();an("podium",`<h1>${n[0]?"Y el oro ol\xEDmpico es para\u2026":"Sin medallas todav\xEDa"}</h1><div class="pod">${[1,0,2].map(e=>n[e]?`<div class="s${e}">${Hs(n[e])}<b>${ge(n[e].name)}</b><div><span>${e+1}</span><small>${n[e].pts} puntos</small></div></div>`:"<div></div>").join("")}</div>${t.length?`<p class="tm" style="--t:${t[0].c}">Equipo campe\xF3n: <b>${t[0].name}</b></p>`:""}<canvas class="conf"></canvas>`)&&(re("drum"),setTimeout(()=>{In!=="podium"||!n[0]||(Ue(".podium h1").textContent=`\xA1${n[0].name}!`,re("fin"),p0(Ue(".conf")))},3300))}function p0(n){if(!n)return;let t=n.getBoundingClientRect();n.width=t.width,n.height=t.height;let e=n.getContext("2d"),i=Array.from({length:260},()=>({x:Math.random()*n.width,y:-Math.random()*n.height,v:120+Math.random()*220,r:Math.random()*6,s:8+Math.random()*14,c:["#e4412f","#f2b632","#3fa7d6","#c4e05a","#f277a8","#fff4dc"][Math.random()*6|0]})),s=performance.now(),r=a=>{if(!n.isConnected)return;let o=Math.min(.05,(a-s)/1e3);s=a,e.clearRect(0,0,n.width,n.height);for(let l of i){l.y+=l.v*o,l.r+=o*4,l.y>n.height+20&&(l.y=-20),e.save(),e.translate(l.x+Math.sin(l.r)*14,l.y),e.rotate(l.r),e.fillStyle=l.c;let c=Math.abs(Math.cos(l.r*1.4));e.fillRect(-l.s/2,-l.s*c/2,l.s,l.s*c+1),e.restore()}requestAnimationFrame(r)};requestAnimationFrame(r)}function Db(){Wn(null),In!=="mid"&&(an("mid",`<div class="logo">${qc}</div><div><h1></h1><p></p></div>`),Pi&&(Pi.pause=!0)),cancelAnimationFrame(_o);let n=new Date,t=n.getMonth()===0&&n.getDate()===1?n.getFullYear():n.getFullYear()+1,e=+new Date(t,0,1),i=-2,s=!1,r=()=>{if(In!=="mid")return;let a=e-Date.now(),o=Ue(".mid h1"),l=Ue(".mid p"),c,h;if(a>0){let u=Math.ceil(a/1e3),d=Math.floor(u/86400),p=Math.floor(u%86400/3600),m=Math.floor(u%3600/60),x=f=>String(f).padStart(2,"0");c=d?`${d} ${d===1?"d\xEDa":"d\xEDas"}`:u>60?`${p?p+":":""}${x(m)}:${x(u%60)}`:String(u),h=d?`y ${x(p)}:${x(m)}:${x(u%60)} para ${t}`:u>60?`para ${t}`:"Doce uvas a mano"}else{let u=Math.floor(-a/3e3);if(u<12)c=String(u+1),h="campanadas",u!==i&&u>=0&&(i=u,re("campana"),document.querySelectorAll(".mid .g").forEach((d,p)=>d.classList.toggle("eat",11-p<u+1)));else if(c=`\xA1Feliz ${t}!`,h="La primera prueba del a\xF1o os espera",!s){s=!0,re("fin");let d=Mi('<canvas class="conf"></canvas>');Oi.append(d),p0(d)}}o.textContent!==c&&(o.textContent=c),l.textContent!==h&&(l.textContent=h),_o=requestAnimationFrame(r)};r()}var xo=(n,t,e)=>`<label>${t}<select data-s="${n}">${e.map(([i,s])=>`<option value="${i}"${String(wt.set[n])===String(i)?" selected":""}>${s}</option>`).join("")}</select></label>`;function m0(){let n=wt.phase,t=wt.players.some(r=>r.on),e={lobby:["race",wt.round?"Siguiente prueba":"Empezar"],intro:["skip","Salir ya"],results:["next","Ver clasificaci\xF3n"],ranking:["race","Siguiente prueba"],podium:["reset","Nuevas olimpiadas"],race:["stop","Terminar prueba"]}[n],i=`<button class="btn main" data-c="${e[0]}"${n==="lobby"&&!t?" disabled":""}>${e[1]}</button>${n==="ranking"?'<button class="btn gold" data-c="final">Gran final x2</button><button class="btn alt" data-c="podium">Podio</button>':""}${n==="ranking"||n==="podium"?'<button class="btn alt" data-c="lobby">Sala y QR</button>':""}${n==="lobby"&&wt.round?'<button class="btn alt" data-c="stop">Clasificaci\xF3n</button>':""}
    ${n==="lobby"||n==="ranking"?xo("game","Juego",[["azar","Alternar"],["kart","Karts"],["vuelo","Vuelo"],["geo","\xBFD\xF3nde estamos?"],["precio","\xBFCu\xE1nto cuesta?"]])+(n==="lobby"?xo("teams","Equipos",[[0,"No"],[2,"2"],[3,"3"],[4,"4"]]):"")+(n==="lobby"&&wt.set.teams?'<button class="btn alt" data-c="mix">Mezclar</button>':"")+'<button class="btn alt" data-u="test">Ajustes y pruebas</button>':""}
    <span class="sp"></span><button class="btn alt" data-u="mid">${wt.mid?"Volver al juego":"Campanadas"}</button><button class="btn alt" data-u="mute">${mu()?"Sin sonido":"Sonido"}</button><button class="btn alt" data-u="full">Ampliar</button>`,s=Ue("#bar");s.h!==i&&(s.h=i,s.innerHTML=i),s.classList.toggle("ghost",n==="race"||n==="intro"||wt.mid)}Ue("#bar").addEventListener("click",n=>{let t=n.target.closest("button");if(t)if(sh(),t.blur(),t.dataset.c){if(t.dataset.c==="reset"&&!Pu(t,"\xBFBorrar puntos?")||t.dataset.c==="stop"&&wt.phase==="race"&&!Pu(t,"\xBFSeguro?"))return;rn(t.dataset.c)}else{if(t.dataset.u==="mid"&&wt.phase==="race"&&!wt.mid&&!Pu(t,"\xBFCortar prueba?"))return;mh(t.dataset.u)}});function Pu(n,t){if(n.dataset.ok)return!0;let e=n.textContent;return n.dataset.ok=1,n.textContent=t,setTimeout(()=>{delete n.dataset.ok,n.textContent=e},2500),!1}Ue("#bar").addEventListener("change",n=>{let t=n.target,e=t.value;rn("set",{set:{[t.dataset.s]:isNaN(e)?e:+e}}),t.blur()});function mh(n){n==="test"?Ub():n==="mid"?rn("mid",{on:!wt.mid}):n==="mute"?(Nm(!mu()),m0()):n==="full"&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())}addEventListener("keydown",n=>{if(!(!wt||n.repeat||n.metaKey||n.ctrlKey||n.target.tagName==="SELECT"))if(sh(),n.key===" "||n.key==="Enter"){if(n.target.closest?.("#menu")||(n.preventDefault(),wt.mid))return;let t={lobby:"race",intro:"skip",results:"next",ranking:"race"}[wt.phase];t&&rn(t)}else n.key==="m"?mh("mute"):n.key==="f"?mh("full"):n.key==="c"&&wt.phase!=="race"&&mh("mid")});function Ub(){Ue("#menu")?.remove();let n=Mi(`<div id="menu" class="tests"><b>Karts</b>${xo("laps","Vueltas",[1,2,3,4,5].map(e=>[e,e]))+xo("circuit","Circuito",[["azar","Sorpresa"],...Vs.map(e=>[e.id,e.name])])}<b>Todos los juegos</b>${xo("bots","Bots",[0,2,4,6,7,8,10,12].map(e=>[e,e||"Ninguno"]))}<b>Pruebas</b><button class="btn" data-k="phone">Abrir un m\xF3vil en este PC</button><button class="btn alt" data-k="quick">Prueba r\xE1pida con 7 bots</button><button class="btn alt" data-k="fps">${wt.set.fps?"Ocultar":"Mostrar"} fluidez en los m\xF3viles</button><button class="btn alt" data-k="clean">Volver a la normalidad</button><p>El m\xF3vil de prueba se maneja con el rat\xF3n, o con las flechas, espacio para el objeto y May\xFAs para frenar.</p></div>`);document.body.append(n);let t=Ue("[data-u=test]").getBoundingClientRect();n.style.left=Math.min(innerWidth-n.offsetWidth-12,t.left-n.offsetWidth/2)+"px",n.style.top=t.top-n.offsetHeight-14+"px",n.onchange=e=>{let i=e.target,s=i.value;rn("set",{set:{[i.dataset.s]:isNaN(s)?s:+s}})},n.onclick=e=>{let i=e.target.dataset.k;i&&(i==="phone"?window.open(d0()+"&prueba","uva"+Date.now(),"popup,width=412,height=860"):i==="fps"?rn("set",{set:{fps:!wt.set.fps}}):i==="clean"?rn("set",{set:{fps:!1,bots:0,laps:3}}):(rn("set",{set:{bots:7,laps:1}}),setTimeout(()=>rn("race"),150)),n.remove())}}addEventListener("pointerdown",n=>{n.target.closest("#menu,[data-u=test],[data-p]")||Ue("#menu")?.remove()});var c0;addEventListener("pointermove",()=>{document.body.classList.add("awake"),clearTimeout(c0),c0=setTimeout(()=>document.body.classList.remove("awake"),2600)});Oi.addEventListener("click",n=>{let t=n.target.closest("[data-p]");if(Ue("#menu")?.remove(),!t)return;let e=di(t.dataset.p),i=t.getBoundingClientRect(),s=Mi(`<div id="menu"><b>${ge(e.name)}</b><button class="btn alt" data-m="cap">${e.cap?"Quitar el mando":"Dar el mando"}</button><button class="btn" data-m="kick">Sacar de la sala</button></div>`);document.body.append(s),s.style.left=Math.min(innerWidth-s.offsetWidth-12,Math.max(12,i.left+i.width/2-s.offsetWidth/2))+"px",s.style.top=Math.min(innerHeight-s.offsetHeight-12,i.top+i.height*.55)+"px",s.onclick=r=>{let a=r.target.dataset.m;a&&(rn(a,{id:e.id}),s.remove())}});var Du=class{constructor(t){this.race=t;let e=this.T=Ws(t.circuit,t.mirror);this.goal=e.L*t.laps,this.t=0,this.fins=[...t.order||[]],this.times=new Map,this.g=new ro,this.traps=new Map,this.root=Mi(`<div id="tv"><div class="lap"></div><canvas class="map" width="420" height="420"></canvas><div class="feed"></div><div class="big"></div><div class="cam"></div>${t.dbl?'<div class="x2">Puntos dobles</div>':""}</div>`),document.body.insertBefore(this.root,Ue("#bar")),this.q=a=>this.root.querySelector(a);let i=Fm(t,wt.code,!0);i.cv.style.cssText="",this.root.prepend(i.cv),this.w=i.w,this.w.resize();let s=t.ids.map(di);this.w.people(s,null),t.ids.forEach((a,o)=>{let l=[a,-5-Math.floor(o/4)*4.2-o%4*.7,[-5.4,-1.8,1.8,5.4][o%4],0,0,0];this.g.push({T:Fi.now(),k:[l]})});for(let a of t.traps||[])this.w.trap(a);let r=t.ids.map((a,o)=>({id:a,slot:o})).filter(a=>di(a.id).bot);r.length&&(this.bd=new Jr({T:e,goal:this.goal},r,{now:()=>Fi.now(),startAt:t.startAt,send:(a,o)=>Fi.send({t:"bot",id:a,m:o})})),this.shot={k:"pre",until:0},this.jumps=e.gaps.map(a=>{let o=e.cannon&&a.a>e.cannon.a&&a.a<e.cannon.b;return{a:a.a-(o?46:30),m:(a.a+a.b)/2,b:a.b,c:o}}),this.count=9,this.last=performance.now(),this.onR=()=>this.w.resize(),addEventListener("resize",this.onR),this.w.r.setAnimationLoop(()=>this.frame()),this.lb=Date.now(),this.iv=setInterval(()=>this.bots(),50)}destroy(){clearInterval(this.iv),removeEventListener("resize",this.onR),this.dead=!0,this.w.dispose(),this.root.remove()}bots(){if(!this.bd)return;let t=Date.now(),e=Math.min(1,(t-this.lb)/1e3);this.lb=t;let i=this.order(),s=new Map(i.map((a,o)=>[a[0],o+1])),r=Math.max(...i.map(a=>a[1]));for(;e>0;){let a=Math.min(e,.025);this.bd.step(a,s,r),e-=a}t-(this.bs||0)>95&&(this.bs=t,Fi.send({t:"bots",k:this.bd.pack()}))}order(){let t=e=>{let i=this.fins.indexOf(e);return i<0?999:i};return[...this.w.karts.keys()].map(e=>[e,this.g.get(e)?.s||0]).sort((e,i)=>t(e[0])-t(i[0])||i[1]-e[1])}msg(t){t.t==="s"?this.g.push(t):t.t==="fx"&&(this.bd?.fx(t),this.fx(t))}fx(t){let e=this.w,i=r=>`<b style="color:${He(di(r))}">${ge(di(r).name)}</b>`,s=e.karts.get(t.by);if(t.f==="trap")e.trap(t);else if(t.f==="trapgone")e.untrap(t.id);else if(t.f==="uva")e.shot(t),re("uva"),t.to&&this.cut(t.to,"front",3.4,t.hit-Fi.now()+1300);else if(t.f==="hit"){let r=e.karts.get(t.to);r&&e.puff(r.x,r.y+1.5,r.z,t.w==="uva"?"#c4e05a":"#a9693d",26,12,11,.9),re("hurt"),t.by!==t.to?this.feed(`${i(t.by)} ${no(t.w)} ${i(t.to)}`):this.feed(`${i(t.to)} pisa su propio turr\xF3n`)}else t.f==="block"?re("block"):t.f==="cava"||t.f==="cohete"?re(t.f==="cohete"?"cohete":"cava"):t.f==="confeti"||t.f==="campana"?(re(t.f),s&&e.puff(s.x,s.y+3,s.z,"#f2b632",40,20,16,1.2),this.feed(`${i(t.by)} ${no(t.f)} ${t.to.length>1?`a ${t.to.length} rivales`:t.to[0]?i(t.to[0]):""}`)):t.f==="fin"?(this.fins.includes(t.id)||this.fins.push(t.id),this.times.set(t.id,t.ms),t.pos===1&&(re("fin"),this.big(`\xA1Gana ${ge(di(t.id).name)}!`,"win"),setTimeout(()=>this.big(""),3200),e.party=!0,this.cut(t.id,"front",9,4500,!0)),this.feed(`${i(t.id)} cruza la meta`)):t.f==="closing"&&(this.closing=t.until)}feed(t){let e=this.q(".feed"),i=Mi(`<div>${t}</div>`);for(e.prepend(i);e.children.length>4;)e.lastChild.remove();setTimeout(()=>i.remove(),5e3)}big(t,e=""){this.q(".big").innerHTML=`<div class="${e}">${t}</div>`}cut(t,e,i,s,r){!r&&(this.t-(this.cutT||0)<2.6||Math.random()<.35)||(this.cutT=this.t,this.shot={id:t,k:e,side:Math.random()>.5?1:-1,until:this.t+Math.max(i||3,(s||4e3)/1e3)},this.snap=!0)}direct(t){if(this.shot.k!=="jump"&&this.t-(this.jt||-9)>11)for(let o of this.jumps){let l=t.find(([c,h])=>!this.fins.includes(c)&&be(h-o.a,this.T.L)<9);if(l){this.jt=this.cutT=this.t,this.shot={id:l[0],k:"jump",side:Math.random()>.5?1:-1,s:o.m,c:o.c,until:this.t+(o.c?4.2:3)},this.snap=!0;return}}if(this.t<this.shot.until&&(this.shot.k!=="side"||Math.abs(this.g.get(this.shot.id)?.s-this.shot.s)<48))return;let e=t.filter(o=>!this.fins.includes(o[0]));e.length||(e=t);let i=e[0],s=-1;e.slice(0,8).forEach((o,l)=>{let c=e[l+1],h=c?o[1]-c[1]:60,u=(c?22/(4+h):.5)+(l===0?1.6:1/(l+1))+Math.random()*1.5;u>s&&(s=u,i=o)});let r=["chase","front","heli","side","chase","front"],a;do a=r[Math.random()*r.length|0];while(a===this.shot.k);this.cutT=this.t,this.shot={id:i[0],k:a,side:Math.random()>.5?1:-1,s:i[1]+34,until:this.t+5+Math.random()*2.5},this.snap=!0}frame(){if(this.dead||wt.mid)return;let t=performance.now(),e=Math.min(.1,(t-this.last)/1e3);this.last=t,this.t+=e;let i=Fi.now(),s=this.race,r=this.w,a=this.T,o=this.t;r.resize(),this.g.step(e,i);let l=Math.ceil((s.startAt-i)/1e3);l!==this.count&&(l<=3&&l>0&&(this.big(l),re("beep")),l<=0&&this.count>0&&this.count<9&&(this.big("\xA1YA!","go"),re("go"),setTimeout(()=>this.big(""),900)),this.count=Math.max(0,l));let c=this.order();for(let[v]of r.karts){let w=this.g.get(v);w&&r.setKart(v,{...w,hot:1},e,o,r.karts.get(v).near)}r.tick(e,o,i,v=>this.g.get(v)),this.board(c,i);let h={},u={},d,p,m=52,x=5;if(i<s.startAt+900){let v=Math.max(0,1-(s.startAt-i)/5500),w=s.ids.length,S=8+Math.ceil(w/4)*4.2;if(v<.55){let _=v/.55;se(a,17-_*6,7-_*13,h),se(a,-6-_*S*.4,0,u),d=[h.x,h.y+2.4+_*2,h.z],p=[u.x,u.y+1.6,u.z],this.pk!==1&&(this.pk=1,this.snap=!0)}else se(a,-S-7,0,h),se(a,14,0,u),d=[h.x,h.y+6.5,h.z],p=[u.x,u.y+1,u.z],this.pk!==2&&(this.pk=2,this.snap=!0)}else{this.direct(c);let v=this.shot,w=this.g.get(v.id)||this.g.get(c[0][0]);if(se(a,w.s,w.d,u),u.y+=w.y||0,p=[u.x,u.y+1.7,u.z],v.k==="jump"){if(se(a,v.s,v.side*(v.c?46:27),h),d=[h.x,h.y+(v.c?13:5.5),h.z],m=v.c?50:46,x=9,!v.c){let S=se(a,v.s,0,{});p=[S.x+(u.x-S.x)*.45,S.y+2.4,S.z+(u.z-S.z)*.45]}}else if(v.k==="chase"){se(a,w.s-12,w.d*.7,h);let S=se(a,w.s+7,w.d*.6,{});d=[h.x,Math.max(h.y,u.y-1)+5.4,h.z],p=[S.x,S.y+1.2+(w.y||0)*.8,S.z],x=7}else if(v.k==="front"){se(a,w.s+11.5,w.d*.5+v.side*4.2,h),d=[h.x,h.y+3.1+(w.y||0)*.8,h.z];let S=se(a,w.s-5,w.d*.7,{});p=[(u.x+S.x)/2,u.y+1.8,(u.z+S.z)/2],x=8}else if(v.k==="heli"){se(a,w.s-16,v.side*17,h),d=[h.x,h.y+27,h.z];let S=se(a,w.s+4,0,{});p=[S.x,S.y,S.z],m=46,x=3}else se(a,v.s,v.side*(11.8+.6),h),d=[h.x,h.y+3.4,h.z],m=Math.max(26,58-Math.hypot(h.x-u.x,h.z-u.z)*.7),x=12}let f=this.c||={p:[...d],l:[...p],f:m},g=this.snap?1:Math.min(1,e*x);this.snap=!1;for(let v=0;v<3;v++)f.p[v]+=(d[v]-f.p[v])*g,f.l[v]+=(p[v]-f.l[v])*Math.min(1,g*1.5);f.f+=(m-f.f)*Math.min(1,g);let b=f.f;r.camAt(...f.p,...f.l,b),r.light(...f.l);let y=i>s.startAt+900?this.shot.id:null;for(let[v,w]of r.karts){let S=Math.hypot(w.x-f.p[0],w.y-f.p[1],w.z-f.p[2]),_=Math.max(.75,Math.min(5,S*b/1050))*(v===y?1.2:1);w.lab.scale.set(5.2*_,1.14*_,1),w.ly=4.25+_*.75,w.lab.position.y=w.y+w.ly,w.lab.material.opacity=S>60&&v!==y?0:1,w.near=S<7&&v!==y,w.lab.visible=!w.near}r.pace(e),r.render()}board(t,e){if(e-(this.bt||0)<160)return;this.bt=e;let i=t[0]?.[1]||0,s=Math.min(this.race.laps,Math.max(1,Math.floor(i/this.T.L)+1));this.q(".lap").textContent=this.closing?`La meta cierra en ${Math.max(0,Math.ceil((this.closing-e)/1e3))}`:s===this.race.laps?"\xDAltima vuelta":`Vuelta ${s} de ${this.race.laps}`,this.q(".lap").classList.toggle("hot",!!this.closing||s===this.race.laps),s===this.race.laps&&Wn("race",!0),gu(this.q(".map"),this.T,[...t].reverse().map(([a,o])=>[a,o,0,He(di(a))]),t[0]?.[0]);let r=this.g.get(this.shot.id);this.q(".cam").innerHTML=r&&e>this.race.startAt+900&&this.camId!==this.shot.id?(this.camId=this.shot.id,`${Hs(di(this.shot.id))}<b>${ge(di(this.shot.id).name)}</b>`):this.q(".cam").innerHTML}};(()=>{let n=Ue(".bub"),t=n.getContext("2d"),e=[],i=0,s=()=>{n.width=innerWidth/2,n.height=innerHeight/2,e=Array.from({length:70},()=>({x:Math.random()*n.width,y:Math.random()*n.height,r:1.5+Math.random()**3*15,p:Math.random()*6}))};s(),addEventListener("resize",s);let r=a=>{if(requestAnimationFrame(r),Pi||a-i<32)return;let o=Math.min(.06,(a-i)/1e3);i=a,t.clearRect(0,0,n.width,n.height);for(let l of e){l.y-=(9+l.r*2.4)*o,l.y<-20&&(l.y=n.height+20,l.x=Math.random()*n.width);let c=l.x+Math.sin(a/900+l.p)*5;t.beginPath(),t.arc(c,l.y,l.r,0,7),t.fillStyle="rgba(196,224,90,.09)",t.fill(),t.beginPath(),t.arc(c-l.r*.35,l.y-l.r*.35,l.r*.2,0,7),t.fillStyle="rgba(255,244,220,.28)",t.fill()}};requestAnimationFrame(r)})();Lu();window.UVA={get tv(){return Pi},get S(){return wt},get net(){return Fi},cmd:rn};

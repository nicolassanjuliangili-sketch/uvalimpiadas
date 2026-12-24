var gs=function(i,t){let s=i,r=lr[t],a=null,o=0,l=null,c=[],h={},f=function(p,v){o=s*4+17,a=(function(A){let E=new Array(A);for(let C=0;C<A;C+=1){E[C]=new Array(A);for(let P=0;P<A;P+=1)E[C][P]=null}return E})(o),u(0,0),u(o-7,0),u(0,o-7),_(),x(),g(p,v),s>=7&&d(p),l==null&&(l=b(s,r,c)),y(l,v)},u=function(p,v){for(let A=-1;A<=7;A+=1)if(!(p+A<=-1||o<=p+A))for(let E=-1;E<=7;E+=1)v+E<=-1||o<=v+E||(0<=A&&A<=6&&(E==0||E==6)||0<=E&&E<=6&&(A==0||A==6)||2<=A&&A<=4&&2<=E&&E<=4?a[p+A][v+E]=!0:a[p+A][v+E]=!1)},m=function(){let p=0,v=0;for(let A=0;A<8;A+=1){f(!0,A);let E=Ei.getLostPoint(h);(A==0||p>E)&&(p=E,v=A)}return v},x=function(){for(let p=8;p<o-8;p+=1)a[p][6]==null&&(a[p][6]=p%2==0);for(let p=8;p<o-8;p+=1)a[6][p]==null&&(a[6][p]=p%2==0)},_=function(){let p=Ei.getPatternPosition(s);for(let v=0;v<p.length;v+=1)for(let A=0;A<p.length;A+=1){let E=p[v],C=p[A];if(a[E][C]==null)for(let P=-2;P<=2;P+=1)for(let L=-2;L<=2;L+=1)P==-2||P==2||L==-2||L==2||P==0&&L==0?a[E+P][C+L]=!0:a[E+P][C+L]=!1}},d=function(p){let v=Ei.getBCHTypeNumber(s);for(let A=0;A<18;A+=1){let E=!p&&(v>>A&1)==1;a[Math.floor(A/3)][A%3+o-8-3]=E}for(let A=0;A<18;A+=1){let E=!p&&(v>>A&1)==1;a[A%3+o-8-3][Math.floor(A/3)]=E}},g=function(p,v){let A=r<<3|v,E=Ei.getBCHTypeInfo(A);for(let C=0;C<15;C+=1){let P=!p&&(E>>C&1)==1;C<6?a[C][8]=P:C<8?a[C+1][8]=P:a[o-15+C][8]=P}for(let C=0;C<15;C+=1){let P=!p&&(E>>C&1)==1;C<8?a[8][o-C-1]=P:C<9?a[8][15-C-1+1]=P:a[8][15-C-1]=P}a[o-8][8]=!p},y=function(p,v){let A=-1,E=o-1,C=7,P=0,L=Ei.getMaskFunction(v);for(let O=o-1;O>0;O-=2)for(O==6&&(O-=1);;){for(let G=0;G<2;G+=1)if(a[E][O-G]==null){let N=!1;P<p.length&&(N=(p[P]>>>C&1)==1),L(E,O-G)&&(N=!N),a[E][O-G]=N,C-=1,C==-1&&(P+=1,C=7)}if(E+=A,E<0||o<=E){E-=A,A=-A;break}}},M=function(p,v){let A=0,E=0,C=0,P=new Array(v.length),L=new Array(v.length);for(let D=0;D<v.length;D+=1){let z=v[D].dataCount,H=v[D].totalCount-z;E=Math.max(E,z),C=Math.max(C,H),P[D]=new Array(z);for(let wt=0;wt<P[D].length;wt+=1)P[D][wt]=255&p.getBuffer()[wt+A];A+=z;let q=Ei.getErrorCorrectPolynomial(H),xt=cr(P[D],q.getLength()-1).mod(q);L[D]=new Array(q.getLength()-1);for(let wt=0;wt<L[D].length;wt+=1){let Z=wt+xt.getLength()-L[D].length;L[D][wt]=Z>=0?xt.getAt(Z):0}}let O=0;for(let D=0;D<v.length;D+=1)O+=v[D].totalCount;let G=new Array(O),N=0;for(let D=0;D<E;D+=1)for(let z=0;z<v.length;z+=1)D<P[z].length&&(G[N]=P[z][D],N+=1);for(let D=0;D<C;D+=1)for(let z=0;z<v.length;z+=1)D<L[z].length&&(G[N]=L[z][D],N+=1);return G},b=function(p,v,A){let E=lu.getRSBlocks(p,v),C=cu();for(let L=0;L<A.length;L+=1){let O=A[L];C.put(O.getMode(),4),C.put(O.getLength(),Ei.getLengthInBits(O.getMode(),p)),O.write(C)}let P=0;for(let L=0;L<E.length;L+=1)P+=E[L].dataCount;if(C.getLengthInBits()>P*8)throw"code length overflow. ("+C.getLengthInBits()+">"+P*8+")";for(C.getLengthInBits()+4<=P*8&&C.put(0,4);C.getLengthInBits()%8!=0;)C.putBit(!1);for(;!(C.getLengthInBits()>=P*8||(C.put(236,8),C.getLengthInBits()>=P*8));)C.put(17,8);return M(C,E)};h.addData=function(p,v){v=v||"Byte";let A=null;switch(v){case"Numeric":A=lp(p);break;case"Alphanumeric":A=cp(p);break;case"Byte":A=hp(p);break;case"Kanji":A=up(p);break;default:throw"mode:"+v}c.push(A),l=null},h.isDark=function(p,v){if(p<0||o<=p||v<0||o<=v)throw p+","+v;return a[p][v]},h.getModuleCount=function(){return o},h.make=function(){if(s<1){let p=1;for(;p<40;p++){let v=lu.getRSBlocks(p,r),A=cu();for(let C=0;C<c.length;C++){let P=c[C];A.put(P.getMode(),4),A.put(P.getLength(),Ei.getLengthInBits(P.getMode(),p)),P.write(A)}let E=0;for(let C=0;C<v.length;C++)E+=v[C].dataCount;if(A.getLengthInBits()<=E*8)break}s=p}f(!1,m())},h.createTableTag=function(p,v){p=p||2,v=typeof v>"u"?p*4:v;let A="";A+='<table style="',A+=" border-width: 0px; border-style: none;",A+=" border-collapse: collapse;",A+=" padding: 0px; margin: "+v+"px;",A+='">',A+="<tbody>";for(let E=0;E<h.getModuleCount();E+=1){A+="<tr>";for(let C=0;C<h.getModuleCount();C+=1)A+='<td style="',A+=" border-width: 0px; border-style: none;",A+=" border-collapse: collapse;",A+=" padding: 0px; margin: 0px;",A+=" width: "+p+"px;",A+=" height: "+p+"px;",A+=" background-color: ",A+=h.isDark(E,C)?"#000000":"#ffffff",A+=";",A+='"/>';A+="</tr>"}return A+="</tbody>",A+="</table>",A},h.createSvgTag=function(p,v,A,E){let C={};typeof arguments[0]=="object"&&(C=arguments[0],p=C.cellSize,v=C.margin,A=C.alt,E=C.title),p=p||2,v=typeof v>"u"?p*4:v,A=typeof A=="string"?{text:A}:A||{},A.text=A.text||null,A.id=A.text?A.id||"qrcode-description":null,E=typeof E=="string"?{text:E}:E||{},E.text=E.text||null,E.id=E.text?E.id||"qrcode-title":null;let P=h.getModuleCount()*p+v*2,L,O,G,N,D="",z;for(z="l"+p+",0 0,"+p+" -"+p+",0 0,-"+p+"z ",D+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',D+=C.scalable?"":' width="'+P+'px" height="'+P+'px"',D+=' viewBox="0 0 '+P+" "+P+'" ',D+=' preserveAspectRatio="xMinYMin meet"',D+=E.text||A.text?' role="img" aria-labelledby="'+w([E.id,A.id].join(" ").trim())+'"':"",D+=">",D+=E.text?'<title id="'+w(E.id)+'">'+w(E.text)+"</title>":"",D+=A.text?'<description id="'+w(A.id)+'">'+w(A.text)+"</description>":"",D+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',D+='<path d="',G=0;G<h.getModuleCount();G+=1)for(N=G*p+v,L=0;L<h.getModuleCount();L+=1)h.isDark(G,L)&&(O=L*p+v,D+="M"+O+","+N+z);return D+='" stroke="transparent" fill="black"/>',D+="</svg>",D},h.createDataURL=function(p,v){p=p||2,v=typeof v>"u"?p*4:v;let A=h.getModuleCount()*p+v*2,E=v,C=A-v;return mp(A,A,function(P,L){if(E<=P&&P<C&&E<=L&&L<C){let O=Math.floor((P-E)/p),G=Math.floor((L-E)/p);return h.isDark(G,O)?0:1}else return 1})},h.createImgTag=function(p,v,A){p=p||2,v=typeof v>"u"?p*4:v;let E=h.getModuleCount()*p+v*2,C="";return C+="<img",C+=' src="',C+=h.createDataURL(p,v),C+='"',C+=' width="',C+=E,C+='"',C+=' height="',C+=E,C+='"',A&&(C+=' alt="',C+=w(A),C+='"'),C+="/>",C};let w=function(p){let v="";for(let A=0;A<p.length;A+=1){let E=p.charAt(A);switch(E){case"<":v+="&lt;";break;case">":v+="&gt;";break;case"&":v+="&amp;";break;case'"':v+="&quot;";break;default:v+=E;break}}return v},S=function(p){p=typeof p>"u"?2:p;let A=h.getModuleCount()*1+p*2,E=p,C=A-p,P,L,O,G,N,D={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},z={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},H="";for(P=0;P<A;P+=2){for(O=Math.floor((P-E)/1),G=Math.floor((P+1-E)/1),L=0;L<A;L+=1)N="\u2588",E<=L&&L<C&&E<=P&&P<C&&h.isDark(O,Math.floor((L-E)/1))&&(N=" "),E<=L&&L<C&&E<=P+1&&P+1<C&&h.isDark(G,Math.floor((L-E)/1))?N+=" ":N+="\u2588",H+=p<1&&P+1>=C?z[N]:D[N];H+=`
`}return A%2&&p>0?H.substring(0,H.length-A-1)+Array(A+1).join("\u2580"):H.substring(0,H.length-1)};return h.createASCII=function(p,v){if(p=p||1,p<2)return S(v);p-=1,v=typeof v>"u"?p*2:v;let A=h.getModuleCount()*p+v*2,E=v,C=A-v,P,L,O,G,N=Array(p+1).join("\u2588\u2588"),D=Array(p+1).join("  "),z="",H="";for(P=0;P<A;P+=1){for(O=Math.floor((P-E)/p),H="",L=0;L<A;L+=1)G=1,E<=L&&L<C&&E<=P&&P<C&&h.isDark(O,Math.floor((L-E)/p))&&(G=0),H+=G?N:D;for(O=0;O<p;O+=1)z+=H+`
`}return z.substring(0,z.length-1)},h.renderTo2dContext=function(p,v){v=v||2;let A=h.getModuleCount();for(let E=0;E<A;E++)for(let C=0;C<A;C++)p.fillStyle=h.isDark(E,C)?"black":"white",p.fillRect(C*v,E*v,v,v)},h};gs.stringToBytes=function(i){let t=[];for(let e=0;e<i.length;e+=1){let n=i.charCodeAt(e);t.push(n&255)}return t};gs.createStringToBytes=function(i,t){let e=(function(){let s=dp(i),r=function(){let l=s.read();if(l==-1)throw"eof";return l},a=0,o={};for(;;){let l=s.read();if(l==-1)break;let c=r(),h=r(),f=r(),u=String.fromCharCode(l<<8|c),m=h<<8|f;o[u]=m,a+=1}if(a!=t)throw a+" != "+t;return o})(),n=63;return function(s){let r=[];for(let a=0;a<s.length;a+=1){let o=s.charCodeAt(a);if(o<128)r.push(o);else{let l=e[s.charAt(a)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(n)}}return r}};var Xe={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},lr={L:1,M:0,Q:3,H:2},wi={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},Ei=(function(){let i=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,n=21522,s={},r=function(a){let o=0;for(;a!=0;)o+=1,a>>>=1;return o};return s.getBCHTypeInfo=function(a){let o=a<<10;for(;r(o)-r(t)>=0;)o^=t<<r(o)-r(t);return(a<<10|o)^n},s.getBCHTypeNumber=function(a){let o=a<<12;for(;r(o)-r(e)>=0;)o^=e<<r(o)-r(e);return a<<12|o},s.getPatternPosition=function(a){return i[a-1]},s.getMaskFunction=function(a){switch(a){case wi.PATTERN000:return function(o,l){return(o+l)%2==0};case wi.PATTERN001:return function(o,l){return o%2==0};case wi.PATTERN010:return function(o,l){return l%3==0};case wi.PATTERN011:return function(o,l){return(o+l)%3==0};case wi.PATTERN100:return function(o,l){return(Math.floor(o/2)+Math.floor(l/3))%2==0};case wi.PATTERN101:return function(o,l){return o*l%2+o*l%3==0};case wi.PATTERN110:return function(o,l){return(o*l%2+o*l%3)%2==0};case wi.PATTERN111:return function(o,l){return(o*l%3+(o+l)%2)%2==0};default:throw"bad maskPattern:"+a}},s.getErrorCorrectPolynomial=function(a){let o=cr([1],0);for(let l=0;l<a;l+=1)o=o.multiply(cr([1,Ti.gexp(l)],0));return o},s.getLengthInBits=function(a,o){if(1<=o&&o<10)switch(a){case Xe.MODE_NUMBER:return 10;case Xe.MODE_ALPHA_NUM:return 9;case Xe.MODE_8BIT_BYTE:return 8;case Xe.MODE_KANJI:return 8;default:throw"mode:"+a}else if(o<27)switch(a){case Xe.MODE_NUMBER:return 12;case Xe.MODE_ALPHA_NUM:return 11;case Xe.MODE_8BIT_BYTE:return 16;case Xe.MODE_KANJI:return 10;default:throw"mode:"+a}else if(o<41)switch(a){case Xe.MODE_NUMBER:return 14;case Xe.MODE_ALPHA_NUM:return 13;case Xe.MODE_8BIT_BYTE:return 16;case Xe.MODE_KANJI:return 12;default:throw"mode:"+a}else throw"type:"+o},s.getLostPoint=function(a){let o=a.getModuleCount(),l=0;for(let f=0;f<o;f+=1)for(let u=0;u<o;u+=1){let m=0,x=a.isDark(f,u);for(let _=-1;_<=1;_+=1)if(!(f+_<0||o<=f+_))for(let d=-1;d<=1;d+=1)u+d<0||o<=u+d||_==0&&d==0||x==a.isDark(f+_,u+d)&&(m+=1);m>5&&(l+=3+m-5)}for(let f=0;f<o-1;f+=1)for(let u=0;u<o-1;u+=1){let m=0;a.isDark(f,u)&&(m+=1),a.isDark(f+1,u)&&(m+=1),a.isDark(f,u+1)&&(m+=1),a.isDark(f+1,u+1)&&(m+=1),(m==0||m==4)&&(l+=3)}for(let f=0;f<o;f+=1)for(let u=0;u<o-6;u+=1)a.isDark(f,u)&&!a.isDark(f,u+1)&&a.isDark(f,u+2)&&a.isDark(f,u+3)&&a.isDark(f,u+4)&&!a.isDark(f,u+5)&&a.isDark(f,u+6)&&(l+=40);for(let f=0;f<o;f+=1)for(let u=0;u<o-6;u+=1)a.isDark(u,f)&&!a.isDark(u+1,f)&&a.isDark(u+2,f)&&a.isDark(u+3,f)&&a.isDark(u+4,f)&&!a.isDark(u+5,f)&&a.isDark(u+6,f)&&(l+=40);let c=0;for(let f=0;f<o;f+=1)for(let u=0;u<o;u+=1)a.isDark(u,f)&&(c+=1);let h=Math.abs(100*c/o/o-50)/5;return l+=h*10,l},s})(),Ti=(function(){let i=new Array(256),t=new Array(256);for(let n=0;n<8;n+=1)i[n]=1<<n;for(let n=8;n<256;n+=1)i[n]=i[n-4]^i[n-5]^i[n-6]^i[n-8];for(let n=0;n<255;n+=1)t[i[n]]=n;let e={};return e.glog=function(n){if(n<1)throw"glog("+n+")";return t[n]},e.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return i[n]},e})(),cr=function(i,t){if(typeof i.length>"u")throw i.length+"/"+t;let e=(function(){let s=0;for(;s<i.length&&i[s]==0;)s+=1;let r=new Array(i.length-s+t);for(let a=0;a<i.length-s;a+=1)r[a]=i[a+s];return r})(),n={};return n.getAt=function(s){return e[s]},n.getLength=function(){return e.length},n.multiply=function(s){let r=new Array(n.getLength()+s.getLength()-1);for(let a=0;a<n.getLength();a+=1)for(let o=0;o<s.getLength();o+=1)r[a+o]^=Ti.gexp(Ti.glog(n.getAt(a))+Ti.glog(s.getAt(o)));return cr(r,0)},n.mod=function(s){if(n.getLength()-s.getLength()<0)return n;let r=Ti.glog(n.getAt(0))-Ti.glog(s.getAt(0)),a=new Array(n.getLength());for(let o=0;o<n.getLength();o+=1)a[o]=n.getAt(o);for(let o=0;o<s.getLength();o+=1)a[o]^=Ti.gexp(Ti.glog(s.getAt(o))+r);return cr(a,0).mod(s)},n},lu=(function(){let i=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(s,r){let a={};return a.totalCount=s,a.dataCount=r,a},e={},n=function(s,r){switch(r){case lr.L:return i[(s-1)*4+0];case lr.M:return i[(s-1)*4+1];case lr.Q:return i[(s-1)*4+2];case lr.H:return i[(s-1)*4+3];default:return}};return e.getRSBlocks=function(s,r){let a=n(s,r);if(typeof a>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let o=a.length/3,l=[];for(let c=0;c<o;c+=1){let h=a[c*3+0],f=a[c*3+1],u=a[c*3+2];for(let m=0;m<h;m+=1)l.push(t(f,u))}return l},e})(),cu=function(){let i=[],t=0,e={};return e.getBuffer=function(){return i},e.getAt=function(n){let s=Math.floor(n/8);return(i[s]>>>7-n%8&1)==1},e.put=function(n,s){for(let r=0;r<s;r+=1)e.putBit((n>>>s-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(n){let s=Math.floor(t/8);i.length<=s&&i.push(0),n&&(i[s]|=128>>>t%8),t+=1},e},lp=function(i){let t=Xe.MODE_NUMBER,e=i,n={};n.getMode=function(){return t},n.getLength=function(a){return e.length},n.write=function(a){let o=e,l=0;for(;l+2<o.length;)a.put(s(o.substring(l,l+3)),10),l+=3;l<o.length&&(o.length-l==1?a.put(s(o.substring(l,l+1)),4):o.length-l==2&&a.put(s(o.substring(l,l+2)),7))};let s=function(a){let o=0;for(let l=0;l<a.length;l+=1)o=o*10+r(a.charAt(l));return o},r=function(a){if("0"<=a&&a<="9")return a.charCodeAt(0)-48;throw"illegal char :"+a};return n},cp=function(i){let t=Xe.MODE_ALPHA_NUM,e=i,n={};n.getMode=function(){return t},n.getLength=function(r){return e.length},n.write=function(r){let a=e,o=0;for(;o+1<a.length;)r.put(s(a.charAt(o))*45+s(a.charAt(o+1)),11),o+=2;o<a.length&&r.put(s(a.charAt(o)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return n},hp=function(i){let t=Xe.MODE_8BIT_BYTE,e=i,n=gs.stringToBytes(i),s={};return s.getMode=function(){return t},s.getLength=function(r){return n.length},s.write=function(r){for(let a=0;a<n.length;a+=1)r.put(n[a],8)},s},up=function(i){let t=Xe.MODE_KANJI,e=i,n=gs.stringToBytes;(function(a,o){let l=n(a);if(l.length!=2||(l[0]<<8|l[1])!=o)throw"sjis not supported."})("\u53CB",38726);let s=n(i),r={};return r.getMode=function(){return t},r.getLength=function(a){return~~(s.length/2)},r.write=function(a){let o=s,l=0;for(;l+1<o.length;){let c=(255&o[l])<<8|255&o[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),a.put(c,13),l+=2}if(l<o.length)throw"illegal char at "+(l+1)},r},hu=function(){let i=[],t={};return t.writeByte=function(e){i.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,s){n=n||0,s=s||e.length;for(let r=0;r<s;r+=1)t.writeByte(e[r+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return i},t.toString=function(){let e="";e+="[";for(let n=0;n<i.length;n+=1)n>0&&(e+=","),e+=i[n];return e+="]",e},t},fp=function(){let i=0,t=0,e=0,n="",s={},r=function(o){n+=String.fromCharCode(a(o&63))},a=function(o){if(o<0)throw"n:"+o;if(o<26)return 65+o;if(o<52)return 97+(o-26);if(o<62)return 48+(o-52);if(o==62)return 43;if(o==63)return 47;throw"n:"+o};return s.writeByte=function(o){for(i=i<<8|o&255,t+=8,e+=1;t>=6;)r(i>>>t-6),t-=6},s.flush=function(){if(t>0&&(r(i<<6-t),i=0,t=0),e%3!=0){let o=3-e%3;for(let l=0;l<o;l+=1)n+="="}},s.toString=function(){return n},s},dp=function(i){let t=i,e=0,n=0,s=0,r={};r.read=function(){for(;s<8;){if(e>=t.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=t.charAt(e);if(e+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;n=n<<6|a(l.charCodeAt(0)),s+=6}let o=n>>>s-8&255;return s-=8,o};let a=function(o){if(65<=o&&o<=90)return o-65;if(97<=o&&o<=122)return o-97+26;if(48<=o&&o<=57)return o-48+52;if(o==43)return 62;if(o==47)return 63;throw"c:"+o};return r},pp=function(i,t){let e=i,n=t,s=new Array(i*t),r={};r.setPixel=function(c,h,f){s[h*e+c]=f},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(n),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(n),c.writeByte(0);let h=2,f=o(h);c.writeByte(h);let u=0;for(;f.length-u>255;)c.writeByte(255),c.writeBytes(f,u,255),u+=255;c.writeByte(f.length-u),c.writeBytes(f,u,f.length-u),c.writeByte(0),c.writeString(";")};let a=function(c){let h=c,f=0,u=0,m={};return m.write=function(x,_){if(x>>>_)throw"length over";for(;f+_>=8;)h.writeByte(255&(x<<f|u)),_-=8-f,x>>>=8-f,u=0,f=0;u=x<<f|u,f=f+_},m.flush=function(){f>0&&h.writeByte(u)},m},o=function(c){let h=1<<c,f=(1<<c)+1,u=c+1,m=l();for(let y=0;y<h;y+=1)m.add(String.fromCharCode(y));m.add(String.fromCharCode(h)),m.add(String.fromCharCode(f));let x=hu(),_=a(x);_.write(h,u);let d=0,g=String.fromCharCode(s[d]);for(d+=1;d<s.length;){let y=String.fromCharCode(s[d]);d+=1,m.contains(g+y)?g=g+y:(_.write(m.indexOf(g),u),m.size()<4095&&(m.size()==1<<u&&(u+=1),m.add(g+y)),g=y)}return _.write(m.indexOf(g),u),_.write(f,u),_.flush(),x.toByteArray()},l=function(){let c={},h=0,f={};return f.add=function(u){if(f.contains(u))throw"dup key:"+u;c[u]=h,h+=1},f.size=function(){return h},f.indexOf=function(u){return c[u]},f.contains=function(u){return typeof c[u]<"u"},f};return r},mp=function(i,t,e){let n=pp(i,t);for(let o=0;o<t;o+=1)for(let l=0;l<i;l+=1)n.setPixel(l,o,e(l,o));let s=hu();n.write(s);let r=fp(),a=s.toByteArray();for(let o=0;o<a.length;o+=1)r.writeByte(a[o]);return r.flush(),"data:image/gif;base64,"+r},uu=gs,vy=gs.stringToBytes;var xa=class{constructor(t,e,n){Object.assign(this,{code:t,query:e,on:n,off:0,rtt:1e9,tries:0,dead:!1}),this.open(),addEventListener("visibilitychange",()=>{document.hidden||this.poke()}),addEventListener("online",()=>this.poke())}now(){return Date.now()+this.off}poke(){this.dead||(!this.ws||this.ws.readyState>1?(clearTimeout(this.re),this.open()):(this.last=Date.now(),this.sync()))}open(){if(this.ws&&this.ws.readyState<2)return;let t=this.ws=new WebSocket(`${location.protocol==="https:"?"wss":"ws"}://${location.host}/api/r/${this.code}/ws${this.query||""}`);t.onopen=()=>{this.tries=0,this.last=Date.now(),this.rtt=1e9,this.sync(),setTimeout(()=>this.sync(),300),setTimeout(()=>this.sync(),900),this.on({t:"open"}),clearInterval(this.hb),this.hb=setInterval(()=>{Date.now()-this.last>14e3?(t.close(),this.down(t)):t.readyState===1&&t.send("ping"),Math.random()<.2&&this.sync()},4e3)},t.onmessage=e=>{if(this.last=Date.now(),e.data==="pong")return;let n=JSON.parse(e.data);if(n.t==="c"){let s=Date.now()-n.a;s<this.rtt*1.2&&(this.rtt=Math.min(this.rtt,s),this.off=n.T+s/2-Date.now());return}n.T&&this.rtt===1e9&&(this.off=n.T-Date.now()),this.on(n)},t.onclose=()=>this.down(t)}down(t){t!==this.ws||t.isDown||(t.isDown=!0,clearInterval(this.hb),!this.dead&&(this.on({t:"down",n:++this.tries}),this.re=setTimeout(()=>this.open(),Math.min(4e3,300*this.tries))))}sync(){this.send({t:"c",a:Date.now()})}send(t){return this.ws&&this.ws.readyState===1?(this.ws.send(JSON.stringify(t)),!0):!1}},_a={get(i){try{return JSON.parse(localStorage.getItem("uva:"+i))}catch{return null}},set(i,t){try{t==null?localStorage.removeItem("uva:"+i):localStorage.setItem("uva:"+i,JSON.stringify(t))}catch{}}};var xs=[{id:"uvas",name:"Avenida de las Uvas",tag:"Salto del puente, t\xFAnel de luces y uvas gigantes",theme:"city",len:880,off:46,pts:[[90,0,-122],[20,0,-128],[-60,0,-122],[-120,0,-94],[-142,0,-40],[-120,2,8],[-70,6,24],[-20,9,16],[30,9,4],[80,6,-4],[126,2,14],[146,0,62],[116,0,108],[58,0,116],[18,0,86],[4,0,40],[-2,0,0],[-6,0,-38],[18,0,-72],[62,0,-74],[108,0,-62],[156,0,-78],[150,0,-122]],ft:[{t:"gap",at:[3,9,11],len:17},{t:"tunnel",at:[66,0,-74],len:62},{t:"roll",at:[-138,0,-62]},{t:"roll",at:[138,0,86],ph:2},{t:"ramp",at:[-66,0,-121],d:4.6},{t:"ramp",at:[62,0,116],d:-4.6}]},{id:"turron",name:"Puerto del Turr\xF3n",tag:"Subida al pico, salto del barranco y bolas de nieve",theme:"snow",len:860,off:40,pts:[[-70,0,104],[0,0,110],[76,1,104],[130,4,70],[124,8,24],[84,11,-2],[70,13,-40],[106,15,-74],[94,16,-120],[40,16,-132],[-20,10,-128],[-78,7,-112],[-114,5,-72],[-84,3,-34],[-34,2,-28],[-20,2,10],[-58,1,34],[-108,1,24],[-146,0,54],[-120,0,96]],ft:[{t:"gap",at:[8,13,-131],len:18},{t:"roll",at:[-62,2,-30]},{t:"roll",at:[-88,1,28],ph:3},{t:"roll",at:[128,6,46],ph:1},{t:"ramp",at:[70,1,105],d:4.6},{t:"ramp",at:[-96,6,-96],d:-4.6}]},{id:"cava",name:"Muelle del Cava",tag:"Vuelo en botella y gr\xFAas que se balancean",theme:"harbor",len:940,off:44,pts:[[-100,0,90],[-20,0,98],[60,0,92],[126,1,74],[150,3,20],[122,4,-30],[74,4,-46],[42,3,-84],[70,2,-122],[50,2,-150],[0,2,-150],[-60,2,-142],[-112,2,-120],[-138,1,-74],[-104,1,-38],[-56,1,-32],[-42,0,6],[-84,0,30],[-134,0,40],[-142,0,74]],ft:[{t:"cannon",at:[30,2,-152],to:[-84,2,-134]},{t:"pend",at:[144,2,-2]},{t:"pend",at:[-80,1,-33],ph:2},{t:"ramp",at:[58,0,92],d:-4.6},{t:"ramp",at:[66,4,-50],d:4.6}]}],gp=(i,t,e,n,s)=>.5*(2*t+(e-i)*s+(2*i-5*t+4*e-n)*s*s+(3*t-i-3*e+n)*s*s*s);function ec(i,t){let e=i.length,n=[0];for(let o=0;o<e;o++){let l=i[o],c=i[(o+1)%e];n.push(n[o]+Math.hypot(c[0]-l[0],c[2]-l[2]))}let s=n[e],r=[],a=0;for(let o=0;o<t;o++){let l=s*o/t;for(;n[a+1]<l;)a++;let c=i[a],h=i[(a+1)%e],f=(l-n[a])/(n[a+1]-n[a]||1);r.push([c[0]+(h[0]-c[0])*f,c[1]+(h[1]-c[1])*f,c[2]+(h[2]-c[2])*f])}return{out:r,L:s}}var fu=(i,t,e,n)=>{let s=i[(t-1+e)%e],r=i[t],a=i[(t+1)%e],o=(r[0]-s[0])/n,l=(r[2]-s[2])/n,c=(a[0]-r[0])/n,h=(a[2]-r[2])/n;return(o*h-l*c)/n},nc=new Map;function _s(i,t=!1){let e=i+t;if(nc.has(e))return nc.get(e);let n=xs.find(M=>M.id===i)||xs[0],s=[],r=n.pts,a=r.length;for(let M=0;M<a;M++)for(let b=0;b<24;b++){let w=[0,1,2].map(S=>gp(r[(M-1+a)%a][S],r[M][S],r[(M+1)%a][S],r[(M+2)%a][S],b/24));t&&(w[0]=-w[0]),w[1]=Math.max(0,w[1]),s.push(w)}let o=n.len,l=ec(s,o),c=o/l.L;s=l.out.map(M=>[M[0]*c,M[1],M[2]*c]);for(let M=0;M<400;M++){let b=0;for(let w=0;w<o;w++)b=Math.max(b,Math.abs(fu(s,w,o,1)));if(M>12&&b<1/19)break;s=s.map((w,S)=>{let p=s[(S-1+o)%o],v=s[(S+1)%o];return w.map((A,E)=>A*.4+(p[E]+v[E])*.3)}),M%10===9&&(l=ec(s,o),c=o/l.L,s=l.out.map(w=>[w[0]*c,w[1],w[2]*c]))}l=ec(s,o),c=o/l.L,s=l.out.map(M=>[M[0]*c,M[1]+.35,M[2]*c]),s=s.map((M,b)=>s[(b+n.off)%o]);let h=s.map((M,b)=>fu(s,b,o,1));for(let M=0;M<6;M++)h=h.map((b,w)=>(h[(w-1+o)%o]+2*b+h[(w+1)%o])/4);let f=s.map((M,b)=>{let w=s[(b-1+o)%o],S=s[(b+1)%o],p=S[0]-w[0],v=S[2]-w[2],A=Math.hypot(p,v);return[p/A,(S[1]-w[1])/A,v/A]}),u={id:n.id,name:n.name,tag:n.tag,theme:n.theme,mirror:t,L:o,p:s,tan:f,k:h},m=t?-1:1,x=M=>{let b=0,w=1e9;return s.forEach((S,p)=>{let v=(S[0]-M[0]*m)**2+(S[2]-M[2])**2+((S[1]-M[1])*4)**2;v<w&&(w=v,b=p)}),b};u.ramps=[],u.gaps=[],u.obst=[],u.tunnel=null,u.cannon=null;let _=[[o-26,o+16]];for(let M of n.ft){let b=x(M.at);if(M.t==="gap")u.gaps.push({a:b-M.len/2,b:b+M.len/2}),u.ramps.push({s:b-M.len/2,d:0,w:8+4.6,len:9,h:2,big:!0}),_.push([b-34,b+46]);else if(M.t==="ramp")u.ramps.push({s:b,d:M.d*m,w:2.7,len:6,h:1.5}),_.push([b-14,b+30]);else if(M.t==="cannon"){let w=x(M.to);w<b&&(w+=o),u.cannon={a:b,b:w,h:17},u.gaps.push({a:b+24,b:w-5}),_.push([b-14,w+24])}else M.t==="tunnel"?u.tunnel={a:b-M.len/2,b:b+M.len/2}:(u.obst.push({t:M.t,s:b,r:M.t==="roll"?2.5:2.3,ph:M.ph||0,id:u.obst.length}),_.push([b-9,b+9]))}u.inGap=M=>{let b=ae(M,o);return u.gaps.some(w=>ae(b-w.a,o)<w.b-w.a)};let d=M=>_.some(([b,w])=>ae(M-b,o)<w-b),g=M=>{let b=d(M%o)?50:0;for(let w=-6;w<14;w++)b+=Math.abs(h[(M+w+o)%o]);return b},y=(M,b)=>{let w=M,S=1e9;for(let p=Math.round(M);p<b;p++){let v=g(p%o);v<S&&(S=v,w=p)}return w%o};return u.boxes=[],[.1,.32,.55,.78].forEach(M=>{let b=y(o*M,o*(M+.12));[-6,-2,2,6].forEach(w=>u.boxes.push({s:b,d:w}))}),u.pads=[[.03,-4],[.24,4.5],[.46,-4],[.68,4],[.88,0]].map(([M,b])=>({s:y(o*M,o*(M+.07)),d:b*m})),nc.set(e,u),u}var ae=(i,t)=>(i%t+t)%t;function Xt(i,t,e,n={}){let s=ae(t,i.L),r=Math.floor(s),a=s-r,o=(r+1)%i.L,l=i.p[r%i.L],c=i.p[o],h=i.tan[r%i.L],f=i.tan[o],u=h[0]+(f[0]-h[0])*a,m=h[2]+(f[2]-h[2])*a,x=Math.hypot(u,m)||1;return u/=x,m/=x,n.tx=u,n.tz=m,n.ty=h[1]+(f[1]-h[1])*a,n.x=l[0]+(c[0]-l[0])*a-m*e,n.y=l[1]+(c[1]-l[1])*a,n.z=l[2]+(c[2]-l[2])*a+u*e,n}var du=(i,t)=>i.k[Math.floor(ae(t,i.L))%i.L],ic=i=>({s:-5-Math.floor(i/4)*4.2-i%4*.7,d:[-5.4,-1.8,1.8,5.4][i%4]});function pu(i,t,e){for(let n of i.ramps){let s=ae(t-n.s+n.len,i.L);if(s<=n.len&&Math.abs(e-n.d)<n.w)return{r:n,y:n.h*s/n.len}}return null}function ys(i,t,e={}){let n=t/1e3+i.ph;if(i.t==="roll")e.d=Math.sin(n*.95)*7.6,e.y=0,e.a=-e.d/i.r;else{let s=Math.sin(n*1.25)*.95;e.d=Math.sin(s)*11,e.y=11*(1-Math.cos(s))+.2,e.a=s}return e}var mu=27,oe={BOOST:1,SHIELD:2,SPIN:4,DRIFTL:8,DRIFTR:16,FIN:32,OFF:64,ROCKET:128,SLOW:256,TRICK:512},gu=21,ya={},sc=(i,t)=>({s:i,d:t,h:0,v:0,st:0,drift:0,hold:0,charge:0,boost:0,spin:0,slow:0,rocket:0,shield:0,safe:0,y:0,vy:0,air:0,trick:0,fall:0,can:null,lock:!1,was:!1,item:null,roll:0,off:!1,boxT:{},padT:0,bumpT:0,fin:!1,stats:{wall:0,off:0,drift:0,boxes:0,turbo:0,hurt:0,trick:0,fall:0}});function rc(i,t,e,n,s,r=1,a=()=>{},o=1,l=!1){for(let M of["boost","spin","slow","rocket","shield","safe","padT","bumpT"])i[M]>0&&(i[M]=Math.max(0,i[M]-e));let c=du(n,i.s),h=i.rocket>0||i.fin;if(i.spin>0&&(t=0),h&&(t=0,o=1,l=!1),i.fall>0){if(i.fall-=e,i.vy-=gu*1.4*e,i.y+=i.vy*e,i.v*=1-e,i.s+=i.v*e,i.fall<=0){let M=n.gaps.find(b=>ae(i.s-b.a+25,n.L)<b.b-b.a+50)||{b:i.s};i.s+=ae(M.b+5-i.s+n.L/2,n.L)-n.L/2,i.d=0,i.h=0,i.v=9,i.y=4,i.vy=0,i.air=.01,i.fall=0,i.safe=2,a("back")}return}let f=n.cannon;if(f&&!i.can&&i.v>2&&i.y<3&&ae(i.s-f.a,n.L)<3&&(i.can={s:i.s,d:i.d,y:i.y},i.drift=0,i.spin=0,a("cannon")),i.can){let M=f.b-f.a,b=Math.min(1,(i.s-i.can.s)/M),w=S=>1-Math.exp(-e*S);i.v+=(56-i.v)*w(3),i.s+=i.v*e,i.d+=(0-i.d)*w(2.5)+t*e*5,i.d=Math.max(-6,Math.min(6,i.d)),i.h+=(t*.25-i.h)*w(6),i.y=Math.sin(Math.PI*Math.pow(b,.85))*f.h,i.air=1,i.was=l,b>=1&&(i.can=null,i.y=0,i.vy=0,i.air=0,Zi(i,1.1),a("land"));return}let u=l&&!i.was;if(i.was=l,i.y>.5&&i.air&&u&&!i.trick&&!i.spin&&(i.trick=1,i.lock=!0,i.stats.trick++,a("trick")),l||(i.lock=!1),(i.lock||i.air)&&(l=!1),o<0&&i.v>.5&&(l=!0),i.st+=(t-i.st)*Math.min(1,e*15),!i.drift&&l&&o>0&&Math.abs(t)>.15&&i.v>11&&!i.spin&&!i.off&&!i.air&&(i.drift=Math.sign(t),i.charge=0,a("drift")),i.drift){let M=i.charge;i.charge+=e*(.7+.45*Math.abs(t)),i.stats.drift+=e,M<.6&&i.charge>=.6&&a("spark1"),M<1.5&&i.charge>=1.5&&a("spark2"),(!l||o<=0||i.spin||i.air||i.v<9)&&(i.charge>.6&&o>0&&!i.spin&&(Zi(i,i.charge>1.5?1.35:.75),a("mini")),i.drift=0,i.charge=0,o>0&&(i.lock=l)),o>0&&(l=!1)}l&&o>0&&Math.abs(t)>.15&&!i.drift&&(l=i.v>13),i.off=!i.air&&Math.abs(i.d)>8+.4;let m=mu*r;i.rocket>0?m*=1.6:i.boost>0?m*=1.36:(i.off&&(m*=.62),i.drift&&(m*=.97)),i.slow>0&&!i.rocket&&(m*=.62),i.fin&&(m=mu*.62);let x=i.boost>0||i.rocket>0;!x&&!i.fin&&(m*=Math.max(0,o)),i.spin>0?i.v+=(Math.min(3,Math.max(0,i.v))-i.v)*Math.min(1,e*4):l&&!i.rocket?(i.boost=0,i.v=i.v>0?Math.max(0,i.v-40*e):Math.min(0,i.v+40*e)):o<0?i.v=Math.max(-9*Math.min(1,-o*1.2),i.v-15*e):i.v<0?i.v=Math.min(0,i.v+(o>0?34:14)*e):i.v<m?i.v=Math.min(m,i.v+(x?46:17)*e):i.v=Math.max(m,i.v-(i.air?1:o>.05||x?20:11)*e),i.off&&(i.stats.off+=e);let _=i.v*Math.cos(i.h)/Math.max(.35,1-i.d*c)*e;if(h)i.h+=(-i.d*.05-i.h)*Math.min(1,e*5);else{let M=Math.max(-.7,Math.min(1,i.v/12)),b=Math.min(1,Math.abs(i.v)/9),w=i.drift?i.drift*(.8+.78*Math.max(-1,Math.min(1,i.st*i.drift))):i.st*1.45;i.h+=w*M*e*(i.air?.45:1)-c*_*.5,i.h-=i.h*e*b*(i.drift?.15:2.8-2.4*Math.min(1,Math.abs(t)*2.5))}if(i.h=Math.max(-.95,Math.min(.95,i.h)),i.d+=i.v*Math.sin(i.h)*e,Math.abs(i.d)>11.8){let M=Math.sign(i.d);i.d=M*11.8,i.h*M>0&&(!i.bumpT&&i.h*M>.12&&(i.v*=.72,i.stats.wall++,i.bumpT=.6,a("wall")),i.h=-M*.1)}let d=i.s;i.s=Math.max(-32,i.s+_);let g=pu(n,i.s,i.d);if(i.air){i.vy-=gu*e,i.y+=i.vy*e;let M=g?g.y:0;if(i.y<=M&&i.vy<0){if(!g&&n.inGap(i.s)){xu(i,a);return}i.y=M,i.vy=0,i.air=0,i.trick?(Zi(i,1),i.trick=0,a("perfect")):a("land")}}else if(g)i.y=g.y,i.on=g.r;else if(i.on){let M=i.on;i.on=null,_>0&&i.v>(M.big?7:9)&&i.y>M.h*.45?(i.air=1,i.vy=M.big?9.6:3.4+i.v*.17,M.big&&(i.v=Math.max(i.v,25)),i.drift=0,i.charge=0,a("jump")):(i.air=1,i.vy=0)}else if(n.inGap(i.s)){xu(i,a);return}for(let M of n.obst){let b=ae(i.s-M.s+6,n.L)-6;if(Math.abs(b)<M.r+1.1&&(ys(M,s,ya),Math.abs(i.d-ya.d)<M.r+.7&&i.y<ya.y+M.r*2&&ya.y<i.y+2)){let w=hr(i);w&&a(w==="ok"?"smash":"saved")}}if(i.fin||i.y>1.6)return;let y=(M,b)=>ae(M-d+b,n.L)<_+2*b;if(!i.padT){for(let M of n.pads)if(Math.abs(i.d-M.d)<2.7&&y(M.s,1.8)){Zi(i,.95),i.padT=1,i.stats.turbo++,a("pad");break}}n.boxes.forEach((M,b)=>{Math.abs(i.d-M.d)<1.75&&y(M.s,1.3)&&!(i.boxT[b]>s)&&(i.boxT[b]=s+3500,i.stats.boxes++,a("box"),!i.item&&!i.roll&&(i.roll=s+1100))})}function xu(i,t){i.fall=1.25,i.vy=Math.min(0,i.vy),i.air=1,i.drift=0,i.boost=0,i.rocket=0,i.trick=0,i.stats.fall++,t("fall")}var Zi=(i,t)=>{i.boost=Math.max(i.boost,t)},ac=i=>(i.boost>0?oe.BOOST:0)|(i.shield>0?oe.SHIELD:0)|(i.spin>0?oe.SPIN:0)|(i.drift<0?oe.DRIFTL:i.drift>0?oe.DRIFTR:0)|(i.fin?oe.FIN:0)|(i.off?oe.OFF:0)|(i.rocket>0?oe.ROCKET:0)|(i.slow>0?oe.SLOW:0)|(i.trick?oe.TRICK:0);function hr(i){return i.rocket>0||i.safe>0||i.fin||i.can||i.fall>0?null:i.shield>0?(i.shield=0,i.safe=.8,"shield"):(i.spin=1.15,i.safe=2.6,i.boost=0,i.drift=0,i.charge=0,i.stats.hurt++,"ok")}var oc=(i,t)=>t?.985:1+Math.min(.09,Math.max(0,i-8)/900);var va={cava:{verb:"Turbo",kind:"ayuda",hint:"Sales disparado"},uva:{verb:"Disparo",kind:"ataque",hint:"Va solo a por quien tengas delante"},turron:{verb:"Trampa",kind:"trampa",hint:"Deja turr\xF3n pegajoso detr\xE1s de ti"},confeti:{verb:"Cegar",kind:"ataque",hint:"Tapa la pantalla a los de delante"},burbuja:{verb:"Escudo",kind:"ayuda",hint:"Para el pr\xF3ximo golpe"},campana:{verb:"Frenar",kind:"ataque",hint:"Los de delante van a paso de caracol"},cohete:{verb:"Cohete",kind:"ayuda",hint:"Conduce solo y a toda velocidad"}},xp={cava:i=>2+2*i,uva:i=>i<.02?0:2.6,turron:i=>3.2*(1-i)+.2,confeti:i=>i<.02?0:1.6*(1-Math.abs(i-.5)),burbuja:i=>2.4*(1-i)+.4,campana:i=>i>.6?.9:0,cohete:i=>i>.7?2.6*i:0};function lc(i,t=Math.random){let e=Object.entries(xp).map(([s,r])=>[s,r(i)]),n=t()*e.reduce((s,r)=>s+r[1],0);for(let[s,r]of e)if(n-=r,n<=0&&r)return s;return"cava"}var ur=class{constructor(t,e,{now:n,startAt:s,send:r}){this.T=t.T,this.goal=t.goal,this.now=n,this.startAt=s,this.send=r,this.b=e.map(({id:a,slot:o},l)=>{let c=ic(o),h=.86+.115*(l*.618%1);return{id:a,k:sc(c.s,c.d),skill:h,line:(Math.random()-.5)*7,lineT:0,useAt:0,best:0,lapAt:s,lap:0,traps:new Map}})}fx(t){for(let e of this.b)t.f==="trap"?e.traps.set(t.id,t):t.f==="trapgone"?e.traps.delete(t.id):t.f==="uva"&&t.to===e.id?e.inc={by:t.by,at:t.hit}:t.f==="campana"&&t.to.includes(e.id)&&!e.k.rocket?e.k.shield?e.k.shield=0:e.k.slow=2.2:t.f==="confeti"&&t.to.includes(e.id)&&(e.blind=this.now()+2500)}step(t,e,n){let s=this.now();if(s<this.startAt)return;let r=this.T;for(let a of this.b){let o=a.k;if((a.lineT-=t)<0){a.lineT=1.5+Math.random()*2.5,a.line=(Math.random()-.5)*9;let g=r.boxes.filter(y=>{let M=ae(y.s-o.s,r.L);return M>5&&M<70});g.length&&!o.item&&(a.line=g[Math.random()*g.length|0].d)}let l=0;for(let g=4;g<16;g+=4)l+=r.k[Math.floor(ae(o.s+g,r.L))]/3;let c=a.line+l*45;c=Math.max(-5.6,Math.min(5.6,c));for(let g of a.traps.values())ae(g.s-o.s,r.L)<18&&Math.abs(g.d-o.d)<2.2&&a.skill>.9&&(c=g.d>0?g.d-4.5:g.d+4.5);for(let g of r.obst){let y=ae(g.s-o.s,r.L);if(y>1&&y<34){let M=ys(g,s+y/Math.max(9,o.v)*1e3).d;Math.abs(M-o.d)<4.6&&a.skill>.88&&(c=M>0?M-6:M+6)}}let f=(Math.max(-.5,Math.min(.5,(c-o.d)*.13))-o.h)*3.2+l*9;a.blind>s&&(f+=Math.sin(s/160)*.7);let u=e.get(a.id)||1,m=e.size||1;o.v>18&&!o.air&&Math.abs(l)>.024&&Math.abs(f)>.3&&a.skill>.9&&!o.off&&(a.dr=Math.max(a.dr||0,s+260));let x=o.air&&o.y>1.2&&!o.trick&&(a.tk??=Math.random()<.6);if(o.air||(a.tk=void 0),rc(o,Math.max(-1,Math.min(1,f)),t,r,s,a.skill*oc(n-o.s,u===1),void 0,1,o.air?!!x:a.dr>s&&(o.drift!==0||Math.abs(f)>.25)),o.roll&&s>o.roll&&(o.roll=0,o.item=lc(m>1?(u-1)/(m-1):0),a.useAt=s+900+Math.random()*3500),o.item&&s>a.useAt&&!o.fin&&(_u(o,o.item),this.send(a.id,{t:"use",i:o.item}),o.item=null),a.inc&&s>=a.inc.at){let g=hr(o);this.send(a.id,{t:"hit",by:a.inc.by,ok:g==="ok"}),a.inc=null}let _=yu(o,a.traps,a.id,s,r);_&&(a.traps.delete(_.id),this.send(a.id,{t:"trap",id:_.id,ok:hr(o)==="ok"}));let d=Math.floor(o.s/r.L);if(d>a.lap){let g=s-a.lapAt;(!a.best||g<a.best)&&(a.best=g),a.lapAt=s,a.lap=d}!o.fin&&o.s>=this.goal&&(o.fin=!0,this.send(a.id,{t:"fin",ms:s-this.startAt,best:a.best,st:o.stats}))}}pack(){let t=this.now();return this.b.map(({id:e,k:n})=>[e,+n.s.toFixed(2),+n.d.toFixed(2),+n.h.toFixed(2),+n.v.toFixed(1),ac(n),t,+n.y.toFixed(1)])}};function _u(i,t){t==="cava"?(Zi(i,1.5),i.stats.turbo++):t==="burbuja"?i.shield=9:t==="cohete"&&(i.rocket=3.2,i.spin=0,i.slow=0)}function yu(i,t,e,n,s){if(i.y>.9||i.fall>0)return null;for(let r of t.values()){if(r.by===e&&n-r.at<1800)continue;if(ae(i.s-r.s+1.5,s.L)<3&&Math.abs(i.d-r.d)<1.7)return r}return null}var sf=0,Vc=1,rf=2;var qr=1,Oo=2,Qs=3,zi=0,ke=1,Pe=2,rs=0,tr=1,$r=2,Wc=3,Xc=4,af=5;var as=100,of=101,lf=102,cf=103,hf=104,uf=200,ff=201,df=202,pf=203,qc=204,$c=205,mf=206,gf=207,xf=208,_f=209,yf=210,vf=211,Mf=212,bf=213,Sf=214,no=0,io=1,so=2,ks=3,ro=4,ao=5,oo=6,lo=7,Bo=0,wf=1,Ef=2,ti=0,Yc=1,Zc=2,Jc=3,Kc=4,jc=5,Qc=6,th=7;var eh=300,yi=301,ki=302,Yr=303,Zr=304,Un=1e3,qn=1001,co=1002,ve=1003,zo=1004;var nh=1005;var Qe=1006,Tf=1007;var os=1008;var on=1009,ih=1010,sh=1011,er=1012,ko=1013,On=1014,nn=1015,Bn=1016,Ho=1017,Go=1018,ls=1020,rh=35902,ah=35899,oh=1021,lh=1022,zn=1023,Yn=1026,ei=1027,Vo=1028,Wo=1029,Hi=1030,Xo=1031;var qo=1033,Jr=33776,Kr=33777,jr=33778,Qr=33779,$o=35840,Yo=35841,Zo=35842,Jo=35843,Ko=36196,jo=37492,Qo=37496,tl=37488,el=37489,ta=37490,nl=37491,il=37808,sl=37809,rl=37810,al=37811,ol=37812,ll=37813,cl=37814,hl=37815,ul=37816,fl=37817,dl=37818,pl=37819,ml=37820,gl=37821,xl=36492,_l=36494,yl=36495,vl=36283,Ml=36284,ea=36285,bl=36286;var br=2300,ho=2301,to=2302,Uc=2303,Fc=2400,Oc=2401,Bc=2402;var Af=3200;var na=0,Rf=1,vi="",Fe="srgb",Sr="srgb-linear",wr="linear",Qt="srgb";var eo=7680;var Cf=519,If=512,Pf=513,Lf=514,ch=515,Df=516,Nf=517,hh=518,uh=519,fh=35044,ia=35048;var dh="300 es",bn=2e3,Hs=2001;function _p(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var yp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(yp.Float16Array=Float16Array);function vp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Uf(){let i=Er("canvas");return i.style.display="block",i}var vu={},Gs=null;function Tr(...i){let t="THREE."+i.shift();Gs?Gs("log",t,...i):console.log(t,...i)}function Ff(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Pt(...i){i=Ff(i);let t="THREE."+i.shift();if(Gs)Gs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function It(...i){i=Ff(i);let t="THREE."+i.shift();if(Gs)Gs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function $n(...i){let t=i.join(" ");t in vu||(vu[t]=!0,Pt(...i))}function Of(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Bf={[no]:no,[so]:oo,[ro]:ro,[ks]:ao,[io]:io,[oo]:so,[lo]:lo,[ao]:ks},Zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var cc=Math.PI/180,uo=180/Math.PI;function cs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]).toLowerCase()}function qt(i,t,e){return Math.max(t,Math.min(e,i))}function Mp(i,t){return(i%t+t)%t}function hc(i,t,e){return(1-e)*i+e*t}function Sl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function wl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=wl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function kf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=wl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var _h=class _h{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_h.prototype.isVector2=!0;var Et=_h,un=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],m=r[a+1],x=r[a+2],_=r[a+3];if(f!==_||l!==u||c!==m||h!==x){let d=l*u+c*m+h*x+f*_;d<0&&(u=-u,m=-m,x=-x,_=-_,d=-d);let g=1-o;if(d<.9995){let y=Math.acos(d),M=Math.sin(y);g=Math.sin(g*y)/M,o=Math.sin(o*y)/M,l=l*g+u*o,c=c*g+m*o,h=h*g+x*o,f=f*g+_*o}else{l=l*g+u*o,c=c*g+m*o,h=h*g+x*o,f=f*g+_*o;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],m=r[a+2],x=r[a+3];return t[e]=o*x+h*f+l*m-c*u,t[e+1]=l*x+h*u+c*f-o*m,t[e+2]=c*x+h*m+o*u-l*f,t[e+3]=h*x-o*f-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),m=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*m*x,this._y=c*m*f-u*h*x,this._z=c*h*x+u*m*f,this._w=c*h*f-u*m*x;break;case"YXZ":this._x=u*h*f+c*m*x,this._y=c*m*f-u*h*x,this._z=c*h*x-u*m*f,this._w=c*h*f+u*m*x;break;case"ZXY":this._x=u*h*f-c*m*x,this._y=c*m*f+u*h*x,this._z=c*h*x+u*m*f,this._w=c*h*f-u*m*x;break;case"ZYX":this._x=u*h*f-c*m*x,this._y=c*m*f+u*h*x,this._z=c*h*x-u*m*f,this._w=c*h*f+u*m*x;break;case"YZX":this._x=u*h*f+c*m*x,this._y=c*m*f+u*h*x,this._z=c*h*x-u*m*f,this._w=c*h*f-u*m*x;break;case"XZY":this._x=u*h*f-c*m*x,this._y=c*m*f-u*h*x,this._z=c*h*x+u*m*f,this._w=c*h*f+u*m*x;break;default:Pt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>f){let m=2*Math.sqrt(1+n-o-f);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>f){let m=2*Math.sqrt(1+o-n-f);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+f-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},yh=class yh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return uc.copy(this).projectOnVector(t),this.sub(uc)}reflect(t){return this.sub(uc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};yh.prototype.isVector3=!0;var B=yh,uc=new B,Mu=new un,vh=class vh{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],m=n[5],x=n[8],_=s[0],d=s[3],g=s[6],y=s[1],M=s[4],b=s[7],w=s[2],S=s[5],p=s[8];return r[0]=a*_+o*y+l*w,r[3]=a*d+o*M+l*S,r[6]=a*g+o*b+l*p,r[1]=c*_+h*y+f*w,r[4]=c*d+h*M+f*S,r[7]=c*g+h*b+f*p,r[2]=u*_+m*y+x*w,r[5]=u*d+m*M+x*S,r[8]=u*g+m*b+x*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,m=c*r-a*l,x=e*f+n*u+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=f*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=m*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return $n("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fc.makeScale(t,e)),this}rotate(t){return $n("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fc.makeRotation(-t)),this}translate(t,e){return $n("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};vh.prototype.isMatrix3=!0;var Ot=vh,fc=new Ot,bu=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Su=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bp(){let i={enabled:!0,workingColorSpace:Sr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Qt&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Qt&&(s.r=zs(s.r),s.g=zs(s.g),s.b=zs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vi?wr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Sr]:{primaries:t,whitePoint:n,transfer:wr,toXYZ:bu,fromXYZ:Su,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:n,transfer:Qt,toXYZ:bu,fromXYZ:Su,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),i}var Zt=bp();function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ms,fo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ms===void 0&&(Ms=Er("canvas")),Ms.width=t.width,Ms.height=t.height;let s=Ms.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ms}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Er("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=mi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(mi(e[n]/255)*255):e[n]=mi(e[n]);return{data:e,width:t.width,height:t.height}}else return Pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Sp=0,Vs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=cs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(dc(s[a].image)):r.push(dc(s[a]))}else r=dc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function dc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Pt("Texture: Unable to serialize Texture."),{})}var wp=0,pc=new B,tn=class i extends Zn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=qn,s=qn,r=Qe,a=os,o=zn,l=on,c=i.DEFAULT_ANISOTROPY,h=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=cs(),this.name="",this.source=new Vs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pc).x}get height(){return this.source.getSize(pc).y}get depth(){return this.source.getSize(pc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Pt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Pt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Un:t.x=t.x-Math.floor(t.x);break;case qn:t.x=t.x<0?0:1;break;case co:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Un:t.y=t.y-Math.floor(t.y);break;case qn:t.y=t.y<0?0:1;break;case co:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=eh;tn.DEFAULT_ANISOTROPY=1;var Mh=class Mh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=qt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],m=l[5],x=l[9],_=l[2],d=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(x-d)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(x+d)<.1&&Math.abs(c+m+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,b=(m+1)/2,w=(g+1)/2,S=(h+u)/4,p=(f+_)/4,v=(x+d)/4;return M>b&&M>w?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=p/n):b>w?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=S/s,r=v/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=p/r,s=v/r),this.set(n,s,r,e),this}let y=Math.sqrt((d-x)*(d-x)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(d-x)/y,this.y=(f-_)/y,this.z=(u-h)/y,this.w=Math.acos((c+m+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Mh.prototype.isVector4=!0;var le=Mh,po=class extends Zn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new tn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends po{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ar=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ve,this.minFilter=ve,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var mo=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ve,this.minFilter=ve,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Fo=class Fo{constructor(t,e,n,s,r,a,o,l,c,h,f,u,m,x,_,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,m,x,_,d)}set(t,e,n,s,r,a,o,l,c,h,f,u,m,x,_,d){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=m,g[7]=x,g[11]=_,g[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Fo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/bs.setFromMatrixColumn(t,0).length(),r=1/bs.setFromMatrixColumn(t,1).length(),a=1/bs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,m=a*f,x=o*h,_=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=m+x*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=x+m*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,m=l*f,x=c*h,_=c*f;e[0]=u+_*o,e[4]=x*o-m,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=m*o-x,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,m=l*f,x=c*h,_=c*f;e[0]=u-_*o,e[4]=-a*f,e[8]=x+m*o,e[1]=m+x*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,m=a*f,x=o*h,_=o*f;e[0]=l*h,e[4]=x*c-m,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=m*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,m=a*c,x=o*l,_=o*c;e[0]=l*h,e[4]=_-u*f,e[8]=x*f+m,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*f+x,e[10]=u-_*f}else if(t.order==="XZY"){let u=a*l,m=a*c,x=o*l,_=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=a*h,e[9]=m*f-x,e[2]=x*f-m,e[6]=o*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ep,t,Tp)}lookAt(t,e,n){let s=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),Ai.crossVectors(n,cn),Ai.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),Ai.crossVectors(n,cn)),Ai.normalize(),Ma.crossVectors(cn,Ai),s[0]=Ai.x,s[4]=Ma.x,s[8]=cn.x,s[1]=Ai.y,s[5]=Ma.y,s[9]=cn.y,s[2]=Ai.z,s[6]=Ma.z,s[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],m=n[13],x=n[2],_=n[6],d=n[10],g=n[14],y=n[3],M=n[7],b=n[11],w=n[15],S=s[0],p=s[4],v=s[8],A=s[12],E=s[1],C=s[5],P=s[9],L=s[13],O=s[2],G=s[6],N=s[10],D=s[14],z=s[3],H=s[7],q=s[11],nt=s[15];return r[0]=a*S+o*E+l*O+c*z,r[4]=a*p+o*C+l*G+c*H,r[8]=a*v+o*P+l*N+c*q,r[12]=a*A+o*L+l*D+c*nt,r[1]=h*S+f*E+u*O+m*z,r[5]=h*p+f*C+u*G+m*H,r[9]=h*v+f*P+u*N+m*q,r[13]=h*A+f*L+u*D+m*nt,r[2]=x*S+_*E+d*O+g*z,r[6]=x*p+_*C+d*G+g*H,r[10]=x*v+_*P+d*N+g*q,r[14]=x*A+_*L+d*D+g*nt,r[3]=y*S+M*E+b*O+w*z,r[7]=y*p+M*C+b*G+w*H,r[11]=y*v+M*P+b*N+w*q,r[15]=y*A+M*L+b*D+w*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],m=t[14],x=t[3],_=t[7],d=t[11],g=t[15],y=l*m-c*u,M=o*m-c*f,b=o*u-l*f,w=a*m-c*h,S=a*u-l*h,p=a*f-o*h;return e*(_*y-d*M+g*b)-n*(x*y-d*w+g*S)+s*(x*M-_*w+g*p)-r*(x*b-_*S+d*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],m=t[11],x=t[12],_=t[13],d=t[14],g=t[15],y=e*o-n*a,M=e*l-s*a,b=e*c-r*a,w=n*l-s*o,S=n*c-r*o,p=s*c-r*l,v=h*_-f*x,A=h*d-u*x,E=h*g-m*x,C=f*d-u*_,P=f*g-m*_,L=u*g-m*d,O=y*L-M*P+b*C+w*E-S*A+p*v;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/O;return t[0]=(o*L-l*P+c*C)*G,t[1]=(s*P-n*L-r*C)*G,t[2]=(_*p-d*S+g*w)*G,t[3]=(u*S-f*p-m*w)*G,t[4]=(l*E-a*L-c*A)*G,t[5]=(e*L-s*E+r*A)*G,t[6]=(d*b-x*p-g*M)*G,t[7]=(h*p-u*b+m*M)*G,t[8]=(a*P-o*E+c*v)*G,t[9]=(n*E-e*P-r*v)*G,t[10]=(x*S-_*b+g*y)*G,t[11]=(f*b-h*S-m*y)*G,t[12]=(o*A-a*C-l*v)*G,t[13]=(e*C-n*A+s*v)*G,t[14]=(_*M-x*w-d*y)*G,t[15]=(h*w-f*M+u*y)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,m=r*h,x=r*f,_=a*h,d=a*f,g=o*f,y=l*c,M=l*h,b=l*f,w=n.x,S=n.y,p=n.z;return s[0]=(1-(_+g))*w,s[1]=(m+b)*w,s[2]=(x-M)*w,s[3]=0,s[4]=(m-b)*S,s[5]=(1-(u+g))*S,s[6]=(d+y)*S,s[7]=0,s[8]=(x+M)*p,s[9]=(d-y)*p,s[10]=(1-(u+_))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=bs.set(s[0],s[1],s[2]).length(),o=bs.set(s[4],s[5],s[6]).length(),l=bs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),In.copy(this);let c=1/a,h=1/o,f=1/l;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=f,In.elements[9]*=f,In.elements[10]*=f,e.setFromRotationMatrix(In),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=bn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),m=(n+s)/(n-s),x,_;if(l)x=r/(a-r),_=a*r/(a-r);else if(o===bn)x=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Hs)x=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=bn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),m=-(n+s)/(n-s),x,_;if(l)x=1/(a-r),_=a/(a-r);else if(o===bn)x=-2/(a-r),_=-(a+r)/(a-r);else if(o===Hs)x=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Fo.prototype.isMatrix4=!0;var Jt=Fo,bs=new B,In=new Jt,Ep=new B(0,0,0),Tp=new B(1,1,1),Ai=new B,Ma=new B,cn=new B,wu=new Jt,Eu=new un,Fn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Eu.setFromEuler(this),this.setFromQuaternion(Eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var Rr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ap=0,Tu=new B,Ss=new un,hi=new Jt,ba=new B,fr=new B,Rp=new B,Cp=new un,Au=new B(1,0,0),Ru=new B(0,1,0),Cu=new B(0,0,1),Iu={type:"added"},Ip={type:"removed"},ws={type:"childadded",child:null},mc={type:"childremoved",child:null},gc=!0,xc=!0,Re=class i extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new Fn,n=new un,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Ot}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=gc,this.matrixWorldAutoUpdate=xc,this.matrixWorldNeedsUpdate=!1,this.layers=new Rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.premultiply(Ss),this}rotateX(t){return this.rotateOnAxis(Au,t)}rotateY(t){return this.rotateOnAxis(Ru,t)}rotateZ(t){return this.rotateOnAxis(Cu,t)}translateOnAxis(t,e){return Tu.copy(t).applyQuaternion(this.quaternion),this.position.add(Tu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Au,t)}translateY(t){return this.translateOnAxis(Ru,t)}translateZ(t){return this.translateOnAxis(Cu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ba.copy(t):ba.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(fr,ba,this.up):hi.lookAt(ba,fr,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),Ss.setFromRotationMatrix(hi),this.quaternion.premultiply(Ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(It("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Iu),ws.child=t,this.dispatchEvent(ws),ws.child=null):It("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ip),mc.child=t,this.dispatchEvent(mc),mc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Iu),ws.child=t,this.dispatchEvent(ws),ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,t,Rp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,Cp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),m=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){$n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){$n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xc=t}};Re.DEFAULT_UP=new B(0,1,0);var je=class extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pp={type:"move"},Ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let d=e.getJointPose(_,n),g=this._getHandJoint(c,_);d!==null&&(g.matrix.fromArray(d.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=d.radius),g.visible=d!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,x=.005;c.inputState.pinching&&u>m+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new je;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pn={h:0,s:0,l:0},Ji={h:0,s:0,l:0};function _c(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ct=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Zt.workingColorSpace){if(t=Mp(t,1),e=qt(e,0,1),n=qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=_c(a,r,t+1/3),this.g=_c(a,r,t),this.b=_c(a,r,t-1/3)}return Zt.colorSpaceToWorking(this,s),this}setStyle(t,e=Fe){function n(r){r!==void 0&&parseFloat(r)<1&&Pt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Pt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Pt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){let n=Hf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Pt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=zs(t.r),this.g=zs(t.g),this.b=zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return Zt.workingToColorSpace($e.copy(this),t),Math.round(qt($e.r*255,0,255))*65536+Math.round(qt($e.g*255,0,255))*256+Math.round(qt($e.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.workingToColorSpace($e.copy(this),e);let n=$e.r,s=$e.g,r=$e.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.workingToColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=Fe){Zt.workingToColorSpace($e.copy(this),t);let e=$e.r,n=$e.g,s=$e.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pn),this.setHSL(Pn.h+t,Pn.s+e,Pn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pn),t.getHSL(Ji),Pn.s===0&&(Pn.h=Ji.h),Ji.s===0&&(Ji.h=Pn.h);let n=hc(Pn.h,Ji.h,e),s=hc(Pn.s,Ji.s,e),r=hc(Pn.l,Ji.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new Ct;Ct.NAMES=Hf;var Cr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ct(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ir=class extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ln=new B,ui=new B,yc=new B,fi=new B,Es=new B,Ts=new B,Pu=new B,vc=new B,Mc=new B,bc=new B,Sc=new le,wc=new le,Ec=new le,Xs=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ln.subVectors(t,e),s.cross(Ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ln.subVectors(s,e),ui.subVectors(n,e),yc.subVectors(t,e);let a=Ln.dot(Ln),o=Ln.dot(ui),l=Ln.dot(yc),c=ui.dot(ui),h=ui.dot(yc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(c*l-o*h)*u,x=(a*h-o*l)*u;return r.set(1-m-x,x,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fi.x),l.addScaledVector(a,fi.y),l.addScaledVector(o,fi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Sc.setScalar(0),wc.setScalar(0),Ec.setScalar(0),Sc.fromBufferAttribute(t,e),wc.fromBufferAttribute(t,n),Ec.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Sc,r.x),a.addScaledVector(wc,r.y),a.addScaledVector(Ec,r.z),a}static isFrontFacing(t,e,n,s){return Ln.subVectors(n,e),ui.subVectors(t,e),Ln.cross(ui).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Ln.cross(ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Es.subVectors(s,n),Ts.subVectors(r,n),vc.subVectors(t,n);let l=Es.dot(vc),c=Ts.dot(vc);if(l<=0&&c<=0)return e.copy(n);Mc.subVectors(t,s);let h=Es.dot(Mc),f=Ts.dot(Mc);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Es,a);bc.subVectors(t,r);let m=Es.dot(bc),x=Ts.dot(bc);if(x>=0&&m<=x)return e.copy(r);let _=m*c-l*x;if(_<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(Ts,o);let d=h*x-m*f;if(d<=0&&f-h>=0&&m-x>=0)return Pu.subVectors(r,s),o=(f-h)/(f-h+(m-x)),e.copy(s).addScaledVector(Pu,o);let g=1/(d+_+u);return a=_*g,o=u*g,e.copy(n).addScaledVector(Es,a).addScaledVector(Ts,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Jn=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Dn):Dn.fromBufferAttribute(r,a),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sa.copy(n.boundingBox)),Sa.applyMatrix4(t.matrixWorld),this.union(Sa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(dr),wa.subVectors(this.max,dr),As.subVectors(t.a,dr),Rs.subVectors(t.b,dr),Cs.subVectors(t.c,dr),!Tc(Lp,As,Rs,Cs,wa)))return!1;Ri.subVectors(Rs,As),Ci.subVectors(Cs,Rs),Ki.subVectors(As,Cs);let e=[0,-Ri.z,Ri.y,0,-Ci.z,Ci.y,0,-Ki.z,Ki.y,Ri.z,0,-Ri.x,Ci.z,0,-Ci.x,Ki.z,0,-Ki.x,-Ri.y,Ri.x,0,-Ci.y,Ci.x,0,-Ki.y,Ki.x,0];return Tc(e,As,Rs,Cs,wa)?(Ea.crossVectors(Ri,Ci),e=[Ea.x,Ea.y,Ea.z],Tc(e,As,Rs,Cs,wa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},di=[new B,new B,new B,new B,new B,new B,new B,new B],Dn=new B,Sa=new Jn,As=new B,Rs=new B,Cs=new B,Ri=new B,Ci=new B,Ki=new B,dr=new B,wa=new B,Ea=new B,ji=new B,Lp=[1,0,0,0,1,0,0,0,1];function Tc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ji.fromArray(i,r);let o=s.x*Math.abs(ji.x)+s.y*Math.abs(ji.y)+s.z*Math.abs(ji.z),l=t.dot(ji),c=e.dot(ji),h=n.dot(ji);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ae=new B,Ta=new Et,Dp=0,ye=class extends Zn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fh,this.updateRanges=[],this.gpuType=nn,this.version=0,this._normalizationScale=t!==void 0?wl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ta.fromBufferAttribute(this,e),Ta.applyMatrix3(t),this.setXY(e,Ta.x,Ta.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):zf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):kf(t,this.array)}};var qs=class extends ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var $s=class extends ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ft=class extends ye{constructor(t,e,n){super(new Float32Array(t),e,n)}},Np=new Jn,pr=new B,Ac=new B,Kn=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Np.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pr.subVectors(t,this.center);let e=pr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(pr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ac.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pr.copy(t.center).add(Ac)),this.expandByPoint(pr.copy(t.center).sub(Ac))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Up=0,Mn=new Jt,Rc=new Re,Is=new B,hn=new Jn,mr=new Jn,Wn=new B,Aa=new B,Ra=new B,ne=class i extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_p(t)?$s:qs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ot().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Mn.makeRotationFromQuaternion(t),this.applyMatrix4(Mn),this}rotateX(t){return Mn.makeRotationX(t),this.applyMatrix4(Mn),this}rotateY(t){return Mn.makeRotationY(t),this.applyMatrix4(Mn),this}rotateZ(t){return Mn.makeRotationZ(t),this.applyMatrix4(Mn),this}translate(t,e,n){return Mn.makeTranslation(t,e,n),this.applyMatrix4(Mn),this}scale(t,e,n){return Mn.makeScale(t,e,n),this.applyMatrix4(Mn),this}lookAt(t){return Rc.lookAt(t),Rc.updateMatrix(),this.applyMatrix4(Rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ft(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){It("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Aa.addVectors(this.boundingBox.min,hn.min),Ra.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Aa),this.boundingBox.expandByPoint(Ra)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&It('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){It("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];mr.setFromBufferAttribute(o),this.morphTargetsRelative?(Aa.addVectors(hn.min,mr.min),Ra.addVectors(hn.max,mr.max),hn.expandByPoint(Aa),hn.expandByPoint(Ra)):(hn.expandByPoint(mr.min),hn.expandByPoint(mr.max))}hn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Wn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Wn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Wn.fromBufferAttribute(o,c),l&&(Is.fromBufferAttribute(t,c),Wn.add(Is)),s=Math.max(s,n.distanceToSquared(Wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&It('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){It("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ye(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)o[A]=new B,l[A]=new B;let h=new B,f=new B,u=new B,m=new Et,x=new Et,_=new Et,d=new B,g=new B;function y(A,E,C){c[A]=c[E]=c[C]=1,h.fromBufferAttribute(n,A),f.fromBufferAttribute(n,E),u.fromBufferAttribute(n,C),m.fromBufferAttribute(r,A),x.fromBufferAttribute(r,E),_.fromBufferAttribute(r,C),f.sub(h),u.sub(h),x.sub(m),_.sub(m);let P=1/(x.x*_.y-_.x*x.y);isFinite(P)&&(d.copy(f).multiplyScalar(_.y).addScaledVector(u,-x.y).multiplyScalar(P),g.copy(u).multiplyScalar(x.x).addScaledVector(f,-_.x).multiplyScalar(P),o[A].add(d),o[E].add(d),o[C].add(d),l[A].add(g),l[E].add(g),l[C].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,E=M.length;A<E;++A){let C=M[A],P=C.start,L=C.count;for(let O=P,G=Math.min(t.count,P+L);O<G;O+=3)y(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let b=new B,w=new B,S=new B,p=new B;function v(A){S.fromBufferAttribute(s,A),p.copy(S);let E=o[A];b.copy(E),b.sub(S.multiplyScalar(S.dot(E))).normalize(),b.lengthSq()===0&&(Math.abs(p.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(p,b).normalize()),w.crossVectors(p,E);let P=w.dot(l[A])<0?-1:1;a.setXYZW(A,b.x,b.y,b.z,P)}for(let A=0,E=n.count;A<E;++A)c[A]&&v(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,f=new B;if(t)for(let u=0,m=t.count;u<m;u+=3){let x=t.getX(u+0),_=t.getX(u+1),d=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,d),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,d),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Wn.fromBufferAttribute(t,e),Wn.normalize(),t.setXYZ(e,Wn.x,Wn.y,Wn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),m=0,x=0;for(let _=0,d=l.length;_<d;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*h;for(let g=0;g<h;g++)u[x++]=c[m++]}return new ye(u,h,f)}if(this.index===null)return Pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],m=t(u,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let m=c[f];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=fh,this.updateRanges=[],this.version=0,this.uuid=cs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Lu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Lu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Lu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=cs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Je=new B,Ys=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?wl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Tr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ye(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Tr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):zf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):kf(t,this.data.array)}},Cc=new B,Fp=new B,Op=new Ot,Nn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Cc.subVectors(n,e).cross(Fp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Cc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Op.getNormalMatrix(t),s=this.coplanarPoint(Cc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Bp=0,Sn=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=cs(),this.name="",this.type="Material",this.blending=tr,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qc,this.blendDst=$c,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=eo,this.stencilZFail=eo,this.stencilZPass=eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Pt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Pt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ct().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Nn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Et().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Pi=class extends Sn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ps,gr=new B,Ls=new B,Ds=new B,Ns=new Et,xr=new Et,Gf=new Jt,Ca=new B,_r=new B,Ia=new B,Du=new Et,Ic=new Et,Nu=new Et,es=class extends Re{constructor(t=new Pi){if(super(),this.isSprite=!0,this.type="Sprite",Ps===void 0){Ps=new ne;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Pr(e,5);Ps.setIndex([0,1,2,0,2,3]),Ps.setAttribute("position",new Ys(n,3,0,!1)),Ps.setAttribute("uv",new Ys(n,2,3,!1))}this.geometry=Ps,this.material=t,this.center=new Et(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&It('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ls.setFromMatrixScale(this.matrixWorld),Gf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ds.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ls.multiplyScalar(-Ds.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Pa(Ca.set(-.5,-.5,0),Ds,a,Ls,s,r),Pa(_r.set(.5,-.5,0),Ds,a,Ls,s,r),Pa(Ia.set(.5,.5,0),Ds,a,Ls,s,r),Du.set(0,0),Ic.set(1,0),Nu.set(1,1);let o=t.ray.intersectTriangle(Ca,_r,Ia,!1,gr);if(o===null&&(Pa(_r.set(-.5,.5,0),Ds,a,Ls,s,r),Ic.set(0,1),o=t.ray.intersectTriangle(Ca,Ia,_r,!1,gr),o===null))return;let l=t.ray.origin.distanceTo(gr);l<t.near||l>t.far||e.push({distance:l,point:gr.clone(),uv:Xs.getInterpolation(gr,Ca,_r,Ia,Du,Ic,Nu,new Et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Pa(i,t,e,n,s,r){Ns.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(xr.x=r*Ns.x-s*Ns.y,xr.y=s*Ns.x+r*Ns.y):xr.copy(Ns),i.copy(t),i.x+=xr.x,i.y+=xr.y,i.applyMatrix4(Gf)}var pi=new B,Pc=new B,La=new B,Da=new B,Zs=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pi.copy(this.origin).addScaledVector(this.direction,e),pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Pc.copy(t).add(e).multiplyScalar(.5),La.copy(e).sub(t).normalize(),Da.copy(this.origin).sub(Pc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(La),o=Da.dot(this.direction),l=-Da.dot(La),c=Da.lengthSq(),h=Math.abs(1-a*a),f,u,m,x;if(h>0)if(f=a*l-o,u=a*o-l,x=r*h,f>=0)if(u>=-x)if(u<=x){let _=1/h;f*=_,u*=_,m=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;else u<=-x?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c):u<=x?(f=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Pc).addScaledVector(La,u),m}intersectSphere(t,e){if(t.radius<0)return null;pi.subVectors(t.center,this.origin);let n=pi.dot(this.direction),s=pi.dot(pi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,pi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,m=t.z-a.z,x=e.x-a.x,_=e.y-a.y,d=e.z-a.z,g=n.x-a.x,y=n.y-a.y,M=n.z-a.z,b=Math.abs(l),w=Math.abs(c),S=Math.abs(h),p,v,A,E,C,P,L,O,G,N,D,z;if(b>=w&&b>=S?(A=l,P=f,G=x,z=g,l>=0?(p=c,v=h,E=u,C=m,L=_,O=d,N=y,D=M):(p=h,v=c,E=m,C=u,L=d,O=_,N=M,D=y)):w>=S?(A=c,P=u,G=_,z=y,c>=0?(p=h,v=l,E=m,C=f,L=d,O=x,N=M,D=g):(p=l,v=h,E=f,C=m,L=x,O=d,N=g,D=M)):(A=h,P=m,G=d,z=M,h>=0?(p=l,v=c,E=f,C=u,L=x,O=_,N=g,D=y):(p=c,v=l,E=u,C=f,L=_,O=x,N=y,D=g)),A===0)return null;let H=p/A,q=v/A,nt=1/A,xt=E-H*P,wt=C-q*P,Z=L-H*G,pt=O-q*G,yt=N-H*z,Rt=D-q*z,mt=yt*pt-Rt*Z,zt=xt*Rt-wt*yt,Ee=Z*wt-pt*xt;if(s){if(mt<0||zt<0||Ee<0)return null}else if((mt<0||zt<0||Ee<0)&&(mt>0||zt>0||Ee>0))return null;let Lt=mt+zt+Ee;if(Lt===0)return null;let ee=nt*(mt*P+zt*G+Ee*z);return(Lt>0?ee<0:ee>0)?null:this.at(ee/Lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Me=class extends Sn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Uu=new Jt,Qi=new Zs,Na=new Kn,Fu=new B,Ua=new B,Fa=new B,Oa=new B,Ou=new B,Bu=new B,zu=new B,Ba=new Et,za=new Et,ka=new Et,Lc=new le,Ha=new le,ku=new B,Ga=new B,Ht=class extends Re{constructor(t=new ne,e=new Me){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ha.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Lc.fromBufferAttribute(a[c],e),o?Ha.addScaledVector(Lc,f):Ha.addScaledVector(Lc.sub(n),f))}n.add(Ha)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(r),Qi.copy(t.ray).recast(t.near),!(Na.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(Na,Fu)===null||Qi.origin.distanceToSquared(Fu)>(t.far-t.near)**2))&&(Uu.copy(r).invert(),Qi.copy(t.ray).applyMatrix4(Uu),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Qi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,_=u.length;x<_;x++){let d=u[x],g=a[d.materialIndex],y=Math.max(d.start,m.start),M=Math.min(o.count,Math.min(d.start+d.count,m.start+m.count));for(let b=y,w=M;b<w;b+=3){let S=o.getX(b),p=o.getX(b+1),v=o.getX(b+2);s=Va(this,g,t,n,c,h,f,S,p,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let d=x,g=_;d<g;d+=3){let y=o.getX(d),M=o.getX(d+1),b=o.getX(d+2);s=Va(this,a,t,n,c,h,f,y,M,b),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,_=u.length;x<_;x++){let d=u[x],g=a[d.materialIndex],y=Math.max(d.start,m.start),M=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let b=y,w=M;b<w;b+=3){let S=b,p=b+1,v=b+2;s=Va(this,g,t,n,c,h,f,S,p,v),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let d=x,g=_;d<g;d+=3){let y=d,M=d+1,b=d+2;s=Va(this,a,t,n,c,h,f,y,M,b),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function zp(i,t,e,n,s,r,a,o){let l;if(t.side===ke?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===zi,o),l===null)return null;Ga.copy(o),Ga.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ga);return c<e.near||c>e.far?null:{distance:c,point:Ga.clone(),object:i}}function Va(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ua),i.getVertexAttribute("position",l,Fa),i.getVertexAttribute("position",c,Oa);let h=zp(i,t,e,n,Ua,Fa,Oa,ku);if(h){let f=new B;Xs.getBarycoord(ku,Ua,Fa,Oa,f),s&&(i.getVertexAttribute("uv",o,Ba),i.getVertexAttribute("uv",l,za),i.getVertexAttribute("uv",c,ka),h.uv=new Et().addScaledVector(Ba,f.x).addScaledVector(za,f.y).addScaledVector(ka,f.z)),r&&(i.getVertexAttribute("uv1",o,Ba),i.getVertexAttribute("uv1",l,za),i.getVertexAttribute("uv1",c,ka),h.uv1=new Et().addScaledVector(Ba,f.x).addScaledVector(za,f.y).addScaledVector(ka,f.z)),a&&(i.getVertexAttribute("normal",o,Ou),i.getVertexAttribute("normal",l,Bu),i.getVertexAttribute("normal",c,zu),h.normal=new B().addScaledVector(Ou,f.x).addScaledVector(Bu,f.y).addScaledVector(zu,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new B,materialIndex:0};Xs.getNormal(Ua,Fa,Oa,u.normal),h.face=u,h.barycoord=f}return h}var Lr=class extends tn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ve,h=ve,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gi=class extends ye{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Us=new Jt,Hu=new Jt,Wa=[],Gu=new Jn,kp=new Jt,yr=new Ht,vr=new Kn,Li=class extends Ht{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new gi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,kp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Us),Gu.copy(t.boundingBox).applyMatrix4(Us),this.boundingBox.union(Gu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Us),vr.copy(t.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(yr.geometry=this.geometry,yr.material=this.material,yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vr.copy(this.boundingSphere),vr.applyMatrix4(n),t.ray.intersectsSphere(vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Us),Hu.multiplyMatrices(n,Us),yr.matrixWorld=Hu,yr.raycast(t,Wa);for(let a=0,o=Wa.length;a<o;a++){let l=Wa[a];l.instanceId=r,l.object=this,e.push(l)}Wa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new gi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Lr(new Float32Array(s*this.count),s,this.count,Vo,nn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ts=new Kn,Hp=new Et(.5,.5),Xa=new B,Di=class{constructor(t=new Nn,e=new Nn,n=new Nn,s=new Nn,r=new Nn,a=new Nn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=bn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],m=r[7],x=r[8],_=r[9],d=r[10],g=r[11],y=r[12],M=r[13],b=r[14],w=r[15];if(s[0].setComponents(c-a,m-h,g-x,w-y).normalize(),s[1].setComponents(c+a,m+h,g+x,w+y).normalize(),s[2].setComponents(c+o,m+f,g+_,w+M).normalize(),s[3].setComponents(c-o,m-f,g-_,w-M).normalize(),n)s[4].setComponents(l,u,d,b).normalize(),s[5].setComponents(c-l,m-u,g-d,w-b).normalize();else if(s[4].setComponents(c-l,m-u,g-d,w-b).normalize(),e===bn)s[5].setComponents(c+l,m+u,g+d,w+b).normalize();else if(e===Hs)s[5].setComponents(l,u,d,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(t){ts.center.set(0,0,0);let e=Hp.distanceTo(t.center);return ts.radius=.7071067811865476+e,ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Xa.x=s.normal.x>0?t.max.x:t.min.x,Xa.y=s.normal.y>0?t.max.y:t.min.y,Xa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vu=new Jt,go=class i{constructor(){this.coordinateSystem=bn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Vu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Di),n[s].setFromProjectionMatrix(Vu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Di),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Js=class extends Sn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},xo=new B,_o=new B,Wu=new Jt,Mr=new Zs,qa=new Kn,Dc=new B,Xu=new B,yo=class extends Re{constructor(t=new ne,e=new Js){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)xo.fromBufferAttribute(e,s-1),_o.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=xo.distanceTo(_o);t.setAttribute("lineDistance",new Ft(n,1))}else Pt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(s),qa.radius+=r,t.ray.intersectsSphere(qa)===!1)return;Wu.copy(s).invert(),Mr.copy(t.ray).applyMatrix4(Wu);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let m=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let _=m,d=x-1;_<d;_+=c){let g=h.getX(_),y=h.getX(_+1),M=$a(this,t,Mr,l,g,y,_);M&&e.push(M)}if(this.isLineLoop){let _=h.getX(x-1),d=h.getX(m),g=$a(this,t,Mr,l,_,d,x-1);g&&e.push(g)}}else{let m=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let _=m,d=x-1;_<d;_+=c){let g=$a(this,t,Mr,l,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){let _=$a(this,t,Mr,l,x-1,m,x-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function $a(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(xo.fromBufferAttribute(o,s),_o.fromBufferAttribute(o,r),e.distanceSqToSegment(xo,_o,Dc,Xu)>n)return;Dc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Dc);if(!(c<t.near||c>t.far))return{distance:c,point:Xu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var qu=new B,$u=new B,Dr=class extends yo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)qu.fromBufferAttribute(e,s),$u.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+qu.distanceTo($u);t.setAttribute("lineDistance",new Ft(n,1))}else Pt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ni=class extends Sn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yu=new Jt,zc=new Zs,Ya=new Kn,Za=new B,ns=class extends Re{constructor(t=new ne,e=new Ni){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(s),Ya.radius+=r,t.ray.intersectsSphere(Ya)===!1)return;Yu.copy(s).invert(),zc.copy(t.ray).applyMatrix4(Yu);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let x=u,_=m;x<_;x++){let d=c.getX(x);Za.fromBufferAttribute(f,d),Zu(Za,d,l,s,t,e,this)}}else{let u=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let x=u,_=m;x<_;x++)Za.fromBufferAttribute(f,x),Zu(Za,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Zu(i,t,e,n,s,r,a){let o=zc.distanceSqToPoint(i);if(o<e){let l=new B;zc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Nr=class extends tn{constructor(t=[],e=yi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},jn=class extends tn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var xi=class extends tn{constructor(t,e,n=On,s,r,a,o=ve,l=ve,c,h=Yn,f=1){if(h!==Yn&&h!==ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ur=class extends xi{constructor(t,e=On,n=yi,s,r,a=ve,o=ve,l,c=Yn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Fr=class extends tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},rn=class i extends ne{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,m=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(f,2));function x(_,d,g,y,M,b,w,S,p,v,A){let E=b/p,C=w/v,P=b/2,L=w/2,O=S/2,G=p+1,N=v+1,D=0,z=0,H=new B;for(let q=0;q<N;q++){let nt=q*C-L;for(let xt=0;xt<G;xt++){let wt=xt*E-P;H[_]=wt*y,H[d]=nt*M,H[g]=O,c.push(H.x,H.y,H.z),H[_]=0,H[d]=0,H[g]=S>0?1:-1,h.push(H.x,H.y,H.z),f.push(xt/p),f.push(1-q/v),D+=1}}for(let q=0;q<v;q++)for(let nt=0;nt<p;nt++){let xt=u+nt+G*q,wt=u+nt+G*(q+1),Z=u+(nt+1)+G*(q+1),pt=u+(nt+1)+G*q;l.push(xt,wt,pt),l.push(wt,Z,pt),z+=6}o.addGroup(m,z,A),m+=z,u+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},is=class i extends ne{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,m=2*f+u,x=n*2+r,_=s+1,d=new B,g=new B;for(let y=0;y<=x;y++){let M=0,b=0,w=0,S=0;if(y<=n){let A=y/n,E=A*Math.PI/2;b=-h-t*Math.cos(E),w=t*Math.sin(E),S=-t*Math.cos(E),M=A*f}else if(y<=n+r){let A=(y-n)/r;b=-h+A*e,w=t,S=0,M=f+A*u}else{let A=(y-n-r)/n,E=A*Math.PI/2;b=h+t*Math.sin(E),w=t*Math.cos(E),S=t*Math.sin(E),M=f+u+A*f}let p=Math.max(0,Math.min(1,M/m)),v=0;y===0?v=-.5/s:y===x&&(v=.5/s);for(let A=0;A<=s;A++){let E=A/s,C=E*Math.PI*2,P=Math.sin(C),L=Math.cos(C);g.x=-w*L,g.y=b,g.z=w*P,o.push(g.x,g.y,g.z),d.set(-w*L,S,w*P),d.normalize(),l.push(d.x,d.y,d.z),c.push(E+v,p)}if(y>0){let A=(y-1)*_;for(let E=0;E<s;E++){let C=A+E,P=A+E+1,L=y*_+E,O=y*_+E+1;a.push(C,P,L),a.push(P,O,L)}}}this.setIndex(a),this.setAttribute("position",new Ft(o,3)),this.setAttribute("normal",new Ft(l,3)),this.setAttribute("uv",new Ft(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ss=class i extends ne{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new B,h=new Et;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let m=n+f/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ft(a,3)),this.setAttribute("normal",new Ft(o,3)),this.setAttribute("uv",new Ft(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Oe=class i extends ne{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],m=[],x=0,_=[],d=n/2,g=0;y(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Ft(f,3)),this.setAttribute("normal",new Ft(u,3)),this.setAttribute("uv",new Ft(m,2));function y(){let b=new B,w=new B,S=0,p=(e-t)/n;for(let v=0;v<=r;v++){let A=[],E=v/r,C=E*(e-t)+t;for(let P=0;P<=s;P++){let L=P/s,O=L*l+o,G=Math.sin(O),N=Math.cos(O);w.x=C*G,w.y=-E*n+d,w.z=C*N,f.push(w.x,w.y,w.z),b.set(G,p,N).normalize(),u.push(b.x,b.y,b.z),m.push(L,1-E),A.push(x++)}_.push(A)}for(let v=0;v<s;v++)for(let A=0;A<r;A++){let E=_[A][v],C=_[A+1][v],P=_[A+1][v+1],L=_[A][v+1];(t>0||A!==0)&&(h.push(E,C,L),S+=3),(e>0||A!==r-1)&&(h.push(C,P,L),S+=3)}c.addGroup(g,S,0),g+=S}function M(b){let w=x,S=new Et,p=new B,v=0,A=b===!0?t:e,E=b===!0?1:-1;for(let P=1;P<=s;P++)f.push(0,d*E,0),u.push(0,E,0),m.push(.5,.5),x++;let C=x;for(let P=0;P<=s;P++){let O=P/s*l+o,G=Math.cos(O),N=Math.sin(O);p.x=A*N,p.y=d*E,p.z=A*G,f.push(p.x,p.y,p.z),u.push(0,E,0),S.x=G*.5+.5,S.y=N*.5*E+.5,m.push(S.x,S.y),x++}for(let P=0;P<s;P++){let L=w+P,O=C+P;b===!0?h.push(O,O+1,L):h.push(O+1,O,L),v+=3}c.addGroup(g,v,b===!0?1:2),g+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_i=class i extends Oe{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vo=class i extends ne{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Ft(r,3)),this.setAttribute("normal",new Ft(r.slice(),3)),this.setAttribute("uv",new Ft(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let M=new B,b=new B,w=new B;for(let S=0;S<e.length;S+=3)m(e[S+0],M),m(e[S+1],b),m(e[S+2],w),l(M,b,w,y)}function l(y,M,b,w){let S=w+1,p=[];for(let v=0;v<=S;v++){p[v]=[];let A=y.clone().lerp(b,v/S),E=M.clone().lerp(b,v/S),C=S-v;for(let P=0;P<=C;P++)P===0&&v===S?p[v][P]=A:p[v][P]=A.clone().lerp(E,P/C)}for(let v=0;v<S;v++)for(let A=0;A<2*(S-v)-1;A++){let E=Math.floor(A/2);A%2===0?(u(p[v][E+1]),u(p[v+1][E]),u(p[v][E])):(u(p[v][E+1]),u(p[v+1][E+1]),u(p[v+1][E]))}}function c(y){let M=new B;for(let b=0;b<r.length;b+=3)M.x=r[b+0],M.y=r[b+1],M.z=r[b+2],M.normalize().multiplyScalar(y),r[b+0]=M.x,r[b+1]=M.y,r[b+2]=M.z}function h(){let y=new B;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let b=d(y)/2/Math.PI+.5,w=g(y)/Math.PI+.5;a.push(b,1-w)}x(),f()}function f(){for(let y=0;y<a.length;y+=6){let M=a[y+0],b=a[y+2],w=a[y+4],S=Math.max(M,b,w),p=Math.min(M,b,w);S>.9&&p<.1&&(M<.2&&(a[y+0]+=1),b<.2&&(a[y+2]+=1),w<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function m(y,M){let b=y*3;M.x=t[b+0],M.y=t[b+1],M.z=t[b+2]}function x(){let y=new B,M=new B,b=new B,w=new B,S=new Et,p=new Et,v=new Et;for(let A=0,E=0;A<r.length;A+=9,E+=6){y.set(r[A+0],r[A+1],r[A+2]),M.set(r[A+3],r[A+4],r[A+5]),b.set(r[A+6],r[A+7],r[A+8]),S.set(a[E+0],a[E+1]),p.set(a[E+2],a[E+3]),v.set(a[E+4],a[E+5]),w.copy(y).add(M).add(b).divideScalar(3);let C=d(w);_(S,E+0,y,C),_(p,E+2,M,C),_(v,E+4,b,C)}}function _(y,M,b,w){w<0&&y.x===1&&(a[M]=y.x-1),b.x===0&&b.z===0&&(a[M]=w/2/Math.PI+.5)}function d(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Ks=class i extends vo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Or=class i extends ne{constructor(t=[new Et(0,-.5),new Et(.5,0),new Et(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=qt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new B,u=new Et,m=new B,x=new B,_=new B,d=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:d=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,m.x=g*1,m.y=-d,m.z=g*0,_.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:d=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,m.x=g*1,m.y=-d,m.z=g*0,x.copy(m),m.x+=_.x,m.y+=_.y,m.z+=_.z,m.normalize(),l.push(m.x,m.y,m.z),_.copy(x)}for(let y=0;y<=e;y++){let M=n+y*h*s,b=Math.sin(M),w=Math.cos(M);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*b,f.y=t[S].y,f.z=t[S].x*w,a.push(f.x,f.y,f.z),u.x=y/e,u.y=S/(t.length-1),o.push(u.x,u.y);let p=l[3*S+0]*b,v=l[3*S+1],A=l[3*S+0]*w;c.push(p,v,A)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){let b=M+y*t.length,w=b,S=b+t.length,p=b+t.length+1,v=b+1;r.push(w,S,v),r.push(p,v,S)}this.setIndex(r),this.setAttribute("position",new Ft(a,3)),this.setAttribute("uv",new Ft(o,2)),this.setAttribute("normal",new Ft(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var an=class i extends ne{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,m=[],x=[],_=[],d=[];for(let g=0;g<h;g++){let y=g*u-a;for(let M=0;M<c;M++){let b=M*f-r;x.push(b,-y,0),_.push(0,0,1),d.push(M/o),d.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let M=y+c*g,b=y+c*(g+1),w=y+1+c*(g+1),S=y+1+c*g;m.push(M,b,S),m.push(b,w,S)}this.setIndex(m),this.setAttribute("position",new Ft(x,3)),this.setAttribute("normal",new Ft(_,3)),this.setAttribute("uv",new Ft(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Qn=class i extends ne{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new B,u=new B,m=[],x=[],_=[],d=[];for(let g=0;g<=n;g++){let y=[],M=g/n,b=a+M*o,w=t*Math.cos(b),S=Math.sqrt(t*t-w*w),p=0;g===0&&a===0?p=.5/e:g===n&&l===Math.PI&&(p=-.5/e);for(let v=0;v<=e;v++){let A=v/e,E=s+A*r;f.x=-S*Math.cos(E),f.y=w,f.z=S*Math.sin(E),x.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),d.push(A+p,1-M),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let M=h[g][y+1],b=h[g][y],w=h[g+1][y],S=h[g+1][y+1];(g!==0||a>0)&&m.push(M,b,S),(g!==n-1||l<Math.PI)&&m.push(b,w,S)}this.setIndex(m),this.setAttribute("position",new Ft(x,3)),this.setAttribute("normal",new Ft(_,3)),this.setAttribute("uv",new Ft(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ui=class i extends ne{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new B,m=new B,x=new B;for(let _=0;_<=n;_++){let d=a+_/n*o;for(let g=0;g<=s;g++){let y=g/s*r;m.x=(t+e*Math.cos(d))*Math.cos(y),m.y=(t+e*Math.cos(d))*Math.sin(y),m.z=e*Math.sin(d),c.push(m.x,m.y,m.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),x.subVectors(m,u).normalize(),h.push(x.x,x.y,x.z),f.push(g/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let d=1;d<=s;d++){let g=(s+1)*_+d-1,y=(s+1)*(_-1)+d-1,M=(s+1)*(_-1)+d,b=(s+1)*_+d;l.push(g,y,b),l.push(y,M,b)}this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function hs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ju(s))s.isRenderTargetTexture?(Pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ju(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ye(i){let t={};for(let e=0;e<i.length;e++){let n=hs(i[e]);for(let s in n)t[s]=n[s]}return t}function Ju(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Gp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ph(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}var Vf={clone:hs,merge:Ye},Vp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wn=class extends Sn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vp,this.fragmentShader=Wp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hs(t.uniforms),this.uniformsGroups=Gp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ct().setHex(s.value);break;case"v2":this.uniforms[n].value=new Et().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new le().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Jt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Mo=class extends wn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var en=class extends Sn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=na,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Bo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},bo=class extends Sn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},So=class extends Sn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Br=class extends Sn{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Ct(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=na,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Fs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ja(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Fi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wo=class extends Fi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fc,endingEnd:Fc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Oc:r=t,o=2*e-n;break;case Bc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Oc:a=t,l=2*n-e;break;case Bc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,x=(n-e)/(s-e),_=x*x,d=_*x,g=-u*d+2*u*_-u*x,y=(1+u)*d+(-1.5-2*u)*_+(-.5+u)*x+1,M=(-1-m)*d+(1.5+m)*_+.5*x,b=m*d-m*_;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+y*a[c+w]+M*a[l+w]+b*a[f+w];return r}},Eo=class extends Fi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},To=class extends Fi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ao=class extends Fi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let x=(n-e)/(s-e),_=1-x;for(let d=0;d!==o;++d)r[d]=a[c+d]*_+a[l+d]*x;return r}let u=o*2,m=t-1;for(let x=0;x!==o;++x){let _=a[c+x],d=a[l+x],g=m*u+x*2,y=f[g],M=f[g+1],b=t*u+x*2,w=h[b],S=h[b+1],p=qp(n,e,y,w,s);r[x]=Wf(p,_,M,S,d)}return r}};function Wf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Xp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function qp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Wf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Xp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var dn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fs(e,this.TimeBufferType),this.values=Fs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Fs(t.times,Array),values:Fs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ja(t.settings)&&(n.settings={inTangents:Fs(t.settings.inTangents,Array),outTangents:Fs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new To(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Eo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ao(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case br:e=this.InterpolantFactoryMethodDiscrete;break;case ho:e=this.InterpolantFactoryMethodLinear;break;case to:e=this.InterpolantFactoryMethodSmooth;break;case Uc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Pt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return br;case this.InterpolantFactoryMethodLinear:return ho;case this.InterpolantFactoryMethodSmooth:return to;case this.InterpolantFactoryMethodBezier:return Uc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ja(this.settings)&&(Ku(this.settings.inTangents,t),Ku(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ja(this.settings)&&(ju(this.settings.inTangents,t),ju(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(It("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(It("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){It("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){It("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&vp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){It("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===to,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,m=f+n;for(let x=0;x!==n;++x){let _=e[f+x];if(_!==e[u+x]||_!==e[m+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let m=0;m!==n;++m)e[u+m]=e[f+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ja(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ku(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ju(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}dn.prototype.ValueTypeName="";dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=ho;var Oi=class extends dn{constructor(t,e,n){super(t,e,n)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=br;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ro=class extends dn{constructor(t,e,n,s){super(t,e,n,s)}};Ro.prototype.ValueTypeName="color";var Co=class extends dn{constructor(t,e,n,s){super(t,e,n,s)}};Co.prototype.ValueTypeName="number";var Io=class extends Fi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)un.slerpFlat(r,0,a,c-o,a,c,l);return r}},zr=class extends dn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Io(this.times,this.values,this.getValueSize(),t)}};zr.prototype.ValueTypeName="quaternion";zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends dn{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=br;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Po=class extends dn{constructor(t,e,n,s){super(t,e,n,s)}};Po.prototype.ValueTypeName="vector";var Lo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let m=c[f],x=c[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xf=new Lo,Do=class{constructor(t){this.manager=t!==void 0?t:Xf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Do.DEFAULT_MATERIAL_NAME="__DEFAULT";var kr=class extends Re{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Hr=class extends kr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Nc=new Jt,Qu=new B,tf=new B,No=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=on,this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Di,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Qu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qu),tf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(tf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Nc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Nc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Hs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Nc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ka=new B,ja=new un,Xn=new B,Gr=class extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ka,ja,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ka,ja,Xn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ka,ja,Xn),Xn.x===1&&Xn.y===1&&Xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ka,ja,Xn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ii=new B,ef=new Et,nf=new Et,Ke=class extends Gr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=uo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(cc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return uo*2*Math.atan(Math.tan(cc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z)}getViewSize(t,e){return this.getViewBounds(t,ef,nf),e.subVectors(nf,ef)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(cc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Vr=class extends Gr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},kc=class extends No{constructor(){super(new Vr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wr=class extends kr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new kc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Xr=class extends ne{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Os=-90,Bs=1,js=class extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ke(Os,Bs,t,e);s.layers=this.layers,this.add(s);let r=new Ke(Os,Bs,t,e);r.layers=this.layers,this.add(r);let a=new Ke(Os,Bs,t,e);a.layers=this.layers,this.add(a);let o=new Ke(Os,Bs,t,e);o.layers=this.layers,this.add(o);let l=new Ke(Os,Bs,t,e);l.layers=this.layers,this.add(l);let c=new Ke(Os,Bs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Hs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,m),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Uo=class extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var mh="\\[\\]\\.:\\/",$p=new RegExp("["+mh+"]","g"),gh="[^"+mh+"]",Yp="[^"+mh.replace("\\.","")+"]",Zp=/((?:WC+[\/:])*)/.source.replace("WC",gh),Jp=/(WCOD+)?/.source.replace("WCOD",Yp),Kp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gh),jp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gh),Qp=new RegExp("^"+Zp+Jp+Kp+jp+"$"),tm=["material","materials","bones","map"],Qa=["__proto__","constructor","prototype"],Hc=class{constructor(t,e,n){let s=n||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($p,"")}static parseTrackName(t){let e=Qp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);tm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Pt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Qa.includes(n)||Qa.includes(e.objectIndex)||Qa.includes(s)||Qa.includes(r)){It("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){It("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){It("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){It("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){It("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){It("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){It("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){It("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;It("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){It("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){It("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){It("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=Hc;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Py=new Float32Array(1);var bh=class bh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};bh.prototype.isMatrix2=!0;var Gc=bh;function xh(i,t,e,n){let s=em(n);switch(e){case oh:return i*t;case Vo:return i*t/s.components*s.byteLength;case Wo:return i*t/s.components*s.byteLength;case Hi:return i*t*2/s.components*s.byteLength;case Xo:return i*t*2/s.components*s.byteLength;case lh:return i*t*3/s.components*s.byteLength;case zn:return i*t*4/s.components*s.byteLength;case qo:return i*t*4/s.components*s.byteLength;case Jr:case Kr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case jr:case Qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yo:case Jo:return Math.max(i,16)*Math.max(t,8)/4;case $o:case Zo:return Math.max(i,8)*Math.max(t,8)/2;case Ko:case jo:case tl:case el:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qo:case ta:case nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case rl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case al:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ll:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case hl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case dl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ml:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case gl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case xl:case _l:case yl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case vl:case Ml:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ea:case bl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function em(i){switch(i){case on:case ih:return{byteLength:1,components:1};case er:case sh:case Bn:return{byteLength:2,components:1};case Ho:case Go:return{byteLength:2,components:4};case On:case ko:case nn:return{byteLength:4,components:1};case rh:case ah:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function dd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function om(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,h,f),l.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let m=0;for(let x=1;x<u.length;x++){let _=u[m],d=u[x];d.start<=_.start+_.count+1?_.count=Math.max(_.count,d.start+d.count-_.start):(++m,u[m]=d)}u.length=m+1;for(let x=0,_=u.length;x<_;x++){let d=u[x];i.bufferSubData(h,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var lm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cm=`#ifdef USE_ALPHAHASH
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
#endif`,hm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,um=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pm=`#ifdef USE_AOMAP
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
#endif`,mm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gm=`#ifdef USE_BATCHING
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
#endif`,xm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_m=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ym=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mm=`#ifdef USE_IRIDESCENCE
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
#endif`,bm=`#ifdef USE_BUMPMAP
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
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Pm=`#define PI 3.141592653589793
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
} // validated`,Lm=`vec3 transformedNormal = objectNormal;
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
#endif`,Dm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Um=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Om="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zm=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$m=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ym=`#ifdef USE_GRADIENTMAP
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
}`,Zm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Qm=`#ifdef USE_ANISOTROPY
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
#endif`,t0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,n0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,s0=`PhysicalMaterial material;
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
#endif`,r0=`uniform sampler2D dfgLUT;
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
}`,a0=`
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
#endif`,o0=`#if defined( RE_IndirectDiffuse )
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
#endif`,l0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,c0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,h0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,p0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,m0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,g0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,x0=`#if defined( USE_POINTS_UV )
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
#endif`,_0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,y0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,M0=`#if defined( USE_MORPHCOLORS )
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
#endif`,b0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S0=`#ifdef USE_MORPHTARGETS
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
#endif`,w0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,T0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,A0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,I0=`#ifdef USE_NORMALMAP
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
#endif`,P0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,L0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,D0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,N0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,U0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,F0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,O0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,H0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,G0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,V0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,q0=`float getShadowMask() {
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
}`,$0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y0=`#ifdef USE_SKINNING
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
#endif`,Z0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J0=`#ifdef USE_SKINNING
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
#endif`,K0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,j0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Q0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,eg=`#ifdef USE_TRANSMISSION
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
#endif`,ng=`#ifdef USE_TRANSMISSION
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
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ag=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,og=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lg=`uniform sampler2D t2D;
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
}`,cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hg=`uniform float backgroundBlurriness;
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
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`#include <common>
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
}`,pg=`#if DEPTH_PACKING == 3200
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
}`,mg=`#define DISTANCE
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
}`,gg=`#define DISTANCE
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
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yg=`uniform float scale;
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
}`,vg=`uniform vec3 diffuse;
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
}`,Mg=`#include <common>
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
}`,bg=`uniform vec3 diffuse;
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
}`,Sg=`#define LAMBERT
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
}`,wg=`#define LAMBERT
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
}`,Eg=`#define MATCAP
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
}`,Tg=`#define MATCAP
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
}`,Ag=`#define NORMAL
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
}`,Rg=`#define NORMAL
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
}`,Cg=`#define PHONG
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
}`,Ig=`#define PHONG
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
}`,Pg=`#define STANDARD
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
}`,Lg=`#define STANDARD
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
}`,Dg=`#define TOON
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
}`,Ng=`#define TOON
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
}`,Ug=`uniform float size;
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
}`,Fg=`uniform vec3 diffuse;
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
}`,Og=`#include <common>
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
}`,Bg=`uniform vec3 color;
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
}`,zg=`uniform float rotation;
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
}`,kg=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:lm,alphahash_pars_fragment:cm,alphamap_fragment:hm,alphamap_pars_fragment:um,alphatest_fragment:fm,alphatest_pars_fragment:dm,aomap_fragment:pm,aomap_pars_fragment:mm,batching_pars_vertex:gm,batching_vertex:xm,begin_vertex:_m,beginnormal_vertex:ym,bsdfs:vm,iridescence_fragment:Mm,bumpmap_pars_fragment:bm,clipping_planes_fragment:Sm,clipping_planes_pars_fragment:wm,clipping_planes_pars_vertex:Em,clipping_planes_vertex:Tm,color_fragment:Am,color_pars_fragment:Rm,color_pars_vertex:Cm,color_vertex:Im,common:Pm,defaultnormal_vertex:Lm,displacementmap_pars_vertex:Dm,displacementmap_vertex:Nm,emissivemap_fragment:Um,emissivemap_pars_fragment:Fm,colorspace_fragment:Om,colorspace_pars_fragment:Bm,envmap_fragment:zm,envmap_common_pars_fragment:km,envmap_pars_fragment:Hm,envmap_pars_vertex:Gm,envmap_physical_pars_fragment:Qm,envmap_vertex:Vm,fog_vertex:Wm,fog_pars_vertex:Xm,fog_fragment:qm,fog_pars_fragment:$m,gradientmap_pars_fragment:Ym,lightmap_pars_fragment:Zm,lights_lambert_fragment:Jm,lights_lambert_pars_fragment:Km,lights_pars_begin:jm,lights_toon_fragment:t0,lights_toon_pars_fragment:e0,lights_phong_fragment:n0,lights_phong_pars_fragment:i0,lights_physical_fragment:s0,lights_physical_pars_fragment:r0,lights_fragment_begin:a0,lights_fragment_maps:o0,lights_fragment_end:l0,lightprobes_pars_fragment:c0,logdepthbuf_fragment:h0,logdepthbuf_pars_fragment:u0,logdepthbuf_pars_vertex:f0,logdepthbuf_vertex:d0,map_fragment:p0,map_pars_fragment:m0,map_particle_fragment:g0,map_particle_pars_fragment:x0,metalnessmap_fragment:_0,metalnessmap_pars_fragment:y0,morphinstance_vertex:v0,morphcolor_vertex:M0,morphnormal_vertex:b0,morphtarget_pars_vertex:S0,morphtarget_vertex:w0,normal_fragment_begin:E0,normal_fragment_maps:T0,normal_pars_fragment:A0,normal_pars_vertex:R0,normal_vertex:C0,normalmap_pars_fragment:I0,clearcoat_normal_fragment_begin:P0,clearcoat_normal_fragment_maps:L0,clearcoat_pars_fragment:D0,iridescence_pars_fragment:N0,opaque_fragment:U0,packing:F0,premultiplied_alpha_fragment:O0,project_vertex:B0,dithering_fragment:z0,dithering_pars_fragment:k0,roughnessmap_fragment:H0,roughnessmap_pars_fragment:G0,shadowmap_pars_fragment:V0,shadowmap_pars_vertex:W0,shadowmap_vertex:X0,shadowmask_pars_fragment:q0,skinbase_vertex:$0,skinning_pars_vertex:Y0,skinning_vertex:Z0,skinnormal_vertex:J0,specularmap_fragment:K0,specularmap_pars_fragment:j0,tonemapping_fragment:Q0,tonemapping_pars_fragment:tg,transmission_fragment:eg,transmission_pars_fragment:ng,uv_pars_fragment:ig,uv_pars_vertex:sg,uv_vertex:rg,worldpos_vertex:ag,background_vert:og,background_frag:lg,backgroundCube_vert:cg,backgroundCube_frag:hg,cube_vert:ug,cube_frag:fg,depth_vert:dg,depth_frag:pg,distance_vert:mg,distance_frag:gg,equirect_vert:xg,equirect_frag:_g,linedashed_vert:yg,linedashed_frag:vg,meshbasic_vert:Mg,meshbasic_frag:bg,meshlambert_vert:Sg,meshlambert_frag:wg,meshmatcap_vert:Eg,meshmatcap_frag:Tg,meshnormal_vert:Ag,meshnormal_frag:Rg,meshphong_vert:Cg,meshphong_frag:Ig,meshphysical_vert:Pg,meshphysical_frag:Lg,meshtoon_vert:Dg,meshtoon_frag:Ng,points_vert:Ug,points_frag:Fg,shadow_vert:Og,shadow_frag:Bg,sprite_vert:zg,sprite_frag:kg},aa=class extends fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Nr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rn(5,5,5),r=new wn({name:"CubemapFromEquirect",uniforms:hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:rs});r.uniforms.tEquirect.value=e;let a=new Ht(s,r),o=e.minFilter;return e.minFilter===os&&(e.minFilter=Qe),new js(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Al=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new js(1,10,null),this._boxMesh=new Ht(new rn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===yi||t.mapping===ki?(this._cubemapMaterial===null&&(this._cubemapMaterial=$f(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$f(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Rl(i,t,e){return new aa(i,{minFilter:os,generateMipmaps:t,type:Bn,colorSpace:Sr,depthBuffer:e})}function ir(i,t,e){return new wn({name:i,uniforms:t,vertexShader:Vt.cube_vert,fragmentShader:e,side:ke,blending:rs,depthTest:!1,depthWrite:!1})}function qf(i){return ir(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function $f(i){return ir(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Hg=256,Yf=256,Gg=512,Eh=class{constructor(t){this._cubeMapGenerator=new Al(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Sl(6/r),16),Hg),o=Math.min(2*a,Yf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Rl(a,!1,!1),n.texture.minFilter=Qe);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Vg());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===yi||t.mapping===ki?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Sl(s),Yf),Gg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Rl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Vg(){return ir("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var dt={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},ii={basic:{uniforms:Ye([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Ye([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Ct(0)},envMapIntensity:{value:1}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Ye([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Ye([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Ye([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Ct(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Ye([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Ye([dt.points,dt.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Ye([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Ye([dt.common,dt.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Ye([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Ye([dt.sprite,dt.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distance:{uniforms:Ye([dt.common,dt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distance_vert,fragmentShader:Vt.distance_frag},shadow:{uniforms:Ye([dt.lights,dt.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};ii.physical={uniforms:Ye([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var El={r:0,b:0,g:0},Wg=new Jt,pd=new Ot;pd.set(-1,0,0,0,1,0,0,0,1);function Xg(i,t,e,n,s,r){let a=new Ct(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,m=new WeakMap,x=null;function _(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let p=S.mapping;(p===yi||p===ki||p===Yr||p===Zr)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=d(w):S=t.get(S)}return S}function d(w){let S=w.background,p=m.get(w);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},m.set(w,p));let v=w.backgroundBlurriness;if(p.texture!==S||p.version!==S.pmremVersion||p.blurriness!==v){let A=S.image;if(!(A&&(S.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;x===null&&(x=new Eh(i)),p.renderTarget=x.fromTexture(S,v,p.renderTarget),p.texture!==S&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),S.addEventListener("dispose",p.onTextureDispose),p.texture=S),p.version=S.pmremVersion,p.blurriness=v}return p.renderTarget.texture}function g(w){let S=!1,p=_(w);p===null?M(a,o):p&&p.isColor&&(M(p,1),S=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(w,S){let p=_(S);p&&p.isCubeTexture?(c===void 0&&(c=new Ht(new rn(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:hs(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Wg.makeRotationFromEuler(S.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(pd),c.material.toneMapped=Zt.getTransfer(p.colorSpace)!==Qt,(h!==p||f!==p.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,f=p.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Ht(new an(2,2),new wn({name:"BackgroundMaterial",uniforms:hs(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Zt.getTransfer(p.colorSpace)!==Qt,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||f!==p.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,f=p.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function M(w,S){w.getRGB(El,ph(i)),e.buffers.color.setClear(El.r,El.g,El.b,S,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),o=S,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,M(a,o)},render:g,addToRenderList:y,dispose:b}}function qg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(C,P,L,O,G){let N=!1,D=f(C,O,L,P);r!==D&&(r=D,c(r.object)),N=m(C,O,L,G),N&&x(C,O,L,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,b(C,P,L,O),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function f(C,P,L,O){let G=O.wireframe===!0,N=n[P.id];N===void 0&&(N={},n[P.id]=N);let D=C.isInstancedMesh===!0?C.id:0,z=N[D];z===void 0&&(z={},N[D]=z);let H=z[L.id];H===void 0&&(H={},z[L.id]=H);let q=H[G];return q===void 0&&(q=u(l()),H[G]=q),q}function u(C){let P=[],L=[],O=[];for(let G=0;G<e;G++)P[G]=0,L[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:O,object:C,attributes:{},index:null}}function m(C,P,L,O){let G=r.attributes,N=P.attributes,D=0,z=L.getAttributes();for(let H in z)if(z[H].location>=0){let nt=G[H],xt=N[H];if(xt===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(xt=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(xt=C.instanceColor)),nt===void 0||nt.attribute!==xt||xt&&nt.data!==xt.data)return!0;D++}return r.attributesNum!==D||r.index!==O}function x(C,P,L,O){let G={},N=P.attributes,D=0,z=L.getAttributes();for(let H in z)if(z[H].location>=0){let nt=N[H];nt===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(nt=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(nt=C.instanceColor));let xt={};xt.attribute=nt,nt&&nt.data&&(xt.data=nt.data),G[H]=xt,D++}r.attributes=G,r.attributesNum=D,r.index=O}function _(){let C=r.newAttributes;for(let P=0,L=C.length;P<L;P++)C[P]=0}function d(C){g(C,0)}function g(C,P){let L=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;L[C]=1,O[C]===0&&(i.enableVertexAttribArray(C),O[C]=1),G[C]!==P&&(i.vertexAttribDivisor(C,P),G[C]=P)}function y(){let C=r.newAttributes,P=r.enabledAttributes;for(let L=0,O=P.length;L<O;L++)P[L]!==C[L]&&(i.disableVertexAttribArray(L),P[L]=0)}function M(C,P,L,O,G,N,D){D===!0?i.vertexAttribIPointer(C,P,L,G,N):i.vertexAttribPointer(C,P,L,O,G,N)}function b(C,P,L,O){_();let G=O.attributes,N=L.getAttributes(),D=P.defaultAttributeValues;for(let z in N){let H=N[z];if(H.location>=0){let q=G[z];if(q===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(q=C.instanceColor)),q!==void 0){let nt=q.normalized,xt=q.itemSize,wt=t.get(q);if(wt===void 0)continue;let Z=wt.buffer,pt=wt.type,yt=wt.bytesPerElement,Rt=pt===i.INT||pt===i.UNSIGNED_INT||q.gpuType===ko;if(q.isInterleavedBufferAttribute){let mt=q.data,zt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,Ee=q.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Lt=0;Lt<H.locationSize;Lt++)g(H.location+Lt,mt.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Lt=0;Lt<H.locationSize;Lt++)d(H.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Lt=0;Lt<H.locationSize;Lt++)M(H.location+Lt,xt/H.locationSize,pt,nt,zt*yt,(Ee+xt/H.locationSize*Lt)*yt,Rt)}else{if(q.isInstancedBufferAttribute){for(let mt=0;mt<H.locationSize;mt++)g(H.location+mt,q.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let mt=0;mt<H.locationSize;mt++)d(H.location+mt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let mt=0;mt<H.locationSize;mt++)M(H.location+mt,xt/H.locationSize,pt,nt,xt*yt,xt/H.locationSize*mt*yt,Rt)}}else if(D!==void 0){let nt=D[z];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(H.location,nt);break;case 3:i.vertexAttrib3fv(H.location,nt);break;case 4:i.vertexAttrib4fv(H.location,nt);break;default:i.vertexAttrib1fv(H.location,nt)}}}}y()}function w(){A();for(let C in n){let P=n[C];for(let L in P){let O=P[L];for(let G in O){let N=O[G];for(let D in N)h(N[D].object),delete N[D];delete O[G]}}delete n[C]}}function S(C){if(n[C.id]===void 0)return;let P=n[C.id];for(let L in P){let O=P[L];for(let G in O){let N=O[G];for(let D in N)h(N[D].object),delete N[D];delete O[G]}}delete n[C.id]}function p(C){for(let P in n){let L=n[P];for(let O in L){let G=L[O];if(G[C.id]===void 0)continue;let N=G[C.id];for(let D in N)h(N[D].object),delete N[D];delete G[C.id]}}}function v(C){for(let P in n){let L=n[P],O=C.isInstancedMesh===!0?C.id:0,G=L[O];if(G!==void 0){for(let N in G){let D=G[N];for(let z in D)h(D[z].object),delete D[z];delete G[N]}delete L[O],Object.keys(L).length===0&&delete n[P]}}}function A(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:v,releaseStatesOfProgram:p,initAttributes:_,enableAttribute:d,disableUnusedAttributes:y}}function $g(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Yg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==zn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let v=p===Bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==on&&p!==nn&&!v&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Pt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Pt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Pt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:d,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:b,maxSamples:w,samples:S}}function Zg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Nn,o=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||n!==0||s;return s=u,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,m){let x=f.clippingPlanes,_=f.clipIntersection,d=f.clipShadows,g=i.get(f);if(!s||x===null||x.length===0||r&&!d)r?h(null):c();else{let y=r?0:n,M=y*4,b=g.clippingState||null;l.value=b,b=h(x,u,M,m);for(let w=0;w!==M;++w)b[w]=e[w];g.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,m,x){let _=f!==null?f.length:0,d=null;if(_!==0){if(d=l.value,x!==!0||d===null){let g=m+_*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(d===null||d.length<g)&&(d=new Float32Array(g));for(let M=0,b=m;M!==_;++M,b+=4)a.copy(f[M]).applyMatrix4(y,o),a.normal.toArray(d,b),d[b+3]=a.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,d}}var Zf=256,Jg=3,Kg=20,md=256,gd=16,jg=3,Qg=new B,tx=new Ct,Cl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Al(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Qg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,x=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(tx));let d=new js(n,s,h);return d.position.copy(o),d.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=x,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Zf,Sl(t))}_fromTexture(t,e){t.mapping===yi||t.mapping===ki?this._setSize(t.image.length===0?Zf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Rl(t,!1,!1),n=Math.log2(t)-Jg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Rl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ex(),this._integrationMaterial=nx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/gd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-jg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(md*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ix());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function ex(){return ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${md}u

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
	`)}function nx(){return ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gd}},`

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
	`)}function ix(){return ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Kg}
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
	`)}function sx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===Yr||m===Zr)if(t.has(u)){let x=t.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let _=new aa(x.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,x=m===Yr||m===Zr,_=m===yi||m===ki;if(x||_){let d=e.get(u),g=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Cl(i)),d=x?n.fromEquirectangular(u,d):n.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),d.texture;if(d!==void 0)return d.texture;{let y=u.image;return x&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new Cl(i)),d=x?n.fromEquirectangular(u):n.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),u.addEventListener("dispose",h),d.texture):null}}}return u}function o(u,m){return m===Yr?u.mapping=yi:m===Zr&&(u.mapping=ki),u}function l(u){let m=0,x=6;for(let _=0;_<x;_++)u[_]!==void 0&&m++;return m===x}function c(u){let m=u.target;m.removeEventListener("dispose",c);let x=t.get(m);x!==void 0&&(t.delete(m),x.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let x=e.get(m);x!==void 0&&(e.delete(m),x.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function rx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&$n("WebGLRenderer: "+n+" extension not supported."),s}}}function ax(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let d in x.attributes)t.remove(x.attributes[d]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let _=r.get(x);_&&(t.remove(_),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(x){let _=x.attributes;for(let d in _)t.update(_[d],i.ARRAY_BUFFER)}function f(x){let _=x.index,d=x.attributes.position,g=0;if(d===void 0)return;let y=_!==null?_.count:d.count-1,M=d.count>=65535?$s:qs,b=new M(Math.ceil(y/3)*6,1),w=b.array;if(_!==null){let p=_.array;g=_.version;for(let v=0,A=0;v<y;v+=3){let E=p[v+0],C=p[v+1],P=p[v+2];w[A++]=E,w[A++]=C,w[A++]=C,w[A++]=P,w[A++]=P,w[A++]=E}}else{g=d.version;for(let p=0,v=0;p<y;p+=3){let A=p+0,E=p+1,C=p+2;w[v++]=A,w[v++]=E,w[v++]=E,w[v++]=C,w[v++]=C,w[v++]=A}}b.version=g;let S=r.get(x);S&&t.remove(S),r.set(x,b)}function u(x){let _=r.get(x);if(_){let d=x.index;d!==null&&_.version<d.version&&f(x)}else f(x);return r.get(x)}function m(){for(let x in s){let _=s[x].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function ox(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,f*a,m),e.update(u,n,m))}function h(f,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,m);let _=0;for(let d=0;d<m;d++)_+=u[d];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function lx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:It("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function cx(i,t,e){let n=new WeakMap,s=new le;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let A=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;m===!0&&(M=1),x===!0&&(M=2),_===!0&&(M=3);let b=o.attributes.position.count*M,w=1;b>t.maxTextureSize&&(w=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let S=new Float32Array(b*w*4*f),p=new Ar(S,b,w,f);p.type=nn,p.needsUpdate=!0;let v=M*4;for(let E=0;E<f;E++){let C=d[E],P=g[E],L=y[E],O=b*w*4*E;for(let G=0;G<C.count;G++){let N=G*v;m===!0&&(s.fromBufferAttribute(C,G),S[O+N+0]=s.x,S[O+N+1]=s.y,S[O+N+2]=s.z,S[O+N+3]=0),x===!0&&(s.fromBufferAttribute(P,G),S[O+N+4]=s.x,S[O+N+5]=s.y,S[O+N+6]=s.z,S[O+N+7]=0),_===!0&&(s.fromBufferAttribute(L,G),S[O+N+8]=s.x,S[O+N+9]=s.y,S[O+N+10]=s.z,S[O+N+11]=L.itemSize===4?s.w:1)}}u={count:f,texture:p,size:new Et(b,w)},n.set(o,u),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];let x=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function hx(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var ux={[Yc]:"LINEAR_TONE_MAPPING",[Zc]:"REINHARD_TONE_MAPPING",[Jc]:"CINEON_TONE_MAPPING",[Kc]:"ACES_FILMIC_TONE_MAPPING",[Qc]:"AGX_TONE_MAPPING",[th]:"NEUTRAL_TONE_MAPPING",[jc]:"CUSTOM_TONE_MAPPING"};function fx(i,t,e,n,s,r){let a=new fn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ne;h.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ft([0,2,0,0,2,0],2));let f=new Mo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ht(h,f),m=new Vr(-1,1,1,-1,0,1),x=null,_=null,d=!1,g,y=null,M=[],b=!1,w=performance.now();this.setSize=function(S,p){a.setSize(S,p),o!==null&&o.setSize(S,p),l!==null&&l.setSize(S,p);for(let v=0;v<M.length;v++){let A=M[v];A.setSize&&A.setSize(S,p)}},this.setEffects=function(S){M=S,b=M.length>0&&M[0].isRenderPass===!0;let p=a.width,v=a.height;M.length>0&&o===null&&(o=new fn(p,v,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),l=new fn(p,v,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&M.some(E=>E.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&c===null&&(c=new xi(p,v),r===!0&&(c.format=ei,c.type=ls)),a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let E=0;E<M.length;E++){let C=M[E];C.setSize&&C.setSize(p,v),A&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(S,p){if(d||S.toneMapping===ti&&M.length===0)return!1;if(y=p,p!==null){let v=p.width,A=p.height;(a.width!==v||a.height!==A)&&this.setSize(v,A)}return b===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=ti,!0},this.hasRenderPass=function(){return b},this.end=function(S){S.toneMapping=g,d=!0;let p=performance.now(),v=(p-w)/1e3;w=p;let A=a,E=o;for(let C=0;C<M.length;C++){let P=M[C];P.enabled!==!1&&(P.render(S,E,A,v),P.needsSwap!==!1&&(A=E,E=E===o?l:o))}if(x!==S.outputColorSpace||_!==S.toneMapping){x=S.outputColorSpace,_=S.toneMapping,f.defines={},Zt.getTransfer(x)===Qt&&(f.defines.SRGB_TRANSFER="");let C=ux[_];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=A.texture,S.setRenderTarget(y),S.render(u,m),y=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var xd=new tn,_d=new xi(1,1),yd=new Ur(1),vd=new Ar,Md=new mo,bd=new Nr,Jf=[],Kf=[],jf=new Float32Array(16),Qf=new Float32Array(9),td=new Float32Array(4);function sr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Jf[s];if(r===void 0&&(r=new Float32Array(s),Jf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Le(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function De(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Pl(i,t){let e=Kf[t];e===void 0&&(e=new Int32Array(t),Kf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function dx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2fv(this.addr,t),De(e,t)}}function mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;i.uniform3fv(this.addr,t),De(e,t)}}function gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4fv(this.addr,t),De(e,t)}}function xx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;td.set(n),i.uniformMatrix2fv(this.addr,!1,td),De(e,n)}}function _x(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;Qf.set(n),i.uniformMatrix3fv(this.addr,!1,Qf),De(e,n)}}function yx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;jf.set(n),i.uniformMatrix4fv(this.addr,!1,jf),De(e,n)}}function vx(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2iv(this.addr,t),De(e,t)}}function bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3iv(this.addr,t),De(e,t)}}function Sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4iv(this.addr,t),De(e,t)}}function wx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2uiv(this.addr,t),De(e,t)}}function Tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3uiv(this.addr,t),De(e,t)}}function Ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4uiv(this.addr,t),De(e,t)}}function Ll(i){return i.version===0&&(i.compareFunction=uh,i.needsUpdate=!0),i}function Rx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ll(_d):r=xd,e.setTexture2D(t||r,s)}function Cx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Md,s)}function Ix(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ll(yd):r=bd,e.setTextureCube(t||r,s)}function Px(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||vd,s)}function Lx(i){switch(i){case 5126:return dx;case 35664:return px;case 35665:return mx;case 35666:return gx;case 35674:return xx;case 35675:return _x;case 35676:return yx;case 5124:case 35670:return vx;case 35667:case 35671:return Mx;case 35668:case 35672:return bx;case 35669:case 35673:return Sx;case 5125:return wx;case 36294:return Ex;case 36295:return Tx;case 36296:return Ax;case 35678:case 36198:case 36298:case 36306:case 35682:return Rx;case 35679:case 36299:case 36307:return Cx;case 35680:case 36300:case 36308:case 36293:return Ix;case 36289:case 36303:case 36311:case 36292:return Px}}function Dx(i,t){i.uniform1fv(this.addr,t)}function Nx(i,t){let e=sr(t,this.size,2);i.uniform2fv(this.addr,e)}function Ux(i,t){let e=sr(t,this.size,3);i.uniform3fv(this.addr,e)}function Fx(i,t){let e=sr(t,this.size,4);i.uniform4fv(this.addr,e)}function Ox(i,t){let e=sr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Bx(i,t){let e=sr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function zx(i,t){let e=sr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function kx(i,t){i.uniform1iv(this.addr,t)}function Hx(i,t){i.uniform2iv(this.addr,t)}function Gx(i,t){i.uniform3iv(this.addr,t)}function Vx(i,t){i.uniform4iv(this.addr,t)}function Wx(i,t){i.uniform1uiv(this.addr,t)}function Xx(i,t){i.uniform2uiv(this.addr,t)}function qx(i,t){i.uniform3uiv(this.addr,t)}function $x(i,t){i.uniform4uiv(this.addr,t)}function Yx(i,t,e){let n=this.cache,s=t.length,r=Pl(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ll(_d):a=xd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Zx(i,t,e){let n=this.cache,s=t.length,r=Pl(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Md,r[a])}function Jx(i,t,e){let n=this.cache,s=t.length,r=Pl(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ll(yd):a=bd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Kx(i,t,e){let n=this.cache,s=t.length,r=Pl(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||vd,r[a])}function jx(i){switch(i){case 5126:return Dx;case 35664:return Nx;case 35665:return Ux;case 35666:return Fx;case 35674:return Ox;case 35675:return Bx;case 35676:return zx;case 5124:case 35670:return kx;case 35667:case 35671:return Hx;case 35668:case 35672:return Gx;case 35669:case 35673:return Vx;case 5125:return Wx;case 36294:return Xx;case 36295:return qx;case 36296:return $x;case 35678:case 36198:case 36298:case 36306:case 35682:return Yx;case 35679:case 36299:case 36307:return Zx;case 35680:case 36300:case 36308:case 36293:return Jx;case 36289:case 36303:case 36311:case 36292:return Kx}}var Th=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Lx(e.type)}},Ah=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jx(e.type)}},Rh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Sh=/(\w+)(\])?(\[|\.)?/g;function ed(i,t){i.seq.push(t),i.map[t.id]=t}function Qx(i,t,e){let n=i.name,s=n.length;for(Sh.lastIndex=0;;){let r=Sh.exec(n),a=Sh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ed(e,c===void 0?new Th(o,i,t):new Ah(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Rh(o),ed(e,f)),e=f}}}var nr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Qx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function nd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var t_=37297,e_=0;function n_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var id=new Ot;function i_(i){Zt._getMatrix(id,Zt.workingColorSpace,i);let t=`mat3( ${id.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(i)){case wr:return[t,"LinearTransferOETF"];case Qt:return[t,"sRGBTransferOETF"];default:return Pt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function sd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+n_(i.getShaderSource(t),o)}else return r}function s_(i,t){let e=i_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var r_={[Yc]:"Linear",[Zc]:"Reinhard",[Jc]:"Cineon",[Kc]:"ACESFilmic",[Qc]:"AgX",[th]:"Neutral",[jc]:"Custom"};function a_(i,t){let e=r_[t];return e===void 0?(Pt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Tl=new B;function o_(){Zt.getLuminanceCoefficients(Tl);let i=Tl.x.toFixed(4),t=Tl.y.toFixed(4),e=Tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ra).join(`
`)}function c_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function h_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ra(i){return i!==""}function rd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ad(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var u_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ch(i){return i.replace(u_,f_)}function f_(i,t){let e=Vt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ch(e)}var d_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function od(i){return i.replace(d_,p_)}function p_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ld(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var m_={[qr]:"SHADOWMAP_TYPE_PCF",[Qs]:"SHADOWMAP_TYPE_VSM"};function g_(i){return m_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var x_={[ki]:"ENVMAP_MODE_REFRACTION"};function __(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":x_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var y_={[Bo]:"ENVMAP_BLENDING_MULTIPLY",[wf]:"ENVMAP_BLENDING_MIX",[Ef]:"ENVMAP_BLENDING_ADD"};function v_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":y_[i.combine]||"ENVMAP_BLENDING_NONE"}function M_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=g_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=__(e),f=v_(e),u=l_(e),m=c_(r),x=s.createProgram(),_,d,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ra).join(`
`),_.length>0&&(_+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ra).join(`
`),d.length>0&&(d+=`
`)):(_=[ld(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ra).join(`
`),d=[ld(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ti?"#define TONE_MAPPING":"",e.toneMapping!==ti?Vt.tonemapping_pars_fragment:"",e.toneMapping!==ti?a_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,s_("linearToOutputTexel",e.outputColorSpace),o_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ra).join(`
`)),a=Ch(a),a=rd(a,e),a=ad(a,e),o=Ch(o),o=rd(o,e),o=ad(o,e),a=od(a),o=od(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,d=["#define varying in",e.glslVersion===dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=g+_+a,M=g+d+o,b=nd(s,s.VERTEX_SHADER,y),w=nd(s,s.FRAGMENT_SHADER,M);s.attachShader(x,b),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(E){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(x)||"",P=s.getShaderInfoLog(b)||"",L=s.getShaderInfoLog(w)||"",O=C.trim(),G=P.trim(),N=L.trim(),D=!0,z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,b,w);else{let H=sd(s,b,"vertex"),q=sd(s,w,"fragment");It("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+O+`
`+H+`
`+q)}else O!==""?Pt("WebGLProgram: Program Info Log:",O):(G===""||N==="")&&(z=!1);z&&(E.diagnostics={runnable:D,programLog:O,vertexShader:{log:G,prefix:_},fragmentShader:{log:N,prefix:d}})}s.deleteShader(b),s.deleteShader(w),p=new nr(s,x),v=h_(s,x)}let p;this.getUniforms=function(){return p===void 0&&S(this),p};let v;this.getAttributes=function(){return v===void 0&&S(this),v};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(x,t_)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=e_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=w,this}var b_=0,Ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ph(t),e.set(t,n)),n}},Ph=class{constructor(t){this.id=b_++,this.code=t,this.usedTimes=0}};function S_(i){return i===Hi||i===ta||i===ea}function w_(i,t,e,n,s,r){let a=new Rr,o=new Ih,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(p){return l.add(p),p===0?"uv":`uv${p}`}function x(p,v,A,E,C,P){let L=E.fog,O=C.geometry,G=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?E.environment:null,N=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,D=t.get(p.envMap||G,N),z=u[p.type],H=n.precision;p.precision!==null&&(H=n.getMaxPrecision(p.precision),H!==p.precision&&Pt("WebGLProgram.getParameters:",p.precision,"not supported, using",H,"instead."));let q=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,nt=q!==void 0?q.length:0,xt=0;O.morphAttributes.position!==void 0&&(xt=1),O.morphAttributes.normal!==void 0&&(xt=2),O.morphAttributes.color!==void 0&&(xt=3);let wt,Z,pt,yt;if(z){let ft=ii[z];wt=ft.vertexShader,Z=ft.fragmentShader}else{wt=p.vertexShader,Z=p.fragmentShader;let ft=o.getVertexShaderStage(p),Gt=o.getFragmentShaderStage(p);o.update(p,ft,Gt),pt=ft.id,yt=Gt.id}let Rt=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),zt=C.isInstancedMesh===!0,Ee=C.isBatchedMesh===!0,Lt=!!p.map,ee=!!p.matcap,me=!!D,$t=me&&D.isPMREMTexture===!0,Be=!!p.aoMap,be=!!p.lightMap,xn=!!p.bumpMap&&p.wireframe===!1,ge=!!p.normalMap,An=!!p.displacementMap,ze=!!p.emissiveMap,ln=!!p.metalnessMap,_n=!!p.roughnessMap,yn=p.anisotropy>0,k=p.clearcoat>0,vn=p.diffuseRoughness>0,xe=p.dispersion>0,_e=p.retroreflectivity>0,at=p.iridescence>0,Ce=p.sheen>0,Dt=p.transmission>0,Bt=yn&&!!p.anisotropyMap,I=k&&!!p.clearcoatMap,T=k&&!!p.clearcoatNormalMap,V=k&&!!p.clearcoatRoughnessMap,Q=vn&&!!p.diffuseRoughnessMap,j=at&&!!p.iridescenceMap,st=at&&!!p.iridescenceThicknessMap,ot=Ce&&!!p.sheenColorMap,J=Ce&&!!p.sheenRoughnessMap,K=!!p.specularMap,rt=!!p.specularColorMap,_t=!!p.specularIntensityMap,U=Dt&&!!p.transmissionMap,Y=Dt&&!!p.thicknessMap,tt=!!p.gradientMap,it=!!p.alphaMap,ht=p.alphaTest>0,ut=!!p.alphaHash,Nt=!!p.extensions,et=ti;p.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(et=i.toneMapping);let kt=$t?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,St={shaderID:z,shaderType:p.type,shaderName:p.name,vertexShader:wt,fragmentShader:Z,defines:p.defines,customVertexShaderID:pt,customFragmentShaderID:yt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:H,batching:Ee,batchingColor:Ee&&C._colorsTexture!==null,instancing:zt,instancingColor:zt&&C.instanceColor!==null,instancingMorph:zt&&C.morphTexture!==null,outputColorSpace:Rt===null?i.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:Zt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Lt,matcap:ee,envMap:me,envMapMode:me&&D.mapping,envMapPMREM:$t,envMapMaxLod:$t?kt.length-1:null,envMapSize:$t?kt[0].width:null,aoMap:Be,lightMap:be,bumpMap:xn,normalMap:ge,displacementMap:An,emissiveMap:ze,normalMapObjectSpace:ge&&p.normalMapType===Rf,normalMapTangentSpace:ge&&p.normalMapType===na,packedNormalMap:ge&&p.normalMapType===na&&S_(p.normalMap.format),metalnessMap:ln,roughnessMap:_n,anisotropy:yn,anisotropyMap:Bt,clearcoat:k,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:V,diffuseRoughness:vn,diffuseRoughnessMap:Q,dispersion:xe,retroreflection:_e,iridescence:at,iridescenceMap:j,iridescenceThicknessMap:st,sheen:Ce,sheenColorMap:ot,sheenRoughnessMap:J,specularMap:K,specularColorMap:rt,specularIntensityMap:_t,transmission:Dt,transmissionMap:U,thicknessMap:Y,gradientMap:tt,opaque:p.transparent===!1&&p.blending===tr&&p.alphaToCoverage===!1,alphaMap:it,alphaTest:ht,alphaHash:ut,combine:p.combine,mapUv:Lt&&m(p.map.channel),aoMapUv:Be&&m(p.aoMap.channel),lightMapUv:be&&m(p.lightMap.channel),bumpMapUv:xn&&m(p.bumpMap.channel),normalMapUv:ge&&m(p.normalMap.channel),displacementMapUv:An&&m(p.displacementMap.channel),emissiveMapUv:ze&&m(p.emissiveMap.channel),metalnessMapUv:ln&&m(p.metalnessMap.channel),roughnessMapUv:_n&&m(p.roughnessMap.channel),anisotropyMapUv:Bt&&m(p.anisotropyMap.channel),clearcoatMapUv:I&&m(p.clearcoatMap.channel),clearcoatNormalMapUv:T&&m(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&m(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&m(p.diffuseRoughnessMap.channel),iridescenceMapUv:j&&m(p.iridescenceMap.channel),iridescenceThicknessMapUv:st&&m(p.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&m(p.sheenColorMap.channel),sheenRoughnessMapUv:J&&m(p.sheenRoughnessMap.channel),specularMapUv:K&&m(p.specularMap.channel),specularColorMapUv:rt&&m(p.specularColorMap.channel),specularIntensityMapUv:_t&&m(p.specularIntensityMap.channel),transmissionMapUv:U&&m(p.transmissionMap.channel),thicknessMapUv:Y&&m(p.thicknessMap.channel),alphaMapUv:it&&m(p.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ge||yn),vertexNormals:!!O.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!O.attributes.uv&&(Lt||it),fog:!!L,useFog:p.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||O.attributes.normal===void 0&&ge===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:mt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:xt,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(ft=>ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:et,decodeVideoTexture:Lt&&p.map.isVideoTexture===!0&&Zt.getTransfer(p.map.colorSpace)===Qt,decodeVideoTextureEmissive:ze&&p.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(p.emissiveMap.colorSpace)===Qt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Pe,flipSided:p.side===ke,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Nt&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&p.extensions.multiDraw===!0||Ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return St.vertexUv1s=l.has(1),St.vertexUv2s=l.has(2),St.vertexUv3s=l.has(3),l.clear(),St}function _(p){let v=[];if(p.shaderID?v.push(p.shaderID):(v.push(p.customVertexShaderID),v.push(p.customFragmentShaderID)),p.defines!==void 0)for(let A in p.defines)v.push(A),v.push(p.defines[A]);return p.isRawShaderMaterial===!1&&(d(v,p),g(v,p)),v.push(p.customProgramCacheKey),v.join()}function d(p,v){p.push(v.precision),p.push(v.outputColorSpace),p.push(v.envMapMode),p.push(v.envMapPMREM),p.push(v.envMapMaxLod),p.push(v.envMapSize),p.push(v.mapUv),p.push(v.alphaMapUv),p.push(v.lightMapUv),p.push(v.aoMapUv),p.push(v.bumpMapUv),p.push(v.normalMapUv),p.push(v.displacementMapUv),p.push(v.emissiveMapUv),p.push(v.metalnessMapUv),p.push(v.roughnessMapUv),p.push(v.anisotropyMapUv),p.push(v.clearcoatMapUv),p.push(v.clearcoatNormalMapUv),p.push(v.clearcoatRoughnessMapUv),p.push(v.diffuseRoughnessMapUv),p.push(v.iridescenceMapUv),p.push(v.iridescenceThicknessMapUv),p.push(v.sheenColorMapUv),p.push(v.sheenRoughnessMapUv),p.push(v.specularMapUv),p.push(v.specularColorMapUv),p.push(v.specularIntensityMapUv),p.push(v.transmissionMapUv),p.push(v.thicknessMapUv),p.push(v.combine),p.push(v.fogExp2),p.push(v.sizeAttenuation),p.push(v.morphTargetsCount),p.push(v.numSunLights),p.push(v.numDirLights),p.push(v.numPointLights),p.push(v.numSpotLights),p.push(v.numSpotLightMaps),p.push(v.numHemiLights),p.push(v.numRectAreaLights),p.push(v.numSunLightShadows),p.push(v.numDirLightShadows),p.push(v.numPointLightShadows),p.push(v.numSpotLightShadows),p.push(v.numSpotLightShadowsWithMaps),p.push(v.numLightProbeGrids),p.push(v.shadowMapType),p.push(v.toneMapping),p.push(v.numClippingPlanes),p.push(v.numClipIntersection),p.push(v.depthPacking)}function g(p,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function y(p){let v=u[p.type],A;if(v){let E=ii[v];A=Vf.clone(E.uniforms)}else A=p.uniforms;return A}function M(p,v){let A=h.get(v);return A!==void 0?++A.usedTimes:(A=new M_(i,v,p,s),c.push(A),h.set(v,A)),A}function b(p){if(--p.usedTimes===0){let v=c.indexOf(p);c[v]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function w(p){o.remove(p)}function S(){o.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:y,acquireProgram:M,releaseProgram:b,releaseShaderCache:w,programs:c,dispose:S}}function E_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function T_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function cd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function hd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,x,_,d,g){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:m,material:x,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:d,group:g},i[t]=y):(y.id=u.id,y.object=u,y.geometry=m,y.material=x,y.materialVariant=a(u),y.groupOrder=_,y.renderOrder=u.renderOrder,y.z=d,y.group=g),t++,y}function l(u,m,x,_,d,g,y){y.reversedDepth===!0&&(d=-d);let M=o(u,m,x,_,d,g);x.transmission>0?n.push(M):x.transparent===!0?s.push(M):e.push(M)}function c(u,m,x,_,d,g){let y=o(u,m,x,_,d,g);x.transmission>0?n.unshift(y):x.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,m){e.length>1&&e.sort(u||T_),n.length>1&&n.sort(m||cd),s.length>1&&s.sort(m||cd)}function f(){for(let u=t,m=i.length;u<m;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function A_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new hd,i.set(n,[a])):s>=r.length?(a=new hd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function R_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new Ct};break;case"SpotLight":e={position:new B,direction:new B,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function C_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var I_=0;function P_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function L_(i){let t=new R_,e=C_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new Jt,a=new Jt;function o(c){let h=0,f=0,u=0,m=0,x=0,_=0,d=0,g=0,y=0,M=0,b=0,w=0,S=0,p=0,v=0,A=0;c.sort(P_);for(let C=0,P=c.length;C<P;C++){let L=c[C],O=L.color,G=L.intensity,N=L.distance,D=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Hi?D=L.shadow.map.texture:D=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=O.r*G,f+=O.g*G,u+=O.b*G;else if(L.isSunLight){let z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let H=L.shadow,q=e.get(L);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[x]=q,n.sunShadowMap[x]=D;let nt=H.getViewportCount();for(let xt=0;xt<nt;xt++)n.sunShadowMatrix[_+xt]=H.getMatrix(xt),n.sunShadowCascade[_+xt]=H._cascadeData[xt];_+=nt,x++}n.sun[m]=z,m++}else if(L.isDirectionalLight){let z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let H=L.shadow,q=e.get(L);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=D,n.directionalShadowMatrix[d]=L.shadow.matrix,w++}n.directional[d]=z,d++}else if(L.isSpotLight){let z=t.get(L);z.position.setFromMatrixPosition(L.matrixWorld),z.color.copy(O).multiplyScalar(G),z.distance=N,z.coneCos=Math.cos(L.angle),z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),z.decay=L.decay,n.spot[y]=z;let H=L.shadow;if(L.map&&(n.spotLightMap[v]=L.map,v++,H.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[y]=H.matrix,L.castShadow){let q=e.get(L);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,n.spotShadow[y]=q,n.spotShadowMap[y]=D,p++}y++}else if(L.isRectAreaLight){let z=t.get(L);z.color.copy(O).multiplyScalar(G),z.halfWidth.set(L.width*.5,0,0),z.halfHeight.set(0,L.height*.5,0),n.rectArea[M]=z,M++}else if(L.isPointLight){let z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),z.distance=L.distance,z.decay=L.decay,L.castShadow){let H=L.shadow,q=e.get(L);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,q.shadowCameraNear=H.camera.near,q.shadowCameraFar=H.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=D,n.pointShadowMatrix[g]=L.shadow.matrix,S++}n.point[g]=z,g++}else if(L.isHemisphereLight){let z=t.get(L);z.skyColor.copy(L.color).multiplyScalar(G),z.groundColor.copy(L.groundColor).multiplyScalar(G),n.hemi[b]=z,b++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let E=n.hash;(E.sunLength!==m||E.directionalLength!==d||E.pointLength!==g||E.spotLength!==y||E.rectAreaLength!==M||E.hemiLength!==b||E.numSunShadows!==x||E.numDirectionalShadows!==w||E.numPointShadows!==S||E.numSpotShadows!==p||E.numSpotMaps!==v)&&(n.sun.length=m,n.directional.length=d,n.spot.length=y,n.rectArea.length=M,n.point.length=g,n.hemi.length=b,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+v-A,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=A,E.sunLength=m,E.directionalLength=d,E.pointLength=g,E.spotLength=y,E.rectAreaLength=M,E.hemiLength=b,E.numSunShadows=x,E.numDirectionalShadows=w,E.numPointShadows=S,E.numSpotShadows=p,E.numSpotMaps=v,n.version=I_++)}function l(c,h){let f=0,u=0,m=0,x=0,_=0,d=0,g=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let b=c[y];if(b.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(g),f++}else if(b.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),u++}else if(b.isSpotLight){let w=n.spot[x];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),x++}else if(b.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(b.isPointLight){let w=n.point[m];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),m++}else if(b.isHemisphereLight){let w=n.hemi[d];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(g),d++}}}return{setup:o,setupView:l,state:n}}function ud(i){let t=new L_(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function D_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ud(i),t.set(s,[o])):r>=a.length?(o=new ud(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var N_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U_=`uniform sampler2D shadow_pass;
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
}`,F_=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],O_=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],fd=new Jt,sa=new B,wh=new B;function B_(i,t,e){let n=new Di,s=new Et,r=new Et,a=new le,o=new bo,l=new So,c={},h=e.maxTextureSize,f={[zi]:ke,[ke]:zi,[Pe]:Pe},u=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:N_,fragmentShader:U_}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let x=new ne;x.setAttribute("position",new ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ht(x,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qr;let g=this.type;this.render=function(S,p,v){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||S.length===0)return;this.type===Oo&&(Pt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qr);let A=i.getRenderTarget(),E=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),P=i.state;P.setBlending(rs),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let L=g!==this.type;L&&p.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(G=>G.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,G=S.length;O<G;O++){let N=S[O],D=N.shadow;if(D===void 0){Pt("WebGLShadowMap:",N,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let z=D.getFrameExtents();s.multiply(z),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,D.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=H,D.map===null||L===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Qs){if(N.isPointLight){Pt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new fn(s.x,s.y,{format:Hi,type:Bn,minFilter:Qe,magFilter:Qe,generateMipmaps:!1}),D.map.texture.name=N.name+".shadowMap",D.map.depthTexture=new xi(s.x,s.y,nn),D.map.depthTexture.name=N.name+".shadowMapDepth",D.map.depthTexture.format=Yn,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=ve,D.map.depthTexture.magFilter=ve}else N.isPointLight?(D.map=new aa(s.x),D.map.depthTexture=new Ur(s.x,On)):(D.map=new fn(s.x,s.y),D.map.depthTexture=new xi(s.x,s.y,On)),D.map.depthTexture.name=N.name+".shadowMap",D.map.depthTexture.format=Yn,this.type===qr?(D.map.depthTexture.compareFunction=H?hh:ch,D.map.depthTexture.minFilter=Qe,D.map.depthTexture.magFilter=Qe):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=ve,D.map.depthTexture.magFilter=ve);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let q=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();N.isPointLight!==!0&&D.updateMatrices(N,v);let nt=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:v.layers;for(let xt=0;xt<q;xt++){let wt=D.getCamera(xt);if(N.isPointLight){let Z=D.camera,pt=D.matrix,yt=N.distance||Z.far;yt!==Z.far&&(Z.far=yt,Z.updateProjectionMatrix()),sa.setFromMatrixPosition(N.matrixWorld),Z.position.copy(sa),wh.copy(Z.position),wh.add(F_[xt]),Z.up.copy(O_[xt]),Z.lookAt(wh),Z.updateMatrixWorld(),pt.makeTranslation(-sa.x,-sa.y,-sa.z),fd.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),D._frustum.setFromProjectionMatrix(fd,Z.coordinateSystem,Z.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,xt),i.clear();else{xt===0&&(i.setRenderTarget(D.map),i.clear());let Z=D.getViewport(xt);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),P.viewport(a)}n=D.getFrustum(xt),b(p,v,wt,N,nt,this.type)}D.isPointLightShadow!==!0&&this.type===Qs&&y(D,v),D.needsUpdate=!1}g=this.type,d.needsUpdate=!1,i.setRenderTarget(A,E,C)};function y(S,p){let v=t.update(_);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null?S.mapPass=new fn(s.x,s.y,{format:Hi,type:Bn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(p,null,v,u,_,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value.set(S.map.width,S.map.height),m.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(p,null,v,m,_,null)}function M(S,p,v,A){let E=null,C=v.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)E=C;else if(E=v.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let P=E.uuid,L=p.uuid,O=c[P];O===void 0&&(O={},c[P]=O);let G=O[L];G===void 0&&(G=E.clone(),O[L]=G,p.addEventListener("dispose",w)),E=G}if(E.visible=p.visible,E.wireframe=p.wireframe,A===Qs?E.side=p.shadowSide!==null?p.shadowSide:p.side:E.side=p.shadowSide!==null?p.shadowSide:f[p.side],E.alphaMap=p.alphaMap,E.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,E.map=p.map,E.clipShadows=p.clipShadows,E.clippingPlanes=p.clippingPlanes,E.clipIntersection=p.clipIntersection,E.displacementMap=p.displacementMap,E.displacementScale=p.displacementScale,E.displacementBias=p.displacementBias,E.wireframeLinewidth=p.wireframeLinewidth,E.linewidth=p.linewidth,v.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let P=i.properties.get(E);P.light=v}return E}function b(S,p,v,A,E,C){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===Qs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,S.matrixWorld);let O=t.update(S),G=S.material;if(Array.isArray(G)){let N=O.groups;for(let D=0,z=N.length;D<z;D++){let H=N[D],q=G[H.materialIndex];if(q&&q.visible){let nt=M(S,q,A,C);S.onBeforeShadow(i,S,p,v,O,nt,H),i.renderBufferDirect(v,null,O,nt,S,H),S.onAfterShadow(i,S,p,v,O,nt,H)}}}else if(G.visible){let N=M(S,G,A,C);S.onBeforeShadow(i,S,p,v,O,N,null),i.renderBufferDirect(v,null,O,N,S,null),S.onAfterShadow(i,S,p,v,O,N,null)}}let L=S.children;for(let O=0,G=L.length;O<G;O++)b(L[O],p,v,A,E,C)}function w(S){S.target.removeEventListener("dispose",w);for(let v in c){let A=c[v],E=S.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}function z_(i,t){function e(){let U=!1,Y=new le,tt=null,it=new le(0,0,0,0);return{setMask:function(ht){tt!==ht&&!U&&(i.colorMask(ht,ht,ht,ht),tt=ht)},setLocked:function(ht){U=ht},setClear:function(ht,ut,Nt,et,kt){kt===!0&&(ht*=et,ut*=et,Nt*=et),Y.set(ht,ut,Nt,et),it.equals(Y)===!1&&(i.clearColor(ht,ut,Nt,et),it.copy(Y))},reset:function(){U=!1,tt=null,it.set(-1,0,0,0)}}}function n(){let U=!1,Y=!1,tt=null,it=null,ht=null;return{setReversed:function(ut){if(Y!==ut){let Nt=t.get("EXT_clip_control");ut?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),Y=ut;let et=ht;ht=null,this.setClear(et)}},getReversed:function(){return Y},setTest:function(ut){ut?mt(i.DEPTH_TEST):zt(i.DEPTH_TEST)},setMask:function(ut){tt!==ut&&!U&&(i.depthMask(ut),tt=ut)},setFunc:function(ut){if(Y&&(ut=Bf[ut]),it!==ut){switch(ut){case no:i.depthFunc(i.NEVER);break;case io:i.depthFunc(i.ALWAYS);break;case so:i.depthFunc(i.LESS);break;case ks:i.depthFunc(i.LEQUAL);break;case ro:i.depthFunc(i.EQUAL);break;case ao:i.depthFunc(i.GEQUAL);break;case oo:i.depthFunc(i.GREATER);break;case lo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=ut}},setLocked:function(ut){U=ut},setClear:function(ut){ht!==ut&&(ht=ut,Y&&(ut=1-ut),i.clearDepth(ut))},reset:function(){U=!1,tt=null,it=null,ht=null,Y=!1}}}function s(){let U=!1,Y=null,tt=null,it=null,ht=null,ut=null,Nt=null,et=null,kt=null;return{setTest:function(St){U||(St?mt(i.STENCIL_TEST):zt(i.STENCIL_TEST))},setMask:function(St){Y!==St&&!U&&(i.stencilMask(St),Y=St)},setFunc:function(St,ft,Gt){(tt!==St||it!==ft||ht!==Gt)&&(i.stencilFunc(St,ft,Gt),tt=St,it=ft,ht=Gt)},setOp:function(St,ft,Gt){(ut!==St||Nt!==ft||et!==Gt)&&(i.stencilOp(St,ft,Gt),ut=St,Nt=ft,et=Gt)},setLocked:function(St){U=St},setClear:function(St){kt!==St&&(i.clearStencil(St),kt=St)},reset:function(){U=!1,Y=null,tt=null,it=null,ht=null,ut=null,Nt=null,et=null,kt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},m=new WeakMap,x=[],_=null,d=!1,g=null,y=null,M=null,b=null,w=null,S=null,p=null,v=new Ct(0,0,0),A=0,E=!1,C=null,P=null,L=null,O=null,G=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,z=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(H)[1]),D=z>=1):H.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),D=z>=2);let q=null,nt={},xt=i.getParameter(i.SCISSOR_BOX),wt=i.getParameter(i.VIEWPORT),Z=new le().fromArray(xt),pt=new le().fromArray(wt);function yt(U,Y,tt,it){let ht=new Uint8Array(4),ut=i.createTexture();i.bindTexture(U,ut),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<tt;Nt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(Y+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return ut}let Rt={};Rt[i.TEXTURE_2D]=yt(i.TEXTURE_2D,i.TEXTURE_2D,1),Rt[i.TEXTURE_CUBE_MAP]=yt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[i.TEXTURE_2D_ARRAY]=yt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Rt[i.TEXTURE_3D]=yt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(i.DEPTH_TEST),a.setFunc(ks),ge(!1),An(Vc),mt(i.CULL_FACE),be(rs);function mt(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function zt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Ee(U,Y){return U===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Y&&u[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),u[i.DRAW_FRAMEBUFFER]=Y,u[i.READ_FRAMEBUFFER]=Y,!0):u[U]===Y?!1:(i.bindFramebuffer(U,Y),u[U]=Y,!0)}function Lt(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),u[U]||null}function ee(U,Y){let tt=x,it=!1;if(U){tt=m.get(Y),tt===void 0&&(tt=[],m.set(Y,tt));let ht=U.textures;if(tt.length!==ht.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let ut=0,Nt=ht.length;ut<Nt;ut++)tt[ut]=i.COLOR_ATTACHMENT0+ut;tt.length=ht.length,it=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,it=!0);it&&i.drawBuffers(tt)}function me(U){return _!==U?(i.useProgram(U),_=U,!0):!1}let $t={[as]:i.FUNC_ADD,[of]:i.FUNC_SUBTRACT,[lf]:i.FUNC_REVERSE_SUBTRACT};$t[cf]=i.MIN,$t[hf]=i.MAX;let Be={[uf]:i.ZERO,[ff]:i.ONE,[df]:i.SRC_COLOR,[qc]:i.SRC_ALPHA,[yf]:i.SRC_ALPHA_SATURATE,[xf]:i.DST_COLOR,[mf]:i.DST_ALPHA,[pf]:i.ONE_MINUS_SRC_COLOR,[$c]:i.ONE_MINUS_SRC_ALPHA,[_f]:i.ONE_MINUS_DST_COLOR,[gf]:i.ONE_MINUS_DST_ALPHA,[vf]:i.CONSTANT_COLOR,[Mf]:i.ONE_MINUS_CONSTANT_COLOR,[bf]:i.CONSTANT_ALPHA,[Sf]:i.ONE_MINUS_CONSTANT_ALPHA};function be(U,Y,tt,it,ht,ut,Nt,et,kt,St){if(U===rs){d===!0&&(zt(i.BLEND),d=!1);return}if(d===!1&&(mt(i.BLEND),d=!0),U!==af){if(U!==g||St!==E){if((y!==as||w!==as)&&(i.blendEquation(i.FUNC_ADD),y=as,w=as),St)switch(U){case tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $r:i.blendFunc(i.ONE,i.ONE);break;case Wc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:It("WebGLState: Invalid blending: ",U);break}else switch(U){case tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Wc:It("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xc:It("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:It("WebGLState: Invalid blending: ",U);break}M=null,b=null,S=null,p=null,v.set(0,0,0),A=0,g=U,E=St}return}ht=ht||Y,ut=ut||tt,Nt=Nt||it,(Y!==y||ht!==w)&&(i.blendEquationSeparate($t[Y],$t[ht]),y=Y,w=ht),(tt!==M||it!==b||ut!==S||Nt!==p)&&(i.blendFuncSeparate(Be[tt],Be[it],Be[ut],Be[Nt]),M=tt,b=it,S=ut,p=Nt),(et.equals(v)===!1||kt!==A)&&(i.blendColor(et.r,et.g,et.b,kt),v.copy(et),A=kt),g=U,E=!1}function xn(U,Y){U.side===Pe?zt(i.CULL_FACE):mt(i.CULL_FACE);let tt=U.side===ke;Y&&(tt=!tt),ge(tt),U.blending===tr&&U.transparent===!1?be(rs):be(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let it=U.stencilWrite;o.setTest(it),it&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ln(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ge(U){C!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),C=U)}function An(U){U!==sf?(mt(i.CULL_FACE),U!==P&&(U===Vc?i.cullFace(i.BACK):U===rf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):zt(i.CULL_FACE),P=U}function ze(U){U!==L&&(D&&i.lineWidth(U),L=U)}function ln(U,Y,tt){U?(mt(i.POLYGON_OFFSET_FILL),(O!==Y||G!==tt)&&(O=Y,G=tt,a.getReversed()&&(Y=-Y,tt=-tt),i.polygonOffset(Y,tt))):zt(i.POLYGON_OFFSET_FILL)}function _n(U){U?mt(i.SCISSOR_TEST):zt(i.SCISSOR_TEST)}function yn(U){U===void 0&&(U=i.TEXTURE0+N-1),q!==U&&(i.activeTexture(U),q=U)}function k(U,Y,tt){tt===void 0&&(q===null?tt=i.TEXTURE0+N-1:tt=q);let it=nt[tt];it===void 0&&(it={type:void 0,texture:void 0},nt[tt]=it),(it.type!==U||it.texture!==Y)&&(q!==tt&&(i.activeTexture(tt),q=tt),i.bindTexture(U,Y||Rt[U]),it.type=U,it.texture=Y)}function vn(){let U=nt[q];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function xe(){try{i.compressedTexImage2D(...arguments)}catch(U){It("WebGLState:",U)}}function _e(){try{i.compressedTexImage3D(...arguments)}catch(U){It("WebGLState:",U)}}function at(){try{i.texSubImage2D(...arguments)}catch(U){It("WebGLState:",U)}}function Ce(){try{i.texSubImage3D(...arguments)}catch(U){It("WebGLState:",U)}}function Dt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){It("WebGLState:",U)}}function Bt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){It("WebGLState:",U)}}function I(){try{i.texStorage2D(...arguments)}catch(U){It("WebGLState:",U)}}function T(){try{i.texStorage3D(...arguments)}catch(U){It("WebGLState:",U)}}function V(){try{i.texImage2D(...arguments)}catch(U){It("WebGLState:",U)}}function Q(){try{i.texImage3D(...arguments)}catch(U){It("WebGLState:",U)}}function j(U){return f[U]!==void 0?f[U]:i.getParameter(U)}function st(U,Y){f[U]!==Y&&(i.pixelStorei(U,Y),f[U]=Y)}function ot(U){Z.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Z.copy(U))}function J(U){pt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),pt.copy(U))}function K(U,Y){let tt=c.get(Y);tt===void 0&&(tt=new WeakMap,c.set(Y,tt));let it=tt.get(U);it===void 0&&(it=i.getUniformBlockIndex(Y,U.name),i.uniformBlockBinding(Y,it,it),tt.set(U,it))}function rt(U,Y,tt){let ht=c.get(Y).get(U);l[ht]!==tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,ht,tt),l[ht]=tt)}function _t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},q=null,nt={},u={},l={},m=new WeakMap,x=[],_=null,d=!1,g=null,y=null,M=null,b=null,w=null,S=null,p=null,v=new Ct(0,0,0),A=0,E=!1,C=null,P=null,L=null,O=null,G=null,Z.set(0,0,i.canvas.width,i.canvas.height),pt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:zt,bindFramebuffer:Ee,getBoundFramebuffer:Lt,drawBuffers:ee,useProgram:me,setBlending:be,setMaterial:xn,setFlipSided:ge,setCullFace:An,setLineWidth:ze,setPolygonOffset:ln,setScissorTest:_n,activeTexture:yn,bindTexture:k,unbindTexture:vn,compressedTexImage2D:xe,compressedTexImage3D:_e,texImage2D:V,texImage3D:Q,pixelStorei:st,getParameter:j,updateUBOMapping:K,uniformBlockBinding:rt,texStorage2D:I,texStorage3D:T,texSubImage2D:at,texSubImage3D:Ce,compressedTexSubImage2D:Dt,compressedTexSubImage3D:Bt,scissor:ot,viewport:J,reset:_t}}function k_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,h=new WeakMap,f=new Set,u,m=new WeakMap,x=new Set,_=new FinalizationRegistry(I=>x.delete(I)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return d?new OffscreenCanvas(I,T):Er("canvas")}function y(I,T,V){let Q=1,j=Bt(I);if((j.width>V||j.height>V)&&(Q=V/Math.max(j.width,j.height)),Q<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let st=Math.floor(Q*j.width),ot=Math.floor(Q*j.height);u===void 0&&(u=g(st,ot));let J=T?g(st,ot):u;return J.width=st,J.height=ot,J.getContext("2d").drawImage(I,0,0,st,ot),Pt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+st+"x"+ot+")."),J}else return"data"in I&&Pt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),I;return I}function M(I){return I.type===nn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function b(I){i.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(I,T,V,Q,j,st=!1){if(I!==null){if(i[I]!==void 0)return i[I];Pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ot;Q&&(ot=t.get("EXT_texture_norm16"),ot||Pt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=T;if(T===i.RED&&(V===i.FLOAT&&(J=i.R32F),V===i.HALF_FLOAT&&(J=i.R16F),V===i.UNSIGNED_BYTE&&(J=i.R8),V===i.UNSIGNED_SHORT&&ot&&(J=ot.R16_EXT),V===i.SHORT&&ot&&(J=ot.R16_SNORM_EXT)),T===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.R8UI),V===i.UNSIGNED_SHORT&&(J=i.R16UI),V===i.UNSIGNED_INT&&(J=i.R32UI),V===i.BYTE&&(J=i.R8I),V===i.SHORT&&(J=i.R16I),V===i.INT&&(J=i.R32I)),T===i.RG&&(V===i.FLOAT&&(J=i.RG32F),V===i.HALF_FLOAT&&(J=i.RG16F),V===i.UNSIGNED_BYTE&&(J=i.RG8),V===i.UNSIGNED_SHORT&&ot&&(J=ot.RG16_EXT),V===i.SHORT&&ot&&(J=ot.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RG8UI),V===i.UNSIGNED_SHORT&&(J=i.RG16UI),V===i.UNSIGNED_INT&&(J=i.RG32UI),V===i.BYTE&&(J=i.RG8I),V===i.SHORT&&(J=i.RG16I),V===i.INT&&(J=i.RG32I)),T===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGB8UI),V===i.UNSIGNED_SHORT&&(J=i.RGB16UI),V===i.UNSIGNED_INT&&(J=i.RGB32UI),V===i.BYTE&&(J=i.RGB8I),V===i.SHORT&&(J=i.RGB16I),V===i.INT&&(J=i.RGB32I)),T===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),V===i.UNSIGNED_INT&&(J=i.RGBA32UI),V===i.BYTE&&(J=i.RGBA8I),V===i.SHORT&&(J=i.RGBA16I),V===i.INT&&(J=i.RGBA32I)),T===i.RGB&&(V===i.UNSIGNED_SHORT&&ot&&(J=ot.RGB16_EXT),V===i.SHORT&&ot&&(J=ot.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),T===i.RGBA){let K=st?wr:Zt.getTransfer(j);V===i.FLOAT&&(J=i.RGBA32F),V===i.HALF_FLOAT&&(J=i.RGBA16F),V===i.UNSIGNED_BYTE&&(J=K===Qt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&ot&&(J=ot.RGBA16_EXT),V===i.SHORT&&ot&&(J=ot.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function p(I,T){let V;return I?T===null||T===On||T===ls?V=i.DEPTH24_STENCIL8:T===nn?V=i.DEPTH32F_STENCIL8:T===er&&(V=i.DEPTH24_STENCIL8,Pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===On||T===ls?V=i.DEPTH_COMPONENT24:T===nn?V=i.DEPTH_COMPONENT32F:T===er&&(V=i.DEPTH_COMPONENT16),V}function v(I,T){return M(I)===!0||I.isFramebufferTexture&&I.minFilter!==ve&&I.minFilter!==Qe?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function A(I){let T=new WeakRef(I);n.get(I).__ref=T,x.add(T),_.register(I,T,T)}function E(I){let T=n.get(I).__ref;T!==void 0&&(x.delete(T),_.unregister(T))}function C(I){L(I.target)}function P(I){O(I.target)}function L(I){I.removeEventListener("dispose",C),E(I),N(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&f.delete(I)}function O(I){I.removeEventListener("dispose",P),E(I),z(I)}function G(){for(let I of x){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?O(T):L(T))}x.clear(),f.clear()}function N(I){let T=n.get(I);if(T.__webglInit===void 0)return;let V=I.source,Q=m.get(V);if(Q){let j=Q[T.__cacheKey];j.usedTimes--,j.usedTimes===0&&D(I),Object.keys(Q).length===0&&m.delete(V)}n.remove(I)}function D(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let V=I.source,Q=m.get(V);delete Q[T.__cacheKey],a.memory.textures--}function z(I){let T=n.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let V=I.depthTexture;if(V&&V.renderTarget===I&&L(V),I.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(T.__webglFramebuffer[j]))for(let st=0;st<T.__webglFramebuffer[j].length;st++)i.deleteFramebuffer(T.__webglFramebuffer[j][st]);else i.deleteFramebuffer(T.__webglFramebuffer[j]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[j])}else{if(Array.isArray(T.__webglFramebuffer))for(let j=0;j<T.__webglFramebuffer.length;j++)i.deleteFramebuffer(T.__webglFramebuffer[j]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let j=0;j<T.__webglColorRenderbuffer.length;j++)T.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[j]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Q=I.textures;for(let j=0,st=Q.length;j<st;j++){let ot=n.get(Q[j]);ot.__webglTexture&&(i.deleteTexture(ot.__webglTexture),a.memory.textures--),n.remove(Q[j])}n.remove(I)}let H=0;function q(){H=0}function nt(){return H}function xt(I){H=I}function wt(){let I=H;return I>=s.maxTextures&&Pt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,I}function Z(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function pt(I,T){let V=n.get(I);if(I.isVideoTexture&&Ce(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&V.__version!==I.version){let Q=I.image;if(Q===null)Pt("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Pt("WebGLRenderer: Texture marked for update but image is incomplete");else{be(V,I,T);return}}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+T)}function yt(I,T){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){be(V,I,T);return}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+T)}function Rt(I,T){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){be(V,I,T);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+T)}function mt(I,T){let V=n.get(I);if(I.version>0&&V.__version!==I.version){xn(V,I,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+T)}let zt={[Un]:i.REPEAT,[qn]:i.CLAMP_TO_EDGE,[co]:i.MIRRORED_REPEAT},Ee={[ve]:i.NEAREST,[zo]:i.NEAREST_MIPMAP_NEAREST,[nh]:i.NEAREST_MIPMAP_LINEAR,[Qe]:i.LINEAR,[Tf]:i.LINEAR_MIPMAP_NEAREST,[os]:i.LINEAR_MIPMAP_LINEAR},Lt={[If]:i.NEVER,[uh]:i.ALWAYS,[Pf]:i.LESS,[ch]:i.LEQUAL,[Lf]:i.EQUAL,[hh]:i.GEQUAL,[Df]:i.GREATER,[Nf]:i.NOTEQUAL};function ee(I,T){let V=T.magFilter,Q=T.minFilter;if(T.type===nn&&T.format!==Yn&&T.format!==ei&&t.has("OES_texture_float_linear")===!1&&((V!==ve||Q!==ve&&Q!==zo)&&$n("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=ve,Q=Q!==ve&&Q!==Qe&&T.mipmaps.length>0?zo:ve),i.texParameteri(I,i.TEXTURE_WRAP_S,zt[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,zt[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,zt[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Ee[V]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Ee[Q]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Lt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ve||T.minFilter!==nh&&T.minFilter!==os||T.type===nn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function me(I,T){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",C),A(T));let Q=T.source,j=m.get(Q);j===void 0&&(j={},m.set(Q,j));let st=Z(T);if(st!==I.__cacheKey){j[st]===void 0&&(j[st]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),j[st].usedTimes++;let ot=j[I.__cacheKey];ot!==void 0&&(j[I.__cacheKey].usedTimes--,ot.usedTimes===0&&D(T)),I.__cacheKey=st,I.__webglTexture=j[st].texture}return V}function $t(I,T,V){return Math.floor(Math.floor(I/V)/T)}function Be(I,T,V,Q){let st=I.updateRanges;if(st.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,V,Q,T.data);else{st.sort((_t,U)=>_t.start-U.start);let ot=0;for(let _t=1;_t<st.length;_t++){let U=st[ot],Y=st[_t],tt=U.start+U.count,it=$t(Y.start,T.width,4),ht=$t(U.start,T.width,4);Y.start<=tt+1&&it===ht&&$t(Y.start+Y.count-1,T.width,4)===it?U.count=Math.max(U.count,Y.start+Y.count-U.start):(++ot,st[ot]=Y)}st.length=ot+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),rt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let _t=0,U=st.length;_t<U;_t++){let Y=st[_t],tt=Math.floor(Y.start/4),it=Math.ceil(Y.count/4),ht=tt%T.width,ut=Math.floor(tt/T.width),Nt=it,et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,ut),e.texSubImage2D(i.TEXTURE_2D,0,ht,ut,Nt,et,V,Q,T.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,rt)}}function be(I,T,V){let Q=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Q=i.TEXTURE_3D);let j=me(I,T),st=T.source;e.bindTexture(Q,I.__webglTexture,i.TEXTURE0+V);let ot=n.get(st);if(st.version!==ot.__version||j===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let et=Zt.getPrimaries(Zt.workingColorSpace),kt=T.colorSpace===vi?null:Zt.getPrimaries(T.colorSpace),St=T.colorSpace===vi||et===kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let K=y(T.image,!1,s.maxTextureSize);K=Dt(T,K);let rt=r.convert(T.format,T.colorSpace),_t=r.convert(T.type),U=S(T.internalFormat,rt,_t,T.normalized,T.colorSpace,T.isVideoTexture);ee(Q,T);let Y,tt=T.mipmaps,it=T.isVideoTexture!==!0,ht=ot.__version===void 0||j===!0,ut=st.dataReady,Nt=v(T,K);if(T.isDepthTexture)U=p(T.format===ei,T.type),ht&&(it?e.texStorage2D(i.TEXTURE_2D,1,U,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,U,K.width,K.height,0,rt,_t,null));else if(T.isDataTexture)if(tt.length>0){it&&ht&&e.texStorage2D(i.TEXTURE_2D,Nt,U,tt[0].width,tt[0].height);for(let et=0,kt=tt.length;et<kt;et++)Y=tt[et],it?ut&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Y.width,Y.height,rt,_t,Y.data):e.texImage2D(i.TEXTURE_2D,et,U,Y.width,Y.height,0,rt,_t,Y.data);T.generateMipmaps=!1}else it?(ht&&e.texStorage2D(i.TEXTURE_2D,Nt,U,K.width,K.height),ut&&Be(T,K,rt,_t)):e.texImage2D(i.TEXTURE_2D,0,U,K.width,K.height,0,rt,_t,K.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){it&&ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,U,tt[0].width,tt[0].height,K.depth);for(let et=0,kt=tt.length;et<kt;et++)if(Y=tt[et],T.format!==zn)if(rt!==null)if(it){if(ut)if(T.layerUpdates.size>0){let St=xh(Y.width,Y.height,T.format,T.type);for(let ft of T.layerUpdates){let Gt=Y.data.subarray(ft*St/Y.data.BYTES_PER_ELEMENT,(ft+1)*St/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,ft,Y.width,Y.height,1,rt,Gt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,Y.width,Y.height,K.depth,rt,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,U,Y.width,Y.height,K.depth,0,Y.data,0,0);else Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,Y.width,Y.height,K.depth,rt,_t,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,U,Y.width,Y.height,K.depth,0,rt,_t,Y.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{it&&ht&&e.texStorage2D(i.TEXTURE_2D,Nt,U,tt[0].width,tt[0].height);for(let et=0,kt=tt.length;et<kt;et++)Y=tt[et],T.format!==zn?rt!==null?it?ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,Y.width,Y.height,rt,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,et,U,Y.width,Y.height,0,Y.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?ut&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Y.width,Y.height,rt,_t,Y.data):e.texImage2D(i.TEXTURE_2D,et,U,Y.width,Y.height,0,rt,_t,Y.data)}else if(T.isDataArrayTexture)if(it){if(ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,U,K.width,K.height,K.depth),ut)if(T.layerUpdates.size>0){let et=xh(K.width,K.height,T.format,T.type);for(let kt of T.layerUpdates){let St=K.data.subarray(kt*et/K.data.BYTES_PER_ELEMENT,(kt+1)*et/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,kt,K.width,K.height,1,rt,_t,St)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,rt,_t,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,U,K.width,K.height,K.depth,0,rt,_t,K.data);else if(T.isData3DTexture)it?(ht&&e.texStorage3D(i.TEXTURE_3D,Nt,U,K.width,K.height,K.depth),ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,rt,_t,K.data)):e.texImage3D(i.TEXTURE_3D,0,U,K.width,K.height,K.depth,0,rt,_t,K.data);else if(T.isFramebufferTexture){if(ht)if(it)e.texStorage2D(i.TEXTURE_2D,Nt,U,K.width,K.height);else{let et=K.width,kt=K.height;for(let St=0;St<Nt;St++)e.texImage2D(i.TEXTURE_2D,St,U,et,kt,0,rt,_t,null),et>>=1,kt>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let et=i.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==et){et.appendChild(K),f.add(T),et.onpaint=Gt=>{let Te=Gt.changedElements;for(let Rn of f)Te.includes(Rn.image)&&(Rn.needsUpdate=!0)},et.requestPaint();return}let kt;try{kt=et.getElementImageDefaultSize(K)}catch(Gt){if(Gt.name!=="InvalidStateError")throw Gt;et.requestPaint();return}let St=Math.ceil(kt.width),ft=Math.ceil(kt.height);if(St===0||ft===0)return;(ht||I.__width!==St||I.__height!==ft)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,St,ft,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=St,I.__height=ft),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:St,height:ft}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(tt.length>0){if(it&&ht){let et=Bt(tt[0]);e.texStorage2D(i.TEXTURE_2D,Nt,U,et.width,et.height)}for(let et=0,kt=tt.length;et<kt;et++)Y=tt[et],it?ut&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,rt,_t,Y):e.texImage2D(i.TEXTURE_2D,et,U,rt,_t,Y);T.generateMipmaps=!1}else if(it){if(ht){let et=Bt(K);e.texStorage2D(i.TEXTURE_2D,Nt,U,et.width,et.height)}ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt,_t,K)}else e.texImage2D(i.TEXTURE_2D,0,U,rt,_t,K);M(T)&&T.mipmapsAutoUpdate===!0&&b(Q),ot.__version=st.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function xn(I,T,V){if(T.image.length!==6)return;let Q=me(I,T),j=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+V);let st=n.get(j);if(j.version!==st.__version||Q===!0){e.activeTexture(i.TEXTURE0+V);let ot=Zt.getPrimaries(Zt.workingColorSpace),J=T.colorSpace===vi?null:Zt.getPrimaries(T.colorSpace),K=T.colorSpace===vi||ot===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let rt=T.isCompressedTexture||T.image[0].isCompressedTexture,_t=T.image[0]&&T.image[0].isDataTexture,U=[];for(let ft=0;ft<6;ft++)!rt&&!_t?U[ft]=y(T.image[ft],!0,s.maxCubemapSize):U[ft]=_t?T.image[ft].image:T.image[ft],U[ft]=Dt(T,U[ft]);let Y=U[0],tt=r.convert(T.format,T.colorSpace),it=r.convert(T.type),ht=S(T.internalFormat,tt,it,T.normalized,T.colorSpace),ut=T.isVideoTexture!==!0,Nt=st.__version===void 0||Q===!0,et=j.dataReady,kt=v(T,Y);ee(i.TEXTURE_CUBE_MAP,T);let St;if(T.isDepthTexture){if(ht=p(T.format===ei,T.type),Nt)if(ut)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ht,Y.width,Y.height);else for(let ft=0;ft<6;ft++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ht,Y.width,Y.height,0,tt,it,null)}else if(rt){ut&&Nt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,kt,ht,Y.width,Y.height);for(let ft=0;ft<6;ft++){St=U[ft].mipmaps;for(let Gt=0;Gt<St.length;Gt++){let Te=St[Gt];T.format!==zn?tt!==null?ut?et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Gt,0,0,Te.width,Te.height,tt,Te.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Gt,ht,Te.width,Te.height,0,Te.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ut?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Gt,0,0,Te.width,Te.height,tt,it,Te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Gt,ht,Te.width,Te.height,0,tt,it,Te.data)}}}else{if(St=T.mipmaps,ut&&Nt){St.length>0&&kt++;let ft=Bt(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,kt,ht,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(_t){ut?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,U[ft].width,U[ft].height,tt,it,U[ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ht,U[ft].width,U[ft].height,0,tt,it,U[ft].data);for(let Gt=0;Gt<St.length;Gt++){let Rn=St[Gt].image[ft].image;ut?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Gt+1,0,0,Rn.width,Rn.height,tt,it,Rn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Gt+1,ht,Rn.width,Rn.height,0,tt,it,Rn.data)}}else{ut?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,tt,it,U[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ht,tt,it,U[ft]);for(let Gt=0;Gt<St.length;Gt++){let Te=St[Gt];ut?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Gt+1,0,0,tt,it,Te.image[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Gt+1,ht,tt,it,Te.image[ft])}}}M(T)&&T.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),st.__version=j.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function ge(I,T,V,Q,j,st){let ot=r.convert(V.format,V.colorSpace),J=r.convert(V.type),K=S(V.internalFormat,ot,J,V.normalized,V.colorSpace),rt=n.get(T),_t=n.get(V);if(_t.__renderTarget=T,!rt.__hasExternalTextures){let U=Math.max(1,T.width>>st),Y=Math.max(1,T.height>>st);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,st,K,U,Y,T.depth,0,ot,J,null):e.texImage2D(j,st,K,U,Y,0,ot,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),at(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,j,_t.__webglTexture,0,_e(T)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,j,_t.__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function An(I,T,V){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let Q=T.depthTexture,j=Q&&Q.isDepthTexture?Q.type:null,st=p(T.stencilBuffer,j),ot=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;at(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(T),st,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(T),st,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,st,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,I)}else{let Q=T.textures;for(let j=0;j<Q.length;j++){let st=Q[j],ot=r.convert(st.format,st.colorSpace),J=r.convert(st.type),K=S(st.internalFormat,ot,J,st.normalized,st.colorSpace);at(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(T),K,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(T),K,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,K,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ze(I,T,V){let Q=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(T.depthTexture);j.__renderTarget=T;let st=Q?T.depthTexture.image[0]:T.depthTexture.image;(!j.__webglTexture||st.width!==T.width||st.height!==T.height)&&(st.width=T.width,st.height=T.height,T.depthTexture.needsUpdate=!0),Q?mt(T.depthTexture,0):pt(T.depthTexture,0);let ot=j.__webglTexture,J=_e(T),K=Q?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,rt=T.depthTexture.format===ei?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Yn)at(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,K,ot,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,rt,K,ot,0);else if(T.depthTexture.format===ei)at(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,K,ot,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,rt,K,ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ln(I){let T=n.get(I),V=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let Q=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Q){let j=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Q.removeEventListener("dispose",j)};Q.addEventListener("dispose",j),T.__depthDisposeCallback=j}T.__boundDepthTexture=Q}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(V)for(let Q=0;Q<6;Q++)ze(T.__webglFramebuffer[Q],I,Q);else I.texture.mipmaps.length>0?ze(T.__webglFramebuffer[0],I,0):ze(T.__webglFramebuffer,I,0);else if(V){T.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[Q]),T.__webglDepthbuffer[Q]===void 0)T.__webglDepthbuffer[Q]=i.createRenderbuffer(),An(T.__webglDepthbuffer[Q],I,!1);else{let j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=T.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,st)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),An(T.__webglDepthbuffer,I,!1);else{let j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,st)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function _n(I,T,V){let Q=n.get(I);T!==void 0&&ge(Q.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&ln(I)}function yn(I){let T=I.texture,V=n.get(I),Q=n.get(T);I.addEventListener("dispose",P),A(I);let j=I.textures,st=I.isWebGLCubeRenderTarget===!0,ot=j.length>1;if(ot||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=T.version,a.memory.textures++),st){V.__webglFramebuffer=[];for(let J=0;J<6;J++)if(T.mipmaps.length>0){V.__webglFramebuffer[J]=[];for(let K=0;K<T.mipmaps.length;K++)V.__webglFramebuffer[J][K]=i.createFramebuffer()}else V.__webglFramebuffer[J]=i.createFramebuffer()}else{if(T.mipmaps.length>0){V.__webglFramebuffer=[];for(let J=0;J<T.mipmaps.length;J++)V.__webglFramebuffer[J]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(ot)for(let J=0,K=j.length;J<K;J++){let rt=n.get(j[J]);rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&at(I)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let J=0;J<j.length;J++){let K=j[J];V.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[J]);let rt=r.convert(K.format,K.colorSpace),_t=r.convert(K.type),U=S(K.internalFormat,rt,_t,K.normalized,K.colorSpace,I.isXRRenderTarget===!0),Y=_e(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,U,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,V.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),An(V.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),ee(i.TEXTURE_CUBE_MAP,T);for(let J=0;J<6;J++)if(T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)ge(V.__webglFramebuffer[J][K],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else ge(V.__webglFramebuffer[J],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);M(T)?b(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(ot){for(let J=0,K=j.length;J<K;J++){let rt=j[J],_t=n.get(rt),U=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(U=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(U,_t.__webglTexture),ee(U,rt),ge(V.__webglFramebuffer,I,rt,i.COLOR_ATTACHMENT0+J,U,0),M(rt)&&b(U)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(J=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,Q.__webglTexture),ee(J,T),T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)ge(V.__webglFramebuffer[K],I,T,i.COLOR_ATTACHMENT0,J,K);else ge(V.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,J,0);M(T)?b(J):T.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&ln(I)}function k(I){let T=I.textures;for(let V=0,Q=T.length;V<Q;V++){let j=T[V];if(M(j)&&j.mipmapsAutoUpdate===!0){let st=w(I),ot=n.get(j).__webglTexture;e.bindTexture(st,ot),b(st),e.unbindTexture()}}}let vn=[];function xe(I){if(I.samples>0){if(at(I)===!1){let T=I.textures,V=I.width,Q=I.height,j=i.COLOR_BUFFER_BIT,st=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=n.get(I),J=T.length>1;if(J)for(let rt=0;rt<T.length;rt++)e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let rt=0;rt<T.length;rt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ot.__webglColorRenderbuffer[rt]);let _t=n.get(T[rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_t,0)}i.blitFramebuffer(0,0,V,Q,0,0,V,Q,j,i.NEAREST),l===!0&&(vn.length=0,vn.push(i.COLOR_ATTACHMENT0+rt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&vn.push(st),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let rt=0;rt<T.length;rt++){e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,ot.__webglColorRenderbuffer[rt]);let _t=n.get(T[rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,_t,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function _e(I){return Math.min(s.maxSamples,I.samples)}function at(I){let T=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ce(I){let T=a.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function Dt(I,T){let V=I.colorSpace,Q=I.format,j=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==Sr&&V!==vi&&(Zt.getTransfer(V)===Qt?(Q!==zn||j!==on)&&Pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):It("WebGLTextures: Unsupported texture color space:",V)),T}function Bt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=wt,this.resetTextureUnits=q,this.getTextureUnits=nt,this.setTextureUnits=xt,this.setTexture2D=pt,this.setTexture2DArray=yt,this.setTexture3D=Rt,this.setTextureCube=mt,this.rebindTextures=_n,this.setupRenderTarget=yn,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=ln,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=at,this.dispose=G}function H_(i,t){function e(n,s=vi){let r,a=Zt.getTransfer(s);if(n===on)return i.UNSIGNED_BYTE;if(n===Ho)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Go)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ah)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ih)return i.BYTE;if(n===sh)return i.SHORT;if(n===er)return i.UNSIGNED_SHORT;if(n===ko)return i.INT;if(n===On)return i.UNSIGNED_INT;if(n===nn)return i.FLOAT;if(n===Bn)return i.HALF_FLOAT;if(n===oh)return i.ALPHA;if(n===lh)return i.RGB;if(n===zn)return i.RGBA;if(n===Yn)return i.DEPTH_COMPONENT;if(n===ei)return i.DEPTH_STENCIL;if(n===Vo)return i.RED;if(n===Wo)return i.RED_INTEGER;if(n===Hi)return i.RG;if(n===Xo)return i.RG_INTEGER;if(n===qo)return i.RGBA_INTEGER;if(n===Jr||n===Kr||n===jr||n===Qr)if(a===Qt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$o||n===Yo||n===Zo||n===Jo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ko||n===jo||n===Qo||n===tl||n===el||n===ta||n===nl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ko||n===jo)return a===Qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Qo)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===tl)return r.COMPRESSED_R11_EAC;if(n===el)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ta)return r.COMPRESSED_RG11_EAC;if(n===nl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===il)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sl)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rl)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===al)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ol)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ll)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cl)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hl)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ul)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fl)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dl)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pl)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ml)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gl)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xl||n===_l||n===yl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===xl)return a===Qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vl||n===Ml||n===ea||n===bl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===vl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var G_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V_=`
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

}`,Lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Fr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new wn({vertexShader:G_,fragmentShader:V_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ht(new an(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dh=class extends Zn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,m=null,x=null,_=typeof XRWebGLBinding<"u",d=new Lh,g={},y=e.getContextAttributes(),M=null,b=null,w=[],S=[],p=new Et,v=null,A=null,E=new Ke;E.viewport=new le;let C=new Ke;C.viewport=new le;let P=[E,C],L=new Uo,O=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let pt=w[Z];return pt===void 0&&(pt=new Ws,w[Z]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(Z){let pt=w[Z];return pt===void 0&&(pt=new Ws,w[Z]=pt),pt.getGripSpace()},this.getHand=function(Z){let pt=w[Z];return pt===void 0&&(pt=new Ws,w[Z]=pt),pt.getHandSpace()};function N(Z){let pt=S.indexOf(Z.inputSource);if(pt===-1)return;let yt=w[pt];yt!==void 0&&(yt.update(Z.inputSource,Z.frame,c||a),yt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function D(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",z);for(let Z=0;Z<w.length;Z++){let pt=S[Z];pt!==null&&(S[Z]=null,w[Z].disconnect(pt))}O=null,G=null,d.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(M),m=null,u=null,f=null,s=null,b=null,wt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(p.width,p.height,!1),A!==null){let Z=A.camera;Z.fov=A.fov,Z.zoom=A.zoom,Z.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",D),s.addEventListener("inputsourceschange",z),y.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(p),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Rt=null,mt=null;y.depth&&(mt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=y.stencil?ei:Yn,Rt=y.stencil?ls:On);let zt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(zt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new fn(u.textureWidth,u.textureHeight,{format:zn,type:on,depthTexture:new xi(u.textureWidth,u.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let yt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new fn(m.framebufferWidth,m.framebufferHeight,{format:zn,type:on,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),wt.setContext(s),wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function z(Z){for(let pt=0;pt<Z.removed.length;pt++){let yt=Z.removed[pt],Rt=S.indexOf(yt);Rt>=0&&(S[Rt]=null,w[Rt].disconnect(yt))}for(let pt=0;pt<Z.added.length;pt++){let yt=Z.added[pt],Rt=S.indexOf(yt);if(Rt===-1){for(let zt=0;zt<w.length;zt++)if(zt>=S.length){S.push(yt),Rt=zt;break}else if(S[zt]===null){S[zt]=yt,Rt=zt;break}if(Rt===-1)break}let mt=w[Rt];mt&&mt.connect(yt)}}function H(Z,pt){pt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(pt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let pt=Z.near,yt=Z.far;d.texture!==null&&(d.depthNear>0&&(pt=d.depthNear),d.depthFar>0&&(yt=d.depthFar)),L.near=C.near=E.near=pt,L.far=C.far=E.far=yt,(O!==L.near||G!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),O=L.near,G=L.far),L.layers.mask=Z.layers.mask|6,E.layers.mask=L.layers.mask&-5,C.layers.mask=L.layers.mask&-3;let Rt=Z.parent,mt=L.cameras;H(L,Rt);for(let zt=0;zt<mt.length;zt++)H(mt[zt],Rt);L.projectionMatrix.copy(E.projectionMatrix),L.projectionMatrixInverse.copy(E.projectionMatrixInverse),A===null&&Z.isPerspectiveCamera&&(A={camera:Z,fov:Z.fov,zoom:Z.zoom}),q(Z,L,Rt)};function q(Z,pt,yt){yt===null?Z.matrix.copy(pt.matrixWorld):(Z.matrix.copy(yt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(pt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(pt.projectionMatrix),Z.projectionMatrixInverse.copy(pt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=uo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(L)},this.getCameraTexture=function(Z){return g[Z]};let nt=null;function xt(Z,pt){if(h=pt.getViewerPose(c||a),x=pt,h!==null){let yt=h.views;m!==null&&(t.setRenderTargetFramebuffer(b,m.framebuffer),t.setRenderTarget(b));let Rt=!1;yt.length!==L.cameras.length&&(L.cameras.length=0,Rt=!0);for(let Lt=0;Lt<yt.length;Lt++){let ee=yt[Lt],me=null;if(m!==null)me=m.getViewport(ee);else{let Be=f.getViewSubImage(u,ee);me=Be.viewport,Lt===0&&(t.setRenderTargetTextures(b,Be.colorTexture,Be.depthStencilTexture),t.setRenderTarget(b))}let $t=P[Lt];$t===void 0&&($t=new Ke,$t.layers.enable(Lt),$t.viewport=new le,P[Lt]=$t),$t.matrix.fromArray(ee.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(ee.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(me.x,me.y,me.width,me.height),Lt===0&&(L.matrix.copy($t.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Rt===!0&&L.cameras.push($t)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let Lt=f.getDepthInformation(yt[0]);Lt&&Lt.isValid&&Lt.texture&&d.init(Lt,s.renderState)}if(mt&&mt.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let Lt=0;Lt<yt.length;Lt++){let ee=yt[Lt].camera;if(ee){let me=g[ee];me||(me=new Fr,g[ee]=me);let $t=f.getCameraImage(ee);me.sourceTexture=$t}}}}for(let yt=0;yt<w.length;yt++){let Rt=S[yt],mt=w[yt];Rt!==null&&mt!==void 0&&mt.update(Rt,pt,c||a)}nt&&nt(Z,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),x=null}let wt=new dd;wt.setAnimationLoop(xt),this.setAnimationLoop=function(Z){nt=Z},this.dispose=function(){}}},W_=new Jt,Sd=new Ot;Sd.set(-1,0,0,0,1,0,0,0,1);function X_(i,t){function e(d,g){d.matrixAutoUpdate===!0&&d.updateMatrix(),g.value.copy(d.matrix)}function n(d,g){g.color.getRGB(d.fogColor.value,ph(i)),g.isFog?(d.fogNear.value=g.near,d.fogFar.value=g.far):g.isFogExp2&&(d.fogDensity.value=g.density)}function s(d,g,y,M,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(d,g):g.isMeshLambertMaterial?(r(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(d,g),f(d,g)):g.isMeshPhongMaterial?(r(d,g),h(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(d,g),u(d,g),g.isMeshPhysicalMaterial&&m(d,g,b)):g.isMeshMatcapMaterial?(r(d,g),x(d,g)):g.isMeshDepthMaterial?r(d,g):g.isMeshDistanceMaterial?(r(d,g),_(d,g)):g.isMeshNormalMaterial?r(d,g):g.isLineBasicMaterial?(a(d,g),g.isLineDashedMaterial&&o(d,g)):g.isPointsMaterial?l(d,g,y,M):g.isSpriteMaterial?c(d,g):g.isShadowMaterial?(d.color.value.copy(g.color),d.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(d,g){d.opacity.value=g.opacity,g.color&&d.diffuse.value.copy(g.color),g.emissive&&d.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.bumpMap&&(d.bumpMap.value=g.bumpMap,e(g.bumpMap,d.bumpMapTransform),d.bumpScale.value=g.bumpScale,g.side===ke&&(d.bumpScale.value*=-1)),g.normalMap&&(d.normalMap.value=g.normalMap,e(g.normalMap,d.normalMapTransform),d.normalScale.value.copy(g.normalScale),g.side===ke&&d.normalScale.value.negate()),g.displacementMap&&(d.displacementMap.value=g.displacementMap,e(g.displacementMap,d.displacementMapTransform),d.displacementScale.value=g.displacementScale,d.displacementBias.value=g.displacementBias),g.emissiveMap&&(d.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,d.emissiveMapTransform)),g.specularMap&&(d.specularMap.value=g.specularMap,e(g.specularMap,d.specularMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest);let y=t.get(g),M=y.envMap,b=y.envMapRotation;M&&(d.envMap.value=M,d.envMapRotation.value.setFromMatrix4(W_.makeRotationFromEuler(b)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Sd),d.reflectivity.value=g.reflectivity,d.ior.value=g.ior,d.refractionRatio.value=g.refractionRatio),g.lightMap&&(d.lightMap.value=g.lightMap,d.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,d.lightMapTransform)),g.aoMap&&(d.aoMap.value=g.aoMap,d.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,d.aoMapTransform))}function a(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform))}function o(d,g){d.dashSize.value=g.dashSize,d.totalSize.value=g.dashSize+g.gapSize,d.scale.value=g.scale}function l(d,g,y,M){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.size.value=g.size*y,d.scale.value=M*.5,g.map&&(d.map.value=g.map,e(g.map,d.uvTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function c(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.rotation.value=g.rotation,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function h(d,g){d.specular.value.copy(g.specular),d.shininess.value=Math.max(g.shininess,1e-4)}function f(d,g){g.gradientMap&&(d.gradientMap.value=g.gradientMap)}function u(d,g){d.metalness.value=g.metalness,g.metalnessMap&&(d.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,d.metalnessMapTransform)),d.roughness.value=g.roughness,g.roughnessMap&&(d.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,d.roughnessMapTransform)),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)}function m(d,g,y){d.ior.value=g.ior,g.diffuseRoughness>0&&(d.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),g.sheen>0&&(d.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),d.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(d.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,d.sheenColorMapTransform)),g.sheenRoughnessMap&&(d.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,d.sheenRoughnessMapTransform))),g.clearcoat>0&&(d.clearcoat.value=g.clearcoat,d.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(d.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,d.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(d.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ke&&d.clearcoatNormalScale.value.negate())),g.dispersion>0&&(d.dispersion.value=g.dispersion),g.retroreflectivity>0&&(d.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(d.iridescence.value=g.iridescence,d.iridescenceIOR.value=g.iridescenceIOR,d.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(d.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,d.iridescenceMapTransform)),g.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),g.transmission>0&&(d.transmission.value=g.transmission,d.transmissionSamplerMap.value=y.texture,d.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(d.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,d.transmissionMapTransform)),d.thickness.value=g.thickness,g.thicknessMap&&(d.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=g.attenuationDistance,d.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(d.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(d.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=g.specularIntensity,d.specularColor.value.copy(g.specularColor),g.specularColorMap&&(d.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,d.specularColorMapTransform)),g.specularIntensityMap&&(d.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,d.specularIntensityMapTransform))}function x(d,g){g.matcap&&(d.matcap.value=g.matcap)}function _(d,g){let y=t.get(g).light;d.referencePosition.value.setFromMatrixPosition(y.matrixWorld),d.nearDistance.value=y.shadow.camera.near,d.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function q_(i,t,e,n){let s={},r={};function a(y,M){let b=M.program;n.uniformBlockBinding(y,b,s[y.id])}function o(y,M){let b=s[y.id];b===void 0&&(x(y),b=l(y),s[y.id]=b,y.addEventListener("dispose",d));let w=M.program;n.updateUBOMapping(y,w);let S=t.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function l(y){let M=i.createBuffer(),b=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,b,w),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(y){let M=s[y.id],b=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,p=b.length;S<p;S++){let v=b[S];if(Array.isArray(v))for(let A=0,E=v.length;A<E;A++)h(v[A],S,A,w);else h(v,S,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,M,b,w){if(u(y,M,b,w)===!0){let S=y.__offset,p=y.value;if(Array.isArray(p)){let v=0;for(let A=0;A<p.length;A++){let E=p[A],C=_(E,!0);f(E,y.__data,v),v+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,y.__data)}}function f(y,M,b){typeof y=="number"||typeof y=="boolean"?M[b]=y:y.isMatrix3?(M[b]=y.elements[0],M[b+1]=y.elements[1],M[b+2]=y.elements[2],M[b+3]=0,M[b+4]=y.elements[3],M[b+5]=y.elements[4],M[b+6]=y.elements[5],M[b+7]=0,M[b+8]=y.elements[6],M[b+9]=y.elements[7],M[b+10]=y.elements[8],M[b+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-b),b):y.toArray(M,b)}function u(y,M,b,w){let S=y.value,p=M+"_"+b;if(Array.isArray(S)){w[p]===void 0&&(w[p]=[]);let v=w[p],A=!1;for(let E=0;E<S.length;E++)m(S[E],v,E)===!0&&(A=!0);return A}return m(S,w,p)}function m(y,M,b){if(M[b]===void 0)return typeof y=="number"||typeof y=="boolean"?M[b]=y:ArrayBuffer.isView(y)?M[b]=y.slice():M[b]=y.clone(),!0;{let w=M[b];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return M[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function x(y){let M=y.uniforms,b=0,w=16;for(let p=0,v=M.length;p<v;p++){let A=Array.isArray(M[p])?M[p]:[M[p]];for(let E=0,C=A.length;E<C;E++){let P=A[E],L=Array.isArray(P.value)?P.value:[P.value],O=Array.isArray(M[p])||Array.isArray(P.value),G=b;for(let D=0,z=L.length;D<z;D++){let H=L[D],q=_(H,O),nt=b%w,xt=nt%q.boundary,wt=nt+xt;b+=xt,wt!==0&&w-wt<q.storage&&(b+=w-wt),D===0&&(G=b),b+=q.storage}let N=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new N((b-G)/Float32Array.BYTES_PER_ELEMENT),P.__offset=G}}let S=b%w;return S>0&&(b+=w-S),y.__size=b,y.__cache={},this}function _(y,M){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Pt("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function d(y){let M=y.target;M.removeEventListener("dispose",d),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var $_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ni=null;function Y_(){return ni===null&&(ni=new Lr($_,16,16,Hi,Bn),ni.name="DFG_LUT",ni.minFilter=Qe,ni.magFilter=Qe,ni.wrapS=qn,ni.wrapT=qn,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}var Il=class{constructor(t={}){let{canvas:e=Uf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:m=on}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let _=m,d=new Set([qo,Xo,Wo]),g=new Set([on,On,er,ls,Ho,Go]),y=new Uint32Array(4),M=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,p=[],v=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,C=!1,P=null,L=null,O=null,G=null;this._outputColorSpace=Fe;let N=0,D=0,z=null,H=-1,q=null,nt=new le,xt=new le,wt=null,Z=new Ct(0),pt=0,yt=e.width,Rt=e.height,mt=1,zt=null,Ee=null,Lt=new le(0,0,yt,Rt),ee=new le(0,0,yt,Rt),me=!1,$t=new Di,Be=new go,be=!1,xn=!1,ge=new Jt,An=new B,ze=new le,ln={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_n=!1;function yn(){return z===null?mt:1}let k=n;function vn(R,F){return e.getContext(R,F)}let xe,_e,at,Ce,Dt,Bt,I,T,V,Q,j,st,ot,J,K,rt,_t,U,Y,tt,it,ht,ut;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",kt,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",ft,!1),k===null){let F="webgl2";if(k=vn(F,R),k===null)throw vn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Nt()}catch(R){throw e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),It("WebGLRenderer: "+R.message),R}function Nt(){xe=new rx(k),xe.init(),it=new H_(k,xe),_e=new Yg(k,xe,t,it),at=new z_(k,xe),_e.reversedDepthBuffer&&u&&at.buffers.depth.setReversed(!0),L=k.createFramebuffer(),O=k.createFramebuffer(),G=k.createFramebuffer(),Ce=new lx(k),Dt=new E_,Bt=new k_(k,xe,at,Dt,_e,it,Ce),I=new sx(E),T=new om(k),ht=new qg(k,T),V=new ax(k,T,Ce,ht),Q=new hx(k,V,T,ht,Ce),U=new cx(k,_e,Bt),K=new Zg(Dt),j=new w_(E,I,xe,_e,ht,K),st=new X_(E,Dt),ot=new A_,J=new D_(xe),_t=new Xg(E,I,at,Q,x,l),rt=new B_(E,Q,_e),ut=new q_(k,Ce,_e,at),Y=new $g(k,xe,Ce),tt=new ox(k,xe,Ce),Ce.programs=j.programs,E.capabilities=_e,E.extensions=xe,E.properties=Dt,E.renderLists=ot,E.shadowMap=rt,E.state=at,E.info=Ce}_!==on&&(A=new fx(_,e.width,e.height,o,s,r));let et=new Dh(E,k);this.xr=et,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let R=xe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=xe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(R){R===void 0||R===mt||(mt=R,this.setSize(yt,Rt,!1))},this.getSize=function(R){return R.set(yt,Rt)},this.setSize=function(R,F,$=!0){if(et.isPresenting){Pt("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=R,Rt=F,e.width=Math.floor(R*mt),e.height=Math.floor(F*mt),$===!0&&(e.style.width=R+"px",e.style.height=F+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,R,F)},this.getDrawingBufferSize=function(R){return R.set(yt*mt,Rt*mt).floor()},this.setDrawingBufferSize=function(R,F,$){yt=R,Rt=F,mt=$,e.width=Math.floor(R*$),e.height=Math.floor(F*$),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,R,F)},this.setEffects=function(R){if(_===on){It("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let F=0;F<R.length;F++)if(R[F].isOutputPass===!0){Pt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(nt)},this.getViewport=function(R){return R.copy(Lt)},this.setViewport=function(R,F,$,W){R.isVector4?Lt.set(R.x,R.y,R.z,R.w):Lt.set(R,F,$,W),at.viewport(nt.copy(Lt).multiplyScalar(yn()).round())},this.getScissor=function(R){return R.copy(ee)},this.setScissor=function(R,F,$,W){R.isVector4?ee.set(R.x,R.y,R.z,R.w):ee.set(R,F,$,W),at.scissor(xt.copy(ee).multiplyScalar(yn()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(R){at.setScissorTest(me=R)},this.setOpaqueSort=function(R){zt=R},this.setTransparentSort=function(R){Ee=R},this.getClearColor=function(R){return R.copy(_t.getClearColor())},this.setClearColor=function(){_t.setClearColor(...arguments)},this.getClearAlpha=function(){return _t.getClearAlpha()},this.setClearAlpha=function(){_t.setClearAlpha(...arguments)},this.clear=function(R=!0,F=!0,$=!0){let W=0;if(R){let X=!1;if(z!==null){let lt=z.texture.format;X=d.has(lt)}if(X){let lt=z.texture.type,vt=g.has(lt),ct=_t.getClearColor(),gt=_t.getClearAlpha(),Tt=ct.r,Ut=ct.g,Yt=ct.b;vt?(y[0]=Tt,y[1]=Ut,y[2]=Yt,y[3]=gt,k.clearBufferuiv(k.COLOR,0,y)):(M[0]=Tt,M[1]=Ut,M[2]=Yt,M[3]=gt,k.clearBufferiv(k.COLOR,0,M))}else W|=k.COLOR_BUFFER_BIT}F&&(W|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),P=R},this.dispose=function(){e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),A!==null&&A.dispose(),_t.dispose(),ot.dispose(),J.dispose(),Bt.dispose(),Dt.dispose(),I.dispose(),Q.dispose(),V.dispose(),ht.dispose(),ut.dispose(),j.dispose(),et.dispose(),et.removeEventListener("sessionstart",jh),et.removeEventListener("sessionend",Qh),qi.stop()};function kt(R){R.preventDefault(),Tr("WebGLRenderer: Context Lost."),C=!0}function St(){Tr("WebGLRenderer: Context Restored."),C=!1;let R=Ce.autoReset,F=rt.enabled,$=rt.autoUpdate,W=rt.needsUpdate,X=rt.type;Nt(),Ce.autoReset=R,rt.enabled=F,rt.autoUpdate=$,rt.needsUpdate=W,rt.type=X}function ft(R){It("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Gt(R){let F=R.target;F.removeEventListener("dispose",Gt),Te(F)}function Te(R){Rn(R),Dt.remove(R)}function Rn(R){let F=Dt.get(R).programs;F!==void 0&&(F.forEach(function($){j.releaseProgram($)}),(R.isShaderMaterial||R.isNodeMaterial)&&j.releaseShaderCache(R))}this.renderBufferDirect=function(R,F,$,W,X,lt){F===null&&(F=ln);let vt=X.isMesh&&X.matrixWorld.determinantAffine()<0,ct=rp(R,F,$,W,X);at.setMaterial(W,vt);let gt=$.index,Tt=1;if(W.wireframe===!0){if(gt=V.getWireframeAttribute($),gt===void 0)return;Tt=2}let Ut=$.drawRange,Yt=$.attributes.position,bt=Ut.start*Tt,Wt=(Ut.start+Ut.count)*Tt;lt!==null&&(bt=Math.max(bt,lt.start*Tt),Wt=Math.min(Wt,(lt.start+lt.count)*Tt)),gt!==null?(bt=Math.max(bt,0),Wt=Math.min(Wt,gt.count)):Yt!=null&&(bt=Math.max(bt,0),Wt=Math.min(Wt,Yt.count));let Se=Wt-bt;if(Se<0||Se===1/0)return;ht.setup(X,W,ct,$,gt);let ue,re=Y;if(gt!==null&&(ue=T.get(gt),re=tt,re.setIndex(ue)),X.isMesh)W.wireframe===!0?(at.setLineWidth(W.wireframeLinewidth*yn()),re.setMode(k.LINES)):re.setMode(k.TRIANGLES);else if(X.isLine){let Ve=W.linewidth;Ve===void 0&&(Ve=1),at.setLineWidth(Ve*yn()),X.isLineSegments?re.setMode(k.LINES):X.isLineLoop?re.setMode(k.LINE_LOOP):re.setMode(k.LINE_STRIP)}else X.isPoints?re.setMode(k.POINTS):X.isSprite&&re.setMode(k.TRIANGLES);if(X.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))re.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ve=X._multiDrawStarts,Mt=X._multiDrawCounts,Ze=X._multiDrawCount,jt=gt?T.get(gt).bytesPerElement:1,$i=Dt.get(W).currentProgram.getUniforms();for(let We=0;We<Ze;We++)$i.setValue(k,"_gl_DrawID",We),re.render(Ve[We]/jt,Mt[We])}else if(X.isInstancedMesh)re.renderInstances(bt,Se,X.count);else if($.isInstancedBufferGeometry){let Ve=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Mt=Math.min($.instanceCount,Ve);re.renderInstances(bt,Se,Mt)}else re.render(bt,Se)};function Kh(R,F,$,W){P!==null&&R.isNodeMaterial&&P.setObject(W,R),be===!0&&K.setState(R,$,!1),R.transparent===!0&&R.side===Pe&&R.forceSinglePass===!1?(R.side=ke,R.needsUpdate=!0,or(R,F,W),R.side=zi,R.needsUpdate=!0,or(R,F,W),R.side=Pe):or(R,F,W)}this.compile=function(R,F,$=null){$===null&&($=R),P!==null&&P.renderStart(R,F,$),S=J.get($),S.init(F),v.push(S),$.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),R!==$&&R.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),P!==null&&P.updateLights(S.state.lightsArray),xn=this.localClippingEnabled,be=K.init(this.clippingPlanes,xn),be===!0&&K.setGlobalState(this.clippingPlanes,F),P!==null&&rt.render(S.state.shadowsArray,$,F);let W=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let lt=X.material;if(lt)if(Array.isArray(lt))for(let vt=0;vt<lt.length;vt++){let ct=lt[vt];Kh(ct,$,F,X),W.add(ct)}else Kh(lt,$,F,X),W.add(lt)}),S=v.pop(),P!==null&&P.renderEnd(),W},this.compileAsync=function(R,F,$=null){let W=this.compile(R,F,$);return new Promise(X=>{function lt(){if(W.forEach(function(vt){let gt=Dt.get(vt).currentProgram;(gt===void 0||gt.isReady())&&W.delete(vt)}),W.size===0){X(R);return}setTimeout(lt,10)}xe.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let Ql=null;function ip(R){Ql&&Ql(R)}function jh(){qi.stop()}function Qh(){qi.start()}let qi=new dd;qi.setAnimationLoop(ip),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(R){Ql=R,et.setAnimationLoop(R),R===null?qi.stop():qi.start()},et.addEventListener("sessionstart",jh),et.addEventListener("sessionend",Qh),this.render=function(R,F){if(F!==void 0&&F.isCamera!==!0){It("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;P!==null&&P.renderStart(R,F);let $=et.enabled===!0&&et.isPresenting===!0,W=A!==null&&(z===null||$)&&A.begin(E,z);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(F),F=et.getCamera()),R.isScene===!0&&R.onBeforeRender(E,R,F,z),S=J.get(R,v.length),S.init(F),S.state.textureUnits=Bt.getTextureUnits(),v.push(S),ge.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Be.setFromArrayCamera(F):$t.setFromProjectionMatrix(ge,bn,F.reversedDepth),xn=this.localClippingEnabled,be=K.init(this.clippingPlanes,xn),w=ot.get(R,p.length),w.init(),p.push(w),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let vt=E.xr.getDepthSensingMesh();vt!==null&&tc(vt,F,-1/0,E.sortObjects)}tc(R,F,0,E.sortObjects),w.finish(),P!==null&&P.updateLights(S.state.lightsArray),E.sortObjects===!0&&w.sort(zt,Ee),_n=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,_n&&_t.addToRenderList(w,R),this.info.autoReset===!0&&this.info.reset(),be===!0&&K.beginShadows();let X=S.state.shadowsArray;if(rt.render(X,R,F),be===!0&&K.endShadows(),(W&&A.hasRenderPass())===!1){let vt=w.opaque,ct=w.transmissive;if(S.setupLights(),F.isArrayCamera){let gt=F.cameras;if(ct.length>0)for(let Tt=0,Ut=gt.length;Tt<Ut;Tt++){let Yt=gt[Tt];eu(vt,ct,R,Yt)}_n&&_t.render(R);for(let Tt=0,Ut=gt.length;Tt<Ut;Tt++){let Yt=gt[Tt];tu(w,R,Yt,Yt.viewport)}}else ct.length>0&&eu(vt,ct,R,F),_n&&_t.render(R),tu(w,R,F)}z!==null&&D===0&&(Bt.updateMultisampleRenderTarget(z),Bt.updateRenderTargetMipmap(z)),W&&A.end(E),R.isScene===!0&&R.onAfterRender(E,R,F),ht.resetDefaultState(),H=-1,q=null,v.pop(),v.length>0?(S=v[v.length-1],Bt.setTextureUnits(S.state.textureUnits),be===!0&&K.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,p.pop(),p.length>0?w=p[p.length-1]:w=null,P!==null&&P.renderEnd()};function tc(R,F,$,W){if(R.visible===!1)return;if(R.layers.test(F.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(F);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){let vt=F.isArrayCamera?Be:$t;if(!R.frustumCulled||R.intersectsFrustum(vt)){W&&ze.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ge);let ct=Q.update(R),gt=R.material;gt.visible&&w.push(R,ct,gt,$,ze.z,null,F)}}else if(R.isMesh||R.isLine||R.isPoints){let vt=F.isArrayCamera?Be:$t;if(!R.frustumCulled||R.intersectsFrustum(vt)){let ct=Q.update(R),gt=R.material;if(W&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ze.copy(R.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),ze.copy(ct.boundingSphere.center)),ze.applyMatrix4(R.matrixWorld).applyMatrix4(ge)),Array.isArray(gt)){let Tt=ct.groups;for(let Ut=0,Yt=Tt.length;Ut<Yt;Ut++){let bt=Tt[Ut],Wt=gt[bt.materialIndex];Wt&&Wt.visible&&w.push(R,ct,Wt,$,ze.z,bt,F)}}else gt.visible&&w.push(R,ct,gt,$,ze.z,null,F)}}}let lt=R.children;for(let vt=0,ct=lt.length;vt<ct;vt++)tc(lt[vt],F,$,W)}function tu(R,F,$,W){let{opaque:X,transmissive:lt,transparent:vt}=R;S.setupLightsView($),be===!0&&K.setGlobalState(E.clippingPlanes,$),W&&at.viewport(nt.copy(W)),X.length>0&&ma(X,F,$),lt.length>0&&ma(lt,F,$),vt.length>0&&ma(vt,F,$),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function eu(R,F,$,W){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let bt=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new fn(1,1,{generateMipmaps:!0,type:bt?Bn:on,minFilter:os,samples:Math.max(4,_e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Zt.workingColorSpace})}let lt=S.state.transmissionRenderTarget[W.id],vt=W.viewport||nt;lt.setSize(vt.z*E.transmissionResolutionScale,vt.w*E.transmissionResolutionScale);let ct=E.getRenderTarget(),gt=E.getActiveCubeFace(),Tt=E.getActiveMipmapLevel();E.setRenderTarget(lt),E.getClearColor(Z),pt=E.getClearAlpha(),pt<1&&E.setClearColor(16777215,.5),E.clear(),_n&&_t.render($);let Ut=E.toneMapping;E.toneMapping=ti;let Yt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),be===!0&&K.setGlobalState(E.clippingPlanes,W),ma(R,$,W),Bt.updateMultisampleRenderTarget(lt),Bt.updateRenderTargetMipmap(lt),xe.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let Wt=0,Se=F.length;Wt<Se;Wt++){let ue=F[Wt],{object:re,geometry:Ve,material:Mt,group:Ze}=ue;if(Mt.side===Pe&&re.layers.test(W.layers)){let jt=Mt.side;Mt.side=ke,Mt.needsUpdate=!0,nu(re,$,W,Ve,Mt,Ze),Mt.side=jt,Mt.needsUpdate=!0,bt=!0}}bt===!0&&(Bt.updateMultisampleRenderTarget(lt),Bt.updateRenderTargetMipmap(lt))}E.setRenderTarget(ct,gt,Tt),E.setClearColor(Z,pt),Yt!==void 0&&(W.viewport=Yt),E.toneMapping=Ut}function ma(R,F,$){let W=F.isScene===!0?F.overrideMaterial:null;for(let X=0,lt=R.length;X<lt;X++){let vt=R[X],{object:ct,geometry:gt,group:Tt}=vt,Ut=vt.material;Ut.allowOverride===!0&&W!==null&&(Ut=W),ct.layers.test($.layers)&&nu(ct,F,$,gt,Ut,Tt)}}function nu(R,F,$,W,X,lt){P!==null&&X.isNodeMaterial&&P.setObject(R,X),R.onBeforeRender(E,F,$,W,X,lt),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(E,F,$,W,R,lt),X.transparent===!0&&X.side===Pe&&X.forceSinglePass===!1?(X.side=ke,X.needsUpdate=!0,E.renderBufferDirect($,F,W,X,R,lt),X.side=zi,X.needsUpdate=!0,E.renderBufferDirect($,F,W,X,R,lt),X.side=Pe):E.renderBufferDirect($,F,W,X,R,lt),R.onAfterRender(E,F,$,W,X,lt)}function iu(R){let F=0;for(let $ of R)$.texture!==null&&F++;return F}function or(R,F,$){F.isScene!==!0&&(F=ln);let W=Dt.get(R),X=S.state.lights,lt=S.state.shadowsArray,vt=X.state.version,ct=j.getParameters(R,X.state,lt,F,$,S.state.lightProbeGridArray),gt=j.getProgramCacheKey(ct),Tt=W.programs;W.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?F.environment:null,W.fog=F.fog;let Ut=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;W.envMap=I.get(R.envMap||W.environment,Ut),W.envMapRotation=W.environment!==null&&R.envMap===null?F.environmentRotation:R.envMapRotation,Tt===void 0&&(R.addEventListener("dispose",Gt),Tt=new Map,W.programs=Tt,W.programVariants=new Map);let Yt=Tt.get(gt);if(Yt!==void 0){if(W.currentProgram===Yt&&W.lightsStateVersion===vt)return ru(R,ct),Yt}else ct.uniforms=j.getUniforms(R),P!==null&&R.isNodeMaterial&&P.build(R,$,ct),R.onBeforeCompile(ct,E),Yt=j.acquireProgram(ct,gt),Tt.set(gt,Yt),W.uniforms=ct.uniforms;let bt=W.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(bt.clippingPlanes=K.uniform),ru(R,ct),W.needsLights=op(R),W.lightsStateVersion=vt,W.needsLights&&(bt.ambientLightColor.value=X.state.ambient,bt.sunLights.value=X.state.sun,bt.sunLightShadows.value=X.state.sunShadow,bt.directionalLights.value=X.state.directional,bt.directionalLightShadows.value=X.state.directionalShadow,bt.spotLights.value=X.state.spot,bt.spotLightShadows.value=X.state.spotShadow,bt.rectAreaLights.value=X.state.rectArea,bt.ltc_1.value=X.state.rectAreaLTC1,bt.ltc_2.value=X.state.rectAreaLTC2,bt.pointLights.value=X.state.point,bt.pointLightShadows.value=X.state.pointShadow,bt.hemisphereLights.value=X.state.hemi,bt.sunShadowMatrix.value=X.state.sunShadowMatrix,bt.sunShadowCascade.value=X.state.sunShadowCascade,bt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,bt.spotLightMatrix.value=X.state.spotLightMatrix,bt.spotLightMap.value=X.state.spotLightMap,bt.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=iu(S.state.lightProbeGridArray),W.currentProgram=Yt,W.uniformsList=null,Yt}function sp(R,F,$,W,X){let lt=Dt.get(R),vt=lt.currentProgram.id+","+W+","+X,ct=lt.programVariants.get(vt);return ct===void 0?(ct=or(R,F,$),lt.programVariants.set(vt,ct)):(lt.currentProgram=ct,lt.uniformsList=null,lt.outputColorSpace=W,lt.toneMapping=X),ct}function su(R){if(R.uniformsList===null){let F=R.currentProgram.getUniforms();R.uniformsList=nr.seqWithValue(F.seq,R.uniforms)}return R.uniformsList}function ru(R,F){let $=Dt.get(R);$.outputColorSpace=F.outputColorSpace,$.batching=F.batching,$.batchingColor=F.batchingColor,$.instancing=F.instancing,$.instancingColor=F.instancingColor,$.instancingMorph=F.instancingMorph,$.skinning=F.skinning,$.morphTargets=F.morphTargets,$.morphNormals=F.morphNormals,$.morphColors=F.morphColors,$.morphTargetsCount=F.morphTargetsCount,$.numClippingPlanes=F.numClippingPlanes,$.numIntersection=F.numClipIntersection,$.vertexAlphas=F.vertexAlphas,$.vertexTangents=F.vertexTangents,$.toneMapping=F.toneMapping}function rp(R,F,$,W,X){F.isScene!==!0&&(F=ln),Bt.resetTextureUnits();let lt=F.fog,vt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?F.environment:null,ct=z===null?E.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Zt.workingColorSpace,gt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Tt=I.get(W.envMap||vt,gt),Ut=W.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Yt=!!$.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),bt=!!$.morphAttributes.position,Wt=!!$.morphAttributes.normal,Se=!!$.morphAttributes.color,ue=ti;W.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(ue=E.toneMapping);let re=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ve=re!==void 0?re.length:0,Mt=Dt.get(W),Ze=S.state.lights;if(be===!0&&(xn===!0||R!==q)){let de=R===q&&W.id===H;K.setState(W,R,de)}let jt=!1,$i=!1;W.version===Mt.__version?Mt.needsLights&&Mt.lightsStateVersion!==Ze.state.version||X.isBatchedMesh&&Mt.batching===!1||!X.isBatchedMesh&&Mt.batching===!0||X.isBatchedMesh&&Mt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Mt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Mt.instancing===!1||!X.isInstancedMesh&&Mt.instancing===!0||X.isSkinnedMesh&&Mt.skinning===!1||!X.isSkinnedMesh&&Mt.skinning===!0||X.isInstancedMesh&&Mt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Mt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Mt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Mt.instancingMorph===!1&&X.morphTexture!==null||Mt.envMap!==Tt||W.fog===!0&&Mt.fog!==lt||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==K.numPlanes||Mt.numIntersection!==K.numIntersection)||Mt.vertexAlphas!==Ut||Mt.vertexTangents!==Yt||Mt.morphTargets!==bt||Mt.morphNormals!==Wt||Mt.morphColors!==Se||Mt.morphTargetsCount!==Ve||Mt.numLightProbeGrids!==iu(S.state.lightProbeGridArray)?jt=!0:(Mt.outputColorSpace!==ct||Mt.toneMapping!==ue)&&($i=!0):(jt=!0,Mt.__version=W.version);let We=Mt.currentProgram;(jt===!0||$i===!0)&&(We=$i===!0?sp(W,F,X,ct,ue):or(W,F,X),P&&W.isNodeMaterial&&P.onUpdateProgram(W,We,Mt));let ga=!1,Si=!1,Yi=!1,Kt=We.getUniforms(),Ue=Mt.uniforms;if(at.useProgram(We.program)&&(ga=!0,Si=!0,Yi=!0),W.id!==H&&(H=W.id,Si=!0),ga||q!==R){at.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Kt.setValue(k,"projectionMatrix",R.projectionMatrix),Kt.setValue(k,"viewMatrix",R.matrixWorldInverse);let Ie=Kt.map.cameraPosition;Ie!==void 0&&Ie.setValue(k,An.setFromMatrixPosition(R.matrixWorld)),_e.logarithmicDepthBuffer&&Kt.setValue(k,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Kt.setValue(k,"isOrthographic",R.isOrthographicCamera===!0),q!==R&&(q=R,Si=!0,Yi=!0)}if(Mt.needsLights&&(Ze.state.sunShadowMap.length>0&&Kt.setValue(k,"sunShadowMap",Ze.state.sunShadowMap,Bt),Ze.state.directionalShadowMap.length>0&&Kt.setValue(k,"directionalShadowMap",Ze.state.directionalShadowMap,Bt),Ze.state.spotShadowMap.length>0&&Kt.setValue(k,"spotShadowMap",Ze.state.spotShadowMap,Bt),Ze.state.pointShadowMap.length>0&&Kt.setValue(k,"pointShadowMap",Ze.state.pointShadowMap,Bt)),X.isSkinnedMesh){Kt.setOptional(k,X,"bindMatrix"),Kt.setOptional(k,X,"bindMatrixInverse");let de=X.skeleton;de&&(de.boneTexture===null&&de.computeBoneTexture(),Kt.setValue(k,"boneTexture",de.boneTexture,Bt))}X.isBatchedMesh&&(Kt.setOptional(k,X,"batchingTexture"),Kt.setValue(k,"batchingTexture",X._matricesTexture,Bt),Kt.setOptional(k,X,"batchingIdTexture"),Kt.setValue(k,"batchingIdTexture",X._indirectTexture,Bt),Kt.setOptional(k,X,"batchingColorTexture"),X._colorsTexture!==null&&Kt.setValue(k,"batchingColorTexture",X._colorsTexture,Bt));let Cn=$.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&U.update(X,$,We),(Si||Mt.receiveShadow!==X.receiveShadow)&&(Mt.receiveShadow=X.receiveShadow,Kt.setValue(k,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&F.environment!==null&&(Ue.envMapIntensity.value=F.environmentIntensity),Ue.dfgLUT!==void 0&&(Ue.dfgLUT.value=Y_()),Si){if(Kt.setValue(k,"toneMappingExposure",E.toneMappingExposure),Mt.needsLights&&ap(Ue,Yi),lt&&W.fog===!0&&st.refreshFogUniforms(Ue,lt),st.refreshMaterialUniforms(Ue,W,mt,Rt,S.state.transmissionRenderTarget[R.id]),Mt.needsLights&&Mt.numLightProbeGrids>0){let de=b,Ie=0;for(let Gn of S.state.lightProbeGridArray)Gn.texture!==null&&(de.textures[Ie]=Gn.texture,de.min[Ie]=Gn.boundingBox.min,de.max[Ie]=Gn.boundingBox.max,de.resolution[Ie]=Gn.resolution,de.intensity[Ie]=Gn.intensity,Ie++);for(let Gn in de)de[Gn].length=Ie;Ue.probesSH.value=de.textures,Ue.probesMin.value=de.min,Ue.probesMax.value=de.max,Ue.probesResolution.value=de.resolution,Ue.probesIntensity.value=de.intensity}nr.upload(k,su(Mt),Ue,Bt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(nr.upload(k,su(Mt),Ue,Bt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Kt.setValue(k,"center",X.center),Kt.setValue(k,"modelViewMatrix",X.modelViewMatrix),Kt.setValue(k,"normalMatrix",X.normalMatrix),Kt.setValue(k,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let de=W.uniformsGroups;for(let Ie=0,Gn=de.length;Ie<Gn;Ie++){let ou=de[Ie];ut.update(ou,We),ut.bind(ou,We)}}return We}function ap(R,F){R.ambientLightColor.needsUpdate=F,R.sunLights.needsUpdate=F,R.sunLightShadows.needsUpdate=F,R.directionalLights.needsUpdate=F,R.directionalLightShadows.needsUpdate=F,R.pointLights.needsUpdate=F,R.pointLightShadows.needsUpdate=F,R.spotLights.needsUpdate=F,R.spotLightShadows.needsUpdate=F,R.rectAreaLights.needsUpdate=F,R.hemisphereLights.needsUpdate=F}function op(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(R,F,$){let W=Dt.get(R);W.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Dt.get(R.texture).__webglTexture=F,Dt.get(R.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:$,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,F){let $=Dt.get(R);$.__webglFramebuffer=F,$.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(R,F=0,$=0){z=R,N=F,D=$;let W=null,X=!1,lt=!1;if(R){let ct=Dt.get(R);if(ct.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(k.FRAMEBUFFER,ct.__webglFramebuffer),nt.copy(R.viewport),xt.copy(R.scissor),wt=R.scissorTest,at.viewport(nt),at.scissor(xt),at.setScissorTest(wt),H=-1;return}else if(ct.__webglFramebuffer===void 0)Bt.setupRenderTarget(R);else if(ct.__hasExternalTextures)Bt.rebindTextures(R,Dt.get(R.texture).__webglTexture,Dt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ut=R.depthTexture;if(ct.__boundDepthTexture!==Ut){if(Ut!==null&&Dt.has(Ut)&&(R.width!==Ut.image.width||R.height!==Ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(R)}}let gt=R.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(lt=!0);let Tt=Dt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Tt[F])?W=Tt[F][$]:W=Tt[F],X=!0):R.samples>0&&Bt.useMultisampledRTT(R)===!1?W=Dt.get(R).__webglMultisampledFramebuffer:Array.isArray(Tt)?W=Tt[$]:W=Tt,nt.copy(R.viewport),xt.copy(R.scissor),wt=R.scissorTest}else nt.copy(Lt).multiplyScalar(mt).round(),xt.copy(ee).multiplyScalar(mt).round(),wt=me;if($!==0&&(W=L),at.bindFramebuffer(k.FRAMEBUFFER,W)&&at.drawBuffers(R,W),at.viewport(nt),at.scissor(xt),at.setScissorTest(wt),X){let ct=Dt.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+F,ct.__webglTexture,$)}else if(lt){let ct=F;for(let gt=0;gt<R.textures.length;gt++){let Tt=Dt.get(R.textures[gt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+gt,Tt.__webglTexture,$,ct)}}else if(R!==null&&$!==0){let ct=Dt.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ct.__webglTexture,$)}H=-1};function au(R){let F=Dt.get(R);return(F.__readFormat!==R.format||F.__readType!==R.type)&&(F.__readFormat=R.format,F.__readType=R.type,F.__formatReadable=_e.textureFormatReadable(R.format),F.__typeReadable=_e.textureTypeReadable(R.type)),F}this.readRenderTargetPixels=function(R,F,$,W,X,lt,vt,ct=0){if(!(R&&R.isWebGLRenderTarget)){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=Dt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&vt!==void 0&&(gt=gt[vt]),Array.isArray(gt)&&(gt=gt[0]),gt){let Tt=at.getBoundFramebuffer(k.READ_FRAMEBUFFER);at.bindFramebuffer(k.READ_FRAMEBUFFER,gt);try{let Ut=R.textures[ct],Yt=Ut.format,bt=Ut.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ct);let Wt=au(Ut);if(Wt.__formatReadable===!1){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Wt.__typeReadable===!1){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=R.width-W&&$>=0&&$<=R.height-X&&k.readPixels(F,$,W,X,it.convert(Yt),it.convert(bt),lt)}finally{at.bindFramebuffer(k.READ_FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(R,F,$,W,X,lt,vt,ct=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=Dt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&vt!==void 0&&(gt=gt[vt]),Array.isArray(gt)&&(gt=gt[0]),gt)if(F>=0&&F<=R.width-W&&$>=0&&$<=R.height-X){let Tt=at.getBoundFramebuffer(k.READ_FRAMEBUFFER);at.bindFramebuffer(k.READ_FRAMEBUFFER,gt);let Ut=R.textures[ct],Yt=Ut.format,bt=Ut.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ct);let Wt=au(Ut);if(Wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Se=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Se),k.bufferData(k.PIXEL_PACK_BUFFER,lt.byteLength,k.STREAM_READ),k.readPixels(F,$,W,X,it.convert(Yt),it.convert(bt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),at.bindFramebuffer(k.READ_FRAMEBUFFER,Tt);let ue=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Of(k,ue,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Se),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,lt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Se),k.deleteSync(ue),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,F=null,$=0){let W=Math.pow(2,-$),X=Math.floor(R.image.width*W),lt=Math.floor(R.image.height*W),vt=F!==null?F.x:0,ct=F!==null?F.y:0;Bt.setTexture2D(R,0),at.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,$,0,0,vt,ct,X,lt),at.unbindTexture()},this.copyTextureToTexture=function(R,F,$=null,W=null,X=0,lt=0){let vt,ct,gt,Tt,Ut,Yt,bt,Wt,Se,ue=R.isCompressedTexture?R.mipmaps[lt]:R.image;if($!==null)vt=$.max.x-$.min.x,ct=$.max.y-$.min.y,gt=$.isBox3?$.max.z-$.min.z:1,Tt=$.min.x,Ut=$.min.y,Yt=$.isBox3?$.min.z:0;else{let Kt=Math.pow(2,-X);vt=Math.floor(R.width*Kt),ct=Math.floor(R.height*Kt),R.isDataArrayTexture?gt=ue.depth:R.isData3DTexture?gt=Math.floor(ue.depth*Kt):gt=1,Tt=0,Ut=0,Yt=0}W!==null?(bt=W.x,Wt=W.y,Se=W.z):(bt=0,Wt=0,Se=0);let re=it.convert(F.format),Ve=it.convert(F.type),Mt;F.isData3DTexture?(Bt.setTexture3D(F,0),Mt=k.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Bt.setTexture2DArray(F,0),Mt=k.TEXTURE_2D_ARRAY):(Bt.setTexture2D(F,0),Mt=k.TEXTURE_2D),at.activeTexture(k.TEXTURE0),at.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,F.flipY),at.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),at.pixelStorei(k.UNPACK_ALIGNMENT,F.unpackAlignment);let Ze=at.getParameter(k.UNPACK_ROW_LENGTH),jt=at.getParameter(k.UNPACK_IMAGE_HEIGHT),$i=at.getParameter(k.UNPACK_SKIP_PIXELS),We=at.getParameter(k.UNPACK_SKIP_ROWS),ga=at.getParameter(k.UNPACK_SKIP_IMAGES);at.pixelStorei(k.UNPACK_ROW_LENGTH,ue.width),at.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ue.height),at.pixelStorei(k.UNPACK_SKIP_PIXELS,Tt),at.pixelStorei(k.UNPACK_SKIP_ROWS,Ut),at.pixelStorei(k.UNPACK_SKIP_IMAGES,Yt);let Si=R.isDataArrayTexture||R.isData3DTexture,Yi=F.isDataArrayTexture||F.isData3DTexture;if(R.isDepthTexture){let Kt=Dt.get(R),Ue=Dt.get(F),Cn=Dt.get(Kt.__renderTarget),de=Dt.get(Ue.__renderTarget);at.bindFramebuffer(k.READ_FRAMEBUFFER,Cn.__webglFramebuffer),at.bindFramebuffer(k.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let Ie=0;Ie<gt;Ie++)Si&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Dt.get(R).__webglTexture,X,Yt+Ie),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Dt.get(F).__webglTexture,lt,Se+Ie)),k.blitFramebuffer(Tt,Ut,Tt+vt,Ut+ct,bt,Wt,bt+vt,Wt+ct,k.DEPTH_BUFFER_BIT,k.NEAREST);at.bindFramebuffer(k.READ_FRAMEBUFFER,null),at.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(X!==0||R.isRenderTargetTexture||Dt.has(R)){let Kt=Dt.get(R),Ue=Dt.get(F);at.bindFramebuffer(k.READ_FRAMEBUFFER,O),at.bindFramebuffer(k.DRAW_FRAMEBUFFER,G);for(let Cn=0;Cn<gt;Cn++)Si?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Kt.__webglTexture,X,Yt+Cn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Kt.__webglTexture,X),Yi?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ue.__webglTexture,lt,Se+Cn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ue.__webglTexture,lt),X!==0?k.blitFramebuffer(Tt,Ut,Tt+vt,Ut+ct,bt,Wt,bt+vt,Wt+ct,k.COLOR_BUFFER_BIT,k.NEAREST):Yi?k.copyTexSubImage3D(Mt,lt,bt,Wt,Se+Cn,Tt,Ut,vt,ct):k.copyTexSubImage2D(Mt,lt,bt,Wt,Tt,Ut,vt,ct);at.bindFramebuffer(k.READ_FRAMEBUFFER,null),at.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Yi?R.isDataTexture||R.isData3DTexture?k.texSubImage3D(Mt,lt,bt,Wt,Se,vt,ct,gt,re,Ve,ue.data):F.isCompressedArrayTexture?k.compressedTexSubImage3D(Mt,lt,bt,Wt,Se,ue.width,ue.height,gt,re,ue.data):k.texSubImage3D(Mt,lt,bt,Wt,Se,vt,ct,gt,re,Ve,ue):R.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,lt,bt,Wt,vt,ct,re,Ve,ue.data):R.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,lt,bt,Wt,ue.width,ue.height,re,ue.data):k.texSubImage2D(k.TEXTURE_2D,lt,bt,Wt,vt,ct,re,Ve,ue);at.pixelStorei(k.UNPACK_ROW_LENGTH,Ze),at.pixelStorei(k.UNPACK_IMAGE_HEIGHT,jt),at.pixelStorei(k.UNPACK_SKIP_PIXELS,$i),at.pixelStorei(k.UNPACK_SKIP_ROWS,We),at.pixelStorei(k.UNPACK_SKIP_IMAGES,ga),lt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&k.generateMipmap(Mt),at.unbindTexture()},this.initRenderTarget=function(R){Dt.get(R).__webglFramebuffer===void 0&&Bt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Bt.setTextureCube(R,0):R.isData3DTexture?Bt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Bt.setTexture2DArray(R,0):Bt.setTexture2D(R,0),at.unbindTexture()},this.resetState=function(){N=0,D=0,z=null,at.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}};function te(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new ne;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,m=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in f.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(f.attributes[x]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in f.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;a[x]===void 0&&(a[x]=[]),a[x].push(f.morphAttributes[x]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let x;if(e)x=f.index.count;else if(f.attributes.position!==void 0)x=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,x,h),c+=x}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let m=i[u].index;for(let x=0;x<m.count;++x)f.push(m.getX(x)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Ed(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let m=[];for(let _=0;_<a[h].length;++_)m.push(a[h][_][u]);let x=Ed(m);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}}return l}function Ed(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?nn:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new ye(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,m=h.count;u<m;u++)for(let x=0;x<e;x++){let _=h.getComponent(u,x);o.setComponent(u+f,x,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Z_=new Float64Array(1),GM=new Int32Array(Z_.buffer);var la=(i,t,e=7,n=2)=>`<circle cx="${i}" cy="${t}" r="${e}" fill="#fff"/><circle cx="${i+n}" cy="${t+1}" r="${e*.55}" fill="#1b1512"/>`,si=(i=50,t=13,e,n)=>la(50-t,i,e,n)+la(50+t,i,e,n),oa=(i=66,t=12,e="#1b1512")=>`<path d="M${50-t} ${i}q${t} ${t*1.1} ${t*2} 0" fill="none" stroke="${e}" stroke-width="4" stroke-linecap="round"/>`,Dl=(i=63,t=13)=>`<path d="M${50-t} ${i}h${t*2}q-2 ${t*1.2} -${t} ${t*1.2}t-${t} -${t*1.2}z" fill="#5a1420"/><path d="M${50-t+2} ${i}h${t*2-4}v4h-${t*2-4}z" fill="#fff"/>`,Td=(i=62,t="#ff6b5e")=>`<circle cx="26" cy="${i}" r="5" fill="${t}" opacity=".5"/><circle cx="74" cy="${i}" r="5" fill="${t}" opacity=".5"/>`,Ad=[{name:"Uva",bg:"#2f6b3c",art:`<path d="M50 22q-2-10 6-16" stroke="#7a4a22" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M52 18q14-14 28-4q-12 12-28 4z" fill="#6fae3a"/><circle cx="50" cy="56" r="35" fill="#c4e05a"/><ellipse cx="36" cy="37" rx="9" ry="5" fill="#eef9b0" transform="rotate(-32 36 37)"/>${si(54)}${Dl(66)}`},{name:"Gamba",bg:"#0f6c7a",art:`<path d="M36 26Q22 2 8 12M62 26Q78 0 92 14" stroke="#d8452e" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M50 18c26 0 34 20 32 42S64 92 44 90c10-6 10-10 6-14C28 76 18 62 18 48S30 18 50 18z" fill="#ff7a59"/><path d="M80 48q-10 6-24 4M80 62q-10 4-22 0M74 76q-8 0-16-6" stroke="#d8452e" stroke-width="4" fill="none" stroke-linecap="round"/>${la(34,42,8,-2)}${la(54,38,8,-2)}<path d="M28 58q10 8 20 0" stroke="#5a1420" stroke-width="4" fill="none" stroke-linecap="round"/>`},{name:"Corcho",bg:"#7b2436",art:`<path d="M24 34q0-20 26-20t26 20l-8 12H32z" fill="#e2b47c"/><path d="M32 46h36l6 40q-24 10-48 0z" fill="#d19a5b"/><path d="M30 44h40" stroke="#a9743a" stroke-width="4"/><g fill="#a9743a"><circle cx="40" cy="26" r="2.5"/><circle cx="60" cy="24" r="2"/><circle cx="34" cy="78" r="2.5"/><circle cx="66" cy="74" r="2.5"/></g>${si(56,11,7,0)}${oa(70,9)}`},{name:"Polvor\xF3n",bg:"#a63d6f",art:`<path d="M10 44l14 6-14 14zM90 44l-14 6 14 14z" fill="#fff3d6"/><rect x="18" y="26" width="64" height="56" rx="26" fill="#f7dfb0"/><path d="M24 38q26-16 52 0" stroke="#fff8e6" stroke-width="7" fill="none" stroke-linecap="round"/><g fill="#c98d4b"><circle cx="34" cy="74" r="2"/><circle cx="66" cy="72" r="2.4"/><circle cx="52" cy="78" r="2"/></g>${si(52,12)}${Td(62)}${oa(63,8)}`},{name:"Aceituna",bg:"#c94f2c",art:`<ellipse cx="50" cy="54" rx="31" ry="37" fill="#7d9a34"/><ellipse cx="50" cy="20" rx="10" ry="7" fill="#e2422f"/><ellipse cx="36" cy="34" rx="7" ry="4" fill="#b8cf70" transform="rotate(-35 36 34)"/>${si(50,12)}<path d="M31 40l12 4M69 40l-12 4" stroke="#35430f" stroke-width="4" stroke-linecap="round"/>${oa(68,9)}`},{name:"Turr\xF3n",bg:"#e0a92e",art:`<rect x="17" y="20" width="66" height="66" rx="9" fill="#8a4a24"/><rect x="17" y="20" width="66" height="14" rx="7" fill="#fff0d0"/><g fill="#f1cf94"><ellipse cx="29" cy="74" rx="6" ry="4"/><ellipse cx="73" cy="78" rx="6" ry="4" transform="rotate(-30 73 78)"/><ellipse cx="72" cy="42" rx="5" ry="3"/></g>${si(53,13)}${Dl(66,11)}`},{name:"Rosc\xF3n",bg:"#3d4fa3",art:`<circle cx="50" cy="52" r="36" fill="#dd9a4c"/><path d="M20 38a36 36 0 0 1 60 0l-8 4a26 26 0 0 0-44 0z" fill="#fff4dc"/><g><circle cx="30" cy="28" r="5" fill="#e2422f"/><circle cx="50" cy="20" r="5" fill="#5fae48"/><circle cx="70" cy="28" r="5" fill="#f28a1e"/></g>${si(54,13)}<circle cx="50" cy="72" r="7" fill="#5a1420"/>`},{name:"Burbuja",bg:"#174f73",art:`<circle cx="50" cy="52" r="36" fill="#9fdcee"/><path d="M24 44a28 28 0 0 1 18-20" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="83" cy="20" r="7" fill="#9fdcee"/><circle cx="93" cy="36" r="4" fill="#9fdcee"/>${si(52,13,8)}${oa(68,8)}${Td(66,"#ff9ec0")}`},{name:"Croqueta",bg:"#2d7d6b",art:`<rect x="22" y="14" width="56" height="76" rx="28" fill="#c97a26"/><g fill="#eaa94c"><circle cx="34" cy="30" r="3"/><circle cx="52" cy="22" r="3"/><circle cx="68" cy="34" r="3"/><circle cx="30" cy="66" r="3"/><circle cx="70" cy="70" r="3"/><circle cx="50" cy="82" r="3"/><circle cx="60" cy="40" r="2"/></g>${si(48,11)}${Dl(62,10)}`},{name:"Carb\xF3n",bg:"#d9d2c3",art:`<path d="M28 22l26-10 26 18 8 32-18 24-36 4-22-22 2-28z" fill="#2c2a33"/><path d="M28 22l14 14 38-6M42 36l-8 20" stroke="#4d4a58" stroke-width="4" fill="none"/>${si(54,13,8)}<path d="M38 74q12-9 24 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`},{name:"Mandarina",bg:"#5b3a8c",art:`<circle cx="50" cy="56" r="34" fill="#ff9326"/><path d="M50 24q-10-16-26-10q6 14 26 10z" fill="#4c9a3c"/><g fill="#d96f0c"><circle cx="28" cy="70" r="2"/><circle cx="72" cy="72" r="2"/><circle cx="64" cy="34" r="2"/></g>${la(37,52)}<path d="M57 53q7-7 14 0" stroke="#1b1512" stroke-width="4" fill="none" stroke-linecap="round"/>${oa(66,12)}`},{name:"Campana",bg:"#1f7f8e",art:`<circle cx="50" cy="84" r="8" fill="#b57a10"/><path d="M50 12c22 0 26 20 27 38l10 24q-37 12-74 0l10-24c1-18 5-38 27-38z" fill="#f4c23c"/><path d="M34 26q-6 8-6 20" stroke="#fff0b8" stroke-width="6" fill="none" stroke-linecap="round"/>${si(48,12)}${Dl(60,10)}`}],ca=i=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="256" height="256"><circle cx="50" cy="50" r="50" fill="${Ad[i].bg}"/><g transform="translate(9 9) scale(.82)">${Ad[i].art}</g></svg>`,ha=i=>"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(i),Rd=["#e4412f","#f2b632","#3fa7d6","#7fc241","#f277a8","#ff8330","#8f6be0","#20b39a","#f5efe0","#c23b78","#4c66d9","#a3642f"],Ul=[{name:"Rojos",c:"#e4412f"},{name:"Dorados",c:"#f2b632"},{name:"Azules",c:"#3fa7d6"},{name:"Verdes",c:"#7fc241"}],kn=i=>i.team>=0?Ul[i.team].c:Rd[i.n%Rd.length],Mi=(i,t)=>`<path d="${i}" fill="${t}" stroke="#fff" stroke-width="4" stroke-linejoin="round" paint-order="stroke"/>`,J_={cava:`${Mi("M32 5l22 22v13L32 19 10 40V27z","#ffd23f")}${Mi("M32 25l22 22v13L32 39 10 60V47z","#ff7a2f")}`,uva:'<circle cx="32" cy="34" r="23" fill="none" stroke="#fff" stroke-width="9"/><circle cx="32" cy="34" r="23" fill="none" stroke="#1b1512" stroke-width="4"/><path d="M32 2v16M32 50v14M0 34h16M48 34h16" stroke="#fff" stroke-width="9"/><path d="M32 4v13M32 51v11M2 34h13M49 34h13" stroke="#1b1512" stroke-width="4"/><circle cx="32" cy="35" r="12.5" fill="#b6dc3c"/><ellipse cx="27.5" cy="30" rx="4" ry="2.4" fill="#f3fbc4" transform="rotate(-35 27.500 30)"/><path d="M32 23q0-6 6-7" stroke="#6a3f1c" stroke-width="3.5" fill="none" stroke-linecap="round"/>',turron:`${Mi("M8 47q-6-9 5-11 2-9 12-6 7-7 15-1 11-3 12 7 11 3 5 12-3 8-12 6-7 7-15 2-9 5-13-2-7 1-9-7z","#8a4a24")}<path d="M16 26l17-9 16 8-17 9z" fill="#fff0d0"/><path d="M16 26l16 8v13l-16-8z" fill="#c9884c"/><path d="M32 34l17-9v13l-17 9z" fill="#a9693d"/><g fill="#fff0d0"><circle cx="22" cy="35" r="2.4"/><circle cx="28" cy="41" r="2"/><circle cx="41" cy="36" r="2.4"/></g><path d="M9 14l5 6M32 5v7M55 14l-5 6" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>`,confeti:`${Mi("M3 33q13-18 29-18t29 18q-13 18-29 18T3 33z","#fff")}<circle cx="32" cy="33" r="12" fill="#2b2a33"/><circle cx="36" cy="29" r="3.5" fill="#fff"/><path d="M9 58L55 8" stroke="#fff" stroke-width="13" stroke-linecap="round"/><path d="M9 58L55 8" stroke="#e4412f" stroke-width="7" stroke-linecap="round"/><g><rect x="8" y="9" width="8" height="8" fill="#ffd23f" transform="rotate(20 12 13)"/><rect x="50" y="48" width="8" height="8" fill="#5ec8ff" transform="rotate(35 54 52)"/><circle cx="26" cy="7" r="4" fill="#ff8ac0"/><circle cx="38" cy="58" r="4" fill="#8fe04a"/></g>`,burbuja:`${Mi("M32 4l23 8v18q0 20-23 31Q9 50 9 30V12z","#38b6ff")}<path d="M32 10l17 6v14q0 15-17 24z" fill="#1d8fe0"/><path d="M17 19v10q0 7 5 13" stroke="#d9f5ff" stroke-width="5" fill="none" stroke-linecap="round"/>`,campana:`${Mi("M5 55q0-7 7-7h30q9 0 9-9V24q0-7 6-7t6 7q0 7-1 12-3 21-20 21H8q-3 0-3-2z","#f4c26a")}<circle cx="25" cy="32" r="20" fill="#e4572f" stroke="#fff" stroke-width="4"/><path d="M25 33q0-5 5-4 6 2 3 9-5 7-13 3-9-7-3-17 8-9 18-3" fill="none" stroke="#ffd9a8" stroke-width="4" stroke-linecap="round"/><path d="M54 19l-3-11M60 19l3-11" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M54 19l-3-11M60 19l3-11" stroke="#c98d3a" stroke-width="2.5" stroke-linecap="round"/><circle cx="57" cy="25" r="2.4" fill="#1b1512"/>`,cohete:`<g transform="rotate(45 32 32)">${Mi("M25 48q7 22 14 0z","#ffd23f")}${Mi("M20 32L8 47v8l14-6zM44 32l12 15v8l-14-6z","#c92f20")}${Mi("M32-3q15 12 13 33 0 12-4 20H23q-4-8-4-20Q17 9 32-3z","#ff5140")}<path d="M32-3q9 7 12 18H20q3-11 12-18z" fill="#fff"/><circle cx="32" cy="27" r="7" fill="#7fd0ff" stroke="#fff" stroke-width="3"/></g>`},ua=i=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-3 -3 70 70">${J_[i]||""}</svg>`,Fl=(()=>{let i="",t=0;return[3,4,3,2].forEach((e,n)=>{for(let s=0;s<e;s++){let r=50+(s-(e-1)/2)*19.5,a=36+n*16.3;i+=`<g class="g" style="--i:${t++}"><circle cx="${r}" cy="${a}" r="10.6" fill="#c4e05a"/><ellipse cx="${r-3.6}" cy="${a-4}" rx="3.4" ry="1.9" fill="#f3fbc4" transform="rotate(-35 ${r-3.6} ${a-4})"/></g>`}}),`<svg xmlns="http://www.w3.org/2000/svg" viewBox="8 0 86 98"><path d="M50 30Q48 14 58 6" stroke="#a9743a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M54 20q18-20 36-6q-14 18-36 6z" fill="#6fae3a"/>${i}</svg>`})(),Ol=(i,t)=>i.ph&&i.ph!==!0&&t?`/api/r/${t}/photo?id=${i.id}&v=${i.ph}`:i.photo||ha(ca(i.av||0)),Nl=new Map;function Nh(i){return Nl.has(i)||Nl.set(i,new Promise((t,e)=>{let n=new Image;n.onload=()=>t(n),n.onerror=()=>{Nl.delete(i),e()},n.src=i})),Nl.get(i)}var us=i=>{let t=document.createElement("template");return t.innerHTML=i.trim(),t.content.firstElementChild},He=i=>String(i).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Bl=i=>{let t=Math.floor(i/6e4),e=i%6e4/1e3;return(t?t+":"+e.toFixed(2).padStart(5,"0"):e.toFixed(2)).replace(".",",")};var fa=new B;function En(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;fa.copy(t),fa[n]=0,fa.normalize();let c=.5*a/(a+o),h=1-fa.angleTo(i)/l;return Math.sign(fa[e])===1?h*c:o/(a+o)+c+c*(1-h)}var zl=class i extends rn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new B,c=new B,h=new B(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,m=this.attributes.uv.array,x=f.length/6,_=new B,d=.5/a;for(let g=0,y=0;g<f.length;g+=3,y+=2)switch(l.fromArray(f,g),c.copy(l),c.x-=Math.sign(c.x)*d,c.y-=Math.sign(c.y)*d,c.z-=Math.sign(c.z)*d,c.normalize(),f[g+0]=h.x*Math.sign(l.x)+c.x*r,f[g+1]=h.y*Math.sign(l.y)+c.y*r,f[g+2]=h.z*Math.sign(l.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/x)){case 0:_.set(1,0,0),m[y+0]=En(_,c,"z","y",r,n),m[y+1]=1-En(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),m[y+0]=1-En(_,c,"z","y",r,n),m[y+1]=1-En(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),m[y+0]=1-En(_,c,"x","z",r,t),m[y+1]=En(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),m[y+0]=1-En(_,c,"x","z",r,t),m[y+1]=1-En(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),m[y+0]=1-En(_,c,"x","y",r,t),m[y+1]=1-En(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),m[y+0]=En(_,c,"x","y",r,t),m[y+1]=1-En(_,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Cd=new B,Id=new un,Pd=new Fn(0,0,0,"YXZ"),Uh=new B(1,1,1),Fh=new Jt,kl=new Jt,Hl=new Jt().makeScale(0,0,0),ie=(i,t,e=0)=>{i=i.index?i.toNonIndexed():i;let n=i.attributes.position.count,s=new Float32Array(n*3),r=new Ct(t),a=new Float32Array(n).fill(e);for(let o=0;o<n;o++)r.toArray(s,o*3);return i.setAttribute("color",new ye(s,3)),i.setAttribute("tint",new ye(a,1)),i.deleteAttribute("uv"),i},Ld=(i,t,e,n,s,r,a,o=2)=>new zl(i,t,e,o,n).translate(s,r,a),Dd=(i,t,e,n,s,r=1,a=1,o=0)=>{let l=i.attributes.position;for(let c=0;c<l.count;c++){let h=Math.max(0,Math.min(1,(l.getZ(c)-t)/(e-t)));l.setX(c,l.getX(c)*(n+(s-n)*h)),l.setY(c,o+(l.getY(c)-o)*(r+(a-r)*h))}return i.computeVertexNormals(),i},K_=(i,t,e,n=8)=>{let s=new B().subVectors(t,i),r=new Oe(e,e,s.length(),n);return r.applyQuaternion(new un().setFromUnitVectors(new B(0,1,0),s.clone().normalize())),r.translate((i.x+t.x)/2,(i.y+t.y)/2,(i.z+t.z)/2)},Nd=(i,t,e)=>new B(i,t,e),rr="#25242d",Bh="#d5dbe2",fs="#fff4dc",Fd="#ffc93c";function zh(i,t,e){if(e>1)return te([ie(new Oe(i,i,t,12).rotateZ(Math.PI/2),rr),ie(new Oe(i*.55,i*.55,t*1.03,8).rotateZ(Math.PI/2),Bh)]);let n=t/2,s=e?14:26,r=[[.55,-n],[.86,-n],[.97,-n*.72],[1,-n*.3],[1,n*.3],[.97,n*.72],[.86,n],[.55,n]].map(([o,l])=>new Et(o*i,l)),a=[ie(new Or(r,s).rotateZ(Math.PI/2),rr),ie(new Oe(i*.56,i*.56,t*.82,s).rotateZ(Math.PI/2),Bh),ie(new Oe(i*.2,i*.2,t*1.06,8).rotateZ(Math.PI/2),Fd)];for(let o=0;o<5;o++)a.push(ie(new rn(t*.94,i*.5,i*.13).translate(0,i*.32,0).rotateX(o/5*6.283),"#8d949e"));return te(a)}var Od=[[-1.03,.43,-1.2,.43,.44],[1.03,.43,-1.2,.43,.44],[-1.12,.54,1.12,.54,.62],[1.12,.54,1.12,.54,.62]];function Bd(i){let t=i?1:3,e=[],n=i>1?(s,r,a,o,l,c,h)=>Math.min(s,r,a)<.33?new rn(s,r,a).translate(l,c,h):Ld(s,r,a,o,l,c,h,1):Ld;e.push(ie(n(1.75,.16,3.5,.07,0,.3,0,t),rr)),e.push(ie(Dd(n(1.28,.5,1.75,.2,0,.58,-1.12,t),-2,-.25,.62,1.05,.62,1.12,.34),"#fff",1)),e.push(ie(Dd(n(.36,.06,1.7,.03,0,.86,-1.1,t),-2,-.25,.7,1.1,1,1).rotateX(.115).translate(0,-.075,0),fs)),e.push(ie(n(2,.2,.3,.1,0,.34,-2.02,t),fs),ie(n(1.2,.12,.34,.06,0,.5,-2.02,t),"#fff",1));for(let s of[-1,1])e.push(ie(n(.5,.42,1.35,.19,s*.86,.5,0,t),"#fff",1),ie(n(.1,.1,1.05,.05,s*1.1,.58,0,t),fs)),e.push(ie(new Oe(.15,.19,.95,i?8:14).rotateX(1.25).translate(s*.36,.82,1.72),Bh),ie(new Oe(.11,.11,.04,8).rotateX(1.25).translate(s*.36,.975,2.17),"#3a3036")),e.push(ie(new Qn(.13,i?6:12,i?5:8).translate(s*.4,.66,-1.83),Fd)),e.push(ie(n(.09,.55,.3,.04,s*.55,1.12,1.55,t),rr)),e.push(ie(K_(Nd(s*.42,1.36,.32),Nd(s*.3,1.12,-.34),.1,i?6:10),"#fff",1),ie(new Qn(.15,i?6:12,i?5:8).translate(s*.27,1.12,-.38),fs));return e.push(ie(n(1.1,.95,.3,.14,0,.98,.92,t).rotateX(-.1),rr),ie(n(.9,.5,.75,.14,0,.66,1.38,t),"#4b4a57")),e.push(ie(n(1.95,.1,.48,.05,0,1.42,1.62,t),"#fff",1),ie(n(.09,.32,.56,.04,-.98,1.45,1.62,t),fs),ie(n(.09,.32,.56,.04,.98,1.45,1.62,t),fs)),e.push(ie(new Ui(.27,.05,i?5:8,i?10:20).rotateX(-.45).translate(0,1.08,-.44),rr)),e.push(ie(new is(.36,.42,i?4-i:6,i?8:16).translate(0,1.18,.4),"#fff",1),ie(new Oe(.24,.28,.14,12).translate(0,1.66,.38),fs)),e}var Ud=i=>te([...Bd(i),...Od.map(([t,e,n,s,r])=>zh(s,r,i).translate(t,e,n))]),j_,zd=()=>j_||={fleet:Ud(1),far:Ud(2),hero:te(Bd(!1)),wf:zh(.43,.44),wr:zh(.54,.62),flame:te([-1,1].flatMap(i=>[ie(new _i(.24,1.5,8).rotateX(Math.PI/2).translate(i*.36,1,2.9),"#ff8a1e"),ie(new _i(.13,1,8).rotateX(Math.PI/2).translate(i*.36,1,2.68),"#fff2b0")])),bub:new Qn(2.5,20,14).translate(0,1.4,0),sh:new an(4.6,5.8).rotateX(-Math.PI/2)},Gl;function Q_(){if(Gl)return Gl;let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);return e.addColorStop(0,"#ffffff"),e.addColorStop(.45,"#d2d2d8"),e.addColorStop(.62,"#8f8c9c"),e.addColorStop(1,"#4e4a60"),t.fillStyle=e,t.fillRect(0,0,256,256),e=t.createRadialGradient(92,66,2,92,66,70),e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.28,"rgba(255,255,255,.75)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,256,256),e=t.createRadialGradient(128,128,96,128,128,128),e.addColorStop(0,"rgba(255,220,190,0)"),e.addColorStop(1,"rgba(255,220,190,.5)"),t.fillStyle=e,t.fillRect(0,0,256,256),Gl=new jn(i),Gl}function kd(i={},t=null){let e=new Br({matcap:Q_(),vertexColors:!0,...i});return e.onBeforeCompile=n=>{n.uniforms.uT={value:t||new Ct("#fff")},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float tint;
uniform vec3 uT;`).replace("#include <color_vertex>",`vColor = vec4(1.0);
#ifdef USE_INSTANCING_COLOR
 vec3 tc = instanceColor.rgb;
#else
 vec3 tc = uT;
#endif
 vColor.rgb = color * mix(vec3(1.0), tc, tint);`),n.fragmentShader=n.fragmentShader.replace("vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;","vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb * 1.35 + smoothstep(.9, 1.0, matcapColor.g) * .5;")},e.customProgramCacheKey=()=>"kart"+(i.transparent?"t":""),e}var Oh,Hd=()=>{if(Oh)return Oh;let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,14,64,64,62);return e.addColorStop(0,"rgba(0,0,0,.62)"),e.addColorStop(.6,"rgba(0,0,0,.34)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Oh=new jn(i)},Vl=192,Wl=264;function kh(i,t,e,n,s){i.clearRect(t,e,Vl,Wl),i.save(),i.translate(t,e),i.scale(.75,.75),i.save(),i.beginPath(),i.arc(128,224,118,0,7),i.fillStyle="#fff",i.fill(),i.beginPath(),i.arc(128,224,112,0,7),i.fillStyle=n,i.fill(),i.beginPath(),i.arc(128,224,101,0,7),i.clip(),s&&i.drawImage(s,27,123,202,202),i.restore(),i.save(),i.translate(128,122),i.rotate(-.12),i.beginPath(),i.moveTo(0,-104),i.lineTo(54,8),i.quadraticCurveTo(0,28,-54,8),i.closePath(),i.fillStyle=n,i.fill(),i.save(),i.clip(),i.strokeStyle="rgba(255,244,220,.95)",i.lineWidth=13;for(let r=-1;r<4;r++)i.beginPath(),i.moveTo(-60,-60+r*34),i.lineTo(60,-92+r*34),i.stroke();i.restore(),i.strokeStyle="#fff",i.lineWidth=5,i.lineJoin="round",i.stroke(),i.restore(),i.beginPath(),i.arc(114,21,18,0,7),i.fillStyle="#fff4dc",i.fill(),i.restore()}var Gd=(i,t)=>Nh(Ol(i,t)).catch(()=>Nh(ha(ca(i.av||0)))),ty=`attribute vec3 iPos; attribute vec4 iInfo; varying vec2 vUv; uniform vec2 uGrid; uniform float uSize;
void main(){ float c = mod(iInfo.x, uGrid.x), r = floor(iInfo.x / uGrid.x); vUv = vec2((c + uv.x) / uGrid.x, 1.0 - (r + 1.0 - uv.y) / uGrid.y);
 vec4 mv = viewMatrix * vec4(iPos, 1.0); vec2 q = position.xy * vec2(1.85 / iInfo.z, 2.55 * iInfo.z) * uSize * iInfo.w; float s = sin(iInfo.y), k = cos(iInfo.y); mv.xy += vec2(q.x * k - q.y * s, q.x * s + q.y * k); gl_Position = projectionMatrix * mv; }`,ey=`uniform sampler2D map; uniform float uA; varying vec2 vUv; void main(){ vec4 c = texture2D(map, vUv); if (c.a < .4) discard; gl_FragColor = vec4(c.rgb, uA); #include <colorspace_fragment>
}`.replace("uA); #include",`uA);
#include`),Xl=class{constructor(t,e,{code:n,big:s,opacity:r=1}){let a=this.n=Math.max(1,e.length),o=zd(),l=r<1,c=s?o.fleet:o.far;this.i=new Map(e.map((M,b)=>[M.id,b])),this.m=[];let h=(M,b,w=0)=>{let S=new Li(M,b,a);S.frustumCulled=!1,S.renderOrder=w,S.instanceMatrix.setUsage(ia);for(let p=0;p<a;p++)S.setMatrixAt(p,Hl);return t.add(S),this.m.push(S),S};this.sh=h(o.sh,new Me({map:Hd(),transparent:!0,depthWrite:!1,opacity:l?.5:1}),1),l&&(this.pre=h(c,new Me({colorWrite:!1,transparent:!0}),2)),this.body=h(c,kd(l?{transparent:!0,opacity:r,depthWrite:!1}:{}),3),this.pre&&(this.pre.instanceMatrix=this.body.instanceMatrix);let f=new Ct;e.forEach((M,b)=>this.body.setColorAt(b,f.set(kn(M)))),this.fl=h(o.flame,new Me({vertexColors:!0,transparent:l,opacity:l?.7:1}),4),this.bub=h(o.bub,new Me({color:"#8fe0ff",transparent:!0,opacity:l?.16:.3,depthWrite:!1}),6);let u=Math.min(a,8),m=Math.ceil(a/u),x=document.createElement("canvas");x.width=u*Vl,x.height=m*Wl;let _=x.getContext("2d"),d=this.tex=new jn(x);d.colorSpace=Fe,d.anisotropy=2,e.forEach((M,b)=>{let w=S=>{kh(_,b%u*Vl,Math.floor(b/u)*Wl,kn(M),S),clearTimeout(this.up),this.up=setTimeout(()=>{d.needsUpdate=!0},60)};w(),Gd(M,n).then(w).catch(()=>{})});let g=new an(1,1),y=new Xr;y.index=g.index,y.setAttribute("position",g.attributes.position),y.setAttribute("uv",g.attributes.uv),y.instanceCount=a,this.hp=new gi(new Float32Array(a*3),3).setUsage(ia),this.hi=new gi(new Float32Array(a*4),4).setUsage(ia),y.setAttribute("iPos",this.hp),y.setAttribute("iInfo",this.hi),this.head=new Ht(y,new wn({vertexShader:ty,fragmentShader:ey,transparent:l,uniforms:{map:{value:d},uGrid:{value:new Et(u,m)},uSize:{value:1},uA:{value:l?Math.min(1,r+.22):1}}})),this.head.frustumCulled=!1,this.head.renderOrder=5,t.add(this.head)}set(t,e,n,s){let r=this.i.get(t);if(r==null)return;if(e.hide){for(let l of this.m)l!==this.pre&&l.setMatrixAt(r,Hl);this.hi.setXYZW(r,r,0,1,0);return}Fh.compose(Cd.set(n.x,n.y+e.lift,n.z),Id.setFromEuler(Pd.set(e.pitch,e.ry,e.roll)),Uh.set(1,1,1)),this.body.setMatrixAt(r,Fh);let o=e.hy<-.2?0:Math.max(.45,1-e.hy*.05);kl.compose(Cd.set(n.x,e.gy+.12,n.z),Id.setFromEuler(Pd.set(Math.atan(n.ty),e.ry,0)),Uh.set(o,1,o)),Uh.set(1,1,1),this.sh.setMatrixAt(r,kl),e.hot?this.fl.setMatrixAt(r,kl.copy(Fh).multiply(new Jt().makeScale(e.rk?1.5:1,1,1+(e.rk?.35:.05)+Math.random()*.16))):this.fl.setMatrixAt(r,Hl),e.sh?this.bub.setMatrixAt(r,kl.makeScale(1,1,1).setPosition(n.x,n.y,n.z)):this.bub.setMatrixAt(r,Hl),this.hp.setXYZ(r,n.x+e.bx*.3,n.y+2.62+e.lift,n.z+e.bz*.3),this.hi.setXYZW(r,r,e.hr,e.sq,1)}flush(){for(let t of this.m)t!==this.pre&&(t.instanceMatrix.needsUpdate=!0);this.hp.needsUpdate=this.hi.needsUpdate=!0}},ql=class{constructor(t,e,n){let s=zd(),r=kn(e),a=kd({},new Ct(r));this.g=new je,this.b=new je,this.b.rotation.order="YXZ",this.g.add(this.b),this.b.add(new Ht(s.hero,a)),this.w=Od.map(([h,f,u],m)=>{let x=new je,_=new Ht(m<2?s.wf:s.wr,a);return x.position.set(h,f,u),x.add(_),this.b.add(x),{s:x,m:_}}),this.sh=new Ht(s.sh,new Me({map:Hd(),transparent:!0,depthWrite:!1})),this.sh.rotation.order="YXZ",this.sh.position.y=.11,this.sh.renderOrder=1,this.g.add(this.sh),this.fl=new Ht(s.flame,new Me({vertexColors:!0})),this.b.add(this.fl),this.bub=new Ht(s.bub,new Me({color:"#8fe0ff",transparent:!0,opacity:.3,depthWrite:!1})),this.bub.renderOrder=6,this.g.add(this.bub);let o=document.createElement("canvas");o.width=Vl,o.height=Wl;let l=o.getContext("2d"),c=new jn(o);c.colorSpace=Fe,kh(l,0,0,r),Gd(e,n).then(h=>{kh(l,0,0,r,h),c.needsUpdate=!0}).catch(()=>{}),this.head=new es(new Pi({map:c,alphaTest:.4})),this.g.add(this.head),t.add(this.g),this.spin=0}set(t,e,n,s,r){this.g.visible=!t.hide,this.g.position.set(e.x,e.y,e.z),this.b.position.y=t.lift,this.b.rotation.set(t.pitch,t.ry,t.roll),this.sh.rotation.set(Math.atan(e.ty),t.ry,0),this.sh.position.y=.12-t.hy,this.sh.visible=t.hy>-.2,this.sh.scale.setScalar(Math.max(.45,1-t.hy*.05)),this.spin=(this.spin+s*n*1.4)%6.283,this.w.forEach(({s:a,m:o},l)=>{o.rotation.x=-this.spin,l<2&&(a.rotation.y=-(r||0)*.5)}),this.fl.visible=t.hot,t.hot&&this.fl.scale.set(t.rk?1.5:1,1,1+(t.rk?.35:.05)+Math.random()*.16),this.bub.visible=t.sh,this.head.scale.set(1.6/t.sq,2.2*t.sq,1),this.head.material.rotation=t.hr,this.head.position.set(t.bx*.3,2.5+t.lift,t.bz*.3)}};function Vd(i,t,e,n,s){let r=t.fl|0,a=r&oe.DRIFTL?-1:r&oe.DRIFTR?1:0,o=h=>1-Math.exp(-n*h);i.yaw+=((t.h||0)+a*.4-i.yaw)*o(13),i.rl+=((a?-a*.075:-(t.st||0)*.05)-i.rl)*o(9),r&oe.SPIN?i.spin+=n*13:i.spin&&(i.spin=i.spin%6.283+n*13,i.spin>=6.283&&(i.spin=0)),i.ry=Math.atan2(-e.tx,-e.tz)-i.yaw-i.spin;let l=t.y||0,c=n>0?(l-(i.py??l))/n:0;return i.py=l,i.tilt=(i.tilt||0)+(Math.max(-.5,Math.min(.5,c*.035))-(i.tilt||0))*o(8),r&oe.TRICK?i.flip=Math.min(1,(i.flip||0)+n*1.9):i.flip=0,i.pitch=Math.atan(e.ty)+i.tilt,i.roll=i.rl+(r&oe.OFF?Math.sin(s*38+i.bob)*.04:0),i.flip&&(i.roll+=i.flip*6.283),i.lift=(i.flip?Math.sin(i.flip*Math.PI)*.9:0)+Math.abs(Math.sin(s*15+i.bob))*.035+(r&oe.SPIN?Math.abs(Math.sin(i.spin))*.5:0),i.sq=1+Math.sin(s*9+i.bob)*.03,i.hr=-i.yaw*.22+(r&oe.SPIN?Math.sin(i.spin*2)*.5:0),i.hot=!!(r&(oe.BOOST|oe.ROCKET)),i.rk=!!(r&oe.ROCKET),i.sh=!!(r&oe.SHIELD),i.bx=-e.tx*1.25,i.bz=-e.tz*1.25,i.dr=a,i}var ny={city:{sky:["#0b1a3a","#28397a","#e07a5a"],fog:"#43467a",fogD:[100,350],ground:"#1d434a",road:"#3a3d52",side:"#24564a",curb:["#e4412f","#fff4dc"],wall:"#f2c14e",wall2:"#e4412f",skirt:"#4b4f6b",sun:["#ffe2b8",2],amb:["#a4b4ff","#4a6a60",2.1],stars:!0},snow:{sky:["#3f9fd0","#9fdcf0","#fff1dc"],fog:"#d9eef2",fogD:[110,380],ground:"#eef6f7",road:"#7a6a72",side:"#fbf4ea",curb:["#c8324a","#ffffff"],wall:"#8a4a24",wall2:"#f1cf94",skirt:"#a9693d",sun:["#fff6e0",2.4],amb:["#d8f2ff","#e8dccb",1.8]},harbor:{sky:["#4a2a6e","#e8596a","#ffc46b"],fog:"#f08a6a",fogD:[120,420],ground:"#1f6f86",road:"#5b4a5e",side:"#d9a066",curb:["#fff4dc","#1f7f8e"],wall:"#fff4dc",wall2:"#e4412f",skirt:"#7a4a3a",sun:["#ffd09a",2.3],amb:["#ffc0b0","#4a5a80",1.7]}},Gi=i=>new Ct(i),ri=(i,t)=>{i=i.index?i.toNonIndexed():i;let e=i.attributes.position.count,n=new Float32Array(e*3),s=Gi(t);for(let r=0;r<e;r++)s.toArray(n,r*3);return i.setAttribute("color",new ye(n,3)),i.deleteAttribute("uv"),i},Ne=(i,t,e,n,s,r,a,o=0)=>{let l=new rn(i,t,e);return o&&l.rotateX(o),l.translate(n,s,r),ri(l,a)},ce=(i,t,e,n,s,r,a,o=10,l)=>{let c=new Oe(i,t,e,o);return l&&c.rotateZ(Math.PI/2),c.translate(n,s,r),ri(c,a)},fe=(i,t,e,n,s,r=1)=>{let a=new Ks(i,r);return a.translate(t,e,n),ri(a,s)};var iy=i=>()=>(i=i*16807%2147483647)/2147483647,pn=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new jn(n);return s.colorSpace=Fe,s};function ar(i,t,e,n,s,r,a,o,l=0){let c=i.L;o&&(o=c/Math.round(c/o));let h=[],f=[],u=[],m=[],x={};for(let g=0;g<=c;g++){let y=g%c;Xt(i,y,0,x);let M=typeof e=="function"?e(x.y,y):x.y+e,b=typeof s=="function"?s(x.y,y):x.y+s;if(h.push(x.x-x.tz*t,M,x.z+x.tx*t,x.x-x.tz*n,b,x.z+x.tx*n),r){let w=Gi(r(y));f.push(w.r,w.g,w.b,w.r,w.g,w.b)}if(l?u.push(-l*g/o,l<0?1:0,-l*g/o,l<0?0:1):o&&u.push(0,g/o,1,g/o),g<c&&!i.inGap(g)&&!i.inGap(g+1)){let w=g*2;m.push(w,w+1,w+2,w+1,w+3,w+2)}}let _=new ne;_.setAttribute("position",new Ft(h,3)),r&&_.setAttribute("color",new Ft(f,3)),o&&_.setAttribute("uv",new Ft(u,2)),_.setIndex(m),_.computeVertexNormals();let d=new Ht(_,a);return d.matrixAutoUpdate=!1,d}function sy(i,t){return pn(512,112,e=>{e.font='800 60px "Figtree Variable", sans-serif';let n=Math.min(490,e.measureText(i).width+56);e.fillStyle="rgba(14,42,34,.9)",e.beginPath(),e.roundRect(256-n/2,12,n,86,43),e.fill(),e.fillStyle=t,e.beginPath(),e.arc(256-n/2+28,55,10,0,7),e.fill(),e.fillStyle="#fff4dc",e.textAlign="center",e.textBaseline="middle",e.fillText(i,266,58,n-50)})}var $l=class i{constructor(t,e,{code:n="",big:s=!1,dpr:r=2}={}){this.T=e,this.code=n,this.big=s,this.karts=new Map,this.fc=0,this.th=ny[e.theme];let a=this.r=new Il({canvas:t,antialias:!0,powerPreference:"high-performance"});this.maxPR=Math.min(devicePixelRatio||1,r),this.pr=this.maxPR,a.setPixelRatio(this.pr),this.scene=new Ir,this.cam=new Ke(70,1,.3,900),this.tmp={},this.v=new B,this.look=new B,this.stat=[],this.build(),this.sc(new Ht(te(this.stat),this.vc)).receiveShadow=!0,this.stat=null,this.parts(),this.resize(),a.compile(this.scene,this.cam)}resize(){let t=this.r.domElement,e=t.clientWidth||innerWidth,n=t.clientHeight||innerHeight;e===this.w&&n===this.hh||(this.w=e,this.hh=n,this.r.setSize(e,n,!1),this.cam.aspect=e/n,this.cam.updateProjectionMatrix())}people(t,e){let n=t.find(s=>s.id===e);n&&(this.hero=new ql(this.scene,n,this.code)),this.fleet=new Xl(this.scene,t.filter(s=>s!==n),{code:this.code,big:this.big,opacity:this.big?1:.38});for(let s of t){let r={p:s,c:kn(s),spin:0,yaw:0,rl:0,bob:Math.random()*9};this.karts.set(s.id,r),this.big&&this.label(r)}this.big&&(this.fleet.body.castShadow=!0,this.gm.castShadow=!0,this.fleet.sh.material.opacity=.45),this.r.compile(this.scene,this.cam)}streaks(t,e){if(!this.sl){let a=new Float32Array(204),o=new ne;o.setAttribute("position",new ye(a,3)),this.sl=new Dr(o,new Js({color:"#ffffff",transparent:!0,opacity:0,fog:!1,depthTest:!1})),this.sl.frustumCulled=!1,this.sl.renderOrder=9,this.sl.q=Array.from({length:34},()=>({a:Math.random()*6.28,r:1.5+Math.random()*1.6,z:Math.random()*14})),this.cam.add(this.sl),this.scene.add(this.cam)}let n=this.sl.material;if(n.opacity+=((t?.55:0)-n.opacity)*Math.min(1,e*8),this.sl.visible=n.opacity>.02,!this.sl.visible)return;let s=this.sl.geometry.attributes.position;this.sl.q.forEach((r,a)=>{r.z-=e*38,r.z<1&&(r.z=14,r.a=Math.random()*6.28);let o=Math.cos(r.a)*r.r,l=Math.sin(r.a)*r.r*1.5;s.setXYZ(a*2,o,l,-r.z),s.setXYZ(a*2+1,o,l,-r.z-1.7)}),s.needsUpdate=!0}near(t){let e=this.T.L;this.cm.visible=ae(t+110,e)<175||ae(t-this.ms+110,e)<150}sc(t){return t.matrixAutoUpdate=!1,t.updateMatrix(),this.scene.add(t),t}pace(t){t>.4||(this.ft=(this.ft||16)*.95+t*1e3*.05,!(++this.fc<70||this.lock)&&(this.fc=0,this.try&&(this.ft>this.try*.9&&(this.pr=this.old,this.lock=!0,this.r.setPixelRatio(this.pr)),this.try=0),this.ft>20&&this.pr>1&&!this.lock&&(this.old=this.pr,this.try=this.ft,this.pr=Math.max(1,this.pr*.78),this.r.setPixelRatio(this.pr))))}build(){let t=this.T,e=this.th,n=this.scene,s=iy(77+t.L);n.fog=new Cr(e.fog,...e.fogD);let r=new Qn(700,24,14),a=r.attributes.position,o=[],[l,c,h]=e.sky.map(Gi);for(let N=0;N<a.count;N++){let D=a.getY(N)/700,z=new Ct;D>.34?z.copy(c).lerp(l,Math.min(1,(D-.34)*1.8)):z.copy(h).lerp(c,Math.max(0,(D+.02)/.36)),o.push(z.r,z.g,z.b)}if(r.setAttribute("color",new Ft(o,3)),this.sky=new Ht(r,new Me({vertexColors:!0,side:ke,fog:!1,depthWrite:!1})),this.sky.renderOrder=-1,n.add(this.sky),e.stars){let N=[];for(let z=0;z<420;z++){let H=s()*6.28,q=.18+s()*.8,nt=Math.sqrt(1-q*q);N.push(Math.cos(H)*nt*640,q*640,Math.sin(H)*nt*640)}let D=new ne;D.setAttribute("position",new Ft(N,3)),this.stars=new ns(D,new Ni({color:"#fff4dc",size:2.2,sizeAttenuation:!1,fog:!1})),n.add(this.stars)}n.add(new Hr(...e.amb));let f=new Wr(...e.sun);f.position.set(-60,90,40),n.add(f),this.sun=f,this.big&&(this.r.shadowMap.enabled=!0,this.r.shadowMap.type=Oo,f.castShadow=!0,f.shadow.mapSize.set(2048,2048),Object.assign(f.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:10,far:260}),f.shadow.bias=-.0012,n.add(f.target));let u=new Ht(new ss(700,40).rotateX(-Math.PI/2),new en({map:this.floor(s)}));u.position.y=t.theme==="harbor"?-2.2:-.05,n.add(u);let m=u.position.y,x=new en({vertexColors:!0,side:Pe});this.vc=x;let _=pn(512,512,N=>{N.fillStyle=e.road,N.fillRect(0,0,512,512);for(let D=0;D<5200;D++){N.fillStyle=`rgba(${s()>.5?"255,255,255":"0,0,0"},${s()*.075})`;let z=1+s()*3;N.fillRect(s()*512,s()*512,z,z)}for(let[D,z]of[[150,44],[362,44]]){let H=N.createLinearGradient(D-z,0,D+z,0);H.addColorStop(0,"rgba(0,0,0,0)"),H.addColorStop(.5,"rgba(0,0,0,.2)"),H.addColorStop(1,"rgba(0,0,0,0)"),N.fillStyle=H,N.fillRect(D-z,0,z*2,512)}N.fillStyle="rgba(255,244,220,.92)",N.beginPath(),N.roundRect(249,20,14,210,7),N.fill(),N.fillRect(12,0,9,512),N.fillRect(491,0,9,512)});_.wrapT=Un,_.anisotropy=8,this.sc(ar(t,-8,0,8,0,null,new en({map:_,side:Pe}),14)).receiveShadow=!0;let d=N=>e.curb[Math.floor(N/3)%2],g=N=>Gi(e.side).offsetHSL(0,0,Math.floor(N/8)%2?.025:0),y=N=>Math.floor(N/6)%4?e.wall:e.wall2,M=11.8+1.1,b=pn(1024,64,N=>{[["UVALIMPIADAS","#e4412f","#fff4dc"],["\xA1FELIZ 2027!","#fff4dc","#a92619"],["12 UVAS, 12 VUELTAS","#1f6b43","#d8f07a"],["CAVA & TURR\xD3N","#f2b632","#4a2408"]].forEach(([z,H,q],nt)=>{N.fillStyle=H,N.fillRect(nt*256,0,256,64),N.fillStyle=q,N.fillRect(nt*256,0,256,5),N.fillRect(nt*256,59,256,5),N.font='30px "Bowlby One", sans-serif',N.textAlign="center",N.textBaseline="middle",N.fillText(z,nt*256+128,34,226)})});b.wrapS=b.wrapT=Un,b.anisotropy=8;let w=new en({map:b,side:Pe});for(let N of[-1,1]){let D=(z,H,q,nt,xt)=>this.stat.push((N>0?ar(t,z,H,q,nt,xt,x):ar(t,-q,nt,-z,H,xt,x)).geometry.toNonIndexed());D(8-.05,.02,8+.3,.14,d),D(8+.3,.14,8+1.05,.02,d),D(8+1.05,.02,M,.02,g),N<0&&n.add(ar(t,-M,1.05,-M,-.02,null,w,34,-1),ar(t,M,-.02,M,1.05,null,w,34,1)),D(M,1.05,M+.35,1.05,()=>e.wall2),D(M+.35,1.05,M+.35,z=>z>4?z-1.3:m-.5,()=>e.skirt)}this.stat.push(ar(t,M+.35,N=>N>4?N-1.3:m,-M-.35,N=>N>4?N-1.3:m,()=>e.skirt,x).geometry.toNonIndexed());let S=(N,D)=>{let z=1e9;for(let H=0;H<t.L;H+=3){let q=t.p[H];z=Math.min(z,(q[0]-N)**2+(q[2]-D)**2)}return Math.sqrt(z)},p=[];for(let N=0;N<t.L;N+=16)if(t.p[N][1]>4&&!t.inGap(N))for(let D of[-1,1]){let z=Xt(t,N,D*(M-.5)),H=!0;for(let q=0;q<t.L;q+=2)Math.abs(t.p[q][1]-z.y)>4&&Math.hypot(t.p[q][0]-z.x,t.p[q][2]-z.z)<M+2&&(H=!1);H&&p.push(ce(.9,1.2,z.y-m,z.x,(z.y+m)/2-.6,z.z,e.skirt,8))}this.stat.push(...p);let v=pn(256,64,N=>{for(let D=0;D<16;D++)for(let z=0;z<4;z++)N.fillStyle=(D+z)%2?"#1b1512":"#fff4dc",N.fillRect(D*16,z*16,16,16)}),A=(N,D,z,H=0)=>(Xt(t,D,z,this.tmp),N.position.set(this.tmp.x,this.tmp.y+H,this.tmp.z),N.rotation.y=Math.atan2(-this.tmp.tx,-this.tmp.tz),N);n.add(A(new Ht(new an(16,3.4).rotateX(-Math.PI/2),new en({map:v})),0,0,.05));let E=(N,D,z,H)=>{let q=new je,nt=M+.8;q.add(new Ht(te([ce(.55,.7,11,-nt,5,0,z),ce(.55,.7,11,nt,5,0,z),Ne(nt*2+2,3.6,.8,0,11.2,0,z),fe(1,-nt-1,13.6,0,H),fe(1,nt+1,13.6,0,H)]),x));let xt=pn(1024,150,wt=>{wt.fillStyle=z,wt.fillRect(0,0,1024,150),wt.fillStyle=H,wt.font='104px "Bowlby One", sans-serif',wt.textAlign="center",wt.textBaseline="middle",wt.fillText(D,512,82,980)});for(let wt of[0,Math.PI]){let Z=new Ht(new an(nt*2,3.5),new Me({map:xt,fog:!1}));Z.position.set(0,11.2,wt?-.42:.42),Z.rotation.y=wt,q.add(Z)}n.add(A(q,N,0))};E(0,"UVALIMPIADAS","#e4412f","#fff4dc");let C=t.L*.5|0,P=N=>t.inGap(N)||t.ramps.some(D=>ae(N-D.s+18,t.L)<60)||t.obst.some(D=>ae(N-D.s+16,t.L)<32)||t.tunnel&&ae(N-t.tunnel.a+8,t.L)<t.tunnel.b-t.tunnel.a+16||t.cannon&&ae(N-t.cannon.a+24,t.L)<t.cannon.b-t.cannon.a+48;for(;P(C);)C++;this.ms=C,this.hard=P,E(C,"\xA1FELIZ 2027!","#0e2a22","#c4e05a");let L=["#ffd45e","#ff6b5e","#8fe07a","#7fd0ff","#ff9ec0"],O=[];for(let N=30;N<t.L;N+=42){if(Math.abs(N-C)<14||P(N))continue;let D=Xt(t,N,-M,{}),z=Xt(t,N,M,{}),H=!1;for(let q=0;q<t.L;q+=2)t.p[q][1]-D.y>5&&Math.hypot(t.p[q][0]-(D.x+z.x)/2,t.p[q][2]-(D.z+z.z)/2)<26&&(H=!0);if(!H){for(let q of[D,z])O.push(ce(.16,.22,9.4,q.x,q.y+4.4,q.z,"#4a3a34",6));for(let q=1;q<12;q++){let nt=q/12;O.push(fe(.27,D.x+(z.x-D.x)*nt,D.y+9-Math.sin(nt*Math.PI)*1.7,D.z+(z.z-D.z)*nt,L[q%5],1))}}}this.sc(new Ht(te(O),new Me({vertexColors:!0}))),this.crowd(s,M),this.features(M,m,A,s),this.decor(s,S,m),t.theme==="snow"&&this.clouds(s,"#ffffff"),t.theme==="harbor"&&this.clouds(s,"#ffb38a"),this.padTex=pn(128,128,N=>{N.fillStyle="#ff5a2c",N.fillRect(0,0,128,128),N.fillStyle="#ffe27a";for(let D of[0,64])N.beginPath(),N.moveTo(8,D+52),N.lineTo(64,D+8),N.lineTo(120,D+52),N.lineTo(120,D+28+24-24),N.lineTo(64,D-16),N.lineTo(8,D+28),N.fill()}),this.padTex.wrapT=Un,this.padTex.repeat.set(1,1.5);for(let N of t.pads){let D=A(new Ht(new an(4.6,6).rotateX(-Math.PI/2),new Me({map:this.padTex})),N.s,N.d,.08);Xt(t,N.s,0,this.tmp),D.rotation.order="YXZ",D.rotation.x=Math.atan(this.tmp.ty),n.add(D)}let G=te([Ne(1.75,1.6,1.75,0,0,0,"#ffffff"),Ne(1.95,.42,1.95,0,.78,0,"#ffffff"),Ne(.44,2.06,1.99,0,.02,0,"#fff4dc"),Ne(1.99,2.06,.44,0,.02,0,"#fff4dc"),fe(.36,-.34,1.26,0,"#ffe08a",1),fe(.36,.34,1.26,0,"#ffe08a",1)]);this.gm=new Li(G,x,t.boxes.length),this.gm.frustumCulled=!1,n.add(this.gm),this.gp=t.boxes.map((N,D)=>(Xt(t,N.s,N.d,this.tmp),this.gm.setColorAt(D,Gi(["#ff4a36","#ffc22e","#2fb4ff","#7ed83a"][D%4])),{x:this.tmp.x,y:this.tmp.y+1.75,z:this.tmp.z,on:1,z0:1})),this.go=new Re,this.traps=new Map,this.trapG=te([Ne(2,.5,2,0,.25,0,"#8a4a24"),Ne(2.02,.16,2.02,0,.56,0,"#fff0d0"),fe(.24,.5,.62,.3,"#f1cf94",0),fe(.24,-.4,.62,-.5,"#f1cf94",0),ce(1.7,1.9,.08,0,.05,0,"#b0703a",12)]),this.shots=[]}inst(t,e,n=this.vc){if(!e.length)return;let s=new Li(t,n,e.length),r=new Re;return e.forEach((a,o)=>{r.position.set(a.x,a.y||0,a.z),r.rotation.y=a.r||0,r.scale.set(a.s||1,a.h||a.s||1,a.s||1),r.updateMatrix(),s.setMatrixAt(o,r.matrix),a.c&&s.setColorAt(o,Gi(a.c))}),s.frustumCulled=!1,this.scene.add(s),s}decor(t,e,n){let s=this.T.gaps.map(l=>{let c=Xt(this.T,(l.a+l.b)/2,0,{}),h=this.T.cannon&&l.a>this.T.cannon.a;return{m:c,l:(l.b-l.a)/2+(h?34:38),w:h?52:33}}),r=l=>!s.some(({m:c,l:h,w:f})=>{let u=l.x-c.x,m=l.z-c.z;return Math.abs(u*c.tx+m*c.tz)<h&&Math.abs(-u*c.tz+m*c.tx)<f}),a=this.T,o=(l,c,h,f=0)=>{let u=[],m=0;for(;u.length<l&&m++<l*30;){let x=t()*a.L,_=(t()>.5?1:-1)*(c+t()*(h-c)),d=Xt(a,x,_,{});r(d)&&e(d.x,d.z)>c-1&&!u.some(g=>Math.hypot(g.x-d.x,g.z-d.z)<f)&&u.push({x:d.x,z:d.z,y:n,r:Math.atan2(-d.tx,-d.tz)})}return u};if(a.theme==="city"){let l=pn(128,256,x=>{x.fillStyle="#fff",x.fillRect(0,0,128,256);for(let _=0;_<6;_++)for(let d=0;d<12;d++)x.fillStyle=t()>.45?"#ffe09a":"#2c3158",x.fillRect(8+_*20,8+d*21,12,13)}),c=o(74,25,80,13).map(x=>({...x,s:9+t()*4,h:14+t()*34,c:["#7a5a8c","#a8576a","#4c6a94","#c08a5a","#5a8a86"][t()*5|0]}));c.forEach(x=>x.y=x.h/2-1);let h=new rn(1,1,1),f=[];for(let x=0;x<24;x++){let _=h.attributes.position.getY(x)<0?.42:1.1;f.push(_*.95,_*.92,_)}h.setAttribute("color",new Ft(f,3)),this.inst(h,c,new en({map:l,vertexColors:!0,emissive:"#6a5648",emissiveMap:l})),this.inst(te([Ne(1.12,.02,1.12,0,.505,0,"#fff4dc"),Ne(.5,.06,.4,.1,.53,.1,"#e4412f")]),c),this.inst(te([ce(.3,.4,2.4,0,1.2,0,"#6b4530",6),fe(2,0,3.8,0,"#2f7a4a"),fe(1.4,.9,5,.3,"#3f9a55")]),o(46,15,23,6).map(x=>({...x,s:.9+t()*.5})));let u=[ce(.35,.5,3,0,13.6,0,"#7a4a22",6)],m=[[4,11],[6,9],[5,6.6],[3,4.4],[1,2.4]];for(let[x,_]of m)for(let d=0;d<x;d++){let g=d/x*6.28+_,y=x>1?.5+x*.33:0;u.push(fe(1.55,Math.cos(g)*y,_,Math.sin(g)*y,d%2?"#c4e05a":"#aacb3e"))}this.inst(te(u),o(9,17,24,30).map(x=>({...x,s:1+t()*.5})))}else if(a.theme==="snow"){let l=te([ce(.35,.45,1.6,0,.8,0,"#6b4530",6),ce(0,2.3,3,0,2.8,0,"#2d7d6b",8),ce(0,1.8,2.6,0,4.4,0,"#36927c",8),ce(0,1.2,2.2,0,5.9,0,"#fff",8)]);this.inst(l,o(150,15,80,5).map(u=>({...u,s:.9+t()*1.1})));let c=[Ne(9,3,6,0,1.5,0,"#a9693d"),Ne(9.1,.7,6.1,0,3.2,0,"#fff6e2")];for(let u=0;u<16;u++){let m=fe(.5,(t()-.5)*8,.5+t()*2,(t()>.5?1:-1)*3,"#f4d9a4",0);c.push(m)}this.inst(te(c),o(16,22,50,16).map(u=>({...u,r:t()*6,s:1+t()*.9})));let h=[];for(let u=0;u<14;u++){let m=u>8?(u-8)/5*Math.PI:0;h.push(fe(.62,u>8?1.5-Math.cos(m)*1.5:0,u>8?7.4+Math.sin(m)*1.5:.4+u*.82,0,u%2?"#e4412f":"#fff"))}this.inst(te(h),o(22,14.5,17,16));let f=[];for(let u=0;u<22;u++){let m=u/22*6.28+t()*.2,x=250+t()*80;f.push({x:Math.cos(m)*x,z:Math.sin(m)*x,y:0,s:60+t()*50,h:50+t()*70,r:t()*6})}this.inst(te([ce(0,1,1,0,.5,0,"#a9d3df",6),ce(0,.42,.42,0,.8,0,"#fff",6)]),f)}else{let l=[ce(.25,.42,7,0,3.5,0,"#8a5a3a",6)];for(let x=0;x<7;x++){let _=new _i(.7,4.6,4);_.scale(1,1,.25),_.rotateX(Math.PI/2+.5),_.translate(0,6.6,1.9),_.rotateY(x/7*6.28),l.push(ri(_,x%2?"#2f8a5a":"#3fa76a"))}let c=o(56,15,22,7).map(x=>({...x,s:.9+t()*.5}));this.inst(te(l),c),this.inst(ce(3.2,4,2,0,.4,0,"#e3b475",10),c.map(x=>({...x,s:1})));let h=te([ce(2.4,2.4,9,0,4.5,0,"#1f5a3c",14),ce(1,2.4,3.4,0,10.7,0,"#1f5a3c",14),ce(.95,1,4.4,0,14.6,0,"#1f5a3c",12),ce(1.1,1.05,2.8,0,16,0,"#f2c14e",12),ce(2.46,2.46,4,0,5,0,"#fff4dc",14),ce(2.5,2.5,.5,0,6.4,0,"#e4412f",14)]);this.inst(h,o(16,19,34,18).map(x=>({...x,s:1+t()*.7})));let f=te([Ne(5,5,12,0,2.5,0,"#ffffff"),Ne(5.1,.3,12.1,0,5,0,"#dddddd")]);this.inst(f,o(40,24,52,13).flatMap(x=>{let _=1+t()*3|0;return[...Array(_)].map((d,g)=>({...x,y:n+g*5.2,c:["#e4412f","#1f7f8e","#f2b632","#5b3a8c","#e8e0cc"][t()*5|0]}))}));let u=te([Ne(4,1.6,11,0,.6,0,"#fff4dc"),Ne(4.1,.5,11.1,0,1.3,0,"#e4412f"),Ne(2.6,2,3,0,2.4,1.5,"#fff"),ce(.12,.16,11,0,7,-1,"#6b4530",6),(()=>{let x=new ne;return x.setAttribute("position",new Ft([0,12,-1,0,3,-1,0,3,5],3)),x.computeVertexNormals(),ri(x,"#f2c14e")})()]);this.boats=this.inst(u,o(22,55,130,24).map(x=>({...x,s:1+t(),r:t()*6})));let m=new Ht(new ss(62,40),new Me({color:"#fff0b0",fog:!1}));m.position.set(-420,70,-460),m.lookAt(0,20,0),this.scene.add(m)}}floor(t){let e=this.T.theme,n=pn(256,256,s=>{if(s.fillStyle=this.th.ground,s.fillRect(0,0,256,256),e==="harbor"){s.lineCap="round";for(let r=0;r<46;r++){let a=t()*256,o=t()*256,l=12+t()*34;s.strokeStyle=`rgba(${t()>.45?"190,240,240":"8,60,80"},${.12+t()*.22})`,s.lineWidth=2+t()*3;for(let[c,h]of[[0,0],[256,0],[-256,0]])s.beginPath(),s.moveTo(a+c,o+h),s.quadraticCurveTo(a+c+l/2,o+h-7,a+c+l,o+h),s.stroke()}}else if(e==="snow")for(let r=0;r<60;r++)s.fillStyle=`rgba(150,190,215,${t()*.16})`,s.beginPath(),s.ellipse(t()*256,t()*256,8+t()*26,5+t()*12,t(),0,7),s.fill();else{s.strokeStyle="rgba(255,255,255,.07)",s.lineWidth=3;for(let r=0;r<8;r++)for(let a=0;a<8;a++)s.fillStyle=`rgba(${t()>.5?"255,255,255":"0,0,0"},${t()*.07})`,s.fillRect(r*32,a*32,32,32),s.strokeRect(r*32,a*32,32,32)}});return n.wrapS=n.wrapT=Un,n.repeat.set(70,70),n.anisotropy=4,e==="harbor"&&(this.water=n),n}features(t,e,n,s){let r=this.T,a=this.scene,o={},l=pn(256,128,d=>{d.fillStyle="#1b1512",d.fillRect(0,0,256,128),d.fillStyle="#ffc22e";for(let g=-1;g<5;g++)d.beginPath(),d.moveTo(g*64,128),d.lineTo(g*64+64,0),d.lineTo(g*64+96,0),d.lineTo(g*64+32,128),d.fill()}),c=pn(256,256,d=>{d.fillStyle="#e4412f",d.fillRect(0,0,256,256),d.fillStyle="#fff4dc";for(let g of[18,100,182])d.beginPath(),d.moveTo(30,g+56),d.lineTo(128,g),d.lineTo(226,g+56),d.lineTo(226,g+26+56-26),d.lineTo(226,g+56),d.lineTo(196,g+64),d.lineTo(128,g+28),d.lineTo(60,g+64),d.fill()}),h=(d,g)=>{let y=d.big?9:6,M=d.big?t-.2:d.w,b=[],w=[],S=(E,C,P)=>(Xt(r,E,C,o),[o.x,o.y+P,o.z]),p=(E,C,P,L,O)=>{b.push(...E,...C,...P,...C,...L,...P),w.push(...O||[0,0,1,0,0,1,1,0,1,1,0,1])};for(let E=0;E<y;E++){let C=E/y,P=(E+1)/y,L=d.s-d.len*(1-C),O=d.s-d.len*(1-P),G=d.d-M,N=d.d+M,D=d.big?3:1;p(S(L,G,d.h*C+.06),S(L,N,d.h*C+.06),S(O,G,d.h*P+.06),S(O,N,d.h*P+.06),[0,C,D,C,0,P,D,C,D,P,0,P]);for(let z of[G,N])p(S(L,z,0),S(O,z,0),S(L,z,d.h*C+.06),S(O,z,d.h*P+.06),Array(12).fill(.02))}p(S(d.s,d.d-M,-.1),S(d.s,d.d+M,-.1),S(d.s,d.d-M,d.h+.06),S(d.s,d.d+M,d.h+.06),Array(12).fill(.02));let v=new ne;v.setAttribute("position",new Ft(b,3)),v.setAttribute("uv",new Ft(w,2)),v.computeVertexNormals(),g.wrapS=Un;let A=this.sc(new Ht(v,new en({map:g,side:Pe,emissive:"#ffffff",emissiveMap:g,emissiveIntensity:.35})));A.receiveShadow=!0};for(let d of r.ramps)h(d,c);for(let d of r.gaps)for(let[g,y]of[[Math.floor(d.a),-1],[Math.ceil(d.b)+1,1]]){Xt(r,g,0,o);let M=o.y>4?1.7:o.y-e+.4,b=new Ht(new an(t*2+.7,M),new en({map:l.clone(),side:Pe,emissive:"#7a5a10",emissiveIntensity:.5}));b.material.map.wrapS=Un,b.material.map.repeat.set(7,1),n(b,g,0,-M/2+.03),a.add(b)}if(r.cannon){let d=new je,g=new en({color:"#2c8a55",transparent:!0,opacity:.5,side:Pe,depthWrite:!1}),y=S=>new en({side:Pe,...S}),M=(S,p,v,A,E)=>{let C=new Ht(new Oe(S,p,v,28,1,!0).rotateX(-Math.PI/2),E);return C.position.z=A,d.add(C),C};M(t,t,15,-6,g),M(6.2,t,8,-17.5,g),M(5.6,6.2,7,-25,y({color:"#f2c14e"})),M(6.6,6.6,1.6,-28.6,y({color:"#d99a24"})),M(t+.15,t+.15,1,1.5,y({color:"#f2c14e"}));let b=pn(1024,256,S=>{S.fillStyle="#fff4dc",S.fillRect(0,0,1024,256),S.fillStyle="#a92619",S.fillRect(0,14,1024,12),S.fillRect(0,230,1024,12),S.font='120px "Bowlby One", sans-serif',S.textAlign="center",S.textBaseline="middle";for(let p of[256,768])S.fillText("\xA1DESCORCHE!",p,134,480)}),w=new Ht(new Oe(t+.12,t+.12,6.4,40,1,!0).rotateY(Math.PI/2).rotateZ(Math.PI/2).rotateY(Math.PI/2),y({map:b}));w.position.z=-6,d.add(w),n(d,r.cannon.a+2,0,1.6),d.rotateX(.13),a.add(d),this.bottle=d}if(this.ob=r.obst.map(d=>{let g=new je,y;d.t==="roll"?r.theme==="snow"?y=te([fe(d.r,0,0,0,"#ffffff",2),...[...Array(12)].map(()=>{let S=new B(s()-.5,s()-.5,s()-.5).setLength(d.r*.93);return fe(.55,S.x,S.y,S.z,"#c9e3ef",0)})]):y=te([fe(d.r,0,0,0,"#b9d940",3),fe(d.r*.32,-.9,1.6,.9,"#ecf7b0",1),ce(.24,.36,1.8,0,d.r+.6,0,"#7a4a22",7),(()=>{let S=new Ks(1,1);return S.scale(1.5,.22,.7),S.rotateZ(.35),S.translate(1.4,d.r+.75,0),ri(S,"#5fae48")})(),...[-1,1].flatMap(S=>[fe(.55,S*.85,.35,d.r*.86,"#ffffff",1),fe(.27,S*.85,.3,d.r*1.06,"#1b1512",1)])]):y=te([fe(d.r,0,0,0,"#e4412f",3),(()=>{let S=new Ui(d.r+.02,.24,6,30).rotateX(Math.PI/2);return ri(S,"#f2c14e")})(),ce(.5,.6,.8,0,d.r+.2,0,"#f2c14e",10)]);let M=new Ht(y,this.vc);M.castShadow=this.big,g.add(M);let b=null;if(d.t==="pend"){b=new Ht(new Oe(.13,.13,10,6).translate(0,5,0),new Me({color:"#3a2a24"})),g.add(b);let S=new Ht(te([ce(.6,.8,15.5,-t-1.2,7,0,"#e08a1e",8),ce(.6,.8,15.5,t+1.2,7,0,"#e08a1e",8),Ne(t*2+5,1.5,1.5,0,14.6,0,"#f2a93a"),Ne(3,1.2,2.2,0,13.6,0,"#4a3a34")]),this.vc);n(S,d.s,0),a.add(S)}let w=new Ht(new ss(d.r,20).rotateX(-Math.PI/2),new Me({color:"#000",transparent:!0,opacity:.34,depthWrite:!1}));return g.add(w),a.add(g),Xt(r,d.s,0,o),{o:d,g,m:M,sh:w,rope:b,ry:Math.atan2(-o.tx,-o.tz)}}),r.tunnel){this.rings=[];let d=["#ff5a7a","#ffc22e","#5ad0ff","#8fe04a"];for(let g=0,y=r.tunnel.a;y<r.tunnel.b;y+=4.6,g++){let M=new Ht(i.ring||=new Ui(t+.6,.34,6,26,Math.PI),new Me({color:d[g%4],fog:!1}));n(M,y,0,.2),M.scale.y=.8,a.add(M),this.rings.push({m:M,i:g,c:new Ct(d[g%4])})}}let f=pn(256,128,d=>{d.fillStyle="#e4412f",d.fillRect(0,0,256,128),d.strokeStyle="#fff4dc",d.lineWidth=26,d.lineJoin="miter";for(let g of[40,120,200])d.beginPath(),d.moveTo(g-16,14),d.lineTo(g+26,64),d.lineTo(g-16,114),d.stroke()}),u=[],m=[];for(let d=0;d<r.L;d+=6){let g=r.k[d];if(Math.abs(g)<.026||r.inGap(d)||this.hard(d))continue;let y=Xt(r,d,-Math.sign(g)*(t+.9),{});(g>0?m:u).push({x:y.x,y:y.y+2.3,z:y.z,r:Math.atan2(-y.tx,-y.tz)+Math.sign(g)*.35})}let x=d=>{let g=new an(4.4,2.1);if(d){let y=g.attributes.uv;for(let M=0;M<y.count;M++)y.setX(M,1-y.getX(M))}return g},_=new Me({map:f,side:Pe});this.inst(x(!1),m,_),this.inst(x(!0),u,_)}animate(t,e){this.water&&this.water.offset.set(t*.012,Math.sin(t*.4)*.02);for(let n of this.ob){let s=ys(n.o,e,this.oq||={}),r=Xt(this.T,n.o.s,s.d,this.tmp);if(n.g.position.set(r.x,r.y+s.y+n.o.r,r.z),n.sh.position.y=-s.y-n.o.r+.12,n.m.rotation.set(0,n.ry,0),n.rope){let a=n.rope;a.position.y=n.o.r*.9,a.rotation.order="YXZ",a.rotation.set(0,n.ry,s.a),n.m.rotation.order="YXZ",n.m.rotation.z=s.a}else this.T.theme==="snow"?(n.m.rotation.order="YXZ",n.m.rotation.z=s.a):(n.m.position.y=Math.abs(Math.sin(t*4))*.3,n.m.rotation.set(0,n.ry,Math.sin(t*4)*.16))}if(this.rings)for(let n of this.rings){let s=.35+.9*Math.pow(Math.max(0,Math.sin(t*5-n.i*.55)),2);n.m.material.color.copy(n.c).multiplyScalar(s)}}crowd(t,e){let n=this.T,s=te([(()=>{let l=new is(.42,.75,2,6);return l.translate(0,.8,0),ri(l,"#ffffff")})(),ri(new Qn(.36,7,5).translate(0,1.85,0),"#f0b98c"),(()=>{let l=new _i(.24,.6,7);return l.translate(0,2.42,0),ri(l,"#fff4dc")})()]),r=[];for(let[l,c]of[[-46,44],[this.ms-20,this.ms+20]])for(let h=l;h<c;h+=1.15)for(let f of[-1,1])for(let u=0;u<(this.big?3:2);u++){if(t()<.18)continue;let m=Xt(n,h+t()*.5,f*(e+1.4+u*1.35),{});m.y>4||n.inGap(h)||r.push({x:m.x,y:m.y+.1+u*.5,z:m.z,r:Math.atan2(m.tx*0-m.tz*-f,m.tx*-f),s:.92+t()*.2,c:["#e4412f","#f2b632","#3fa7d6","#7fc241","#f277a8","#8f6be0","#20b39a"][t()*7|0]})}let a=new en({vertexColors:!0});this.cu={value:0},a.onBeforeCompile=l=>{l.uniforms.uTime=this.cu,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.y += abs(sin(uTime * 5.5 + instanceMatrix[3].x * 1.7 + instanceMatrix[3].z * 2.3)) * .42;`)},this.cm=this.inst(s,r,a);let o=[];for(let[l,c]of[[-46,44],[this.ms-20,this.ms+20]])for(let h=l;h<c;h+=6)for(let f of[-1,1]){let u=Xt(n,h+3,f*(e+2.9),{});if(u.y>4||n.inGap(h+3))continue;let m=Ne(4.6,1.1,6.2,0,-.55,0,"#6b4a3a");m.rotateY(Math.atan2(-u.tx,-u.tz)),m.translate(u.x,u.y,u.z),o.push(m)}o.length&&this.stat.push(...o)}clouds(t,e){let n=te([fe(5,0,0,0,e,2),fe(3.8,5,-.6,.6,e,2),fe(3.4,-5,-.8,0,e,2),fe(2.8,8.5,-1.6,0,e,1),fe(2.4,-8,-1.6,.4,e,1)]),s=[];for(let r=0;r<16;r++){let a=t()*6.28,o=230+t()*130;s.push({x:Math.cos(a)*o,z:Math.sin(a)*o,y:75+t()*75,r:-a,s:2.2+t()*2.6,h:1.4+t()*1.2})}this.inst(n,s,new Me({vertexColors:!0,fog:!1}))}parts(){let t=this.N=this.big?900:380;this.pp=new Float32Array(t*3).fill(-999),this.pc=new Float32Array(t*3),this.pv=Array.from({length:t},()=>({l:0})),this.pi=0;let e=new ne;e.setAttribute("position",new ye(this.pp,3)),e.setAttribute("color",new ye(this.pc,3)),this.pts=new ns(e,new Ni({size:.5,map:pn(32,32,s=>{s.fillStyle="#fff",s.beginPath(),s.arc(16,16,15,0,7),s.fill()}),alphaTest:.4,vertexColors:!0})),this.pts.frustumCulled=!1,this.scene.add(this.pts);let n=new ne;this.fN=this.big?700:260,this.fp=new Float32Array(this.fN*3).fill(-999),this.fc2=new Float32Array(this.fN*3),this.fv=Array.from({length:this.fN},()=>({l:0})),this.fi=0,n.setAttribute("position",new ye(this.fp,3)),n.setAttribute("color",new ye(this.fc2,3)),this.fire=new ns(n,new Ni({size:this.big?5:4,sizeAttenuation:!1,vertexColors:!0,transparent:!0,fog:!1,depthWrite:!1,blending:$r})),this.fire.frustumCulled=!1,this.scene.add(this.fire),this.nextFire=1}puff(t,e,n,s,r=6,a=4,o=4,l=.6){let c=Gi(s);for(let h=0;h<r;h++){let f=this.pi=(this.pi+1)%this.N,u=this.pv[f];u.l=u.m=l*(.6+Math.random()*.7),u.x=(Math.random()-.5)*a,u.y=Math.random()*o,u.z=(Math.random()-.5)*a,this.pp.set([t,e,n],f*3),this.pc.set([c.r,c.g,c.b],f*3)}}burst(t,e,n){let s=Gi(["#ffd45e","#ff6b5e","#8fe07a","#7fd0ff","#ff9ec0"][Math.random()*5|0]);for(let r=0;r<(this.big?64:34);r++){let a=this.fi=(this.fi+1)%this.fN,o=this.fv[a],l=Math.random()*6.28,c=Math.acos(2*Math.random()-1),h=26+Math.random()*8;o.l=o.m=1.5+Math.random()*.5,o.x=Math.sin(c)*Math.cos(l)*h,o.y=Math.cos(c)*h,o.z=Math.sin(c)*Math.sin(l)*h,o.c=s,this.fp.set([t,e,n],a*3)}}label(t){let e=t.lab=new es(new Pi({map:sy(t.p.name,t.c),depthTest:!this.big,transparent:!0}));return e.scale.set(5.2,1.14,1),e.renderOrder=8,this.scene.add(e),e}setKart(t,e,n,s,r=!1){let a=this.karts.get(t);if(!a)return;let o=Xt(this.T,e.s,e.d,this.tmp),l=e.fl|0,c=e.y||0;if(a.gy=o.y,a.hy=c,o.y+=c,a.x=o.x,a.y=o.y,a.z=o.z,a.s=e.s,a.hide=r,Vd(a,e,o,n,s),l&oe.SLOW&&(o.x+=Math.sin(s*50)*.08),this.hero&&!this.fleet.i.has(t)?this.hero.set(a,o,n,e.v||0,e.st):this.fleet.set(t,a,o,s),a.lab&&a.lab.position.set(o.x,o.y+(a.ly||4.7),o.z),r||c>.3||c<0)return;let h=o.x-o.tx*1.5,f=o.z-o.tz*1.5;if(a.dr&&Math.random()<n*45)for(let m of[-1,1])this.puff(h-o.tz*m*1.1,o.y+.25,f+o.tx*m*1.1,e.hot===2?"#ffd23f":e.hot?"#4fd0ff":"#fff4dc",e.hot?2:1,3.4,3.4,.36);l&oe.OFF&&e.v>8&&Math.random()<n*24&&this.puff(h,o.y+.3,f,this.th.side,2,3,3.4,.5),l&oe.ROCKET&&Math.random()<n*50&&this.puff(h,o.y+.9,f,"#ff8330",3,3,2,.5)}trap(t){if(this.traps.has(t.id))return;let e=Xt(this.T,t.s,t.d,this.tmp),n=new Ht(this.trapG,this.vc);n.position.set(e.x,e.y+.02,e.z),n.rotation.y=t.id,this.scene.add(n),this.traps.set(t.id,n)}untrap(t){let e=this.traps.get(t);e&&(this.puff(e.position.x,e.position.y+.5,e.position.z,"#a9693d",14,9,7),this.scene.remove(e),this.traps.delete(t))}shot(t){i.uv||=te([fe(.75,0,0,0,"#c4e05a"),fe(.25,.3,.5,.2,"#f3fbc4",0),ce(.07,.09,.5,0,.9,0,"#7a4a22",5)]);let e=new Ht(i.uv,this.vc);this.scene.add(e),this.shots.push({...t,g:e})}boxVisible(t,e){this.gp[t].on=e?1:0}tick(t,e,n,s){this.padTex.offset.y=-e*1.6,this.gp.forEach((a,o)=>{a.z0+=(a.on-a.z0)*Math.min(1,t*14);let l=this.go;l.position.set(a.x,a.y+Math.sin(e*2.4+o*.8)*.22,a.z),l.rotation.set(.12,e*1.5+o,0),l.scale.setScalar(Math.max(.001,a.z0)),l.updateMatrix(),this.gm.setMatrixAt(o,l.matrix)}),this.gm.instanceMatrix.needsUpdate=!0,this.cu&&(this.cu.value=e),this.animate(e,n);for(let a=this.shots.length-1;a>=0;a--){let o=this.shots[a],l=(n-o.at)/(o.hit-o.at);if(l>=1){this.scene.remove(o.g),this.shots.splice(a,1),this.puff(o.g.position.x,o.g.position.y,o.g.position.z,"#c4e05a",14,9,8);continue}let c=o.to&&s(o.to),h=Math.max(0,l),f=c?c.s:o.s+60,u=c?c.d:0,m=Xt(this.T,o.s+2+(f-o.s-2)*h,o.d+(u-o.d)*h*h,this.tmp);o.g.position.set(m.x,m.y+1+Math.abs(Math.sin(e*9))*1.1,m.z),o.g.rotation.x+=t*12,Math.random()<t*30&&this.puff(m.x,m.y+1,m.z,"#aacb3e",1,1,1,.4)}let r=!1;for(let a=0;a<this.N;a++){let o=this.pv[a];if(o.l<=0)continue;r=!0,o.l-=t,o.y-=14*t;let l=a*3;if(o.l<=0){this.pp[l+1]=-999;continue}this.pp[l]+=o.x*t,this.pp[l+1]+=o.y*t,this.pp[l+2]+=o.z*t}if((r||this.anyP)&&(this.pts.geometry.attributes.position.needsUpdate=!0,this.pts.geometry.attributes.color.needsUpdate=!0),this.anyP=r,this.T.theme!=="snow"){if((this.nextFire-=t)<0){this.nextFire=this.party?.35:1+Math.random()*1.6;let a=Math.random()*6.28,o=230;this.burst(Math.cos(a)*o,95+Math.random()*60,Math.sin(a)*o)}for(let a=0;a<this.fN;a++){let o=this.fv[a];if(o.l<=0)continue;o.l-=t;let l=a*3;if(o.l<=0){this.fp[l+1]=-999;continue}o.y-=9*t;let c=1-t*.9;o.x*=c,o.y*=c,o.z*=c,this.fp[l]+=o.x*t,this.fp[l+1]+=o.y*t,this.fp[l+2]+=o.z*t;let h=Math.min(1,o.l/o.m*1.5);this.fc2[l]=o.c.r*h,this.fc2[l+1]=o.c.g*h,this.fc2[l+2]=o.c.b*h}this.fire.geometry.attributes.position.needsUpdate=!0,this.fire.geometry.attributes.color.needsUpdate=!0}}camAt(t,e,n,s,r,a,o,l=0){this.cam.position.set(t,e,n),this.cam.lookAt(s,r,a),l&&this.cam.rotateZ(l),o&&Math.abs(o-this.cam.fov)>.05&&(this.cam.fov=o,this.cam.updateProjectionMatrix())}light(t,e,n){this.sun.target.position.set(t,e,n),this.sun.position.set(t-60,e+95,n+40)}render(){this.fleet?.flush(),this.sky.position.copy(this.cam.position),this.sky.position.y=0,this.stars&&this.stars.position.copy(this.sky.position),this.r.render(this.scene,this.cam)}dispose(){this.r.setAnimationLoop(null),this.scene.traverse(t=>{t.isInstancedMesh&&t.dispose();let e=t.material;e&&(e.map?.dispose?.(),e.dispose?.())}),this.r.dispose(),this.r.forceContextLoss?.()}},da=class{constructor(){this.m=new Map}push(t){for(let[e,n,s,r,a,o,l=0]of t.k){let c=this.m.get(e);c||this.m.set(e,c={s:n,d:s,h:r,v:a,y:l,fl:o,cs:n,T:0}),Object.assign(c,{ts:n,td:s,th:r,tv:a,ty:l,fl:o,T:t.T})}}step(t,e){for(let n of this.m.values()){let s=Math.min(.45,Math.max(0,(e-n.T)/1e3)),r=n.ts+n.tv*s,a=r-n.s;Math.abs(a)>14?n.s=r:n.s+=n.tv*t+a*Math.min(1,t*6),n.d+=(n.td-n.d)*Math.min(1,t*8),n.h+=(n.th-n.h)*Math.min(1,t*10),n.v=n.tv,n.y+=((n.ty||0)-n.y)*Math.min(1,t*11),!n.ty&&Math.abs(n.y)<.05&&(n.y=0)}}get(t){return this.m.get(t)}};var he,ps,bi,Gh=!1,Yl=0,ds=0,Wd,Zl=null,Hh;function Jl(){if(!he){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;he=new i,ps=he.createGain();let t=he.createDynamicsCompressor();ps.connect(t).connect(he.destination),bi=he.createGain(),bi.gain.value=.32,bi.connect(ps),Hh=he.createBuffer(1,he.sampleRate,he.sampleRate);let e=Hh.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1}he.state!=="running"&&he.resume().catch(()=>{})}var Xd=i=>{Gh=i,ps&&(ps.gain.value=i?0:1)},Vh=()=>Gh,Hn=i=>440*2**((i-69)/12);function se(i,t,e,n="square",s=.12,r=null,a=ps){let o=he.createOscillator(),l=he.createGain();o.type=n,o.frequency.setValueAtTime(i,t),r&&o.frequency.exponentialRampToValueAtTime(r,t+e),l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(s,t+.008),l.gain.exponentialRampToValueAtTime(8e-4,t+e),o.connect(l).connect(a),o.start(t),o.stop(t+e+.02)}function mn(i,t,e=.2,n=3e3,s="highpass",r=ps){let a=he.createBufferSource(),o=he.createGain(),l=he.createBiquadFilter();a.buffer=Hh,l.type=s,l.frequency.value=n,o.gain.setValueAtTime(e,i),o.gain.exponentialRampToValueAtTime(8e-4,i+t),a.connect(l).connect(o).connect(r),a.start(i,Math.random()*.5),a.stop(i+t)}function Ge(i){if(!he||Gh||he.state!=="running")return;let t=he.currentTime+.005;({beep:()=>se(440,t,.22,"square",.16),go:()=>{se(880,t,.6,"square",.16),se(1318,t,.6,"triangle",.16)},box:()=>[76,79,84].forEach((e,n)=>se(Hn(e),t+n*.05,.12,"square",.07)),got:()=>[72,84].forEach((e,n)=>se(Hn(e),t+n*.09,.2,"triangle",.2)),pad:()=>{se(220,t,.4,"sawtooth",.12,900),mn(t,.35,.12,1200)},mini:()=>{se(330,t,.25,"sawtooth",.09,990),mn(t,.2,.08,2e3)},cava:()=>{se(160,t,.08,"sine",.5,700),mn(t+.04,.5,.18,4e3)},wall:()=>{se(110,t,.16,"square",.18,50),mn(t,.12,.2,500,"lowpass")},hurt:()=>{[70,66,62,57].forEach((e,n)=>se(Hn(e),t+n*.09,.14,"sawtooth",.12)),mn(t,.2,.2,800,"lowpass")},block:()=>{se(1200,t,.25,"sine",.2,2400)},uva:()=>se(900,t,.35,"triangle",.2,250),warn:()=>{se(1046,t,.09,"square",.12),se(1046,t+.14,.09,"square",.12)},trap:()=>se(200,t,.18,"sine",.35,70),confeti:()=>{mn(t,.6,.2,2500),[84,88,91].forEach((e,n)=>se(Hn(e),t+n*.06,.2,"triangle",.1))},campana:()=>[1,2.01,2.99,4.2].forEach((e,n)=>se(220*e,t,2.2/(n+1),"sine",.3/(n+1))),cohete:()=>{se(120,t,1.2,"sawtooth",.16,700),mn(t,1.2,.18,900)},lap:()=>[79,83,86].forEach((e,n)=>se(Hn(e),t+n*.08,.2,"square",.09)),spark1:()=>se(1400,t,.08,"square",.05),spark2:()=>se(2e3,t,.1,"square",.06),join:()=>{se(Hn(72+Math.floor(Math.random()*5)*2),t,.14,"triangle",.25),se(Hn(84),t+.08,.16,"triangle",.18)},fin:()=>[67,72,76,79,84].forEach((e,n)=>se(Hn(e),t+n*.1,n===4?.7:.14,"square",.1)),drum:()=>{for(let e=0;e<22;e++)mn(t+e*.055,.05,.04+e*.008,900,"bandpass");mn(t+1.25,.9,.35,5e3)},boom:()=>{mn(t,.9,.35,260,"lowpass"),mn(t+.1,.7,.07,5e3)}}[i]||(()=>{}))()}var ry={lobby:{bpm:112,ch:[[60,64,67],[57,60,64],[65,69,72],[55,59,62]],mel:[0,-1,2,-1,1,-1,2,3,-1,2,-1,1,0,-1,-1,-1],bass:[1,0,0,1,0,0,1,0,1,0,0,1,0,0,1,0]},race:{bpm:158,ch:[[57,60,64],[53,57,60],[60,64,67],[55,59,62],[57,60,64],[53,57,60],[50,53,57],[52,56,59]],mel:[0,1,2,-1,3,-1,2,1,2,-1,1,0,1,2,1,-1],bass:[1,0,1,0,1,0,1,1,1,0,1,0,1,0,1,0]}};function Vi(i,t=!1){if(Zl===i){Vi.k=t?1.14:1;return}if(Zl=i,Vi.k=1,clearInterval(Wd),!i||!he){he||(Zl=null);return}Yl=0,ds=he.currentTime+.1,Wd=setInterval(()=>{if(he.state!=="running"){ds=he.currentTime+.1;return}ds<he.currentTime-.3&&(ds=he.currentTime+.05);let e=ry[Zl];if(e)for(;ds<he.currentTime+.18;){let n=60/e.bpm/4/Vi.k,s=Yl%16,r=Math.floor(Yl/16),a=e.ch[r%e.ch.length],o=ds;e.bass[s]&&se(Hn(a[0]-24+(s%8===7?7:0)),o,n*1.7,"triangle",.42,null,bi);let l=e.mel[(s+(r%4===3?3:0))%16];l>=0&&r%8!==7&&se(Hn(a[l%3]+(l>2?12:0)+12),o,n*1.5,"square",.1,null,bi),s%4===2&&a.forEach(c=>se(Hn(c),o,n*1.1,"sawtooth",.035,null,bi)),s%8===0&&se(120,o,.13,"sine",.6,42,bi),s%8===4&&mn(o,.12,.22,1800,"highpass",bi),s%2===0&&mn(o,.03,.08,8e3,"highpass",bi),Yl++,ds+=n}},60)}var db=Object.keys(va);function Wh(i,t,e,n){let s=i.width,r=i.getContext("2d");if(i.T!==t){i.T=t;let o=1e9,l=-1e9,c=1e9,h=-1e9;for(let _ of t.p)o=Math.min(o,_[0]),l=Math.max(l,_[0]),c=Math.min(c,_[2]),h=Math.max(h,_[2]);let f=(s-34)/Math.max(l-o,h-c);i.f=(_,d)=>[s/2+(_-(o+l)/2)*f,s/2+(d-(c+h)/2)*f];let u=i.bg=document.createElement("canvas");u.width=u.height=s;let m=u.getContext("2d");m.lineJoin="round";for(let[_,d]of[[s*.06,"rgba(10,30,24,.85)"],[s*.034,"#fff4dc"]])m.lineWidth=_,m.strokeStyle=d,m.beginPath(),t.p.forEach((g,y)=>{let M=i.f(g[0],g[2]);y?m.lineTo(...M):m.moveTo(...M)}),m.closePath(),m.stroke();let x=i.f(t.p[0][0],t.p[0][2]);m.fillStyle="#e4412f",m.save(),m.translate(...x),m.rotate(Math.atan2(t.tan[0][2],t.tan[0][0])),m.fillRect(-s*.011,-s*.045,s*.022,s*.09),m.restore()}r.clearRect(0,0,s,s),r.drawImage(i.bg,0,0);let a={};for(let[o,l,c,h]of e){Xt(t,l,c,a);let f=i.f(a.x,a.z),u=s*(o===n?.05:.034);r.beginPath(),r.arc(...f,u+2,0,7),r.fillStyle=o===n?"#fff":"#10291f",r.fill(),r.beginPath(),r.arc(...f,u,0,7),r.fillStyle=h,r.fill()}}var qd=i=>i.circuit+(i.mirror?"-":"+"),ai=null;function Xh(i,t,e=!1){if(ai&&ai.key===qd(i))return;qh();let n=document.createElement("canvas");n.className="gl",n.style.cssText="position:fixed;left:0;top:0;width:100%;height:100%;visibility:hidden;z-index:-2",document.body.append(n);try{ai={key:qd(i),cv:n,w:new $l(n,_s(i.circuit,i.mirror),{code:t,big:e,dpr:e?1.75:2})}}catch{n.remove(),ai=null}}function $d(i,t,e){Xh(i,t,e);let n=ai;return ai=null,n}function qh(){ai&&(ai.w.dispose(),ai.cv.remove(),ai=null)}matchMedia("(pointer:coarse)").matches&&Math.min(innerWidth,innerHeight)<600&&!location.hash&&location.replace("/j");var we=i=>document.querySelector(i),Tn=we("#app"),oi,At=null,Wi=_a.get("room"),$h=null,gn=null,ci="",Yd=new Set,pa=null;addEventListener("error",i=>{let t=i.target;t?.dataset?.av!=null&&!t.dataset.f&&(t.dataset.f=1,t.src=ha(ca(+t.dataset.av)))},!0);document.fonts?.load('800 20px "Figtree Variable"');document.fonts?.load('20px "Bowlby One"');var sn=i=>At.players.find(t=>t.id===i)||{id:i,name:"\u2014",n:0,av:0,team:-1},ms=(i,t="")=>`<img class="face" style="--c:${kn(i)};${t}" src="${Ol(i,At.code)}" alt="" data-av="${i.av}">`,li=(i,t={})=>oi?.send({t:"cmd",c:i,...t});function Zh(i=""){ci="cover",Tn.className="cover",Tn.innerHTML=`<div class="logo">${Fl}</div><h1>Uvalimpiadas</h1><p>Los juegos ol\xEDmpicos de tu Nochevieja</p><div class="row"><button class="btn" data-x="new">Abrir una sala</button>${Wi?`<button class="btn alt" data-x="back">Seguir en la sala ${Wi.code}</button>`:""}</div><p class="err">${i}</p>`}Tn.addEventListener("click",async i=>{let t=i.target.closest("[data-x]");if(t){if(Jl(),t.dataset.x==="new"){t.disabled=!0;try{let e=await fetch("/api/rooms",{method:"POST"});if(!e.ok)throw 0;Wi=await e.json(),_a.set("room",Wi),Zd()}catch{Zh("No se ha podido abrir la sala. Comprueba la conexi\xF3n y vuelve a probar.")}}else if(t.dataset.x==="back"){try{if((await fetch(`/api/r/${Wi.code}/ws`)).status===404)return _a.set("room",null),Wi=null,Zh("Esa sala ha caducado. Abre una nueva.")}catch{}Zd()}}});function Zd(){oi=new xa(Wi.code,"?host="+Wi.token,oy);try{document.documentElement.requestFullscreen?.().catch(()=>{})}catch{}navigator.wakeLock?.request("screen").catch(()=>{}),document.addEventListener("visibilitychange",()=>{document.hidden||navigator.wakeLock?.request("screen").catch(()=>{})}),we("#bar").hidden=!1}function oy(i){if(i.t==="open")we("#off").hidden=!0;else if(i.t==="down")i.n>1&&(we("#off").hidden=!1);else if(i.t==="state"){let t=!At;At=i;let e=new Set(i.players.map(n=>n.id));if(!t)for(let n of i.players)!Yd.has(n.id)&&!n.bot&&Ge("join");Yd=e,gn&&At.phase!=="race"&&(gn.destroy(),gn=null,$h=null),At.phase!=="intro"&&At.phase!=="race"&&qh(),ly()}else i.t==="race"?($h=i,gn&&(gn.destroy(),gn=null),gn=new Jh($h),ci="race"):i.t==="kicked"||i.t==="nope"||gn&&gn.msg(i)}function ly(){if(np(),document.body.classList.toggle("uvas",At.mid),At.mid){py();return}pa&&(cancelAnimationFrame(pa),pa=null,ci="");let i={lobby:hy,intro:Kl,results:uy,ranking:fy,podium:dy}[At.phase];if(At.phase==="race"){Tn.className="race",Tn.innerHTML="",Vi("race");return}Tn.classList.remove("race"),Vi("lobby"),i?.()}function Xi(i,t){let e=ci!==i;return(e||Xi.h!==t)&&(ci=i,Xi.h=t,Tn.className=i+(e?" in":""),Tn.innerHTML=t),e}var jd=()=>`${location.origin}/j?${At.code}`;function cy(i){let t=uu(0,"M");t.addData(i),t.make();let e=t.getModuleCount(),n="";for(let s=0;s<e;s++)for(let r=0;r<e;r++)t.isDark(s,r)&&(n+=`M${r} ${s}h1v1h-1z`);return`<svg viewBox="-3 -3 ${e+6} ${e+6}" shape-rendering="crispEdges"><path d="${n}" fill="#0e2a22"/></svg>`}function hy(){let i=At.players.filter(h=>!h.bot),t=i.length,e=At.set.bots,n=t<=6?8.6:t<=12?6.8:t<=20?5.4:4.3,s=At.set.teams,r=s?Math.ceil(t/s):0,a=s===2?r<=9?5:3.6:s===3?r<=6?4.4:2.7:r<=6?3.1:2.4,o=At.set.teams?`<div class="tw" style="--n:${At.set.teams}">${Ul.slice(0,At.set.teams).map((h,f)=>`<div style="--t:${h.c}"><h3>${h.name}</h3><div class="wall" style="--z:${a}rem">${i.filter(u=>u.team===f).map(Jd).join("")}</div></div>`).join("")}</div>`:`<div class="wall" style="--z:${n}rem">${i.map(Jd).join("")}</div>`;ci!=="lobby"&&Xi("lobby",`<section class="qr">${cy(jd())}<h2>Escanea y juega</h2><p>${He(location.host)}/j<br>C\xF3digo <b>${At.code}</b></p></section><section class="who"><header><div class="logo">${Fl}</div><div><h1>Uvalimpiadas</h1><p class="cnt"></p></div></header><div class="ws"></div></section>`),we(".cnt").textContent=t?`${t} ${t===1?"piloto":"pilotos"} en la parrilla${e?` y ${e} bots`:""}`:e?`${e} bots esperando rival`:"Coge el m\xF3vil, ponte un mote y a correr";let l=we(".ws"),c=new Set([...l.querySelectorAll("[data-p]")].map(h=>h.dataset.p));l.innerHTML=t?o:`<div class="wall void" style="--z:8.6rem">${"<i></i>".repeat(6)}</div>`,l.querySelectorAll("[data-p]").forEach(h=>{c.has(h.dataset.p)||h.classList.add("new")})}var Jd=i=>`<button class="p${i.on?"":" off"}" data-p="${i.id}" title="Opciones de ${He(i.name)}">${ms(i)}<b>${He(i.name)}</b>${i.cap?"<em>Mando</em>":""}</button>`;function Kl(){let i=At.intro,t=xs.find(n=>n.id===i.circuit);Xi("intro",`<div class="mapw"><canvas width="900" height="900"></canvas></div><div><p class="rd">${At.dbl?"Gran final: puntos dobles":"Carrera "+At.round}</p><h1>${t.name}${i.mirror?" al rev\xE9s":""}</h1><p class="tg">${t.tag}. ${i.laps} ${i.laps===1?"vuelta":"vueltas"}.</p><div class="its">${Object.entries(va).map(([n,s])=>`<div><i class="${s.kind}">${ua(n)}</i><span><b>${s.verb}</b>${s.hint}</span></div>`).join("")}</div><p class="cd"><span>Salimos en</span> <b></b></p></div>`)&&(Wh(we(".mapw canvas"),_s(i.circuit,i.mirror),[]),Ge("campana"),setTimeout(()=>{At.phase==="intro"&&Xh(i,At.code,!0)},700)),clearInterval(Kl.t);let e=()=>{let n=we(".cd b");if(!n||At.phase!=="intro")return clearInterval(Kl.t);n.textContent=Math.max(0,Math.ceil((i.until-oi.now())/1e3))};Kl.t=setInterval(e,200),e()}function uy(){let i=At.results,t=xs.find(n=>n.id===i.circuit),e=i.rows.length>10;Xi("results",`<section><h1>${He(sn(i.rows[0]?.id).name)} gana en ${t.name.replace(/^(Avenida|Puerto|Muelle)/,n=>({Avenida:"la Avenida",Puerto:"el Puerto",Muelle:"el Muelle"})[n])}</h1><ol class="${e?"two":""}" style="--r:${e?Math.ceil(i.rows.length/2):i.rows.length};--rh:${Math.min(3.7,27/(e?Math.ceil(i.rows.length/2):i.rows.length)-.5).toFixed(2)}rem">${i.rows.map((n,s)=>{let r=sn(n.id);return`<li style="--i:${s}"><span class="n">${n.pos}</span>${ms(r)}<b>${He(r.name)}</b><span class="t">${n.ms?Bl(n.ms):n.pct+" %"}</span><span class="g">${r.bot?"bot":"+"+n.gain}</span></li>`}).join("")}</ol></section><aside><h2>Premios especiales</h2>${i.fast?`<div class="aw" style="--i:0">${ms(sn(i.fast.id))}<div><b>Vuelta r\xE1pida</b><span>${He(sn(i.fast.id).name)}, ${Bl(i.fast.ms)}</span></div></div>`:""}${i.awards.map((n,s)=>`<div class="aw" style="--i:${s+1}">${ms(sn(n.id))}<div><b>${He(n.title)}</b><span>${He(sn(n.id).name)}. ${He(n.why)}</span></div></div>`).join("")}${!i.fast&&!i.awards.length?"<p>Hoy nadie ha hecho m\xE9ritos.</p>":""}</aside>`)&&Ge("fin")}var Qd=()=>At.players.filter(i=>!i.bot).sort((i,t)=>t.pts-i.pts||t.wins-i.wins),tp=()=>At.set.teams?Ul.slice(0,At.set.teams).map((i,t)=>{let e=At.players.filter(n=>!n.bot&&n.team===t&&n.played);return{...i,i:t,pts:e.length?Math.round(e.reduce((n,s)=>n+s.pts,0)/e.length):0}}).sort((i,t)=>t.pts-i.pts):[];function fy(){let i=Qd(),t=Math.max(1,i[0]?.pts||1),e=i.length>11?Math.ceil(i.length/2):i.length,n=[...i].sort((a,o)=>o.pts-o.last-(a.pts-a.last)),s=tp();if(Xi("ranking",`<header><h1>Clasificaci\xF3n general</h1><p>${At.round} ${At.round===1?"carrera disputada":"carreras disputadas"}</p></header>${s.length?`<div class="teams">${s.map(a=>`<div style="--t:${a.c}"><b>${a.name}</b><span>${a.pts}</span></div>`).join("")}<p>Media de puntos por equipo</p></div>`:""}<ol class="${e<i.length?"two":""}" style="--r:${e};--rh:${Math.min(4,(s.length?24:29)/Math.max(1,e)-.5).toFixed(2)}rem">${i.map((a,o)=>`<li data-id="${a.id}"><span class="n">${o+1}</span>${ms(a)}<div class="bar"><b>${He(a.name)}</b><i style="width:${Math.max(3,a.pts/t*100)}%;--c:${kn(a)}"></i></div><span class="pt">${a.pts}</span></li>`).join("")}</ol>${i.length?"":'<p class="none">A\xFAn no hay puntos: falta la primera carrera.</p>'}`)&&i.some(a=>a.last)){let a=Object.fromEntries([...Tn.querySelectorAll("li")].map(h=>[h.dataset.id,h])),o=i.map(h=>a[h.id].getBoundingClientRect());n.forEach((h,f)=>{let u=i.indexOf(h),m=a[h.id],x=o[f],_=o[u];m.querySelector(".pt").textContent=h.pts-h.last,m.animate([{transform:`translate(${x.left-_.left}px,${x.top-_.top}px)`},{transform:`translate(${x.left-_.left}px,${x.top-_.top}px)`,offset:.45},{transform:"none"}],{duration:2200,easing:"cubic-bezier(.3,0,.2,1)"})});let l=performance.now(),c=()=>{let h=Math.min(1,Math.max(0,(performance.now()-l-250)/900));ci==="ranking"&&(i.forEach(f=>{let u=Tn.querySelector(`li[data-id="${f.id}"] .pt`);u&&(u.textContent=Math.round(f.pts-f.last*(1-h)))}),h<1&&requestAnimationFrame(c))};c()}}function dy(){let i=Qd().slice(0,3),t=tp();Xi("podium",`<h1>${i[0]?"Y el oro ol\xEDmpico es para\u2026":"Sin medallas todav\xEDa"}</h1><div class="pod">${[1,0,2].map(e=>i[e]?`<div class="s${e}">${ms(i[e])}<b>${He(i[e].name)}</b><div><span>${e+1}</span><small>${i[e].pts} puntos</small></div></div>`:"<div></div>").join("")}</div>${t.length?`<p class="tm" style="--t:${t[0].c}">Equipo campe\xF3n: <b>${t[0].name}</b></p>`:""}<canvas class="conf"></canvas>`)&&(Ge("drum"),setTimeout(()=>{ci!=="podium"||!i[0]||(we(".podium h1").textContent=`\xA1${i[0].name}!`,Ge("fin"),ep(we(".conf")))},3300))}function ep(i){if(!i)return;let t=i.getBoundingClientRect();i.width=t.width,i.height=t.height;let e=i.getContext("2d"),n=Array.from({length:260},()=>({x:Math.random()*i.width,y:-Math.random()*i.height,v:120+Math.random()*220,r:Math.random()*6,s:8+Math.random()*14,c:["#e4412f","#f2b632","#3fa7d6","#c4e05a","#f277a8","#fff4dc"][Math.random()*6|0]})),s=performance.now(),r=a=>{if(!i.isConnected)return;let o=Math.min(.05,(a-s)/1e3);s=a,e.clearRect(0,0,i.width,i.height);for(let l of n){l.y+=l.v*o,l.r+=o*4,l.y>i.height+20&&(l.y=-20),e.save(),e.translate(l.x+Math.sin(l.r)*14,l.y),e.rotate(l.r),e.fillStyle=l.c;let c=Math.abs(Math.cos(l.r*1.4));e.fillRect(-l.s/2,-l.s*c/2,l.s,l.s*c+1),e.restore()}requestAnimationFrame(r)};requestAnimationFrame(r)}function py(){Vi(null),ci!=="mid"&&(Xi("mid",`<div class="logo">${Fl}</div><div><h1></h1><p></p></div>`),gn&&(gn.pause=!0)),cancelAnimationFrame(pa);let i=new Date,t=i.getMonth()===0&&i.getDate()===1?i.getFullYear():i.getFullYear()+1,e=+new Date(t,0,1),n=-2,s=!1,r=()=>{if(ci!=="mid")return;let a=e-Date.now(),o=we(".mid h1"),l=we(".mid p"),c,h;if(a>0){let f=Math.ceil(a/1e3),u=Math.floor(f/86400),m=Math.floor(f%86400/3600),x=Math.floor(f%3600/60),_=d=>String(d).padStart(2,"0");c=u?`${u} ${u===1?"d\xEDa":"d\xEDas"}`:f>60?`${m?m+":":""}${_(x)}:${_(f%60)}`:String(f),h=u?`y ${_(m)}:${_(x)}:${_(f%60)} para ${t}`:f>60?`para ${t}`:"Doce uvas a mano"}else{let f=Math.floor(-a/3e3);if(f<12)c=String(f+1),h="campanadas",f!==n&&f>=0&&(n=f,Ge("campana"),document.querySelectorAll(".mid .g").forEach((u,m)=>u.classList.toggle("eat",11-m<f+1)));else if(c=`\xA1Feliz ${t}!`,h="La primera carrera del a\xF1o os espera",!s){s=!0,Ge("fin");let u=us('<canvas class="conf"></canvas>');Tn.append(u),ep(u)}}o.textContent!==c&&(o.textContent=c),l.textContent!==h&&(l.textContent=h),pa=requestAnimationFrame(r)};r()}function np(){let i=At.phase,t=At.players.some(a=>a.on),e={lobby:["race",At.round?"Siguiente carrera":"Empezar carrera"],intro:["skip","Salir ya"],results:["next","Ver clasificaci\xF3n"],ranking:["race","Otra carrera"],podium:["reset","Nuevas olimpiadas"],race:["stop","Terminar carrera"]}[i],n=(a,o,l)=>`<label>${o}<select data-s="${a}">${l.map(([c,h])=>`<option value="${c}"${String(At.set[a])===String(c)?" selected":""}>${h}</option>`).join("")}</select></label>`,s=`<button class="btn main" data-c="${e[0]}"${i==="lobby"&&!t?" disabled":""}>${e[1]}</button>${i==="ranking"?'<button class="btn gold" data-c="final">Gran final x2</button><button class="btn alt" data-c="podium">Podio</button>':""}${i==="ranking"||i==="podium"?'<button class="btn alt" data-c="lobby">Sala y QR</button>':""}${i==="lobby"&&At.round?'<button class="btn alt" data-c="stop">Clasificaci\xF3n</button>':""}
    ${i==="lobby"||i==="ranking"?(i==="lobby"?n("teams","Equipos",[[0,"No"],[2,"2"],[3,"3"],[4,"4"]]):"")+(i==="lobby"&&At.set.teams?'<button class="btn alt" data-c="mix">Mezclar</button>':"")+n("laps","Vueltas",[1,2,3,4,5].map(a=>[a,a]))+n("circuit","Circuito",[["azar","Sorpresa"],...xs.map(a=>[a.id,a.name])])+n("bots","Bots",[0,2,4,6,8,10,12].map(a=>[a,a||"No"])):""}
    <span class="sp"></span>${i==="lobby"?'<button class="btn alt" data-u="test">Pruebas</button>':""}<button class="btn alt" data-u="mid">${At.mid?"Volver al juego":"Campanadas"}</button><button class="btn alt" data-u="mute">${Vh()?"Sin sonido":"Sonido"}</button><button class="btn alt" data-u="full">Ampliar</button>`,r=we("#bar");r.h!==s&&(r.h=s,r.innerHTML=s),r.classList.toggle("ghost",i==="race"||i==="intro"||At.mid)}we("#bar").addEventListener("click",i=>{let t=i.target.closest("button");if(t)if(Jl(),t.blur(),t.dataset.c){if(t.dataset.c==="reset"&&!Yh(t,"\xBFBorrar puntos?")||t.dataset.c==="stop"&&At.phase==="race"&&!Yh(t,"\xBFSeguro?"))return;li(t.dataset.c)}else{if(t.dataset.u==="mid"&&At.phase==="race"&&!At.mid&&!Yh(t,"\xBFCortar carrera?"))return;jl(t.dataset.u)}});function Yh(i,t){if(i.dataset.ok)return!0;let e=i.textContent;return i.dataset.ok=1,i.textContent=t,setTimeout(()=>{delete i.dataset.ok,i.textContent=e},2500),!1}we("#bar").addEventListener("change",i=>{let t=i.target,e=t.value;li("set",{set:{[t.dataset.s]:t.dataset.s==="circuit"?e:+e}}),t.blur()});function jl(i){i==="test"?my():i==="mid"?li("mid",{on:!At.mid}):i==="mute"?(Xd(!Vh()),np()):i==="full"&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())}addEventListener("keydown",i=>{if(!(!At||i.repeat||i.metaKey||i.ctrlKey||i.target.tagName==="SELECT"))if(Jl(),i.key===" "||i.key==="Enter"){if(i.target.closest?.("#menu")||(i.preventDefault(),At.mid))return;let t={lobby:"race",intro:"skip",results:"next",ranking:"race"}[At.phase];t&&li(t)}else i.key==="m"?jl("mute"):i.key==="f"?jl("full"):i.key==="c"&&At.phase!=="race"&&jl("mid")});function my(){we("#menu")?.remove();let i=us(`<div id="menu" class="tests"><b>Pruebas</b><button class="btn" data-k="phone">Abrir un m\xF3vil en este PC</button><button class="btn alt" data-k="quick">Carrera r\xE1pida: 7 bots, 1 vuelta</button><button class="btn alt" data-k="fps">${At.set.fps?"Ocultar":"Mostrar"} fluidez en los m\xF3viles</button><button class="btn alt" data-k="clean">Volver a la normalidad</button><p>El m\xF3vil de prueba se maneja con el rat\xF3n, o con las flechas, espacio para el objeto y May\xFAs para frenar.</p></div>`);document.body.append(i);let t=we("[data-u=test]").getBoundingClientRect();i.style.left=Math.min(innerWidth-i.offsetWidth-12,t.left-i.offsetWidth/2)+"px",i.style.top=t.top-i.offsetHeight-14+"px",i.onclick=e=>{let n=e.target.dataset.k;n&&(n==="phone"?window.open(jd()+"&prueba","uva"+Date.now(),"popup,width=412,height=860"):n==="fps"?li("set",{set:{fps:!At.set.fps}}):n==="clean"?li("set",{set:{fps:!1,bots:0,laps:3}}):(li("set",{set:{bots:7,laps:1}}),setTimeout(()=>li("race"),150)),i.remove())}}addEventListener("pointerdown",i=>{i.target.closest("#menu,[data-u=test],[data-p]")||we("#menu")?.remove()});var Kd;addEventListener("pointermove",()=>{document.body.classList.add("awake"),clearTimeout(Kd),Kd=setTimeout(()=>document.body.classList.remove("awake"),2600)});Tn.addEventListener("click",i=>{let t=i.target.closest("[data-p]");if(we("#menu")?.remove(),!t)return;let e=sn(t.dataset.p),n=t.getBoundingClientRect(),s=us(`<div id="menu"><b>${He(e.name)}</b><button class="btn alt" data-m="cap">${e.cap?"Quitar el mando":"Dar el mando"}</button><button class="btn" data-m="kick">Sacar de la sala</button></div>`);document.body.append(s),s.style.left=Math.min(innerWidth-s.offsetWidth-12,Math.max(12,n.left+n.width/2-s.offsetWidth/2))+"px",s.style.top=Math.min(innerHeight-s.offsetHeight-12,n.top+n.height*.55)+"px",s.onclick=r=>{let a=r.target.dataset.m;a&&(li(a,{id:e.id}),s.remove())}});var Jh=class{constructor(t){this.race=t;let e=this.T=_s(t.circuit,t.mirror);this.goal=e.L*t.laps,this.t=0,this.fins=[...t.order||[]],this.times=new Map,this.g=new da,this.traps=new Map,this.root=us(`<div id="tv"><div class="lap"></div><canvas class="map" width="420" height="420"></canvas><div class="feed"></div><div class="big"></div><div class="cam"></div>${t.dbl?'<div class="x2">Puntos dobles</div>':""}</div>`),document.body.insertBefore(this.root,we("#bar")),this.q=a=>this.root.querySelector(a);let n=$d(t,At.code,!0);n.cv.style.cssText="",this.root.prepend(n.cv),this.w=n.w,this.w.resize();let s=t.ids.map(sn);this.w.people(s,null),t.ids.forEach((a,o)=>{let l=[a,-5-Math.floor(o/4)*4.2-o%4*.7,[-5.4,-1.8,1.8,5.4][o%4],0,0,0];this.g.push({T:oi.now(),k:[l]})});for(let a of t.traps||[])this.w.trap(a);let r=t.ids.map((a,o)=>({id:a,slot:o})).filter(a=>sn(a.id).bot);r.length&&(this.bd=new ur({T:e,goal:this.goal},r,{now:()=>oi.now(),startAt:t.startAt,send:(a,o)=>oi.send({t:"bot",id:a,m:o})})),this.shot={k:"pre",until:0},this.jumps=e.gaps.map(a=>{let o=e.cannon&&a.a>e.cannon.a&&a.a<e.cannon.b;return{a:a.a-(o?46:30),m:(a.a+a.b)/2,b:a.b,c:o}}),this.count=9,this.last=performance.now(),this.onR=()=>this.w.resize(),addEventListener("resize",this.onR),this.w.r.setAnimationLoop(()=>this.frame()),this.lb=Date.now(),this.iv=setInterval(()=>this.bots(),50)}destroy(){clearInterval(this.iv),removeEventListener("resize",this.onR),this.dead=!0,this.w.dispose(),this.root.remove()}bots(){if(!this.bd)return;let t=Date.now(),e=Math.min(1,(t-this.lb)/1e3);this.lb=t;let n=this.order(),s=new Map(n.map((a,o)=>[a[0],o+1])),r=Math.max(...n.map(a=>a[1]));for(;e>0;){let a=Math.min(e,.025);this.bd.step(a,s,r),e-=a}t-(this.bs||0)>95&&(this.bs=t,oi.send({t:"bots",k:this.bd.pack()}))}order(){let t=e=>{let n=this.fins.indexOf(e);return n<0?999:n};return[...this.w.karts.keys()].map(e=>[e,this.g.get(e)?.s||0]).sort((e,n)=>t(e[0])-t(n[0])||n[1]-e[1])}msg(t){t.t==="s"?this.g.push(t):t.t==="fx"&&(this.bd?.fx(t),this.fx(t))}fx(t){let e=this.w,n=r=>`<b style="color:${kn(sn(r))}">${He(sn(r).name)}</b>`,s=e.karts.get(t.by);if(t.f==="trap")e.trap(t);else if(t.f==="trapgone")e.untrap(t.id);else if(t.f==="uva")e.shot(t),Ge("uva"),t.to&&this.cut(t.to,"front",3.4,t.hit-oi.now()+1300);else if(t.f==="hit"){let r=e.karts.get(t.to);r&&e.puff(r.x,r.y+1.5,r.z,t.w==="uva"?"#c4e05a":"#a9693d",26,12,11,.9),Ge("hurt"),t.by!==t.to?this.feed(`${n(t.by)} ${ua(t.w)} ${n(t.to)}`):this.feed(`${n(t.to)} pisa su propio turr\xF3n`)}else t.f==="block"?Ge("block"):t.f==="cava"||t.f==="cohete"?Ge(t.f==="cohete"?"cohete":"cava"):t.f==="confeti"||t.f==="campana"?(Ge(t.f),s&&e.puff(s.x,s.y+3,s.z,"#f2b632",40,20,16,1.2),this.feed(`${n(t.by)} ${ua(t.f)} ${t.to.length>1?`a ${t.to.length} rivales`:t.to[0]?n(t.to[0]):""}`)):t.f==="fin"?(this.fins.includes(t.id)||this.fins.push(t.id),this.times.set(t.id,t.ms),t.pos===1&&(Ge("fin"),this.big(`\xA1Gana ${He(sn(t.id).name)}!`,"win"),setTimeout(()=>this.big(""),3200),e.party=!0,this.cut(t.id,"front",9,4500,!0)),this.feed(`${n(t.id)} cruza la meta`)):t.f==="closing"&&(this.closing=t.until)}feed(t){let e=this.q(".feed"),n=us(`<div>${t}</div>`);for(e.prepend(n);e.children.length>4;)e.lastChild.remove();setTimeout(()=>n.remove(),5e3)}big(t,e=""){this.q(".big").innerHTML=`<div class="${e}">${t}</div>`}cut(t,e,n,s,r){!r&&(this.t-(this.cutT||0)<2.6||Math.random()<.35)||(this.cutT=this.t,this.shot={id:t,k:e,side:Math.random()>.5?1:-1,until:this.t+Math.max(n||3,(s||4e3)/1e3)},this.snap=!0)}direct(t){if(this.shot.k!=="jump"&&this.t-(this.jt||-9)>11)for(let o of this.jumps){let l=t.find(([c,h])=>!this.fins.includes(c)&&ae(h-o.a,this.T.L)<9);if(l){this.jt=this.cutT=this.t,this.shot={id:l[0],k:"jump",side:Math.random()>.5?1:-1,s:o.m,c:o.c,until:this.t+(o.c?4.2:3)},this.snap=!0;return}}if(this.t<this.shot.until&&(this.shot.k!=="side"||Math.abs(this.g.get(this.shot.id)?.s-this.shot.s)<48))return;let e=t.filter(o=>!this.fins.includes(o[0]));e.length||(e=t);let n=e[0],s=-1;e.slice(0,8).forEach((o,l)=>{let c=e[l+1],h=c?o[1]-c[1]:60,f=(c?22/(4+h):.5)+(l===0?1.6:1/(l+1))+Math.random()*1.5;f>s&&(s=f,n=o)});let r=["chase","front","heli","side","chase","front"],a;do a=r[Math.random()*r.length|0];while(a===this.shot.k);this.cutT=this.t,this.shot={id:n[0],k:a,side:Math.random()>.5?1:-1,s:n[1]+34,until:this.t+5+Math.random()*2.5},this.snap=!0}frame(){if(this.dead||At.mid)return;let t=performance.now(),e=Math.min(.1,(t-this.last)/1e3);this.last=t,this.t+=e;let n=oi.now(),s=this.race,r=this.w,a=this.T,o=this.t;r.resize(),this.g.step(e,n);let l=Math.ceil((s.startAt-n)/1e3);l!==this.count&&(l<=3&&l>0&&(this.big(l),Ge("beep")),l<=0&&this.count>0&&this.count<9&&(this.big("\xA1YA!","go"),Ge("go"),setTimeout(()=>this.big(""),900)),this.count=Math.max(0,l));let c=this.order();for(let[b]of r.karts){let w=this.g.get(b);w&&r.setKart(b,{...w,hot:1},e,o,r.karts.get(b).near)}r.tick(e,o,n,b=>this.g.get(b)),this.board(c,n);let h={},f={},u,m,x=52,_=5;if(n<s.startAt+900){let b=Math.max(0,1-(s.startAt-n)/5500),w=s.ids.length,S=8+Math.ceil(w/4)*4.2;if(b<.55){let p=b/.55;Xt(a,17-p*6,7-p*13,h),Xt(a,-6-p*S*.4,0,f),u=[h.x,h.y+2.4+p*2,h.z],m=[f.x,f.y+1.6,f.z],this.pk!==1&&(this.pk=1,this.snap=!0)}else Xt(a,-S-7,0,h),Xt(a,14,0,f),u=[h.x,h.y+6.5,h.z],m=[f.x,f.y+1,f.z],this.pk!==2&&(this.pk=2,this.snap=!0)}else{this.direct(c);let b=this.shot,w=this.g.get(b.id)||this.g.get(c[0][0]);if(Xt(a,w.s,w.d,f),f.y+=w.y||0,m=[f.x,f.y+1.7,f.z],b.k==="jump"){if(Xt(a,b.s,b.side*(b.c?46:27),h),u=[h.x,h.y+(b.c?13:5.5),h.z],x=b.c?50:46,_=9,!b.c){let S=Xt(a,b.s,0,{});m=[S.x+(f.x-S.x)*.45,S.y+2.4,S.z+(f.z-S.z)*.45]}}else if(b.k==="chase"){Xt(a,w.s-12,w.d*.7,h);let S=Xt(a,w.s+7,w.d*.6,{});u=[h.x,Math.max(h.y,f.y-1)+5.4,h.z],m=[S.x,S.y+1.2+(w.y||0)*.8,S.z],_=7}else if(b.k==="front"){Xt(a,w.s+11.5,w.d*.5+b.side*4.2,h),u=[h.x,h.y+3.1+(w.y||0)*.8,h.z];let S=Xt(a,w.s-5,w.d*.7,{});m=[(f.x+S.x)/2,f.y+1.8,(f.z+S.z)/2],_=8}else if(b.k==="heli"){Xt(a,w.s-16,b.side*17,h),u=[h.x,h.y+27,h.z];let S=Xt(a,w.s+4,0,{});m=[S.x,S.y,S.z],x=46,_=3}else Xt(a,b.s,b.side*(11.8+.6),h),u=[h.x,h.y+3.4,h.z],x=Math.max(26,58-Math.hypot(h.x-f.x,h.z-f.z)*.7),_=12}let d=this.c||={p:[...u],l:[...m],f:x},g=this.snap?1:Math.min(1,e*_);this.snap=!1;for(let b=0;b<3;b++)d.p[b]+=(u[b]-d.p[b])*g,d.l[b]+=(m[b]-d.l[b])*Math.min(1,g*1.5);d.f+=(x-d.f)*Math.min(1,g);let y=d.f;r.camAt(...d.p,...d.l,y),r.light(...d.l);let M=n>s.startAt+900?this.shot.id:null;for(let[b,w]of r.karts){let S=Math.hypot(w.x-d.p[0],w.y-d.p[1],w.z-d.p[2]),p=Math.max(.75,Math.min(5,S*y/1050))*(b===M?1.2:1);w.lab.scale.set(5.2*p,1.14*p,1),w.ly=4.25+p*.75,w.lab.position.y=w.y+w.ly,w.lab.material.opacity=S>60&&b!==M?0:1,w.near=S<7&&b!==M,w.lab.visible=!w.near}r.pace(e),r.render()}board(t,e){if(e-(this.bt||0)<160)return;this.bt=e;let n=t[0]?.[1]||0,s=Math.min(this.race.laps,Math.max(1,Math.floor(n/this.T.L)+1));this.q(".lap").textContent=this.closing?`La meta cierra en ${Math.max(0,Math.ceil((this.closing-e)/1e3))}`:s===this.race.laps?"\xDAltima vuelta":`Vuelta ${s} de ${this.race.laps}`,this.q(".lap").classList.toggle("hot",!!this.closing||s===this.race.laps),s===this.race.laps&&Vi("race",!0),Wh(this.q(".map"),this.T,[...t].reverse().map(([a,o])=>[a,o,0,kn(sn(a))]),t[0]?.[0]);let r=this.g.get(this.shot.id);this.q(".cam").innerHTML=r&&e>this.race.startAt+900&&this.camId!==this.shot.id?(this.camId=this.shot.id,`${ms(sn(this.shot.id))}<b>${He(sn(this.shot.id).name)}</b>`):this.q(".cam").innerHTML}};(()=>{let i=we(".bub"),t=i.getContext("2d"),e=[],n=0,s=()=>{i.width=innerWidth/2,i.height=innerHeight/2,e=Array.from({length:70},()=>({x:Math.random()*i.width,y:Math.random()*i.height,r:1.5+Math.random()**3*15,p:Math.random()*6}))};s(),addEventListener("resize",s);let r=a=>{if(requestAnimationFrame(r),gn||a-n<32)return;let o=Math.min(.06,(a-n)/1e3);n=a,t.clearRect(0,0,i.width,i.height);for(let l of e){l.y-=(9+l.r*2.4)*o,l.y<-20&&(l.y=i.height+20,l.x=Math.random()*i.width);let c=l.x+Math.sin(a/900+l.p)*5;t.beginPath(),t.arc(c,l.y,l.r,0,7),t.fillStyle="rgba(196,224,90,.09)",t.fill(),t.beginPath(),t.arc(c-l.r*.35,l.y-l.r*.35,l.r*.2,0,7),t.fillStyle="rgba(255,244,220,.28)",t.fill()}};requestAnimationFrame(r)})();Zh();window.UVA={get tv(){return gn},get S(){return At},get net(){return oi},cmd:li};

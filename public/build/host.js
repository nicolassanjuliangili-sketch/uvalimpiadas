var Rs=function(i,t){let s=i,r=Cr[t],a=null,o=0,l=null,c=[],h={},f=function(x,b){o=s*4+17,a=(function(A){let E=new Array(A);for(let C=0;C<A;C+=1){E[C]=new Array(A);for(let D=0;D<A;D+=1)E[C][D]=null}return E})(o),u(0,0),u(o-7,0),u(0,o-7),_(),g(),m(x,b),s>=7&&d(x),l==null&&(l=y(s,r,c)),M(l,b)},u=function(x,b){for(let A=-1;A<=7;A+=1)if(!(x+A<=-1||o<=x+A))for(let E=-1;E<=7;E+=1)b+E<=-1||o<=b+E||(0<=A&&A<=6&&(E==0||E==6)||0<=E&&E<=6&&(A==0||A==6)||2<=A&&A<=4&&2<=E&&E<=4?a[x+A][b+E]=!0:a[x+A][b+E]=!1)},p=function(){let x=0,b=0;for(let A=0;A<8;A+=1){f(!0,A);let E=zi.getLostPoint(h);(A==0||x>E)&&(x=E,b=A)}return b},g=function(){for(let x=8;x<o-8;x+=1)a[x][6]==null&&(a[x][6]=x%2==0);for(let x=8;x<o-8;x+=1)a[6][x]==null&&(a[6][x]=x%2==0)},_=function(){let x=zi.getPatternPosition(s);for(let b=0;b<x.length;b+=1)for(let A=0;A<x.length;A+=1){let E=x[b],C=x[A];if(a[E][C]==null)for(let D=-2;D<=2;D+=1)for(let L=-2;L<=2;L+=1)D==-2||D==2||L==-2||L==2||D==0&&L==0?a[E+D][C+L]=!0:a[E+D][C+L]=!1}},d=function(x){let b=zi.getBCHTypeNumber(s);for(let A=0;A<18;A+=1){let E=!x&&(b>>A&1)==1;a[Math.floor(A/3)][A%3+o-8-3]=E}for(let A=0;A<18;A+=1){let E=!x&&(b>>A&1)==1;a[A%3+o-8-3][Math.floor(A/3)]=E}},m=function(x,b){let A=r<<3|b,E=zi.getBCHTypeInfo(A);for(let C=0;C<15;C+=1){let D=!x&&(E>>C&1)==1;C<6?a[C][8]=D:C<8?a[C+1][8]=D:a[o-15+C][8]=D}for(let C=0;C<15;C+=1){let D=!x&&(E>>C&1)==1;C<8?a[8][o-C-1]=D:C<9?a[8][15-C-1+1]=D:a[8][15-C-1]=D}a[o-8][8]=!x},M=function(x,b){let A=-1,E=o-1,C=7,D=0,L=zi.getMaskFunction(b);for(let B=o-1;B>0;B-=2)for(B==6&&(B-=1);;){for(let H=0;H<2;H+=1)if(a[E][B-H]==null){let N=!1;D<x.length&&(N=(x[D]>>>C&1)==1),L(E,B-H)&&(N=!N),a[E][B-H]=N,C-=1,C==-1&&(D+=1,C=7)}if(E+=A,E<0||o<=E){E-=A,A=-A;break}}},v=function(x,b){let A=0,E=0,C=0,D=new Array(b.length),L=new Array(b.length);for(let P=0;P<b.length;P+=1){let k=b[P].dataCount,G=b[P].totalCount-k;E=Math.max(E,k),C=Math.max(C,G),D[P]=new Array(k);for(let St=0;St<D[P].length;St+=1)D[P][St]=255&x.getBuffer()[St+A];A+=k;let q=zi.getErrorCorrectPolynomial(G),gt=Ir(D[P],q.getLength()-1).mod(q);L[P]=new Array(q.getLength()-1);for(let St=0;St<L[P].length;St+=1){let Y=St+gt.getLength()-L[P].length;L[P][St]=Y>=0?gt.getAt(Y):0}}let B=0;for(let P=0;P<b.length;P+=1)B+=b[P].totalCount;let H=new Array(B),N=0;for(let P=0;P<E;P+=1)for(let k=0;k<b.length;k+=1)P<D[k].length&&(H[N]=D[k][P],N+=1);for(let P=0;P<C;P+=1)for(let k=0;k<b.length;k+=1)P<L[k].length&&(H[N]=L[k][P],N+=1);return H},y=function(x,b,A){let E=ff.getRSBlocks(x,b),C=df();for(let L=0;L<A.length;L+=1){let B=A[L];C.put(B.getMode(),4),C.put(B.getLength(),zi.getLengthInBits(B.getMode(),x)),B.write(C)}let D=0;for(let L=0;L<E.length;L+=1)D+=E[L].dataCount;if(C.getLengthInBits()>D*8)throw"code length overflow. ("+C.getLengthInBits()+">"+D*8+")";for(C.getLengthInBits()+4<=D*8&&C.put(0,4);C.getLengthInBits()%8!=0;)C.putBit(!1);for(;!(C.getLengthInBits()>=D*8||(C.put(236,8),C.getLengthInBits()>=D*8));)C.put(17,8);return v(C,E)};h.addData=function(x,b){b=b||"Byte";let A=null;switch(b){case"Numeric":A=Em(x);break;case"Alphanumeric":A=Tm(x);break;case"Byte":A=Am(x);break;case"Kanji":A=Rm(x);break;default:throw"mode:"+b}c.push(A),l=null},h.isDark=function(x,b){if(x<0||o<=x||b<0||o<=b)throw x+","+b;return a[x][b]},h.getModuleCount=function(){return o},h.make=function(){if(s<1){let x=1;for(;x<40;x++){let b=ff.getRSBlocks(x,r),A=df();for(let C=0;C<c.length;C++){let D=c[C];A.put(D.getMode(),4),A.put(D.getLength(),zi.getLengthInBits(D.getMode(),x)),D.write(A)}let E=0;for(let C=0;C<b.length;C++)E+=b[C].dataCount;if(A.getLengthInBits()<=E*8)break}s=x}f(!1,p())},h.createTableTag=function(x,b){x=x||2,b=typeof b>"u"?x*4:b;let A="";A+='<table style="',A+=" border-width: 0px; border-style: none;",A+=" border-collapse: collapse;",A+=" padding: 0px; margin: "+b+"px;",A+='">',A+="<tbody>";for(let E=0;E<h.getModuleCount();E+=1){A+="<tr>";for(let C=0;C<h.getModuleCount();C+=1)A+='<td style="',A+=" border-width: 0px; border-style: none;",A+=" border-collapse: collapse;",A+=" padding: 0px; margin: 0px;",A+=" width: "+x+"px;",A+=" height: "+x+"px;",A+=" background-color: ",A+=h.isDark(E,C)?"#000000":"#ffffff",A+=";",A+='"/>';A+="</tr>"}return A+="</tbody>",A+="</table>",A},h.createSvgTag=function(x,b,A,E){let C={};typeof arguments[0]=="object"&&(C=arguments[0],x=C.cellSize,b=C.margin,A=C.alt,E=C.title),x=x||2,b=typeof b>"u"?x*4:b,A=typeof A=="string"?{text:A}:A||{},A.text=A.text||null,A.id=A.text?A.id||"qrcode-description":null,E=typeof E=="string"?{text:E}:E||{},E.text=E.text||null,E.id=E.text?E.id||"qrcode-title":null;let D=h.getModuleCount()*x+b*2,L,B,H,N,P="",k;for(k="l"+x+",0 0,"+x+" -"+x+",0 0,-"+x+"z ",P+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',P+=C.scalable?"":' width="'+D+'px" height="'+D+'px"',P+=' viewBox="0 0 '+D+" "+D+'" ',P+=' preserveAspectRatio="xMinYMin meet"',P+=E.text||A.text?' role="img" aria-labelledby="'+w([E.id,A.id].join(" ").trim())+'"':"",P+=">",P+=E.text?'<title id="'+w(E.id)+'">'+w(E.text)+"</title>":"",P+=A.text?'<description id="'+w(A.id)+'">'+w(A.text)+"</description>":"",P+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',P+='<path d="',H=0;H<h.getModuleCount();H+=1)for(N=H*x+b,L=0;L<h.getModuleCount();L+=1)h.isDark(H,L)&&(B=L*x+b,P+="M"+B+","+N+k);return P+='" stroke="transparent" fill="black"/>',P+="</svg>",P},h.createDataURL=function(x,b){x=x||2,b=typeof b>"u"?x*4:b;let A=h.getModuleCount()*x+b*2,E=b,C=A-b;return Lm(A,A,function(D,L){if(E<=D&&D<C&&E<=L&&L<C){let B=Math.floor((D-E)/x),H=Math.floor((L-E)/x);return h.isDark(H,B)?0:1}else return 1})},h.createImgTag=function(x,b,A){x=x||2,b=typeof b>"u"?x*4:b;let E=h.getModuleCount()*x+b*2,C="";return C+="<img",C+=' src="',C+=h.createDataURL(x,b),C+='"',C+=' width="',C+=E,C+='"',C+=' height="',C+=E,C+='"',A&&(C+=' alt="',C+=w(A),C+='"'),C+="/>",C};let w=function(x){let b="";for(let A=0;A<x.length;A+=1){let E=x.charAt(A);switch(E){case"<":b+="&lt;";break;case">":b+="&gt;";break;case"&":b+="&amp;";break;case'"':b+="&quot;";break;default:b+=E;break}}return b},S=function(x){x=typeof x>"u"?2:x;let A=h.getModuleCount()*1+x*2,E=x,C=A-x,D,L,B,H,N,P={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},k={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},G="";for(D=0;D<A;D+=2){for(B=Math.floor((D-E)/1),H=Math.floor((D+1-E)/1),L=0;L<A;L+=1)N="\u2588",E<=L&&L<C&&E<=D&&D<C&&h.isDark(B,Math.floor((L-E)/1))&&(N=" "),E<=L&&L<C&&E<=D+1&&D+1<C&&h.isDark(H,Math.floor((L-E)/1))?N+=" ":N+="\u2588",G+=x<1&&D+1>=C?k[N]:P[N];G+=`
`}return A%2&&x>0?G.substring(0,G.length-A-1)+Array(A+1).join("\u2580"):G.substring(0,G.length-1)};return h.createASCII=function(x,b){if(x=x||1,x<2)return S(b);x-=1,b=typeof b>"u"?x*2:b;let A=h.getModuleCount()*x+b*2,E=b,C=A-b,D,L,B,H,N=Array(x+1).join("\u2588\u2588"),P=Array(x+1).join("  "),k="",G="";for(D=0;D<A;D+=1){for(B=Math.floor((D-E)/x),G="",L=0;L<A;L+=1)H=1,E<=L&&L<C&&E<=D&&D<C&&h.isDark(B,Math.floor((L-E)/x))&&(H=0),G+=H?N:P;for(B=0;B<x;B+=1)k+=G+`
`}return k.substring(0,k.length-1)},h.renderTo2dContext=function(x,b){b=b||2;let A=h.getModuleCount();for(let E=0;E<A;E++)for(let C=0;C<A;C++)x.fillStyle=h.isDark(E,C)?"black":"white",x.fillRect(C*b,E*b,b,b)},h};Rs.stringToBytes=function(i){let t=[];for(let e=0;e<i.length;e+=1){let n=i.charCodeAt(e);t.push(n&255)}return t};Rs.createStringToBytes=function(i,t){let e=(function(){let s=Im(i),r=function(){let l=s.read();if(l==-1)throw"eof";return l},a=0,o={};for(;;){let l=s.read();if(l==-1)break;let c=r(),h=r(),f=r(),u=String.fromCharCode(l<<8|c),p=h<<8|f;o[u]=p,a+=1}if(a!=t)throw a+" != "+t;return o})(),n=63;return function(s){let r=[];for(let a=0;a<s.length;a+=1){let o=s.charCodeAt(a);if(o<128)r.push(o);else{let l=e[s.charAt(a)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(n)}}return r}};var nn={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},Cr={L:1,M:0,Q:3,H:2},Bi={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},zi=(function(){let i=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,n=21522,s={},r=function(a){let o=0;for(;a!=0;)o+=1,a>>>=1;return o};return s.getBCHTypeInfo=function(a){let o=a<<10;for(;r(o)-r(t)>=0;)o^=t<<r(o)-r(t);return(a<<10|o)^n},s.getBCHTypeNumber=function(a){let o=a<<12;for(;r(o)-r(e)>=0;)o^=e<<r(o)-r(e);return a<<12|o},s.getPatternPosition=function(a){return i[a-1]},s.getMaskFunction=function(a){switch(a){case Bi.PATTERN000:return function(o,l){return(o+l)%2==0};case Bi.PATTERN001:return function(o,l){return o%2==0};case Bi.PATTERN010:return function(o,l){return l%3==0};case Bi.PATTERN011:return function(o,l){return(o+l)%3==0};case Bi.PATTERN100:return function(o,l){return(Math.floor(o/2)+Math.floor(l/3))%2==0};case Bi.PATTERN101:return function(o,l){return o*l%2+o*l%3==0};case Bi.PATTERN110:return function(o,l){return(o*l%2+o*l%3)%2==0};case Bi.PATTERN111:return function(o,l){return(o*l%3+(o+l)%2)%2==0};default:throw"bad maskPattern:"+a}},s.getErrorCorrectPolynomial=function(a){let o=Ir([1],0);for(let l=0;l<a;l+=1)o=o.multiply(Ir([1,ki.gexp(l)],0));return o},s.getLengthInBits=function(a,o){if(1<=o&&o<10)switch(a){case nn.MODE_NUMBER:return 10;case nn.MODE_ALPHA_NUM:return 9;case nn.MODE_8BIT_BYTE:return 8;case nn.MODE_KANJI:return 8;default:throw"mode:"+a}else if(o<27)switch(a){case nn.MODE_NUMBER:return 12;case nn.MODE_ALPHA_NUM:return 11;case nn.MODE_8BIT_BYTE:return 16;case nn.MODE_KANJI:return 10;default:throw"mode:"+a}else if(o<41)switch(a){case nn.MODE_NUMBER:return 14;case nn.MODE_ALPHA_NUM:return 13;case nn.MODE_8BIT_BYTE:return 16;case nn.MODE_KANJI:return 12;default:throw"mode:"+a}else throw"type:"+o},s.getLostPoint=function(a){let o=a.getModuleCount(),l=0;for(let f=0;f<o;f+=1)for(let u=0;u<o;u+=1){let p=0,g=a.isDark(f,u);for(let _=-1;_<=1;_+=1)if(!(f+_<0||o<=f+_))for(let d=-1;d<=1;d+=1)u+d<0||o<=u+d||_==0&&d==0||g==a.isDark(f+_,u+d)&&(p+=1);p>5&&(l+=3+p-5)}for(let f=0;f<o-1;f+=1)for(let u=0;u<o-1;u+=1){let p=0;a.isDark(f,u)&&(p+=1),a.isDark(f+1,u)&&(p+=1),a.isDark(f,u+1)&&(p+=1),a.isDark(f+1,u+1)&&(p+=1),(p==0||p==4)&&(l+=3)}for(let f=0;f<o;f+=1)for(let u=0;u<o-6;u+=1)a.isDark(f,u)&&!a.isDark(f,u+1)&&a.isDark(f,u+2)&&a.isDark(f,u+3)&&a.isDark(f,u+4)&&!a.isDark(f,u+5)&&a.isDark(f,u+6)&&(l+=40);for(let f=0;f<o;f+=1)for(let u=0;u<o-6;u+=1)a.isDark(u,f)&&!a.isDark(u+1,f)&&a.isDark(u+2,f)&&a.isDark(u+3,f)&&a.isDark(u+4,f)&&!a.isDark(u+5,f)&&a.isDark(u+6,f)&&(l+=40);let c=0;for(let f=0;f<o;f+=1)for(let u=0;u<o;u+=1)a.isDark(u,f)&&(c+=1);let h=Math.abs(100*c/o/o-50)/5;return l+=h*10,l},s})(),ki=(function(){let i=new Array(256),t=new Array(256);for(let n=0;n<8;n+=1)i[n]=1<<n;for(let n=8;n<256;n+=1)i[n]=i[n-4]^i[n-5]^i[n-6]^i[n-8];for(let n=0;n<255;n+=1)t[i[n]]=n;let e={};return e.glog=function(n){if(n<1)throw"glog("+n+")";return t[n]},e.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return i[n]},e})(),Ir=function(i,t){if(typeof i.length>"u")throw i.length+"/"+t;let e=(function(){let s=0;for(;s<i.length&&i[s]==0;)s+=1;let r=new Array(i.length-s+t);for(let a=0;a<i.length-s;a+=1)r[a]=i[a+s];return r})(),n={};return n.getAt=function(s){return e[s]},n.getLength=function(){return e.length},n.multiply=function(s){let r=new Array(n.getLength()+s.getLength()-1);for(let a=0;a<n.getLength();a+=1)for(let o=0;o<s.getLength();o+=1)r[a+o]^=ki.gexp(ki.glog(n.getAt(a))+ki.glog(s.getAt(o)));return Ir(r,0)},n.mod=function(s){if(n.getLength()-s.getLength()<0)return n;let r=ki.glog(n.getAt(0))-ki.glog(s.getAt(0)),a=new Array(n.getLength());for(let o=0;o<n.getLength();o+=1)a[o]=n.getAt(o);for(let o=0;o<s.getLength();o+=1)a[o]^=ki.gexp(ki.glog(s.getAt(o))+r);return Ir(a,0).mod(s)},n},ff=(function(){let i=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(s,r){let a={};return a.totalCount=s,a.dataCount=r,a},e={},n=function(s,r){switch(r){case Cr.L:return i[(s-1)*4+0];case Cr.M:return i[(s-1)*4+1];case Cr.Q:return i[(s-1)*4+2];case Cr.H:return i[(s-1)*4+3];default:return}};return e.getRSBlocks=function(s,r){let a=n(s,r);if(typeof a>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let o=a.length/3,l=[];for(let c=0;c<o;c+=1){let h=a[c*3+0],f=a[c*3+1],u=a[c*3+2];for(let p=0;p<h;p+=1)l.push(t(f,u))}return l},e})(),df=function(){let i=[],t=0,e={};return e.getBuffer=function(){return i},e.getAt=function(n){let s=Math.floor(n/8);return(i[s]>>>7-n%8&1)==1},e.put=function(n,s){for(let r=0;r<s;r+=1)e.putBit((n>>>s-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(n){let s=Math.floor(t/8);i.length<=s&&i.push(0),n&&(i[s]|=128>>>t%8),t+=1},e},Em=function(i){let t=nn.MODE_NUMBER,e=i,n={};n.getMode=function(){return t},n.getLength=function(a){return e.length},n.write=function(a){let o=e,l=0;for(;l+2<o.length;)a.put(s(o.substring(l,l+3)),10),l+=3;l<o.length&&(o.length-l==1?a.put(s(o.substring(l,l+1)),4):o.length-l==2&&a.put(s(o.substring(l,l+2)),7))};let s=function(a){let o=0;for(let l=0;l<a.length;l+=1)o=o*10+r(a.charAt(l));return o},r=function(a){if("0"<=a&&a<="9")return a.charCodeAt(0)-48;throw"illegal char :"+a};return n},Tm=function(i){let t=nn.MODE_ALPHA_NUM,e=i,n={};n.getMode=function(){return t},n.getLength=function(r){return e.length},n.write=function(r){let a=e,o=0;for(;o+1<a.length;)r.put(s(a.charAt(o))*45+s(a.charAt(o+1)),11),o+=2;o<a.length&&r.put(s(a.charAt(o)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return n},Am=function(i){let t=nn.MODE_8BIT_BYTE,e=i,n=Rs.stringToBytes(i),s={};return s.getMode=function(){return t},s.getLength=function(r){return n.length},s.write=function(r){for(let a=0;a<n.length;a+=1)r.put(n[a],8)},s},Rm=function(i){let t=nn.MODE_KANJI,e=i,n=Rs.stringToBytes;(function(a,o){let l=n(a);if(l.length!=2||(l[0]<<8|l[1])!=o)throw"sjis not supported."})("\u53CB",38726);let s=n(i),r={};return r.getMode=function(){return t},r.getLength=function(a){return~~(s.length/2)},r.write=function(a){let o=s,l=0;for(;l+1<o.length;){let c=(255&o[l])<<8|255&o[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),a.put(c,13),l+=2}if(l<o.length)throw"illegal char at "+(l+1)},r},pf=function(){let i=[],t={};return t.writeByte=function(e){i.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,s){n=n||0,s=s||e.length;for(let r=0;r<s;r+=1)t.writeByte(e[r+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return i},t.toString=function(){let e="";e+="[";for(let n=0;n<i.length;n+=1)n>0&&(e+=","),e+=i[n];return e+="]",e},t},Cm=function(){let i=0,t=0,e=0,n="",s={},r=function(o){n+=String.fromCharCode(a(o&63))},a=function(o){if(o<0)throw"n:"+o;if(o<26)return 65+o;if(o<52)return 97+(o-26);if(o<62)return 48+(o-52);if(o==62)return 43;if(o==63)return 47;throw"n:"+o};return s.writeByte=function(o){for(i=i<<8|o&255,t+=8,e+=1;t>=6;)r(i>>>t-6),t-=6},s.flush=function(){if(t>0&&(r(i<<6-t),i=0,t=0),e%3!=0){let o=3-e%3;for(let l=0;l<o;l+=1)n+="="}},s.toString=function(){return n},s},Im=function(i){let t=i,e=0,n=0,s=0,r={};r.read=function(){for(;s<8;){if(e>=t.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=t.charAt(e);if(e+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;n=n<<6|a(l.charCodeAt(0)),s+=6}let o=n>>>s-8&255;return s-=8,o};let a=function(o){if(65<=o&&o<=90)return o-65;if(97<=o&&o<=122)return o-97+26;if(48<=o&&o<=57)return o-48+52;if(o==43)return 62;if(o==47)return 63;throw"c:"+o};return r},Pm=function(i,t){let e=i,n=t,s=new Array(i*t),r={};r.setPixel=function(c,h,f){s[h*e+c]=f},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(n),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(n),c.writeByte(0);let h=2,f=o(h);c.writeByte(h);let u=0;for(;f.length-u>255;)c.writeByte(255),c.writeBytes(f,u,255),u+=255;c.writeByte(f.length-u),c.writeBytes(f,u,f.length-u),c.writeByte(0),c.writeString(";")};let a=function(c){let h=c,f=0,u=0,p={};return p.write=function(g,_){if(g>>>_)throw"length over";for(;f+_>=8;)h.writeByte(255&(g<<f|u)),_-=8-f,g>>>=8-f,u=0,f=0;u=g<<f|u,f=f+_},p.flush=function(){f>0&&h.writeByte(u)},p},o=function(c){let h=1<<c,f=(1<<c)+1,u=c+1,p=l();for(let M=0;M<h;M+=1)p.add(String.fromCharCode(M));p.add(String.fromCharCode(h)),p.add(String.fromCharCode(f));let g=pf(),_=a(g);_.write(h,u);let d=0,m=String.fromCharCode(s[d]);for(d+=1;d<s.length;){let M=String.fromCharCode(s[d]);d+=1,p.contains(m+M)?m=m+M:(_.write(p.indexOf(m),u),p.size()<4095&&(p.size()==1<<u&&(u+=1),p.add(m+M)),m=M)}return _.write(p.indexOf(m),u),_.write(f,u),_.flush(),g.toByteArray()},l=function(){let c={},h=0,f={};return f.add=function(u){if(f.contains(u))throw"dup key:"+u;c[u]=h,h+=1},f.size=function(){return h},f.indexOf=function(u){return c[u]},f.contains=function(u){return typeof c[u]<"u"},f};return r},Lm=function(i,t,e){let n=Pm(i,t);for(let o=0;o<t;o+=1)for(let l=0;l<i;l+=1)n.setPixel(l,o,e(l,o));let s=pf();n.write(s);let r=Cm(),a=s.toByteArray();for(let o=0;o<a.length;o+=1)r.writeByte(a[o]);return r.flush(),"data:image/gif;base64,"+r},mf=Rs,by=Rs.stringToBytes;var Ja=class{constructor(t,e,n){Object.assign(this,{code:t,query:e,on:n,off:0,rtt:1e9,tries:0,dead:!1}),this.open(),addEventListener("visibilitychange",()=>{document.hidden||this.poke()}),addEventListener("online",()=>this.poke())}now(){return Date.now()+this.off}poke(){this.dead||(!this.ws||this.ws.readyState>1?(clearTimeout(this.re),this.open()):(this.last=Date.now(),this.sync()))}open(){if(this.ws&&this.ws.readyState<2)return;let t=this.ws=new WebSocket(`${location.protocol==="https:"?"wss":"ws"}://${location.host}/api/r/${this.code}/ws${this.query||""}`);t.onopen=()=>{this.tries=0,this.last=Date.now(),this.rtt=1e9,this.sync(),setTimeout(()=>this.sync(),300),setTimeout(()=>this.sync(),900),this.on({t:"open"}),clearInterval(this.hb),this.hb=setInterval(()=>{Date.now()-this.last>14e3?(t.close(),this.down(t)):t.readyState===1&&t.send("ping"),Math.random()<.2&&this.sync()},4e3)},t.onmessage=e=>{if(this.last=Date.now(),e.data==="pong")return;let n=JSON.parse(e.data);if(n.t==="c"){let s=Date.now()-n.a;s<this.rtt*1.2&&(this.rtt=Math.min(this.rtt,s),this.off=n.T+s/2-Date.now());return}n.T&&this.rtt===1e9&&(this.off=n.T-Date.now()),this.on(n)},t.onclose=()=>this.down(t)}down(t){t!==this.ws||t.isDown||(t.isDown=!0,clearInterval(this.hb),!this.dead&&(this.on({t:"down",n:++this.tries}),this.re=setTimeout(()=>this.open(),Math.min(4e3,300*this.tries))))}sync(){this.send({t:"c",a:Date.now()})}send(t){return this.ws&&this.ws.readyState===1?(this.ws.send(JSON.stringify(t)),!0):!1}},Ka={get(i){try{return JSON.parse(localStorage.getItem("uva:"+i))}catch{return null}},set(i,t){try{t==null?localStorage.removeItem("uva:"+i):localStorage.setItem("uva:"+i,JSON.stringify(t))}catch{}}};var Cs=[{id:"uvas",name:"Avenida de las Uvas",tag:"Salto del puente, t\xFAnel de luces y uvas gigantes",theme:"city",len:880,off:46,pts:[[90,0,-122],[20,0,-128],[-60,0,-122],[-120,0,-94],[-142,0,-40],[-120,2,8],[-70,6,24],[-20,9,16],[30,9,4],[80,6,-4],[126,2,14],[146,0,62],[116,0,108],[58,0,116],[18,0,86],[4,0,40],[-2,0,0],[-6,0,-38],[18,0,-72],[62,0,-74],[108,0,-62],[156,0,-78],[150,0,-122]],ft:[{t:"gap",at:[3,9,11],len:17},{t:"tunnel",at:[66,0,-74],len:62},{t:"roll",at:[-138,0,-62]},{t:"roll",at:[138,0,86],ph:2},{t:"ramp",at:[-66,0,-121],d:4.6},{t:"ramp",at:[62,0,116],d:-4.6}]},{id:"turron",name:"Puerto del Turr\xF3n",tag:"Subida al pico, salto del barranco y bolas de nieve",theme:"snow",len:860,off:40,pts:[[-70,0,104],[0,0,110],[76,1,104],[130,4,70],[124,8,24],[84,11,-2],[70,13,-40],[106,15,-74],[94,16,-120],[40,16,-132],[-20,10,-128],[-78,7,-112],[-114,5,-72],[-84,3,-34],[-34,2,-28],[-20,2,10],[-58,1,34],[-108,1,24],[-146,0,54],[-120,0,96]],ft:[{t:"gap",at:[8,13,-131],len:18},{t:"roll",at:[-62,2,-30]},{t:"roll",at:[-88,1,28],ph:3},{t:"roll",at:[128,6,46],ph:1},{t:"ramp",at:[70,1,105],d:4.6},{t:"ramp",at:[-96,6,-96],d:-4.6}]},{id:"cava",name:"Muelle del Cava",tag:"Vuelo en botella y gr\xFAas que se balancean",theme:"harbor",len:940,off:44,pts:[[-100,0,90],[-20,0,98],[60,0,92],[126,1,74],[150,3,20],[122,4,-30],[74,4,-46],[42,3,-84],[70,2,-122],[50,2,-150],[0,2,-150],[-60,2,-142],[-112,2,-120],[-138,1,-74],[-104,1,-38],[-56,1,-32],[-42,0,6],[-84,0,30],[-134,0,40],[-142,0,74]],ft:[{t:"cannon",at:[30,2,-152],to:[-84,2,-134]},{t:"pend",at:[144,2,-2]},{t:"pend",at:[-80,1,-33],ph:2},{t:"ramp",at:[58,0,92],d:-4.6},{t:"ramp",at:[66,4,-50],d:4.6}]}],Dm=(i,t,e,n,s)=>.5*(2*t+(e-i)*s+(2*i-5*t+4*e-n)*s*s+(3*t-i-3*e+n)*s*s*s);function Wc(i,t){let e=i.length,n=[0];for(let o=0;o<e;o++){let l=i[o],c=i[(o+1)%e];n.push(n[o]+Math.hypot(c[0]-l[0],c[2]-l[2]))}let s=n[e],r=[],a=0;for(let o=0;o<t;o++){let l=s*o/t;for(;n[a+1]<l;)a++;let c=i[a],h=i[(a+1)%e],f=(l-n[a])/(n[a+1]-n[a]||1);r.push([c[0]+(h[0]-c[0])*f,c[1]+(h[1]-c[1])*f,c[2]+(h[2]-c[2])*f])}return{out:r,L:s}}var gf=(i,t,e,n)=>{let s=i[(t-1+e)%e],r=i[t],a=i[(t+1)%e],o=(r[0]-s[0])/n,l=(r[2]-s[2])/n,c=(a[0]-r[0])/n,h=(a[2]-r[2])/n;return(o*h-l*c)/n},Xc=new Map;function Is(i,t=!1){let e=i+t;if(Xc.has(e))return Xc.get(e);let n=Cs.find(v=>v.id===i)||Cs[0],s=[],r=n.pts,a=r.length;for(let v=0;v<a;v++)for(let y=0;y<24;y++){let w=[0,1,2].map(S=>Dm(r[(v-1+a)%a][S],r[v][S],r[(v+1)%a][S],r[(v+2)%a][S],y/24));t&&(w[0]=-w[0]),w[1]=Math.max(0,w[1]),s.push(w)}let o=n.len,l=Wc(s,o),c=o/l.L;s=l.out.map(v=>[v[0]*c,v[1],v[2]*c]);for(let v=0;v<400;v++){let y=0;for(let w=0;w<o;w++)y=Math.max(y,Math.abs(gf(s,w,o,1)));if(v>12&&y<1/19)break;s=s.map((w,S)=>{let x=s[(S-1+o)%o],b=s[(S+1)%o];return w.map((A,E)=>A*.4+(x[E]+b[E])*.3)}),v%10===9&&(l=Wc(s,o),c=o/l.L,s=l.out.map(w=>[w[0]*c,w[1],w[2]*c]))}l=Wc(s,o),c=o/l.L,s=l.out.map(v=>[v[0]*c,v[1]+.35,v[2]*c]),s=s.map((v,y)=>s[(y+n.off)%o]);let h=s.map((v,y)=>gf(s,y,o,1));for(let v=0;v<6;v++)h=h.map((y,w)=>(h[(w-1+o)%o]+2*y+h[(w+1)%o])/4);let f=s.map((v,y)=>{let w=s[(y-1+o)%o],S=s[(y+1)%o],x=S[0]-w[0],b=S[2]-w[2],A=Math.hypot(x,b);return[x/A,(S[1]-w[1])/A,b/A]}),u={id:n.id,name:n.name,tag:n.tag,theme:n.theme,mirror:t,L:o,p:s,tan:f,k:h},p=t?-1:1,g=v=>{let y=0,w=1e9;return s.forEach((S,x)=>{let b=(S[0]-v[0]*p)**2+(S[2]-v[2])**2+((S[1]-v[1])*4)**2;b<w&&(w=b,y=x)}),y};u.ramps=[],u.gaps=[],u.obst=[],u.tunnel=null,u.cannon=null;let _=[[o-26,o+16]];for(let v of n.ft){let y=g(v.at);if(v.t==="gap")u.gaps.push({a:y-v.len/2,b:y+v.len/2}),u.ramps.push({s:y-v.len/2,d:0,w:8+4.6,len:9,h:2,big:!0}),_.push([y-34,y+46]);else if(v.t==="ramp")u.ramps.push({s:y,d:v.d*p,w:2.7,len:6,h:1.5}),_.push([y-14,y+30]);else if(v.t==="cannon"){let w=g(v.to);w<y&&(w+=o),u.cannon={a:y,b:w,h:17},u.gaps.push({a:y+24,b:w-5}),_.push([y-14,w+24])}else v.t==="tunnel"?u.tunnel={a:y-v.len/2,b:y+v.len/2}:(u.obst.push({t:v.t,s:y,r:v.t==="roll"?2.5:2.3,ph:v.ph||0,id:u.obst.length}),_.push([y-9,y+9]))}u.inGap=v=>{let y=_e(v,o);return u.gaps.some(w=>_e(y-w.a,o)<w.b-w.a)};let d=v=>_.some(([y,w])=>_e(v-y,o)<w-y),m=v=>{let y=d(v%o)?50:0;for(let w=-6;w<14;w++)y+=Math.abs(h[(v+w+o)%o]);return y},M=(v,y)=>{let w=v,S=1e9;for(let x=Math.round(v);x<y;x++){let b=m(x%o);b<S&&(S=b,w=x)}return w%o};return u.boxes=[],[.1,.32,.55,.78].forEach(v=>{let y=M(o*v,o*(v+.12));[-6,-2,2,6].forEach(w=>u.boxes.push({s:y,d:w}))}),u.pads=[[.03,-4],[.24,4.5],[.46,-4],[.68,4],[.88,0]].map(([v,y])=>({s:M(o*v,o*(v+.07)),d:y*p})),Xc.set(e,u),u}var _e=(i,t)=>(i%t+t)%t;function ie(i,t,e,n={}){let s=_e(t,i.L),r=Math.floor(s),a=s-r,o=(r+1)%i.L,l=i.p[r%i.L],c=i.p[o],h=i.tan[r%i.L],f=i.tan[o],u=h[0]+(f[0]-h[0])*a,p=h[2]+(f[2]-h[2])*a,g=Math.hypot(u,p)||1;return u/=g,p/=g,n.tx=u,n.tz=p,n.ty=h[1]+(f[1]-h[1])*a,n.x=l[0]+(c[0]-l[0])*a-p*e,n.y=l[1]+(c[1]-l[1])*a,n.z=l[2]+(c[2]-l[2])*a+u*e,n}var xf=(i,t)=>i.k[Math.floor(_e(t,i.L))%i.L],qc=i=>({s:-5-Math.floor(i/4)*4.2-i%4*.7,d:[-5.4,-1.8,1.8,5.4][i%4]});function _f(i,t,e){for(let n of i.ramps){let s=_e(t-n.s+n.len,i.L);if(s<=n.len&&Math.abs(e-n.d)<n.w)return{r:n,y:n.h*s/n.len}}return null}function Ps(i,t,e={}){let n=t/1e3+i.ph;if(i.t==="roll")e.d=Math.sin(n*.95)*7.6,e.y=0,e.a=-e.d/i.r;else{let s=Math.sin(n*1.25)*.95;e.d=Math.sin(s)*11,e.y=11*(1-Math.cos(s))+.2,e.a=s}return e}var vf=27,ve={BOOST:1,SHIELD:2,SPIN:4,DRIFTL:8,DRIFTR:16,FIN:32,OFF:64,ROCKET:128,SLOW:256,TRICK:512},yf=21,ja={},$c=(i,t)=>({s:i,d:t,h:0,v:0,st:0,drift:0,hold:0,charge:0,boost:0,spin:0,slow:0,rocket:0,shield:0,safe:0,y:0,vy:0,air:0,trick:0,fall:0,can:null,lock:!1,was:!1,item:null,roll:0,off:!1,boxT:{},padT:0,bumpT:0,fin:!1,stats:{wall:0,off:0,drift:0,boxes:0,turbo:0,hurt:0,trick:0,fall:0}});function Yc(i,t,e,n,s,r=1,a=()=>{},o=1,l=!1){for(let v of["boost","spin","slow","rocket","shield","safe","padT","bumpT"])i[v]>0&&(i[v]=Math.max(0,i[v]-e));let c=xf(n,i.s),h=i.rocket>0||i.fin;if(i.spin>0&&(t=0),h&&(t=0,o=1,l=!1),i.fall>0){if(i.fall-=e,i.vy-=yf*1.4*e,i.y+=i.vy*e,i.v*=1-e,i.s+=i.v*e,i.fall<=0){let v=n.gaps.find(y=>_e(i.s-y.a+25,n.L)<y.b-y.a+50)||{b:i.s};i.s+=_e(v.b+5-i.s+n.L/2,n.L)-n.L/2,i.d=0,i.h=0,i.v=9,i.y=4,i.vy=0,i.air=.01,i.fall=0,i.safe=2,a("back")}return}let f=n.cannon;if(f&&!i.can&&i.v>2&&i.y<3&&_e(i.s-f.a,n.L)<3&&(i.can={s:i.s,d:i.d,y:i.y},i.drift=0,i.spin=0,a("cannon")),i.can){let v=f.b-f.a,y=Math.min(1,(i.s-i.can.s)/v),w=S=>1-Math.exp(-e*S);i.v+=(56-i.v)*w(3),i.s+=i.v*e,i.d+=(0-i.d)*w(2.5)+t*e*5,i.d=Math.max(-6,Math.min(6,i.d)),i.h+=(t*.25-i.h)*w(6),i.y=Math.sin(Math.PI*Math.pow(y,.85))*f.h,i.air=1,i.was=l,y>=1&&(i.can=null,i.y=0,i.vy=0,i.air=0,os(i,1.1),a("land"));return}let u=l&&!i.was;if(i.was=l,i.y>.5&&i.air&&u&&!i.trick&&!i.spin&&(i.trick=1,i.lock=!0,i.stats.trick++,a("trick")),l||(i.lock=!1),(i.lock||i.air)&&(l=!1),o<0&&i.v>.5&&(l=!0),i.st+=(t-i.st)*Math.min(1,e*15),!i.drift&&l&&o>0&&Math.abs(t)>.15&&i.v>11&&!i.spin&&!i.off&&!i.air&&(i.drift=Math.sign(t),i.charge=0,a("drift")),i.drift){let v=i.charge;i.charge+=e*(.7+.45*Math.abs(t)),i.stats.drift+=e,v<.6&&i.charge>=.6&&a("spark1"),v<1.5&&i.charge>=1.5&&a("spark2"),(!l||o<=0||i.spin||i.air||i.v<9)&&(i.charge>.6&&o>0&&!i.spin&&(os(i,i.charge>1.5?1.35:.75),a("mini")),i.drift=0,i.charge=0,o>0&&(i.lock=l)),o>0&&(l=!1)}l&&o>0&&Math.abs(t)>.15&&!i.drift&&(l=i.v>13),i.off=!i.air&&Math.abs(i.d)>8+.4;let p=vf*r;i.rocket>0?p*=1.6:i.boost>0?p*=1.36:(i.off&&(p*=.62),i.drift&&(p*=.97)),i.slow>0&&!i.rocket&&(p*=.62),i.fin&&(p=vf*.62);let g=i.boost>0||i.rocket>0;!g&&!i.fin&&(p*=Math.max(0,o)),i.spin>0?i.v+=(Math.min(3,Math.max(0,i.v))-i.v)*Math.min(1,e*4):l&&!i.rocket?(i.boost=0,i.v=i.v>0?Math.max(0,i.v-40*e):Math.min(0,i.v+40*e)):o<0?i.v=Math.max(-9*Math.min(1,-o*1.2),i.v-15*e):i.v<0?i.v=Math.min(0,i.v+(o>0?34:14)*e):i.v<p?i.v=Math.min(p,i.v+(g?46:17)*e):i.v=Math.max(p,i.v-(i.air?1:o>.05||g?20:11)*e),i.off&&(i.stats.off+=e);let _=i.v*Math.cos(i.h)/Math.max(.35,1-i.d*c)*e;if(h)i.h+=(-i.d*.05-i.h)*Math.min(1,e*5);else{let v=Math.max(-.7,Math.min(1,i.v/12)),y=Math.min(1,Math.abs(i.v)/9),w=i.drift?i.drift*(.7+.6*Math.max(-1,Math.min(1,i.st*i.drift))):i.st*1.45;i.h+=w*v*e*(i.air?.45:1)-c*_*.5,i.h-=i.h*e*y*(i.drift?.15:2.8-2.4*Math.min(1,Math.abs(t)*2.5))}if(i.h=Math.max(-.95,Math.min(.95,i.h)),i.d+=i.v*Math.sin(i.h)*e,Math.abs(i.d)>11.8){let v=Math.sign(i.d);i.d=v*11.8,i.h*v>0&&(!i.bumpT&&i.h*v>.12&&(i.v*=.72,i.stats.wall++,i.bumpT=.6,a("wall")),i.h=-v*.1)}let d=i.s;i.s=Math.max(-32,i.s+_);let m=_f(n,i.s,i.d);if(i.air){i.vy-=yf*e,i.y+=i.vy*e;let v=m?m.y:0;if(i.y<=v&&i.vy<0){if(!m&&n.inGap(i.s)){Mf(i,a);return}i.y=v,i.vy=0,i.air=0,i.trick?(os(i,1),i.trick=0,a("perfect")):a("land")}}else if(m)i.y=m.y,i.on=m.r;else if(i.on){let v=i.on;i.on=null,_>0&&i.v>(v.big?7:9)&&i.y>v.h*.45?(i.air=1,i.vy=v.big?9.6:3.4+i.v*.17,v.big&&(i.v=Math.max(i.v,25)),i.drift=0,i.charge=0,a("jump")):(i.air=1,i.vy=0)}else if(n.inGap(i.s)){Mf(i,a);return}for(let v of n.obst){let y=_e(i.s-v.s+6,n.L)-6;if(Math.abs(y)<v.r+1.1&&(Ps(v,s,ja),Math.abs(i.d-ja.d)<v.r+.7&&i.y<ja.y+v.r*2&&ja.y<i.y+2)){let w=Pr(i);w&&a(w==="ok"?"smash":"saved")}}if(i.fin||i.y>1.6)return;let M=(v,y)=>_e(v-d+y,n.L)<_+2*y;if(!i.padT){for(let v of n.pads)if(Math.abs(i.d-v.d)<2.7&&M(v.s,1.8)){os(i,.95),i.padT=1,i.stats.turbo++,a("pad");break}}n.boxes.forEach((v,y)=>{Math.abs(i.d-v.d)<1.75&&M(v.s,1.3)&&!(i.boxT[y]>s)&&(i.boxT[y]=s+3500,i.stats.boxes++,a("box"),!i.item&&!i.roll&&(i.roll=s+1100))})}function Mf(i,t){i.fall=1.25,i.vy=Math.min(0,i.vy),i.air=1,i.drift=0,i.boost=0,i.rocket=0,i.trick=0,i.stats.fall++,t("fall")}var os=(i,t)=>{i.boost=Math.max(i.boost,t)},Zc=i=>(i.boost>0?ve.BOOST:0)|(i.shield>0?ve.SHIELD:0)|(i.spin>0?ve.SPIN:0)|(i.drift<0?ve.DRIFTL:i.drift>0?ve.DRIFTR:0)|(i.fin?ve.FIN:0)|(i.off?ve.OFF:0)|(i.rocket>0?ve.ROCKET:0)|(i.slow>0?ve.SLOW:0)|(i.trick?ve.TRICK:0);function Pr(i){return i.rocket>0||i.safe>0||i.fin||i.can||i.fall>0?null:i.shield>0?(i.shield=0,i.safe=.8,"shield"):(i.spin=1.15,i.safe=2.6,i.boost=0,i.drift=0,i.charge=0,i.stats.hurt++,"ok")}var Jc=(i,t)=>t?.985:1+Math.min(.09,Math.max(0,i-8)/900);var Qa={cava:{verb:"Turbo",kind:"ayuda",hint:"Sales disparado"},uva:{verb:"Disparo",kind:"ataque",hint:"Va solo a por quien tengas delante"},turron:{verb:"Trampa",kind:"trampa",hint:"Deja turr\xF3n pegajoso detr\xE1s de ti"},confeti:{verb:"Cegar",kind:"ataque",hint:"Tapa la pantalla a los de delante"},burbuja:{verb:"Escudo",kind:"ayuda",hint:"Para el pr\xF3ximo golpe"},campana:{verb:"Frenar",kind:"ataque",hint:"Los de delante van a paso de caracol"},cohete:{verb:"Cohete",kind:"ayuda",hint:"Conduce solo y a toda velocidad"}},Nm={cava:i=>2+2*i,uva:i=>i<.02?0:2.6,turron:i=>3.2*(1-i)+.2,confeti:i=>i<.02?0:1.6*(1-Math.abs(i-.5)),burbuja:i=>2.4*(1-i)+.4,campana:i=>i>.6?.9:0,cohete:i=>i>.7?2.6*i:0};function Kc(i,t=Math.random){let e=Object.entries(Nm).map(([s,r])=>[s,r(i)]),n=t()*e.reduce((s,r)=>s+r[1],0);for(let[s,r]of e)if(n-=r,n<=0&&r)return s;return"cava"}var Lr=class{constructor(t,e,{now:n,startAt:s,send:r}){this.T=t.T,this.goal=t.goal,this.now=n,this.startAt=s,this.send=r,this.b=e.map(({id:a,slot:o},l)=>{let c=qc(o),h=.86+.115*(l*.618%1);return{id:a,k:$c(c.s,c.d),skill:h,line:(Math.random()-.5)*7,lineT:0,useAt:0,best:0,lapAt:s,lap:0,traps:new Map}})}fx(t){for(let e of this.b)t.f==="trap"?e.traps.set(t.id,t):t.f==="trapgone"?e.traps.delete(t.id):t.f==="uva"&&t.to===e.id?e.inc={by:t.by,at:t.hit}:t.f==="campana"&&t.to.includes(e.id)&&!e.k.rocket?e.k.shield?e.k.shield=0:e.k.slow=2.2:t.f==="confeti"&&t.to.includes(e.id)&&(e.blind=this.now()+2500)}step(t,e,n){let s=this.now();if(s<this.startAt)return;let r=this.T;for(let a of this.b){let o=a.k;if((a.lineT-=t)<0){a.lineT=1.5+Math.random()*2.5,a.line=(Math.random()-.5)*9;let m=r.boxes.filter(M=>{let v=_e(M.s-o.s,r.L);return v>5&&v<70});m.length&&!o.item&&(a.line=m[Math.random()*m.length|0].d)}let l=0;for(let m=4;m<16;m+=4)l+=r.k[Math.floor(_e(o.s+m,r.L))]/3;let c=a.line+l*45;c=Math.max(-5.6,Math.min(5.6,c));for(let m of a.traps.values())_e(m.s-o.s,r.L)<18&&Math.abs(m.d-o.d)<2.2&&a.skill>.9&&(c=m.d>0?m.d-4.5:m.d+4.5);for(let m of r.obst){let M=_e(m.s-o.s,r.L);if(M>1&&M<34){let v=Ps(m,s+M/Math.max(9,o.v)*1e3).d;Math.abs(v-o.d)<4.6&&a.skill>.88&&(c=v>0?v-6:v+6)}}let f=(Math.max(-.5,Math.min(.5,(c-o.d)*.13))-o.h)*3.2+l*9;a.blind>s&&(f+=Math.sin(s/160)*.7);let u=e.get(a.id)||1,p=e.size||1;o.v>18&&!o.air&&Math.abs(l)>.024&&Math.abs(f)>.3&&a.skill>.9&&!o.off&&(a.dr=Math.max(a.dr||0,s+260));let g=o.air&&o.y>1.2&&!o.trick&&(a.tk??=Math.random()<.6);if(o.air||(a.tk=void 0),Yc(o,Math.max(-1,Math.min(1,f)),t,r,s,a.skill*Jc(n-o.s,u===1),void 0,1,o.air?!!g:a.dr>s&&(o.drift!==0||Math.abs(f)>.25)),o.roll&&s>o.roll&&(o.roll=0,o.item=Kc(p>1?(u-1)/(p-1):0),a.useAt=s+900+Math.random()*3500),o.item&&s>a.useAt&&!o.fin&&(bf(o,o.item),this.send(a.id,{t:"use",i:o.item}),o.item=null),a.inc&&s>=a.inc.at){let m=Pr(o);this.send(a.id,{t:"hit",by:a.inc.by,ok:m==="ok"}),a.inc=null}let _=Sf(o,a.traps,a.id,s,r);_&&(a.traps.delete(_.id),this.send(a.id,{t:"trap",id:_.id,ok:Pr(o)==="ok"}));let d=Math.floor(o.s/r.L);if(d>a.lap){let m=s-a.lapAt;(!a.best||m<a.best)&&(a.best=m),a.lapAt=s,a.lap=d}!o.fin&&o.s>=this.goal&&(o.fin=!0,this.send(a.id,{t:"fin",ms:s-this.startAt,best:a.best,st:o.stats}))}}pack(){let t=this.now();return this.b.map(({id:e,k:n})=>[e,+n.s.toFixed(2),+n.d.toFixed(2),+n.h.toFixed(2),+n.v.toFixed(1),Zc(n),t,+n.y.toFixed(1)])}};function bf(i,t){t==="cava"?(os(i,1.5),i.stats.turbo++):t==="burbuja"?i.shield=9:t==="cohete"&&(i.rocket=3.2,i.spin=0,i.slow=0)}function Sf(i,t,e,n,s){if(i.y>.9||i.fall>0)return null;for(let r of t.values()){if(r.by===e&&n-r.at<1800)continue;if(_e(i.s-r.s+1.5,s.L)<3&&Math.abs(i.d-r.d)<1.7)return r}return null}var dd=0,zh=1,pd=2;var Ma=1,wl=2,dr=3,Ji=0,Qe=1,Be=2,vs=0,pr=1,ba=2,kh=3,Hh=4,md=5;var ys=100,gd=101,xd=102,_d=103,vd=104,yd=200,Md=201,bd=202,Sd=203,Gh=204,Vh=205,wd=206,Ed=207,Td=208,Ad=209,Rd=210,Cd=211,Id=212,Pd=213,Ld=214,Bo=0,zo=1,ko=2,js=3,Ho=4,Go=5,Vo=6,Wo=7,El=0,Dd=1,Nd=2,di=0,Wh=1,Xh=2,qh=3,$h=4,Yh=5,Zh=6,Jh=7;var Kh=300,Li=301,Ki=302,Sa=303,wa=304,Vn=1e3,ri=1001,Xo=1002,Pe=1003,Tl=1004;var jh=1005;var fn=1006,Ud=1007;var Ms=1008;var vn=1009,Qh=1010,tu=1011,mr=1012,Al=1013,Zn=1014,mn=1015,Jn=1016,Rl=1017,Cl=1018,bs=1020,eu=35902,nu=35899,iu=1021,su=1022,Kn=1023,oi=1026,pi=1027,Il=1028,Pl=1029,ji=1030,Ll=1031;var Dl=1033,Ea=33776,Ta=33777,Aa=33778,Ra=33779,Nl=35840,Ul=35841,Fl=35842,Ol=35843,Bl=36196,zl=37492,kl=37496,Hl=37488,Gl=37489,Ca=37490,Vl=37491,Wl=37808,Xl=37809,ql=37810,$l=37811,Yl=37812,Zl=37813,Jl=37814,Kl=37815,jl=37816,Ql=37817,tc=37818,ec=37819,nc=37820,ic=37821,sc=36492,rc=36494,ac=36495,oc=36283,lc=36284,Ia=36285,cc=36286;var qr=2300,qo=2301,Fo=2302,Ah=2303,Rh=2400,Ch=2401,Ih=2402;var Fd=3200;var Pa=0,Od=1,jn="",Ge="srgb",$r="srgb-linear",Yr="linear",me="srgb";var Oo=7680;var Bd=519,zd=512,kd=513,Hd=514,ru=515,Gd=516,Vd=517,au=518,ou=519,lu=35044,La=35048;var cu="300 es",In=2e3,Qs=2001;function Um(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Fm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Fm.Float16Array=Float16Array);function Om(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wd(){let i=Zr("canvas");return i.style.display="block",i}var wf={},tr=null;function Jr(...i){let t="THREE."+i.shift();tr?tr("log",t,...i):console.log(t,...i)}function Xd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Gt(...i){i=Xd(i);let t="THREE."+i.shift();if(tr)tr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ht(...i){i=Xd(i);let t="THREE."+i.shift();if(tr)tr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ai(...i){let t=i.join(" ");t in wf||(wf[t]=!0,Gt(...i))}function qd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var $d={[Bo]:Bo,[ko]:Vo,[Ho]:Ho,[js]:Go,[zo]:zo,[Vo]:ko,[Wo]:Wo,[Go]:js},li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var jc=Math.PI/180,$o=180/Math.PI;function Qi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function jt(i,t,e){return Math.max(t,Math.min(e,i))}function Bm(i,t){return(i%t+t)%t}function Qc(i,t,e){return(1-e)*i+e*t}function hc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function uc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=uc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Zd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=uc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var mu=class mu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};mu.prototype.isVector2=!0;var st=mu,Sn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(f!==_||l!==u||c!==p||h!==g){let d=l*u+c*p+h*g+f*_;d<0&&(u=-u,p=-p,g=-g,_=-_,d=-d);let m=1-o;if(d<.9995){let M=Math.acos(d),v=Math.sin(M);m=Math.sin(m*M)/v,o=Math.sin(o*M)/v,l=l*m+u*o,c=c*m+p*o,h=h*m+g*o,f=f*m+_*o}else{l=l*m+u*o,c=c*m+p*o,h=h*m+g*o,f=f*m+_*o;let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*f+l*p-c*u,t[e+1]=l*g+h*u+c*f-o*p,t[e+2]=c*g+h*p+o*u-l*f,t[e+3]=h*g-o*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"YXZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"ZXY":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"ZYX":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"YZX":this._x=u*h*f+c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f-u*p*g;break;case"XZY":this._x=u*h*f-c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f+u*p*g;break;default:Gt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},gu=class gu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ef.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ef.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return th.copy(this).projectOnVector(t),this.sub(th)}reflect(t){return this.sub(th.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};gu.prototype.isVector3=!0;var F=gu,th=new F,Ef=new Sn,xu=class xu{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],g=n[8],_=s[0],d=s[3],m=s[6],M=s[1],v=s[4],y=s[7],w=s[2],S=s[5],x=s[8];return r[0]=a*_+o*M+l*w,r[3]=a*d+o*v+l*S,r[6]=a*m+o*y+l*x,r[1]=c*_+h*M+f*w,r[4]=c*d+h*v+f*S,r[7]=c*m+h*y+f*x,r[2]=u*_+p*M+g*w,r[5]=u*d+p*v+g*S,r[8]=u*m+p*y+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,p=c*r-a*l,g=e*f+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=f*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(eh.makeScale(t,e)),this}rotate(t){return ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(eh.makeRotation(-t)),this}translate(t,e){return ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(eh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};xu.prototype.isMatrix3=!0;var qt=xu,eh=new qt,Tf=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Af=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zm(){let i={enabled:!0,workingColorSpace:$r,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===me&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===me&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===jn?Yr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$r]:{primaries:t,whitePoint:n,transfer:Yr,toXYZ:Tf,fromXYZ:Af,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:n,transfer:me,toXYZ:Tf,fromXYZ:Af,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),i}var ae=zm();function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ds,Yo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ds===void 0&&(Ds=Zr("canvas")),Ds.width=t.width,Ds.height=t.height;let s=Ds.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ds}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Zr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ai(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ai(e[n]/255)*255):e[n]=Ai(e[n]);return{data:e,width:t.width,height:t.height}}else return Gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},km=0,er=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=Qi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(nh(s[a].image)):r.push(nh(s[a]))}else r=nh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function nh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Gt("Texture: Unable to serialize Texture."),{})}var Hm=0,ih=new F,dn=class i extends li{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ri,s=ri,r=fn,a=Ms,o=Kn,l=vn,c=i.DEFAULT_ANISOTROPY,h=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Qi(),this.name="",this.source=new er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ih).x}get height(){return this.source.getSize(ih).y}get depth(){return this.source.getSize(ih).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Gt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vn:t.x=t.x-Math.floor(t.x);break;case ri:t.x=t.x<0?0:1;break;case Xo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vn:t.y=t.y-Math.floor(t.y);break;case ri:t.y=t.y<0?0:1;break;case Xo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Kh;dn.DEFAULT_ANISOTROPY=1;var _u=class _u{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=jt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],g=l[9],_=l[2],d=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(g+d)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(p+1)/2,w=(m+1)/2,S=(h+u)/4,x=(f+_)/4,b=(g+d)/4;return v>y&&v>w?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=x/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=b/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=b/r),this.set(n,s,r,e),this}let M=Math.sqrt((d-g)*(d-g)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(d-g)/M,this.y=(f-_)/M,this.z=(u-h)/M,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};_u.prototype.isVector4=!0;var Me=_u,Zo=class extends li{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new dn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new er(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends Zo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Kr=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jo=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Sl=class Sl{constructor(t,e,n,s,r,a,o,l,c,h,f,u,p,g,_,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,p,g,_,d)}set(t,e,n,s,r,a,o,l,c,h,f,u,p,g,_,d){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=p,m[7]=g,m[11]=_,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Sl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ns.setFromMatrixColumn(t,0).length(),r=1/Ns.setFromMatrixColumn(t,1).length(),a=1/Ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*f,g=o*h,_=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+g*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,g=c*h,_=c*f;e[0]=u+_*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,g=c*h,_=c*f;e[0]=u-_*o,e[4]=-a*f,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,p=a*f,g=o*h,_=o*f;e[0]=l*h,e[4]=g*c-p,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,p=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-u*f,e[8]=g*f+p,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*f+g,e[10]=u-_*f}else if(t.order==="XZY"){let u=a*l,p=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=a*h,e[9]=p*f-g,e[2]=g*f-p,e[6]=o*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gm,t,Vm)}lookAt(t,e,n){let s=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Hi.crossVectors(n,Mn),Hi.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Hi.crossVectors(n,Mn)),Hi.normalize(),to.crossVectors(Mn,Hi),s[0]=Hi.x,s[4]=to.x,s[8]=Mn.x,s[1]=Hi.y,s[5]=to.y,s[9]=Mn.y,s[2]=Hi.z,s[6]=to.z,s[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],g=n[2],_=n[6],d=n[10],m=n[14],M=n[3],v=n[7],y=n[11],w=n[15],S=s[0],x=s[4],b=s[8],A=s[12],E=s[1],C=s[5],D=s[9],L=s[13],B=s[2],H=s[6],N=s[10],P=s[14],k=s[3],G=s[7],q=s[11],tt=s[15];return r[0]=a*S+o*E+l*B+c*k,r[4]=a*x+o*C+l*H+c*G,r[8]=a*b+o*D+l*N+c*q,r[12]=a*A+o*L+l*P+c*tt,r[1]=h*S+f*E+u*B+p*k,r[5]=h*x+f*C+u*H+p*G,r[9]=h*b+f*D+u*N+p*q,r[13]=h*A+f*L+u*P+p*tt,r[2]=g*S+_*E+d*B+m*k,r[6]=g*x+_*C+d*H+m*G,r[10]=g*b+_*D+d*N+m*q,r[14]=g*A+_*L+d*P+m*tt,r[3]=M*S+v*E+y*B+w*k,r[7]=M*x+v*C+y*H+w*G,r[11]=M*b+v*D+y*N+w*q,r[15]=M*A+v*L+y*P+w*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],g=t[3],_=t[7],d=t[11],m=t[15],M=l*p-c*u,v=o*p-c*f,y=o*u-l*f,w=a*p-c*h,S=a*u-l*h,x=a*f-o*h;return e*(_*M-d*v+m*y)-n*(g*M-d*w+m*S)+s*(g*v-_*w+m*x)-r*(g*y-_*S+d*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],g=t[12],_=t[13],d=t[14],m=t[15],M=e*o-n*a,v=e*l-s*a,y=e*c-r*a,w=n*l-s*o,S=n*c-r*o,x=s*c-r*l,b=h*_-f*g,A=h*d-u*g,E=h*m-p*g,C=f*d-u*_,D=f*m-p*_,L=u*m-p*d,B=M*L-v*D+y*C+w*E-S*A+x*b;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/B;return t[0]=(o*L-l*D+c*C)*H,t[1]=(s*D-n*L-r*C)*H,t[2]=(_*x-d*S+m*w)*H,t[3]=(u*S-f*x-p*w)*H,t[4]=(l*E-a*L-c*A)*H,t[5]=(e*L-s*E+r*A)*H,t[6]=(d*y-g*x-m*v)*H,t[7]=(h*x-u*y+p*v)*H,t[8]=(a*D-o*E+c*b)*H,t[9]=(n*E-e*D-r*b)*H,t[10]=(g*S-_*y+m*M)*H,t[11]=(f*y-h*S-p*M)*H,t[12]=(o*A-a*C-l*b)*H,t[13]=(e*C-n*A+s*b)*H,t[14]=(_*v-g*w-d*M)*H,t[15]=(h*w-f*v+u*M)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,p=r*h,g=r*f,_=a*h,d=a*f,m=o*f,M=l*c,v=l*h,y=l*f,w=n.x,S=n.y,x=n.z;return s[0]=(1-(_+m))*w,s[1]=(p+y)*w,s[2]=(g-v)*w,s[3]=0,s[4]=(p-y)*S,s[5]=(1-(u+m))*S,s[6]=(d+M)*S,s[7]=0,s[8]=(g+v)*x,s[9]=(d-M)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ns.set(s[0],s[1],s[2]).length(),o=Ns.set(s[4],s[5],s[6]).length(),l=Ns.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Bn.copy(this);let c=1/a,h=1/o,f=1/l;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=f,Bn.elements[9]*=f,Bn.elements[10]*=f,e.setFromRotationMatrix(Bn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=In,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===In)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Qs)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=In,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===In)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Qs)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Sl.prototype.isMatrix4=!0;var oe=Sl,Ns=new F,Bn=new oe,Gm=new F(0,0,0),Vm=new F(1,1,1),Hi=new F,to=new F,Mn=new F,Rf=new oe,Cf=new Sn,Wn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Rf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cf.setFromEuler(this),this.setFromQuaternion(Cf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var jr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Wm=0,If=new F,Us=new Sn,bi=new oe,eo=new F,Dr=new F,Xm=new F,qm=new Sn,Pf=new F(1,0,0),Lf=new F(0,1,0),Df=new F(0,0,1),Nf={type:"added"},$m={type:"removed"},Fs={type:"childadded",child:null},sh={type:"childremoved",child:null},rh=!0,ah=!0,Fe=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new Wn,n=new Sn,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new qt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=rh,this.matrixWorldAutoUpdate=ah,this.matrixWorldNeedsUpdate=!1,this.layers=new jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.multiply(Us),this}rotateOnWorldAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.premultiply(Us),this}rotateX(t){return this.rotateOnAxis(Pf,t)}rotateY(t){return this.rotateOnAxis(Lf,t)}rotateZ(t){return this.rotateOnAxis(Df,t)}translateOnAxis(t,e){return If.copy(t).applyQuaternion(this.quaternion),this.position.add(If.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pf,t)}translateY(t){return this.translateOnAxis(Lf,t)}translateZ(t){return this.translateOnAxis(Df,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?eo.copy(t):eo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(Dr,eo,this.up):bi.lookAt(eo,Dr,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(bi),this.quaternion.premultiply(Us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nf),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($m),sh.child=t,this.dispatchEvent(sh),sh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nf),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,t,Xm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,qm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),rh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),rh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ah}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ah=t}};Fe.DEFAULT_UP=new F(0,1,0);var We=class extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ym={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new We,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new We,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new We,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let d=e.getJointPose(_,n),m=this._getHandJoint(c,_);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ym)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new We;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},ls={h:0,s:0,l:0};function oh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=Bm(t,1),e=jt(e,0,1),n=jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=oh(a,r,t+1/3),this.g=oh(a,r,t),this.b=oh(a,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&Gt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Gt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Gt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){let n=Jd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Gt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=Ks(t.r),this.g=Ks(t.g),this.b=Ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return ae.workingToColorSpace(rn.copy(this),t),Math.round(jt(rn.r*255,0,255))*65536+Math.round(jt(rn.g*255,0,255))*256+Math.round(jt(rn.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(rn.copy(this),e);let n=rn.r,s=rn.g,r=rn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=Ge){ae.workingToColorSpace(rn.copy(this),t);let e=rn.r,n=rn.g,s=rn.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(zn),this.setHSL(zn.h+t,zn.s+e,zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zn),t.getHSL(ls),zn.s===0&&(zn.h=ls.h),ls.s===0&&(ls.h=zn.h);let n=Qc(zn.h,ls.h,e),s=Qc(zn.s,ls.s,e),r=Qc(zn.l,ls.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Ft;Ft.NAMES=Jd;var ps=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ft(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ms=class extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},kn=new F,Si=new F,lh=new F,wi=new F,Os=new F,Bs=new F,Uf=new F,ch=new F,hh=new F,uh=new F,fh=new Me,dh=new Me,ph=new Me,ir=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),kn.subVectors(t,e),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){kn.subVectors(s,e),Si.subVectors(n,e),lh.subVectors(t,e);let a=kn.dot(kn),o=kn.dot(Si),l=kn.dot(lh),c=Si.dot(Si),h=Si.dot(lh),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(a,wi.y),l.addScaledVector(o,wi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return fh.setScalar(0),dh.setScalar(0),ph.setScalar(0),fh.fromBufferAttribute(t,e),dh.fromBufferAttribute(t,n),ph.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(fh,r.x),a.addScaledVector(dh,r.y),a.addScaledVector(ph,r.z),a}static isFrontFacing(t,e,n,s){return kn.subVectors(n,e),Si.subVectors(t,e),kn.cross(Si).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),kn.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Os.subVectors(s,n),Bs.subVectors(r,n),ch.subVectors(t,n);let l=Os.dot(ch),c=Bs.dot(ch);if(l<=0&&c<=0)return e.copy(n);hh.subVectors(t,s);let h=Os.dot(hh),f=Bs.dot(hh);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Os,a);uh.subVectors(t,r);let p=Os.dot(uh),g=Bs.dot(uh);if(g>=0&&p<=g)return e.copy(r);let _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Bs,o);let d=h*g-p*f;if(d<=0&&f-h>=0&&p-g>=0)return Uf.subVectors(r,s),o=(f-h)/(f-h+(p-g)),e.copy(s).addScaledVector(Uf,o);let m=1/(d+_+u);return a=_*m,o=u*m,e.copy(n).addScaledVector(Os,a).addScaledVector(Bs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ci=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Hn):Hn.fromBufferAttribute(r,a),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),no.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),no.copy(n.boundingBox)),no.applyMatrix4(t.matrixWorld),this.union(no)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Nr),io.subVectors(this.max,Nr),zs.subVectors(t.a,Nr),ks.subVectors(t.b,Nr),Hs.subVectors(t.c,Nr),!mh(Zm,zs,ks,Hs,io)))return!1;Gi.subVectors(ks,zs),Vi.subVectors(Hs,ks),cs.subVectors(zs,Hs);let e=[0,-Gi.z,Gi.y,0,-Vi.z,Vi.y,0,-cs.z,cs.y,Gi.z,0,-Gi.x,Vi.z,0,-Vi.x,cs.z,0,-cs.x,-Gi.y,Gi.x,0,-Vi.y,Vi.x,0,-cs.y,cs.x,0];return mh(e,zs,ks,Hs,io)?(so.crossVectors(Gi,Vi),e=[so.x,so.y,so.z],mh(e,zs,ks,Hs,io)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ei=[new F,new F,new F,new F,new F,new F,new F,new F],Hn=new F,no=new ci,zs=new F,ks=new F,Hs=new F,Gi=new F,Vi=new F,cs=new F,Nr=new F,io=new F,so=new F,hs=new F,Zm=[1,0,0,0,1,0,0,0,1];function mh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){hs.fromArray(i,r);let o=s.x*Math.abs(hs.x)+s.y*Math.abs(hs.y)+s.z*Math.abs(hs.z),l=t.dot(hs),c=e.dot(hs),h=n.dot(hs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var He=new F,ro=new st,Jm=0,ye=class extends li{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=lu,this.updateRanges=[],this.gpuType=mn,this.version=0,this._normalizationScale=t!==void 0?uc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ro.fromBufferAttribute(this,e),ro.applyMatrix3(t),this.setXY(e,ro.x,ro.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Yd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Zd(t,this.array)}};var sr=class extends ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var rr=class extends ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Bt=class extends ye{constructor(t,e,n){super(new Float32Array(t),e,n)}},Km=new ci,Ur=new F,gh=new F,hi=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Km.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ur.subVectors(t,this.center);let e=Ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ur,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ur.copy(t.center).add(gh)),this.expandByPoint(Ur.copy(t.center).sub(gh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},jm=0,Cn=new oe,xh=new Fe,Gs=new F,bn=new ci,Fr=new ci,ii=new F,ao=new F,oo=new F,he=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Um(t)?rr:sr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,n){return Cn.makeTranslation(t,e,n),this.applyMatrix4(Cn),this}scale(t,e,n){return Cn.makeScale(t,e,n),this.applyMatrix4(Cn),this}lookAt(t){return xh.lookAt(t),xh.updateMatrix(),this.applyMatrix4(xh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Bt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(ao.addVectors(this.boundingBox.min,bn.min),oo.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(ao),this.boundingBox.expandByPoint(oo)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Fr.setFromBufferAttribute(o),this.morphTargetsRelative?(ao.addVectors(bn.min,Fr.min),oo.addVectors(bn.max,Fr.max),bn.expandByPoint(ao),bn.expandByPoint(oo)):(bn.expandByPoint(Fr.min),bn.expandByPoint(Fr.max))}bn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ii.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ii));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ii.fromBufferAttribute(o,c),l&&(Gs.fromBufferAttribute(t,c),ii.add(Gs)),s=Math.max(s,n.distanceToSquared(ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ye(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)o[A]=new F,l[A]=new F;let h=new F,f=new F,u=new F,p=new st,g=new st,_=new st,d=new F,m=new F;function M(A,E,C){c[A]=c[E]=c[C]=1,h.fromBufferAttribute(n,A),f.fromBufferAttribute(n,E),u.fromBufferAttribute(n,C),p.fromBufferAttribute(r,A),g.fromBufferAttribute(r,E),_.fromBufferAttribute(r,C),f.sub(h),u.sub(h),g.sub(p),_.sub(p);let D=1/(g.x*_.y-_.x*g.y);isFinite(D)&&(d.copy(f).multiplyScalar(_.y).addScaledVector(u,-g.y).multiplyScalar(D),m.copy(u).multiplyScalar(g.x).addScaledVector(f,-_.x).multiplyScalar(D),o[A].add(d),o[E].add(d),o[C].add(d),l[A].add(m),l[E].add(m),l[C].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let A=0,E=v.length;A<E;++A){let C=v[A],D=C.start,L=C.count;for(let B=D,H=Math.min(t.count,D+L);B<H;B+=3)M(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let y=new F,w=new F,S=new F,x=new F;function b(A){S.fromBufferAttribute(s,A),x.copy(S);let E=o[A];y.copy(E),y.sub(S.multiplyScalar(S.dot(E))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),w.crossVectors(x,E);let D=w.dot(l[A])<0?-1:1;a.setXYZW(A,y.x,y.y,y.z,D)}for(let A=0,E=n.count;A<E;++A)c[A]&&b(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,f=new F;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),_=t.getX(u+1),d=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,d),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,d),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ii.fromBufferAttribute(t,e),ii.normalize(),t.setXYZ(e,ii.x,ii.y,ii.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let _=0,d=l.length;_<d;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let m=0;m<h;m++)u[g++]=c[p++]}return new ye(u,h,f)}if(this.index===null)return Gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=lu,this.updateRanges=[],this.version=0,this.uuid=Qi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ff(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ff(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ff(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Qi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var un=new F,ar=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?uc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Jr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ye(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Jr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Yd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Zd(t,this.data.array)}},_h=new F,Qm=new F,t0=new qt,Gn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=_h.subVectors(n,e).cross(Qm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(_h),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||t0.getNormalMatrix(t),s=this.coplanarPoint(_h).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},e0=0,Pn=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=Qi(),this.name="",this.type="Material",this.blending=pr,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gh,this.blendDst=Vh,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oo,this.stencilZFail=Oo,this.stencilZPass=Oo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Gt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Gn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new st().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ui=class extends Pn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Vs,Or=new F,Ws=new F,Xs=new F,qs=new st,Br=new st,Kd=new oe,lo=new F,zr=new F,co=new F,Of=new st,vh=new st,Bf=new st,Ri=class extends Fe{constructor(t=new ui){if(super(),this.isSprite=!0,this.type="Sprite",Vs===void 0){Vs=new he;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Qr(e,5);Vs.setIndex([0,1,2,0,2,3]),Vs.setAttribute("position",new ar(n,3,0,!1)),Vs.setAttribute("uv",new ar(n,2,3,!1))}this.geometry=Vs,this.material=t,this.center=new st(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ht('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ws.setFromMatrixScale(this.matrixWorld),Kd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Xs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ws.multiplyScalar(-Xs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ho(lo.set(-.5,-.5,0),Xs,a,Ws,s,r),ho(zr.set(.5,-.5,0),Xs,a,Ws,s,r),ho(co.set(.5,.5,0),Xs,a,Ws,s,r),Of.set(0,0),vh.set(1,0),Bf.set(1,1);let o=t.ray.intersectTriangle(lo,zr,co,!1,Or);if(o===null&&(ho(zr.set(-.5,.5,0),Xs,a,Ws,s,r),vh.set(0,1),o=t.ray.intersectTriangle(lo,co,zr,!1,Or),o===null))return;let l=t.ray.origin.distanceTo(Or);l<t.near||l>t.far||e.push({distance:l,point:Or.clone(),uv:ir.getInterpolation(Or,lo,zr,co,Of,vh,Bf,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function ho(i,t,e,n,s,r){qs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Br.x=r*qs.x-s*qs.y,Br.y=s*qs.x+r*qs.y):Br.copy(qs),i.copy(t),i.x+=Br.x,i.y+=Br.y,i.applyMatrix4(Kd)}var Ti=new F,yh=new F,uo=new F,fo=new F,or=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ti.copy(this.origin).addScaledVector(this.direction,e),Ti.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){yh.copy(t).add(e).multiplyScalar(.5),uo.copy(e).sub(t).normalize(),fo.copy(this.origin).sub(yh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(uo),o=fo.dot(this.direction),l=-fo.dot(uo),c=fo.lengthSq(),h=Math.abs(1-a*a),f,u,p,g;if(h>0)if(f=a*l-o,u=a*o-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let _=1/h;f*=_,u*=_,p=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(yh).addScaledVector(uo,u),p}intersectSphere(t,e){if(t.radius<0)return null;Ti.subVectors(t.center,this.origin);let n=Ti.dot(this.direction),s=Ti.dot(Ti)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ti)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,p=t.z-a.z,g=e.x-a.x,_=e.y-a.y,d=e.z-a.z,m=n.x-a.x,M=n.y-a.y,v=n.z-a.z,y=Math.abs(l),w=Math.abs(c),S=Math.abs(h),x,b,A,E,C,D,L,B,H,N,P,k;if(y>=w&&y>=S?(A=l,D=f,H=g,k=m,l>=0?(x=c,b=h,E=u,C=p,L=_,B=d,N=M,P=v):(x=h,b=c,E=p,C=u,L=d,B=_,N=v,P=M)):w>=S?(A=c,D=u,H=_,k=M,c>=0?(x=h,b=l,E=p,C=f,L=d,B=g,N=v,P=m):(x=l,b=h,E=f,C=p,L=g,B=d,N=m,P=v)):(A=h,D=p,H=d,k=v,h>=0?(x=l,b=c,E=f,C=u,L=g,B=_,N=m,P=M):(x=c,b=l,E=u,C=f,L=_,B=g,N=M,P=m)),A===0)return null;let G=x/A,q=b/A,tt=1/A,gt=E-G*D,St=C-q*D,Y=L-G*H,xt=B-q*H,Et=N-G*k,Nt=P-q*k,_t=Et*xt-Nt*Y,Ut=gt*Nt-St*Et,Te=Y*St-xt*gt;if(s){if(_t<0||Ut<0||Te<0)return null}else if((_t<0||Ut<0||Te<0)&&(_t>0||Ut>0||Te>0))return null;let zt=_t+Ut+Te;if(zt===0)return null;let Kt=tt*(_t*D+Ut*H+Te*k);return(zt>0?Kt<0:Kt>0)?null:this.at(Kt/zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ce=class extends Pn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=El,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},zf=new oe,us=new or,po=new hi,kf=new F,mo=new F,go=new F,xo=new F,Hf=new F,Gf=new F,Vf=new F,_o=new st,vo=new st,yo=new st,Mh=new Me,Mo=new Me,Wf=new F,bo=new F,Ot=class extends Fe{constructor(t=new he,e=new Ce){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Mo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Mh.fromBufferAttribute(a[c],e),o?Mo.addScaledVector(Mh,f):Mo.addScaledVector(Mh.sub(n),f))}n.add(Mo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),po.copy(n.boundingSphere),po.applyMatrix4(r),us.copy(t.ray).recast(t.near),!(po.containsPoint(us.origin)===!1&&(us.intersectSphere(po,kf)===null||us.origin.distanceToSquared(kf)>(t.far-t.near)**2))&&(zf.copy(r).invert(),us.copy(t.ray).applyMatrix4(zf),!(n.boundingBox!==null&&us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,us)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let d=u[g],m=a[d.materialIndex],M=Math.max(d.start,p.start),v=Math.min(o.count,Math.min(d.start+d.count,p.start+p.count));for(let y=M,w=v;y<w;y+=3){let S=o.getX(y),x=o.getX(y+1),b=o.getX(y+2);s=So(this,m,t,n,c,h,f,S,x,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let d=g,m=_;d<m;d+=3){let M=o.getX(d),v=o.getX(d+1),y=o.getX(d+2);s=So(this,a,t,n,c,h,f,M,v,y),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let d=u[g],m=a[d.materialIndex],M=Math.max(d.start,p.start),v=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let y=M,w=v;y<w;y+=3){let S=y,x=y+1,b=y+2;s=So(this,m,t,n,c,h,f,S,x,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let d=g,m=_;d<m;d+=3){let M=d,v=d+1,y=d+2;s=So(this,a,t,n,c,h,f,M,v,y),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function n0(i,t,e,n,s,r,a,o){let l;if(t.side===Qe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ji,o),l===null)return null;bo.copy(o),bo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(bo);return c<e.near||c>e.far?null:{distance:c,point:bo.clone(),object:i}}function So(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,mo),i.getVertexAttribute("position",l,go),i.getVertexAttribute("position",c,xo);let h=n0(i,t,e,n,mo,go,xo,Wf);if(h){let f=new F;ir.getBarycoord(Wf,mo,go,xo,f),s&&(i.getVertexAttribute("uv",o,_o),i.getVertexAttribute("uv",l,vo),i.getVertexAttribute("uv",c,yo),h.uv=new st().addScaledVector(_o,f.x).addScaledVector(vo,f.y).addScaledVector(yo,f.z)),r&&(i.getVertexAttribute("uv1",o,_o),i.getVertexAttribute("uv1",l,vo),i.getVertexAttribute("uv1",c,yo),h.uv1=new st().addScaledVector(_o,f.x).addScaledVector(vo,f.y).addScaledVector(yo,f.z)),a&&(i.getVertexAttribute("normal",o,Hf),i.getVertexAttribute("normal",l,Gf),i.getVertexAttribute("normal",c,Vf),h.normal=new F().addScaledVector(Hf,f.x).addScaledVector(Gf,f.y).addScaledVector(Vf,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};ir.getNormal(mo,go,xo,u.normal),h.face=u,h.barycoord=f}return h}var ta=class extends dn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Pe,h=Pe,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ci=class extends ye{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$s=new oe,Xf=new oe,wo=[],qf=new ci,i0=new oe,kr=new Ot,Hr=new hi,Xn=class extends Ot{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ci(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,i0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$s),qf.copy(t.boundingBox).applyMatrix4($s),this.boundingBox.union(qf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$s),Hr.copy(t.boundingSphere).applyMatrix4($s),this.boundingSphere.union(Hr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(kr.geometry=this.geometry,kr.material=this.material,kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hr.copy(this.boundingSphere),Hr.applyMatrix4(n),t.ray.intersectsSphere(Hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$s),Xf.multiplyMatrices(n,$s),kr.matrixWorld=Xf,kr.raycast(t,wo);for(let a=0,o=wo.length;a<o;a++){let l=wo[a];l.instanceId=r,l.object=this,e.push(l)}wo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ta(new Float32Array(s*this.count),s,this.count,Il,mn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},fs=new hi,s0=new st(.5,.5),Eo=new F,Xi=class{constructor(t=new Gn,e=new Gn,n=new Gn,s=new Gn,r=new Gn,a=new Gn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=In,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],g=r[8],_=r[9],d=r[10],m=r[11],M=r[12],v=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-a,p-h,m-g,w-M).normalize(),s[1].setComponents(c+a,p+h,m+g,w+M).normalize(),s[2].setComponents(c+o,p+f,m+_,w+v).normalize(),s[3].setComponents(c-o,p-f,m-_,w-v).normalize(),n)s[4].setComponents(l,u,d,y).normalize(),s[5].setComponents(c-l,p-u,m-d,w-y).normalize();else if(s[4].setComponents(c-l,p-u,m-d,w-y).normalize(),e===In)s[5].setComponents(c+l,p+u,m+d,w+y).normalize();else if(e===Qs)s[5].setComponents(l,u,d,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(t){fs.center.set(0,0,0);let e=s0.distanceTo(t.center);return fs.radius=.7071067811865476+e,fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Eo.x=s.normal.x>0?t.max.x:t.min.x,Eo.y=s.normal.y>0?t.max.y:t.min.y,Eo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Eo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$f=new oe,Ko=class i{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];$f.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Xi),n[s].setFromProjectionMatrix($f,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Xi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var lr=class extends Pn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},jo=new F,Qo=new F,Yf=new oe,Gr=new or,To=new hi,bh=new F,Zf=new F,tl=class extends Fe{constructor(t=new he,e=new lr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)jo.fromBufferAttribute(e,s-1),Qo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=jo.distanceTo(Qo);t.setAttribute("lineDistance",new Bt(n,1))}else Gt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(s),To.radius+=r,t.ray.intersectsSphere(To)===!1)return;Yf.copy(s).invert(),Gr.copy(t.ray).applyMatrix4(Yf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=p,d=g-1;_<d;_+=c){let m=h.getX(_),M=h.getX(_+1),v=Ao(this,t,Gr,l,m,M,_);v&&e.push(v)}if(this.isLineLoop){let _=h.getX(g-1),d=h.getX(p),m=Ao(this,t,Gr,l,_,d,g-1);m&&e.push(m)}}else{let p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=p,d=g-1;_<d;_+=c){let m=Ao(this,t,Gr,l,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){let _=Ao(this,t,Gr,l,g-1,p,g-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ao(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(jo.fromBufferAttribute(o,s),Qo.fromBufferAttribute(o,r),e.distanceSqToSegment(jo,Qo,bh,Zf)>n)return;bh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(bh);if(!(c<t.near||c>t.far))return{distance:c,point:Zf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Jf=new F,Kf=new F,ea=class extends tl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Jf.fromBufferAttribute(e,s),Kf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Jf.distanceTo(Kf);t.setAttribute("lineDistance",new Bt(n,1))}else Gt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var qn=class extends Pn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},jf=new oe,Ph=new or,Ro=new hi,Co=new F,fi=class extends Fe{constructor(t=new he,e=new qn){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(s),Ro.radius+=r,t.ray.intersectsSphere(Ro)===!1)return;jf.copy(s).invert(),Ph.copy(t.ray).applyMatrix4(jf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=u,_=p;g<_;g++){let d=c.getX(g);Co.fromBufferAttribute(f,d),Qf(Co,d,l,s,t,e,this)}}else{let u=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let g=u,_=p;g<_;g++)Co.fromBufferAttribute(f,g),Qf(Co,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Qf(i,t,e,n,s,r,a){let o=Ph.distanceSqToPoint(i);if(o<e){let l=new F;Ph.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var na=class extends dn{constructor(t=[],e=Li,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ln=class extends dn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ii=class extends dn{constructor(t,e,n=Zn,s,r,a,o=Pe,l=Pe,c,h=oi,f=1){if(h!==oi&&h!==pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new er(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ia=class extends Ii{constructor(t,e=Zn,n=Li,s,r,a=Pe,o=Pe,l,c=oi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},sa=class extends dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},an=class i extends he{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(f,2));function g(_,d,m,M,v,y,w,S,x,b,A){let E=y/x,C=w/b,D=y/2,L=w/2,B=S/2,H=x+1,N=b+1,P=0,k=0,G=new F;for(let q=0;q<N;q++){let tt=q*C-L;for(let gt=0;gt<H;gt++){let St=gt*E-D;G[_]=St*M,G[d]=tt*v,G[m]=B,c.push(G.x,G.y,G.z),G[_]=0,G[d]=0,G[m]=S>0?1:-1,h.push(G.x,G.y,G.z),f.push(gt/x),f.push(1-q/b),P+=1}}for(let q=0;q<b;q++)for(let tt=0;tt<x;tt++){let gt=u+tt+H*q,St=u+tt+H*(q+1),Y=u+(tt+1)+H*(q+1),xt=u+(tt+1)+H*q;l.push(gt,St,xt),l.push(St,Y,xt),k+=6}o.addGroup(p,k,A),p+=k,u+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Pi=class i extends he{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,p=2*f+u,g=n*2+r,_=s+1,d=new F,m=new F;for(let M=0;M<=g;M++){let v=0,y=0,w=0,S=0;if(M<=n){let A=M/n,E=A*Math.PI/2;y=-h-t*Math.cos(E),w=t*Math.sin(E),S=-t*Math.cos(E),v=A*f}else if(M<=n+r){let A=(M-n)/r;y=-h+A*e,w=t,S=0,v=f+A*u}else{let A=(M-n-r)/n,E=A*Math.PI/2;y=h+t*Math.sin(E),w=t*Math.cos(E),S=t*Math.sin(E),v=f+u+A*f}let x=Math.max(0,Math.min(1,v/p)),b=0;M===0?b=-.5/s:M===g&&(b=.5/s);for(let A=0;A<=s;A++){let E=A/s,C=E*Math.PI*2,D=Math.sin(C),L=Math.cos(C);m.x=-w*L,m.y=y,m.z=w*D,o.push(m.x,m.y,m.z),d.set(-w*L,S,w*D),d.normalize(),l.push(d.x,d.y,d.z),c.push(E+b,x)}if(M>0){let A=(M-1)*_;for(let E=0;E<s;E++){let C=A+E,D=A+E+1,L=M*_+E,B=M*_+E+1;a.push(C,D,L),a.push(D,B,L)}}}this.setIndex(a),this.setAttribute("position",new Bt(o,3)),this.setAttribute("normal",new Bt(l,3)),this.setAttribute("uv",new Bt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},gs=class i extends he{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new F,h=new st;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let p=n+f/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(o,3)),this.setAttribute("uv",new Bt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Le=class i extends he{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],g=0,_=[],d=n/2,m=0;M(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Bt(f,3)),this.setAttribute("normal",new Bt(u,3)),this.setAttribute("uv",new Bt(p,2));function M(){let y=new F,w=new F,S=0,x=(e-t)/n;for(let b=0;b<=r;b++){let A=[],E=b/r,C=E*(e-t)+t;for(let D=0;D<=s;D++){let L=D/s,B=L*l+o,H=Math.sin(B),N=Math.cos(B);w.x=C*H,w.y=-E*n+d,w.z=C*N,f.push(w.x,w.y,w.z),y.set(H,x,N).normalize(),u.push(y.x,y.y,y.z),p.push(L,1-E),A.push(g++)}_.push(A)}for(let b=0;b<s;b++)for(let A=0;A<r;A++){let E=_[A][b],C=_[A+1][b],D=_[A+1][b+1],L=_[A][b+1];(t>0||A!==0)&&(h.push(E,C,L),S+=3),(e>0||A!==r-1)&&(h.push(C,D,L),S+=3)}c.addGroup(m,S,0),m+=S}function v(y){let w=g,S=new st,x=new F,b=0,A=y===!0?t:e,E=y===!0?1:-1;for(let D=1;D<=s;D++)f.push(0,d*E,0),u.push(0,E,0),p.push(.5,.5),g++;let C=g;for(let D=0;D<=s;D++){let B=D/s*l+o,H=Math.cos(B),N=Math.sin(B);x.x=A*N,x.y=d*E,x.z=A*H,f.push(x.x,x.y,x.z),u.push(0,E,0),S.x=H*.5+.5,S.y=N*.5*E+.5,p.push(S.x,S.y),g++}for(let D=0;D<s;D++){let L=w+D,B=C+D;y===!0?h.push(B,B+1,L):h.push(B+1,B,L),b+=3}c.addGroup(m,b,y===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$n=class i extends Le{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},el=class i extends he{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Bt(r,3)),this.setAttribute("normal",new Bt(r.slice(),3)),this.setAttribute("uv",new Bt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let v=new F,y=new F,w=new F;for(let S=0;S<e.length;S+=3)p(e[S+0],v),p(e[S+1],y),p(e[S+2],w),l(v,y,w,M)}function l(M,v,y,w){let S=w+1,x=[];for(let b=0;b<=S;b++){x[b]=[];let A=M.clone().lerp(y,b/S),E=v.clone().lerp(y,b/S),C=S-b;for(let D=0;D<=C;D++)D===0&&b===S?x[b][D]=A:x[b][D]=A.clone().lerp(E,D/C)}for(let b=0;b<S;b++)for(let A=0;A<2*(S-b)-1;A++){let E=Math.floor(A/2);A%2===0?(u(x[b][E+1]),u(x[b+1][E]),u(x[b][E])):(u(x[b][E+1]),u(x[b+1][E+1]),u(x[b+1][E]))}}function c(M){let v=new F;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(M),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let M=new F;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];let y=d(M)/2/Math.PI+.5,w=m(M)/Math.PI+.5;a.push(y,1-w)}g(),f()}function f(){for(let M=0;M<a.length;M+=6){let v=a[M+0],y=a[M+2],w=a[M+4],S=Math.max(v,y,w),x=Math.min(v,y,w);S>.9&&x<.1&&(v<.2&&(a[M+0]+=1),y<.2&&(a[M+2]+=1),w<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function p(M,v){let y=M*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function g(){let M=new F,v=new F,y=new F,w=new F,S=new st,x=new st,b=new st;for(let A=0,E=0;A<r.length;A+=9,E+=6){M.set(r[A+0],r[A+1],r[A+2]),v.set(r[A+3],r[A+4],r[A+5]),y.set(r[A+6],r[A+7],r[A+8]),S.set(a[E+0],a[E+1]),x.set(a[E+2],a[E+3]),b.set(a[E+4],a[E+5]),w.copy(M).add(v).add(y).divideScalar(3);let C=d(w);_(S,E+0,M,C),_(x,E+2,v,C),_(b,E+4,y,C)}}function _(M,v,y,w){w<0&&M.x===1&&(a[v]=M.x-1),y.x===0&&y.z===0&&(a[v]=w/2/Math.PI+.5)}function d(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Gt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new st:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new oe;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(jt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(jt(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},cr=class extends En{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new st){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*f+this.aX,c=u*f+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},nl=class extends cr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function hu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var td=new F,ed=new F,Sh=new hu,wh=new hu,Eh=new hu,il=class extends En{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ed.subVectors(s[0],s[1]).add(s[0]),c=ed);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(td.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=td),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),p),_=Math.pow(f.distanceToSquared(u),p),d=Math.pow(u.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),d<1e-4&&(d=_),Sh.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,_,d),wh.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,_,d),Eh.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,_,d)}else this.curveType==="catmullrom"&&(Sh.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),wh.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Eh.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Sh.calc(l),wh.calc(l),Eh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function nd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function r0(i,t){let e=1-i;return e*e*t}function a0(i,t){return 2*(1-i)*i*t}function o0(i,t){return i*i*t}function Wr(i,t,e,n){return r0(i,t)+a0(i,e)+o0(i,n)}function l0(i,t){let e=1-i;return e*e*e*t}function c0(i,t){let e=1-i;return 3*e*e*i*t}function h0(i,t){return 3*(1-i)*i*i*t}function u0(i,t){return i*i*i*t}function Xr(i,t,e,n,s){return l0(i,t)+c0(i,e)+h0(i,n)+u0(i,s)}var ra=class extends En{constructor(t=new st,e=new st,n=new st,s=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new st){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xr(t,s.x,r.x,a.x,o.x),Xr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sl=class extends En{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xr(t,s.x,r.x,a.x,o.x),Xr(t,s.y,r.y,a.y,o.y),Xr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},aa=class extends En{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rl=class extends En{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oa=class extends En{constructor(t=new st,e=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new st){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Wr(t,s.x,r.x,a.x),Wr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},al=class extends En{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Wr(t,s.x,r.x,a.x),Wr(t,s.y,r.y,a.y),Wr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},la=class extends En{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(nd(o,l.x,c.x,h.x,f.x),nd(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new st().fromArray(s))}return this}},Lh=Object.freeze({__proto__:null,ArcCurve:nl,CatmullRomCurve3:il,CubicBezierCurve:ra,CubicBezierCurve3:sl,EllipseCurve:cr,LineCurve:aa,LineCurve3:rl,QuadraticBezierCurve:oa,QuadraticBezierCurve3:al,SplineCurve:la}),ol=class extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Lh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ca=class extends ol{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new aa(this.currentPoint.clone(),new st(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new oa(this.currentPoint.clone(),new st(t,e),new st(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ra(this.currentPoint.clone(),new st(t,e),new st(n,s),new st(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new la(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new cr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},hr=class extends ca{constructor(t){super(t),this.uuid=Qi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ca().fromJSON(s))}return this}};function f0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=jd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=x0(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,f=l;for(let u=e;u<s;u+=e){let p=i[u],g=i[u+1];p<o&&(o=p),g<l&&(l=g),p>h&&(h=p),g>f&&(f=g)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return ha(r,a,e,o,l,c,0),a}function jd(i,t,e,n,s){let r;if(s===R0(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=id(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=id(a/n|0,i[a],i[a+1],r);return r&&ur(r,r.next)&&(fa(r),r=r.next),r}function xs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ur(e,e.next)||Ie(e.prev,e,e.next)===0)){if(fa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ha(i,t,e,n,s,r,a){if(!i)return;!a&&r&&b0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?p0(i,n,s,r):d0(i)){t.push(l.i,i.i,c.i),fa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=m0(xs(i),t),ha(i,t,e,n,s,r,2)):a===2&&g0(i,t,e,n,s,r):ha(xs(i),t,e,n,s,r,1);break}}}function d0(i){let t=i.prev,e=i,n=i.next;if(Ie(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),p=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=p&&Vr(s,o,r,l,a,c,g.x,g.y)&&Ie(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function p0(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ie(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,p=Math.min(o,l,c),g=Math.min(h,f,u),_=Math.max(o,l,c),d=Math.max(h,f,u),m=Dh(p,g,t,e,n),M=Dh(_,d,t,e,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=m&&y&&y.z<=M;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=d&&v!==s&&v!==a&&Vr(o,h,l,f,c,u,v.x,v.y)&&Ie(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=p&&y.x<=_&&y.y>=g&&y.y<=d&&y!==s&&y!==a&&Vr(o,h,l,f,c,u,y.x,y.y)&&Ie(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=m;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=d&&v!==s&&v!==a&&Vr(o,h,l,f,c,u,v.x,v.y)&&Ie(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=M;){if(y.x>=p&&y.x<=_&&y.y>=g&&y.y<=d&&y!==s&&y!==a&&Vr(o,h,l,f,c,u,y.x,y.y)&&Ie(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function m0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ur(n,s)&&tp(n,e,e.next,s)&&ua(n,s)&&ua(s,n)&&(t.push(n.i,e.i,s.i),fa(e),fa(e.next),e=i=s),e=e.next}while(e!==i);return xs(e)}function g0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&E0(a,o)){let l=ep(a,o);a=xs(a,a.next),l=xs(l,l.next),ha(a,t,e,n,s,r,0),ha(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function x0(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=jd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(w0(c))}s.sort(_0);for(let r=0;r<s.length;r++)e=v0(s[r],e);return e}function _0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function v0(i,t){let e=y0(i,t);if(!e)return t;let n=ep(e,i);return xs(n,n.next),xs(e,e.next)}function y0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(ur(i,e))return e;do{if(ur(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Qd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);ua(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&M0(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function M0(i,t){return Ie(i.prev,i,t.prev)<0&&Ie(t.next,i,i.next)<0}function b0(i,t,e,n){let s=i;do s.z===0&&(s.z=Dh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,S0(s)}function S0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Dh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function w0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Qd(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Vr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Qd(i,t,e,n,s,r,a,o)}function E0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!T0(i,t)&&(ua(i,t)&&ua(t,i)&&A0(i,t)&&(Ie(i.prev,i,t.prev)||Ie(i,t.prev,t))||ur(i,t)&&Ie(i.prev,i,i.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ur(i,t){return i.x===t.x&&i.y===t.y}function tp(i,t,e,n){let s=Po(Ie(i,t,e)),r=Po(Ie(i,t,n)),a=Po(Ie(e,n,i)),o=Po(Ie(e,n,t));return!!(s!==r&&a!==o||s===0&&Io(i,e,t)||r===0&&Io(i,n,t)||a===0&&Io(e,i,n)||o===0&&Io(e,t,n))}function Io(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Po(i){return i>0?1:i<0?-1:0}function T0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&tp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ua(i,t){return Ie(i.prev,i,i.next)<0?Ie(i,t,i.next)>=0&&Ie(i,i.prev,t)>=0:Ie(i,t,i.prev)<0||Ie(i,i.next,t)<0}function A0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ep(i,t){let e=Nh(i.i,i.x,i.y),n=Nh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function id(i,t,e,n){let s=Nh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function fa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function R0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Uh=class{static triangulate(t,e,n=2){return f0(t,e,n)}},ds=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];sd(t),rd(n,t);let a=t.length;e.forEach(sd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,rd(n,e[l]);let o=Uh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function sd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function rd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var da=class i extends he{constructor(t=new hr([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Bt(s,3)),this.setAttribute("uv",new Bt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,d=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:C0,v,y=!1,w,S,x,b;if(m){v=m.getSpacedPoints(h),y=!0,u=!1;let Q=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,Q),S=new F,x=new F,b=new F}u||(d=0,p=0,g=0,_=0);let A=o.extractPoints(c),E=A.shape,C=A.holes;!ds.isClockWise(E)&&(E=E.reverse());for(let Q=0,ct=C.length;Q<ct;Q++){let at=C[Q];ds.isClockWise(at)&&(C[Q]=at.reverse())}function L(Q){let at=10000000000000001e-36,wt=Q[0];for(let pt=1;pt<=Q.length;pt++){let $t=pt%Q.length,Lt=Q[$t],te=Lt.x-wt.x,se=Lt.y-wt.y,de=te*te+se*se,z=Math.max(Math.abs(Lt.x),Math.abs(Lt.y),Math.abs(wt.x),Math.abs(wt.y)),ze=at*z*z;if(de<=ze){Q.splice($t,1),pt--;continue}wt=Lt}}L(E),C.forEach(L);let B=C.length,H=E;for(let Q=0;Q<B;Q++){let ct=C[Q];E=E.concat(ct)}function N(Q,ct,at){return ct||Ht("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ct,at)}let P=E.length;function k(Q,ct,at){let wt,pt,$t,Lt=Q.x-ct.x,te=Q.y-ct.y,se=at.x-Q.x,de=at.y-Q.y,z=Lt*Lt+te*te,ze=Lt*de-te*se;if(Math.abs(ze)>Number.EPSILON){let ee=Math.sqrt(z),ge=Math.sqrt(se*se+de*de),ot=ct.x-te/ee,Ne=ct.y+Lt/ee,kt=at.x-de/ge,Xt=at.y+se/ge,I=((kt-ot)*de-(Xt-Ne)*se)/(Lt*de-te*se);wt=ot+Lt*I-Q.x,pt=Ne+te*I-Q.y;let T=wt*wt+pt*pt;if(T<=2)return new st(wt,pt);$t=Math.sqrt(T/2)}else{let ee=!1;Lt>Number.EPSILON?se>Number.EPSILON&&(ee=!0):Lt<-Number.EPSILON?se<-Number.EPSILON&&(ee=!0):Math.sign(te)===Math.sign(de)&&(ee=!0),ee?(wt=-te,pt=Lt,$t=Math.sqrt(z)):(wt=Lt,pt=te,$t=Math.sqrt(z/2))}return new st(wt/$t,pt/$t)}let G=[];for(let Q=0,ct=H.length,at=ct-1,wt=Q+1;Q<ct;Q++,at++,wt++)at===ct&&(at=0),wt===ct&&(wt=0),G[Q]=k(H[Q],H[at],H[wt]);let q=[],tt,gt=G.concat();for(let Q=0,ct=B;Q<ct;Q++){let at=C[Q];tt=[];for(let wt=0,pt=at.length,$t=pt-1,Lt=wt+1;wt<pt;wt++,$t++,Lt++)$t===pt&&($t=0),Lt===pt&&(Lt=0),tt[wt]=k(at[wt],at[$t],at[Lt]);q.push(tt),gt=gt.concat(tt)}let St;if(d===0)St=ds.triangulateShape(H,C);else{let Q=[],ct=[];for(let at=0;at<d;at++){let wt=at/d,pt=p*Math.cos(wt*Math.PI/2),$t=g*Math.sin(wt*Math.PI/2)+_;for(let Lt=0,te=H.length;Lt<te;Lt++){let se=N(H[Lt],G[Lt],$t);Ut(se.x,se.y,-pt),wt===0&&Q.push(se)}for(let Lt=0,te=B;Lt<te;Lt++){let se=C[Lt];tt=q[Lt];let de=[];for(let z=0,ze=se.length;z<ze;z++){let ee=N(se[z],tt[z],$t);Ut(ee.x,ee.y,-pt),wt===0&&de.push(ee)}wt===0&&ct.push(de)}}St=ds.triangulateShape(Q,ct)}let Y=St.length,xt=g+_;for(let Q=0;Q<P;Q++){let ct=u?N(E[Q],gt[Q],xt):E[Q];y?(x.copy(w.normals[0]).multiplyScalar(ct.x),S.copy(w.binormals[0]).multiplyScalar(ct.y),b.copy(v[0]).add(x).add(S),Ut(b.x,b.y,b.z)):Ut(ct.x,ct.y,0)}for(let Q=1;Q<=h;Q++)for(let ct=0;ct<P;ct++){let at=u?N(E[ct],gt[ct],xt):E[ct];y?(x.copy(w.normals[Q]).multiplyScalar(at.x),S.copy(w.binormals[Q]).multiplyScalar(at.y),b.copy(v[Q]).add(x).add(S),Ut(b.x,b.y,b.z)):Ut(at.x,at.y,f/h*Q)}for(let Q=d-1;Q>=0;Q--){let ct=Q/d,at=p*Math.cos(ct*Math.PI/2),wt=g*Math.sin(ct*Math.PI/2)+_;for(let pt=0,$t=H.length;pt<$t;pt++){let Lt=N(H[pt],G[pt],wt);Ut(Lt.x,Lt.y,f+at)}for(let pt=0,$t=C.length;pt<$t;pt++){let Lt=C[pt];tt=q[pt];for(let te=0,se=Lt.length;te<se;te++){let de=N(Lt[te],tt[te],wt);y?Ut(de.x,de.y+v[h-1].y,v[h-1].x+at):Ut(de.x,de.y,f+at)}}}Et(),Nt();function Et(){let Q=s.length/3;if(u){let ct=0,at=P*ct;for(let wt=0;wt<Y;wt++){let pt=St[wt];Te(pt[2]+at,pt[1]+at,pt[0]+at)}ct=h+d*2,at=P*ct;for(let wt=0;wt<Y;wt++){let pt=St[wt];Te(pt[0]+at,pt[1]+at,pt[2]+at)}}else{for(let ct=0;ct<Y;ct++){let at=St[ct];Te(at[2],at[1],at[0])}for(let ct=0;ct<Y;ct++){let at=St[ct];Te(at[0]+P*h,at[1]+P*h,at[2]+P*h)}}n.addGroup(Q,s.length/3-Q,0)}function Nt(){let Q=s.length/3,ct=0;_t(H,ct),ct+=H.length;for(let at=0,wt=C.length;at<wt;at++){let pt=C[at];_t(pt,ct),ct+=pt.length}n.addGroup(Q,s.length/3-Q,1)}function _t(Q,ct){let at=Q.length;for(;--at>=0;){let wt=at,pt=at-1;pt<0&&(pt=Q.length-1);for(let $t=0,Lt=h+d*2;$t<Lt;$t++){let te=P*$t,se=P*($t+1),de=ct+wt+te,z=ct+pt+te,ze=ct+pt+se,ee=ct+wt+se;zt(de,z,ze,ee)}}}function Ut(Q,ct,at){l.push(Q),l.push(ct),l.push(at)}function Te(Q,ct,at){Kt(Q),Kt(ct),Kt(at);let wt=s.length/3,pt=M.generateTopUV(n,s,wt-3,wt-2,wt-1);le(pt[0]),le(pt[1]),le(pt[2])}function zt(Q,ct,at,wt){Kt(Q),Kt(ct),Kt(wt),Kt(ct),Kt(at),Kt(wt);let pt=s.length/3,$t=M.generateSideWallUV(n,s,pt-6,pt-3,pt-2,pt-1);le($t[0]),le($t[1]),le($t[3]),le($t[1]),le($t[2]),le($t[3])}function Kt(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function le(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return I0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Lh[s.type]().fromJSON(s)),new i(n,t.options)}},C0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new st(r,a),new st(o,l),new st(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],p=t[s*3+1],g=t[s*3+2],_=t[r*3],d=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new st(a,1-l),new st(c,1-f),new st(u,1-g),new st(_,1-m)]:[new st(o,1-l),new st(h,1-f),new st(p,1-g),new st(d,1-m)]}};function I0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var qi=class i extends el{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},_s=class i extends he{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=jt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new F,u=new st,p=new F,g=new F,_=new F,d=0,m=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:d=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,p.x=m*1,p.y=-d,p.z=m*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:d=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,p.x=m*1,p.y=-d,p.z=m*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(g)}for(let M=0;M<=e;M++){let v=n+M*h*s,y=Math.sin(v),w=Math.cos(v);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*y,f.y=t[S].y,f.z=t[S].x*w,a.push(f.x,f.y,f.z),u.x=M/e,u.y=S/(t.length-1),o.push(u.x,u.y);let x=l[3*S+0]*y,b=l[3*S+1],A=l[3*S+0]*w;c.push(x,b,A)}}for(let M=0;M<e;M++)for(let v=0;v<t.length-1;v++){let y=v+M*t.length,w=y,S=y+t.length,x=y+t.length+1,b=y+1;r.push(w,S,b),r.push(x,b,S)}this.setIndex(r),this.setAttribute("position",new Bt(a,3)),this.setAttribute("uv",new Bt(o,2)),this.setAttribute("normal",new Bt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var je=class i extends he{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,p=[],g=[],_=[],d=[];for(let m=0;m<h;m++){let M=m*u-a;for(let v=0;v<c;v++){let y=v*f-r;g.push(y,-M,0),_.push(0,0,1),d.push(v/o),d.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let v=M+c*m,y=M+c*(m+1),w=M+1+c*(m+1),S=M+1+c*m;p.push(v,y,S),p.push(y,w,S)}this.setIndex(p),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(_,3)),this.setAttribute("uv",new Bt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var xn=class i extends he{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new F,u=new F,p=[],g=[],_=[],d=[];for(let m=0;m<=n;m++){let M=[],v=m/n,y=a+v*o,w=t*Math.cos(y),S=Math.sqrt(t*t-w*w),x=0;m===0&&a===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let A=b/e,E=s+A*r;f.x=-S*Math.cos(E),f.y=w,f.z=S*Math.sin(E),g.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),d.push(A+x,1-v),M.push(c++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){let v=h[m][M+1],y=h[m][M],w=h[m+1][M],S=h[m+1][M+1];(m!==0||a>0)&&p.push(v,y,S),(m!==n-1||l<Math.PI)&&p.push(y,w,S)}this.setIndex(p),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(_,3)),this.setAttribute("uv",new Bt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Yn=class i extends he{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new F,p=new F,g=new F;for(let _=0;_<=n;_++){let d=a+_/n*o;for(let m=0;m<=s;m++){let M=m/s*r;p.x=(t+e*Math.cos(d))*Math.cos(M),p.y=(t+e*Math.cos(d))*Math.sin(M),p.z=e*Math.sin(d),c.push(p.x,p.y,p.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),g.subVectors(p,u).normalize(),h.push(g.x,g.y,g.z),f.push(m/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let d=1;d<=s;d++){let m=(s+1)*_+d-1,M=(s+1)*(_-1)+d-1,v=(s+1)*(_-1)+d,y=(s+1)*_+d;l.push(m,M,y),l.push(M,v,y)}this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ss(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ad(s))s.isRenderTargetTexture?(Gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ad(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function on(i){let t={};for(let e=0;e<i.length;e++){let n=Ss(i[e]);for(let s in n)t[s]=n[s]}return t}function ad(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function P0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function uu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var np={clone:Ss,merge:on},L0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,D0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends Pn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=L0,this.fragmentShader=D0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ss(t.uniforms),this.uniformsGroups=P0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ft().setHex(s.value);break;case"v2":this.uniforms[n].value=new st().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new oe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ll=class extends _n{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var pn=class extends Pn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pa,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=El,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},cl=class extends Pn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},hl=class extends Pn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Tn=class extends Pn{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Ft(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pa,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ys(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Lo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var $i=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ul=class extends $i{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rh,endingEnd:Rh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ch:r=t,o=2*e-n;break;case Ih:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ch:a=t,l=2*n-e;break;case Ih:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),_=g*g,d=_*g,m=-u*d+2*u*_-u*g,M=(1+u)*d+(-1.5-2*u)*_+(-.5+u)*g+1,v=(-1-p)*d+(1.5+p)*_+.5*g,y=p*d-p*_;for(let w=0;w!==o;++w)r[w]=m*a[h+w]+M*a[c+w]+v*a[l+w]+y*a[f+w];return r}},fl=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},dl=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},pl=class extends $i{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-e)/(s-e),_=1-g;for(let d=0;d!==o;++d)r[d]=a[c+d]*_+a[l+d]*g;return r}let u=o*2,p=t-1;for(let g=0;g!==o;++g){let _=a[c+g],d=a[l+g],m=p*u+g*2,M=f[m],v=f[m+1],y=t*u+g*2,w=h[y],S=h[y+1],x=U0(n,e,M,w,s);r[g]=ip(x,_,v,S,d)}return r}};function ip(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function N0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function U0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=ip(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=N0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var An=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ys(e,this.TimeBufferType),this.values=Ys(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ys(t.times,Array),values:Ys(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Lo(t.settings)&&(n.settings={inTangents:Ys(t.settings.inTangents,Array),outTangents:Ys(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new pl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case qr:e=this.InterpolantFactoryMethodDiscrete;break;case qo:e=this.InterpolantFactoryMethodLinear;break;case Fo:e=this.InterpolantFactoryMethodSmooth;break;case Ah:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Gt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qr;case this.InterpolantFactoryMethodLinear:return qo;case this.InterpolantFactoryMethodSmooth:return Fo;case this.InterpolantFactoryMethodBezier:return Ah}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Lo(this.settings)&&(od(this.settings.inTangents,t),od(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Lo(this.settings)&&(ld(this.settings.inTangents,t),ld(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ht("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ht("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Om(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ht("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Fo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,p=f+n;for(let g=0;g!==n;++g){let _=e[f+g];if(_!==e[u+g]||_!==e[p+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Lo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function od(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ld(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=qo;var Yi=class extends An{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=qr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var ml=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};ml.prototype.ValueTypeName="color";var gl=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};gl.prototype.ValueTypeName="number";var xl=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Sn.slerpFlat(r,0,a,c-o,a,c,l);return r}},pa=class extends An{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new xl(this.times,this.values,this.getValueSize(),t)}};pa.prototype.ValueTypeName="quaternion";pa.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends An{constructor(t,e,n){super(t,e,n)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=qr;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};_l.prototype.ValueTypeName="vector";var vl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},sp=new vl,yl=class{constructor(t){this.manager=t!==void 0?t:sp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};yl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ma=class extends Fe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ga=class extends ma{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Th=new oe,cd=new F,hd=new F,Ml=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xi,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;cd.setFromMatrixPosition(t.matrixWorld),e.position.copy(cd),hd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Th.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Th,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Qs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Th)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Do=new F,No=new Sn,si=new F,xa=class extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Do,No,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Do,No,si.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Do,No,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Do,No,si.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Wi=new F,ud=new st,fd=new st,Ke=class extends xa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$o*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(jc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $o*2*Math.atan(Math.tan(jc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z)}getViewSize(t,e){return this.getViewBounds(t,ud,fd),e.subVectors(fd,ud)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(jc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var _a=class extends xa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fh=class extends Ml{constructor(){super(new _a(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},va=class extends ma{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new Fh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ya=class extends he{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Zs=-90,Js=1,fr=class extends Fe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ke(Zs,Js,t,e);s.layers=this.layers,this.add(s);let r=new Ke(Zs,Js,t,e);r.layers=this.layers,this.add(r);let a=new Ke(Zs,Js,t,e);a.layers=this.layers,this.add(a);let o=new Ke(Zs,Js,t,e);o.layers=this.layers,this.add(o);let l=new Ke(Zs,Js,t,e);l.layers=this.layers,this.add(l);let c=new Ke(Zs,Js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},bl=class extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var fu="\\[\\]\\.:\\/",F0=new RegExp("["+fu+"]","g"),du="[^"+fu+"]",O0="[^"+fu.replace("\\.","")+"]",B0=/((?:WC+[\/:])*)/.source.replace("WC",du),z0=/(WCOD+)?/.source.replace("WCOD",O0),k0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",du),H0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",du),G0=new RegExp("^"+B0+z0+k0+H0+"$"),V0=["material","materials","bones","map"],Uo=["__proto__","constructor","prototype"],Oh=class{constructor(t,e,n){let s=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Re=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(F0,"")}static parseTrackName(t){let e=G0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);V0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Uo.includes(n)||Uo.includes(e.objectIndex)||Uo.includes(s)||Uo.includes(r)){Ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=Oh;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dy=new Float32Array(1);var vu=class vu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};vu.prototype.isMatrix2=!0;var Bh=vu;function pu(i,t,e,n){let s=W0(n);switch(e){case iu:return i*t;case Il:return i*t/s.components*s.byteLength;case Pl:return i*t/s.components*s.byteLength;case ji:return i*t*2/s.components*s.byteLength;case Ll:return i*t*2/s.components*s.byteLength;case su:return i*t*3/s.components*s.byteLength;case Kn:return i*t*4/s.components*s.byteLength;case Dl:return i*t*4/s.components*s.byteLength;case Ea:case Ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Aa:case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ul:case Ol:return Math.max(i,16)*Math.max(t,8)/4;case Nl:case Fl:return Math.max(i,8)*Math.max(t,8)/2;case Bl:case zl:case Hl:case Gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case kl:case Ca:case Vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ql:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case $l:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case jl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case tc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ec:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case nc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ic:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case sc:case rc:case ac:return Math.ceil(i/4)*Math.ceil(t/4)*16;case oc:case lc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ia:case cc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function W0(i){switch(i){case vn:case Qh:return{byteLength:1,components:1};case mr:case tu:case Jn:return{byteLength:2,components:1};case Rl:case Cl:return{byteLength:2,components:4};case Zn:case Al:case mn:return{byteLength:4,components:1};case eu:case nu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Tp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function J0(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,f),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let p=0;for(let g=1;g<u.length;g++){let _=u[p],d=u[g];d.start<=_.start+_.count+1?_.count=Math.max(_.count,d.start+d.count-_.start):(++p,u[p]=d)}u.length=p+1;for(let g=0,_=u.length;g<_;g++){let d=u[g];i.bufferSubData(h,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var K0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,j0=`#ifdef USE_ALPHAHASH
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
#endif`,Q0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ng=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ig=`#ifdef USE_AOMAP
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
#endif`,sg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rg=`#ifdef USE_BATCHING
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
#endif`,ag=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,og=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hg=`#ifdef USE_IRIDESCENCE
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
#endif`,ug=`#ifdef USE_BUMPMAP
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
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,yg=`#define PI 3.141592653589793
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
} // validated`,Mg=`vec3 transformedNormal = objectNormal;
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
#endif`,bg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Eg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ag=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Cg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Dg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ng=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Og=`#ifdef USE_GRADIENTMAP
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
}`,Bg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Gg=`#ifdef USE_ANISOTROPY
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
#endif`,Vg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$g=`PhysicalMaterial material;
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
#endif`,Yg=`uniform sampler2D dfgLUT;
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
}`,Zg=`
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
#endif`,Jg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ex=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ix=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ax=`#if defined( USE_POINTS_UV )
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
#endif`,ox=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hx=`#if defined( USE_MORPHCOLORS )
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
#endif`,ux=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fx=`#ifdef USE_MORPHTARGETS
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
#endif`,dx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,px=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_x=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vx=`#ifdef USE_NORMALMAP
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
#endif`,yx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ex=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ax=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ix=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Px=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ux=`float getShadowMask() {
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
}`,Fx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ox=`#ifdef USE_SKINNING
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
#endif`,Bx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zx=`#ifdef USE_SKINNING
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
#endif`,kx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wx=`#ifdef USE_TRANSMISSION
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
#endif`,Xx=`#ifdef USE_TRANSMISSION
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
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kx=`uniform sampler2D t2D;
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
}`,jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qx=`uniform float backgroundBlurriness;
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
}`,t_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n_=`#include <common>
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
}`,i_=`#if DEPTH_PACKING == 3200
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
}`,s_=`#define DISTANCE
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
}`,r_=`#define DISTANCE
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
}`,a_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,o_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l_=`uniform float scale;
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
}`,c_=`uniform vec3 diffuse;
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
}`,h_=`#include <common>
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
}`,u_=`uniform vec3 diffuse;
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
}`,f_=`#define LAMBERT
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
}`,d_=`#define LAMBERT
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
}`,p_=`#define MATCAP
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
}`,m_=`#define MATCAP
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
}`,g_=`#define NORMAL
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
}`,x_=`#define NORMAL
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
}`,__=`#define PHONG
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
}`,v_=`#define PHONG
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
}`,y_=`#define STANDARD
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
}`,M_=`#define STANDARD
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
}`,b_=`#define TOON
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
}`,S_=`#define TOON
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
}`,w_=`uniform float size;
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
}`,E_=`uniform vec3 diffuse;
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
}`,T_=`#include <common>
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
}`,A_=`uniform vec3 color;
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
}`,R_=`uniform float rotation;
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
}`,C_=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:K0,alphahash_pars_fragment:j0,alphamap_fragment:Q0,alphamap_pars_fragment:tg,alphatest_fragment:eg,alphatest_pars_fragment:ng,aomap_fragment:ig,aomap_pars_fragment:sg,batching_pars_vertex:rg,batching_vertex:ag,begin_vertex:og,beginnormal_vertex:lg,bsdfs:cg,iridescence_fragment:hg,bumpmap_pars_fragment:ug,clipping_planes_fragment:fg,clipping_planes_pars_fragment:dg,clipping_planes_pars_vertex:pg,clipping_planes_vertex:mg,color_fragment:gg,color_pars_fragment:xg,color_pars_vertex:_g,color_vertex:vg,common:yg,defaultnormal_vertex:Mg,displacementmap_pars_vertex:bg,displacementmap_vertex:Sg,emissivemap_fragment:wg,emissivemap_pars_fragment:Eg,colorspace_fragment:Tg,colorspace_pars_fragment:Ag,envmap_fragment:Rg,envmap_common_pars_fragment:Cg,envmap_pars_fragment:Ig,envmap_pars_vertex:Pg,envmap_physical_pars_fragment:Gg,envmap_vertex:Lg,fog_vertex:Dg,fog_pars_vertex:Ng,fog_fragment:Ug,fog_pars_fragment:Fg,gradientmap_pars_fragment:Og,lightmap_pars_fragment:Bg,lights_lambert_fragment:zg,lights_lambert_pars_fragment:kg,lights_pars_begin:Hg,lights_toon_fragment:Vg,lights_toon_pars_fragment:Wg,lights_phong_fragment:Xg,lights_phong_pars_fragment:qg,lights_physical_fragment:$g,lights_physical_pars_fragment:Yg,lights_fragment_begin:Zg,lights_fragment_maps:Jg,lights_fragment_end:Kg,lightprobes_pars_fragment:jg,logdepthbuf_fragment:Qg,logdepthbuf_pars_fragment:tx,logdepthbuf_pars_vertex:ex,logdepthbuf_vertex:nx,map_fragment:ix,map_pars_fragment:sx,map_particle_fragment:rx,map_particle_pars_fragment:ax,metalnessmap_fragment:ox,metalnessmap_pars_fragment:lx,morphinstance_vertex:cx,morphcolor_vertex:hx,morphnormal_vertex:ux,morphtarget_pars_vertex:fx,morphtarget_vertex:dx,normal_fragment_begin:px,normal_fragment_maps:mx,normal_pars_fragment:gx,normal_pars_vertex:xx,normal_vertex:_x,normalmap_pars_fragment:vx,clearcoat_normal_fragment_begin:yx,clearcoat_normal_fragment_maps:Mx,clearcoat_pars_fragment:bx,iridescence_pars_fragment:Sx,opaque_fragment:wx,packing:Ex,premultiplied_alpha_fragment:Tx,project_vertex:Ax,dithering_fragment:Rx,dithering_pars_fragment:Cx,roughnessmap_fragment:Ix,roughnessmap_pars_fragment:Px,shadowmap_pars_fragment:Lx,shadowmap_pars_vertex:Dx,shadowmap_vertex:Nx,shadowmask_pars_fragment:Ux,skinbase_vertex:Fx,skinning_pars_vertex:Ox,skinning_vertex:Bx,skinnormal_vertex:zx,specularmap_fragment:kx,specularmap_pars_fragment:Hx,tonemapping_fragment:Gx,tonemapping_pars_fragment:Vx,transmission_fragment:Wx,transmission_pars_fragment:Xx,uv_pars_fragment:qx,uv_pars_vertex:$x,uv_vertex:Yx,worldpos_vertex:Zx,background_vert:Jx,background_frag:Kx,backgroundCube_vert:jx,backgroundCube_frag:Qx,cube_vert:t_,cube_frag:e_,depth_vert:n_,depth_frag:i_,distance_vert:s_,distance_frag:r_,equirect_vert:a_,equirect_frag:o_,linedashed_vert:l_,linedashed_frag:c_,meshbasic_vert:h_,meshbasic_frag:u_,meshlambert_vert:f_,meshlambert_frag:d_,meshmatcap_vert:p_,meshmatcap_frag:m_,meshnormal_vert:g_,meshnormal_frag:x_,meshphong_vert:__,meshphong_frag:v_,meshphysical_vert:y_,meshphysical_frag:M_,meshtoon_vert:b_,meshtoon_frag:S_,points_vert:w_,points_frag:E_,shadow_vert:T_,shadow_frag:A_,sprite_vert:R_,sprite_frag:C_},Ua=class extends wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new na(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new an(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qe,blending:vs});r.uniforms.tEquirect.value=e;let a=new Ot(s,r),o=e.minFilter;return e.minFilter===Ms&&(e.minFilter=fn),new fr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},pc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new fr(1,10,null),this._boxMesh=new Ot(new an(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Li||t.mapping===Ki?(this._cubemapMaterial===null&&(this._cubemapMaterial=ap(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ap(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function mc(i,t,e){return new Ua(i,{minFilter:Ms,generateMipmaps:t,type:Jn,colorSpace:$r,depthBuffer:e})}function _r(i,t,e){return new _n({name:i,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:Qe,blending:vs,depthTest:!1,depthWrite:!1})}function rp(i){return _r(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ap(i){return _r(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var I_=256,op=256,P_=512,bu=class{constructor(t){this._cubeMapGenerator=new pc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(hc(6/r),16),I_),o=Math.min(2*a,op),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=mc(a,!1,!1),n.texture.minFilter=fn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=L_());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Li||t.mapping===Ki?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(hc(s),op),P_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=mc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function L_(){return _r("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Mt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},gi={basic:{uniforms:on([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:on([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:on([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:on([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:on([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:on([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:on([Mt.points,Mt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:on([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:on([Mt.common,Mt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:on([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:on([Mt.sprite,Mt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:on([Mt.common,Mt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:on([Mt.lights,Mt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};gi.physical={uniforms:on([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var fc={r:0,b:0,g:0},D_=new oe,Ap=new qt;Ap.set(-1,0,0,0,1,0,0,0,1);function N_(i,t,e,n,s,r){let a=new Ft(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,p=new WeakMap,g=null;function _(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let x=S.mapping;(x===Li||x===Ki||x===Sa||x===wa)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=d(w):S=t.get(S)}return S}function d(w){let S=w.background,x=p.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(w,x));let b=w.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==b){let A=S.image;if(!(A&&(S.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;g===null&&(g=new bu(i)),x.renderTarget=g.fromTexture(S,b,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function m(w){let S=!1,x=_(w);x===null?v(a,o):x&&x.isColor&&(v(x,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(w,S){let x=_(S);x&&x.isCubeTexture?(c===void 0&&(c=new Ot(new an(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:Ss(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(D_.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ap),c.material.toneMapped=ae.getTransfer(x.colorSpace)!==me,(h!==x||f!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ot(new je(2,2),new _n({name:"BackgroundMaterial",uniforms:Ss(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ae.getTransfer(x.colorSpace)!==me,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function v(w,S){w.getRGB(fc,uu(i)),e.buffers.color.setClear(fc.r,fc.g,fc.b,S,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),o=S,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,v(a,o)},render:m,addToRenderList:M,dispose:y}}function U_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(C,D,L,B,H){let N=!1,P=f(C,B,L,D);r!==P&&(r=P,c(r.object)),N=p(C,B,L,H),N&&g(C,B,L,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,y(C,D,L,B),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function f(C,D,L,B){let H=B.wireframe===!0,N=n[D.id];N===void 0&&(N={},n[D.id]=N);let P=C.isInstancedMesh===!0?C.id:0,k=N[P];k===void 0&&(k={},N[P]=k);let G=k[L.id];G===void 0&&(G={},k[L.id]=G);let q=G[H];return q===void 0&&(q=u(l()),G[H]=q),q}function u(C){let D=[],L=[],B=[];for(let H=0;H<e;H++)D[H]=0,L[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:L,attributeDivisors:B,object:C,attributes:{},index:null}}function p(C,D,L,B){let H=r.attributes,N=D.attributes,P=0,k=L.getAttributes();for(let G in k)if(k[G].location>=0){let tt=H[G],gt=N[G];if(gt===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(gt=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(gt=C.instanceColor)),tt===void 0||tt.attribute!==gt||gt&&tt.data!==gt.data)return!0;P++}return r.attributesNum!==P||r.index!==B}function g(C,D,L,B){let H={},N=D.attributes,P=0,k=L.getAttributes();for(let G in k)if(k[G].location>=0){let tt=N[G];tt===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(tt=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(tt=C.instanceColor));let gt={};gt.attribute=tt,tt&&tt.data&&(gt.data=tt.data),H[G]=gt,P++}r.attributes=H,r.attributesNum=P,r.index=B}function _(){let C=r.newAttributes;for(let D=0,L=C.length;D<L;D++)C[D]=0}function d(C){m(C,0)}function m(C,D){let L=r.newAttributes,B=r.enabledAttributes,H=r.attributeDivisors;L[C]=1,B[C]===0&&(i.enableVertexAttribArray(C),B[C]=1),H[C]!==D&&(i.vertexAttribDivisor(C,D),H[C]=D)}function M(){let C=r.newAttributes,D=r.enabledAttributes;for(let L=0,B=D.length;L<B;L++)D[L]!==C[L]&&(i.disableVertexAttribArray(L),D[L]=0)}function v(C,D,L,B,H,N,P){P===!0?i.vertexAttribIPointer(C,D,L,H,N):i.vertexAttribPointer(C,D,L,B,H,N)}function y(C,D,L,B){_();let H=B.attributes,N=L.getAttributes(),P=D.defaultAttributeValues;for(let k in N){let G=N[k];if(G.location>=0){let q=H[k];if(q===void 0&&(k==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),k==="instanceColor"&&C.instanceColor&&(q=C.instanceColor)),q!==void 0){let tt=q.normalized,gt=q.itemSize,St=t.get(q);if(St===void 0)continue;let Y=St.buffer,xt=St.type,Et=St.bytesPerElement,Nt=xt===i.INT||xt===i.UNSIGNED_INT||q.gpuType===Al;if(q.isInterleavedBufferAttribute){let _t=q.data,Ut=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,Te=q.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let zt=0;zt<G.locationSize;zt++)m(G.location+zt,_t.meshPerAttribute);C.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let zt=0;zt<G.locationSize;zt++)d(G.location+zt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let zt=0;zt<G.locationSize;zt++)v(G.location+zt,gt/G.locationSize,xt,tt,Ut*Et,(Te+gt/G.locationSize*zt)*Et,Nt)}else{if(q.isInstancedBufferAttribute){for(let _t=0;_t<G.locationSize;_t++)m(G.location+_t,q.meshPerAttribute);C.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let _t=0;_t<G.locationSize;_t++)d(G.location+_t);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let _t=0;_t<G.locationSize;_t++)v(G.location+_t,gt/G.locationSize,xt,tt,gt*Et,gt/G.locationSize*_t*Et,Nt)}}else if(P!==void 0){let tt=P[k];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(G.location,tt);break;case 3:i.vertexAttrib3fv(G.location,tt);break;case 4:i.vertexAttrib4fv(G.location,tt);break;default:i.vertexAttrib1fv(G.location,tt)}}}}M()}function w(){A();for(let C in n){let D=n[C];for(let L in D){let B=D[L];for(let H in B){let N=B[H];for(let P in N)h(N[P].object),delete N[P];delete B[H]}}delete n[C]}}function S(C){if(n[C.id]===void 0)return;let D=n[C.id];for(let L in D){let B=D[L];for(let H in B){let N=B[H];for(let P in N)h(N[P].object),delete N[P];delete B[H]}}delete n[C.id]}function x(C){for(let D in n){let L=n[D];for(let B in L){let H=L[B];if(H[C.id]===void 0)continue;let N=H[C.id];for(let P in N)h(N[P].object),delete N[P];delete H[C.id]}}}function b(C){for(let D in n){let L=n[D],B=C.isInstancedMesh===!0?C.id:0,H=L[B];if(H!==void 0){for(let N in H){let P=H[N];for(let k in P)h(P[k].object),delete P[k];delete H[N]}delete L[B],Object.keys(L).length===0&&delete n[D]}}}function A(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:d,disableUnusedAttributes:M}}function F_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function O_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Kn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===Jn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==vn&&x!==mn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Gt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:y,maxSamples:w,samples:S}}function B_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Gn,o=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let g=f.clippingPlanes,_=f.clipIntersection,d=f.clipShadows,m=i.get(f);if(!s||g===null||g.length===0||r&&!d)r?h(null):c();else{let M=r?0:n,v=M*4,y=m.clippingState||null;l.value=y,y=h(g,u,v,p);for(let w=0;w!==v;++w)y[w]=e[w];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,g){let _=f!==null?f.length:0,d=null;if(_!==0){if(d=l.value,g!==!0||d===null){let m=p+_*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(d===null||d.length<m)&&(d=new Float32Array(m));for(let v=0,y=p;v!==_;++v,y+=4)a.copy(f[v]).applyMatrix4(M,o),a.normal.toArray(d,y),d[y+3]=a.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,d}}var lp=256,z_=3,k_=20,Rp=256,Cp=16,H_=3,G_=new F,V_=new Ft,gc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new pc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=G_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(V_));let d=new fr(n,s,h);return d.position.copy(o),d.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(lp,hc(t))}_fromTexture(t,e){t.mapping===Li||t.mapping===Ki?this._setSize(t.image.length===0?lp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=mc(t,!1,!1),n=Math.log2(t)-z_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=mc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=W_(),this._integrationMaterial=X_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Cp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-H_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Rp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=q_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function W_(){return _r("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rp}u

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
	`)}function X_(){return _r("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cp}},`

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
	`)}function q_(){return _r("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${k_}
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
	`)}function $_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Sa||p===wa)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new Ua(g.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===Sa||p===wa,_=p===Li||p===Ki;if(g||_){let d=e.get(u),m=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new gc(i)),d=g?n.fromEquirectangular(u,d):n.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),d.texture;if(d!==void 0)return d.texture;{let M=u.image;return g&&M&&M.height>0||_&&M&&l(M)?(n===null&&(n=new gc(i)),d=g?n.fromEquirectangular(u):n.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),u.addEventListener("dispose",h),d.texture):null}}}return u}function o(u,p){return p===Sa?u.mapping=Li:p===wa&&(u.mapping=Ki),u}function l(u){let p=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&p++;return p===g}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Y_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ai("WebGLRenderer: "+n+" extension not supported."),s}}}function Z_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let d in g.attributes)t.remove(g.attributes[d]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let d in _)t.update(_[d],i.ARRAY_BUFFER)}function f(g){let _=g.index,d=g.attributes.position,m=0;if(d===void 0)return;let M=_!==null?_.count:d.count-1,v=d.count>=65535?rr:sr,y=new v(Math.ceil(M/3)*6,1),w=y.array;if(_!==null){let x=_.array;m=_.version;for(let b=0,A=0;b<M;b+=3){let E=x[b+0],C=x[b+1],D=x[b+2];w[A++]=E,w[A++]=C,w[A++]=C,w[A++]=D,w[A++]=D,w[A++]=E}}else{m=d.version;for(let x=0,b=0;x<M;x+=3){let A=x+0,E=x+1,C=x+2;w[b++]=A,w[b++]=E,w[b++]=E,w[b++]=C,w[b++]=C,w[b++]=A}}y.version=m;let S=r.get(g);S&&t.remove(S),r.set(g,y)}function u(g){let _=r.get(g);if(_){let d=g.index;d!==null&&_.version<d.version&&f(g)}else f(g);return r.get(g)}function p(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function J_(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*a,p),e.update(u,n,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let _=0;for(let d=0;d<p;d++)_+=u[d];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function K_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ht("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function j_(i,t,e){let n=new WeakMap,s=new Me;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let A=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let y=o.attributes.position.count*v,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*w*4*f),x=new Kr(S,y,w,f);x.type=mn,x.needsUpdate=!0;let b=v*4;for(let E=0;E<f;E++){let C=d[E],D=m[E],L=M[E],B=y*w*4*E;for(let H=0;H<C.count;H++){let N=H*b;p===!0&&(s.fromBufferAttribute(C,H),S[B+N+0]=s.x,S[B+N+1]=s.y,S[B+N+2]=s.z,S[B+N+3]=0),g===!0&&(s.fromBufferAttribute(D,H),S[B+N+4]=s.x,S[B+N+5]=s.y,S[B+N+6]=s.z,S[B+N+7]=0),_===!0&&(s.fromBufferAttribute(L,H),S[B+N+8]=s.x,S[B+N+9]=s.y,S[B+N+10]=s.z,S[B+N+11]=L.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new st(y,w)},n.set(o,u),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Q_(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var tv={[Wh]:"LINEAR_TONE_MAPPING",[Xh]:"REINHARD_TONE_MAPPING",[qh]:"CINEON_TONE_MAPPING",[$h]:"ACES_FILMIC_TONE_MAPPING",[Zh]:"AGX_TONE_MAPPING",[Jh]:"NEUTRAL_TONE_MAPPING",[Yh]:"CUSTOM_TONE_MAPPING"};function ev(i,t,e,n,s,r){let a=new wn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new he;h.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Bt([0,2,0,0,2,0],2));let f=new ll({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ot(h,f),p=new _a(-1,1,1,-1,0,1),g=null,_=null,d=!1,m,M=null,v=[],y=!1,w=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),l!==null&&l.setSize(S,x);for(let b=0;b<v.length;b++){let A=v[b];A.setSize&&A.setSize(S,x)}},this.setEffects=function(S){v=S,y=v.length>0&&v[0].isRenderPass===!0;let x=a.width,b=a.height;v.length>0&&o===null&&(o=new wn(x,b,{type:Jn,depthBuffer:!1,stencilBuffer:!1}),l=new wn(x,b,{type:Jn,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&v.some(E=>E.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&c===null&&(c=new Ii(x,b),r===!0&&(c.format=pi,c.type=bs)),a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let E=0;E<v.length;E++){let C=v[E];C.setSize&&C.setSize(x,b),A&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(S,x){if(d||S.toneMapping===di&&v.length===0)return!1;if(M=x,x!==null){let b=x.width,A=x.height;(a.width!==b||a.height!==A)&&this.setSize(b,A)}return y===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=di,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=m,d=!0;let x=performance.now(),b=(x-w)/1e3;w=x;let A=a,E=o;for(let C=0;C<v.length;C++){let D=v[C];D.enabled!==!1&&(D.render(S,E,A,b),D.needsSwap!==!1&&(A=E,E=E===o?l:o))}if(g!==S.outputColorSpace||_!==S.toneMapping){g=S.outputColorSpace,_=S.toneMapping,f.defines={},ae.getTransfer(g)===me&&(f.defines.SRGB_TRANSFER="");let C=tv[_];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=A.texture,S.setRenderTarget(M),S.render(u,p),M=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Ip=new dn,Pp=new Ii(1,1),Lp=new ia(1),Dp=new Kr,Np=new Jo,Up=new na,cp=[],hp=[],up=new Float32Array(16),fp=new Float32Array(9),dp=new Float32Array(4);function vr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=cp[s];if(r===void 0&&(r=new Float32Array(s),cp[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function xc(i,t){let e=hp[t];e===void 0&&(e=new Int32Array(t),hp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function nv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2fv(this.addr,t),qe(e,t)}}function sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;i.uniform3fv(this.addr,t),qe(e,t)}}function rv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4fv(this.addr,t),qe(e,t)}}function av(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;dp.set(n),i.uniformMatrix2fv(this.addr,!1,dp),qe(e,n)}}function ov(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;fp.set(n),i.uniformMatrix3fv(this.addr,!1,fp),qe(e,n)}}function lv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;up.set(n),i.uniformMatrix4fv(this.addr,!1,up),qe(e,n)}}function cv(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function hv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2iv(this.addr,t),qe(e,t)}}function uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3iv(this.addr,t),qe(e,t)}}function fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4iv(this.addr,t),qe(e,t)}}function dv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2uiv(this.addr,t),qe(e,t)}}function mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3uiv(this.addr,t),qe(e,t)}}function gv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4uiv(this.addr,t),qe(e,t)}}function _c(i){return i.version===0&&(i.compareFunction=ou,i.needsUpdate=!0),i}function xv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=_c(Pp):r=Ip,e.setTexture2D(t||r,s)}function _v(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Np,s)}function vv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=_c(Lp):r=Up,e.setTextureCube(t||r,s)}function yv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Dp,s)}function Mv(i){switch(i){case 5126:return nv;case 35664:return iv;case 35665:return sv;case 35666:return rv;case 35674:return av;case 35675:return ov;case 35676:return lv;case 5124:case 35670:return cv;case 35667:case 35671:return hv;case 35668:case 35672:return uv;case 35669:case 35673:return fv;case 5125:return dv;case 36294:return pv;case 36295:return mv;case 36296:return gv;case 35678:case 36198:case 36298:case 36306:case 35682:return xv;case 35679:case 36299:case 36307:return _v;case 35680:case 36300:case 36308:case 36293:return vv;case 36289:case 36303:case 36311:case 36292:return yv}}function bv(i,t){i.uniform1fv(this.addr,t)}function Sv(i,t){let e=vr(t,this.size,2);i.uniform2fv(this.addr,e)}function wv(i,t){let e=vr(t,this.size,3);i.uniform3fv(this.addr,e)}function Ev(i,t){let e=vr(t,this.size,4);i.uniform4fv(this.addr,e)}function Tv(i,t){let e=vr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Av(i,t){let e=vr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Rv(i,t){let e=vr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Cv(i,t){i.uniform1iv(this.addr,t)}function Iv(i,t){i.uniform2iv(this.addr,t)}function Pv(i,t){i.uniform3iv(this.addr,t)}function Lv(i,t){i.uniform4iv(this.addr,t)}function Dv(i,t){i.uniform1uiv(this.addr,t)}function Nv(i,t){i.uniform2uiv(this.addr,t)}function Uv(i,t){i.uniform3uiv(this.addr,t)}function Fv(i,t){i.uniform4uiv(this.addr,t)}function Ov(i,t,e){let n=this.cache,s=t.length,r=xc(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=_c(Pp):a=Ip;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Bv(i,t,e){let n=this.cache,s=t.length,r=xc(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Np,r[a])}function zv(i,t,e){let n=this.cache,s=t.length,r=xc(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=_c(Lp):a=Up;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function kv(i,t,e){let n=this.cache,s=t.length,r=xc(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Dp,r[a])}function Hv(i){switch(i){case 5126:return bv;case 35664:return Sv;case 35665:return wv;case 35666:return Ev;case 35674:return Tv;case 35675:return Av;case 35676:return Rv;case 5124:case 35670:return Cv;case 35667:case 35671:return Iv;case 35668:case 35672:return Pv;case 35669:case 35673:return Lv;case 5125:return Dv;case 36294:return Nv;case 36295:return Uv;case 36296:return Fv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ov;case 35679:case 36299:case 36307:return Bv;case 35680:case 36300:case 36308:case 36293:return zv;case 36289:case 36303:case 36311:case 36292:return kv}}var Su=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Mv(e.type)}},wu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Hv(e.type)}},Eu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},yu=/(\w+)(\])?(\[|\.)?/g;function pp(i,t){i.seq.push(t),i.map[t.id]=t}function Gv(i,t,e){let n=i.name,s=n.length;for(yu.lastIndex=0;;){let r=yu.exec(n),a=yu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){pp(e,c===void 0?new Su(o,i,t):new wu(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Eu(o),pp(e,f)),e=f}}}var gr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Gv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function mp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Vv=37297,Wv=0;function Xv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var gp=new qt;function qv(i){ae._getMatrix(gp,ae.workingColorSpace,i);let t=`mat3( ${gp.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case Yr:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return Gt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function xp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Xv(i.getShaderSource(t),o)}else return r}function $v(i,t){let e=qv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Yv={[Wh]:"Linear",[Xh]:"Reinhard",[qh]:"Cineon",[$h]:"ACESFilmic",[Zh]:"AgX",[Jh]:"Neutral",[Yh]:"Custom"};function Zv(i,t){let e=Yv[t];return e===void 0?(Gt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var dc=new F;function Jv(){ae.getLuminanceCoefficients(dc);let i=dc.x.toFixed(4),t=dc.y.toFixed(4),e=dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Na).join(`
`)}function jv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Qv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Na(i){return i!==""}function _p(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function vp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var t1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tu(i){return i.replace(t1,e1)}function e1(i,t){let e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Tu(e)}var n1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yp(i){return i.replace(n1,i1)}function i1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var s1={[Ma]:"SHADOWMAP_TYPE_PCF",[dr]:"SHADOWMAP_TYPE_VSM"};function r1(i){return s1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var a1={[Ki]:"ENVMAP_MODE_REFRACTION"};function o1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":a1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var l1={[El]:"ENVMAP_BLENDING_MULTIPLY",[Dd]:"ENVMAP_BLENDING_MIX",[Nd]:"ENVMAP_BLENDING_ADD"};function c1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":l1[i.combine]||"ENVMAP_BLENDING_NONE"}function h1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=r1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=o1(e),f=c1(e),u=Kv(e),p=jv(r),g=s.createProgram(),_,d,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Na).join(`
`),_.length>0&&(_+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Na).join(`
`),d.length>0&&(d+=`
`)):(_=[Mp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Na).join(`
`),d=[Mp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==di?"#define TONE_MAPPING":"",e.toneMapping!==di?Jt.tonemapping_pars_fragment:"",e.toneMapping!==di?Zv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,$v("linearToOutputTexel",e.outputColorSpace),Jv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Na).join(`
`)),a=Tu(a),a=_p(a,e),a=vp(a,e),o=Tu(o),o=_p(o,e),o=vp(o,e),a=yp(a),o=yp(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,d=["#define varying in",e.glslVersion===cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let M=m+_+a,v=m+d+o,y=mp(s,s.VERTEX_SHADER,M),w=mp(s,s.FRAGMENT_SHADER,v);s.attachShader(g,y),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(E){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(g)||"",D=s.getShaderInfoLog(y)||"",L=s.getShaderInfoLog(w)||"",B=C.trim(),H=D.trim(),N=L.trim(),P=!0,k=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,w);else{let G=xp(s,y,"vertex"),q=xp(s,w,"fragment");Ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+B+`
`+G+`
`+q)}else B!==""?Gt("WebGLProgram: Program Info Log:",B):(H===""||N==="")&&(k=!1);k&&(E.diagnostics={runnable:P,programLog:B,vertexShader:{log:H,prefix:_},fragmentShader:{log:N,prefix:d}})}s.deleteShader(y),s.deleteShader(w),x=new gr(s,g),b=Qv(s,g)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(g,Vv)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Wv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=w,this}var u1=0,Au=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ru(t),e.set(t,n)),n}},Ru=class{constructor(t){this.id=u1++,this.code=t,this.usedTimes=0}};function f1(i){return i===ji||i===Ca||i===Ia}function d1(i,t,e,n,s,r){let a=new jr,o=new Au,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,b,A,E,C,D){let L=E.fog,B=C.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,N=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,P=t.get(x.envMap||H,N),k=u[x.type],G=n.precision;x.precision!==null&&(G=n.getMaxPrecision(x.precision),G!==x.precision&&Gt("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let q=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,tt=q!==void 0?q.length:0,gt=0;B.morphAttributes.position!==void 0&&(gt=1),B.morphAttributes.normal!==void 0&&(gt=2),B.morphAttributes.color!==void 0&&(gt=3);let St,Y,xt,Et;if(k){let yt=gi[k];St=yt.vertexShader,Y=yt.fragmentShader}else{St=x.vertexShader,Y=x.fragmentShader;let yt=o.getVertexShaderStage(x),Zt=o.getFragmentShaderStage(x);o.update(x,yt,Zt),xt=yt.id,Et=Zt.id}let Nt=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),Ut=C.isInstancedMesh===!0,Te=C.isBatchedMesh===!0,zt=!!x.map,Kt=!!x.matcap,le=!!P,Q=le&&P.isPMREMTexture===!0,ct=!!x.aoMap,at=!!x.lightMap,wt=!!x.bumpMap&&x.wireframe===!1,pt=!!x.normalMap,$t=!!x.displacementMap,Lt=!!x.emissiveMap,te=!!x.metalnessMap,se=!!x.roughnessMap,de=x.anisotropy>0,z=x.clearcoat>0,ze=x.diffuseRoughness>0,ee=x.dispersion>0,ge=x.retroreflectivity>0,ot=x.iridescence>0,Ne=x.sheen>0,kt=x.transmission>0,Xt=de&&!!x.anisotropyMap,I=z&&!!x.clearcoatMap,T=z&&!!x.clearcoatNormalMap,V=z&&!!x.clearcoatRoughnessMap,et=ze&&!!x.diffuseRoughnessMap,j=ot&&!!x.iridescenceMap,lt=ot&&!!x.iridescenceThicknessMap,ut=Ne&&!!x.sheenColorMap,J=Ne&&!!x.sheenRoughnessMap,K=!!x.specularMap,ht=!!x.specularColorMap,Tt=!!x.specularIntensityMap,U=kt&&!!x.transmissionMap,Z=kt&&!!x.thicknessMap,nt=!!x.gradientMap,rt=!!x.alphaMap,mt=x.alphaTest>0,vt=!!x.alphaHash,Vt=!!x.extensions,it=di;x.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(it=i.toneMapping);let Yt=Q?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,Pt={shaderID:k,shaderType:x.type,shaderName:x.name,vertexShader:St,fragmentShader:Y,defines:x.defines,customVertexShaderID:xt,customFragmentShaderID:Et,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:Te,batchingColor:Te&&C._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&C.instanceColor!==null,instancingMorph:Ut&&C.morphTexture!==null,outputColorSpace:Nt===null?i.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:zt,matcap:Kt,envMap:le,envMapMode:le&&P.mapping,envMapPMREM:Q,envMapMaxLod:Q?Yt.length-1:null,envMapSize:Q?Yt[0].width:null,aoMap:ct,lightMap:at,bumpMap:wt,normalMap:pt,displacementMap:$t,emissiveMap:Lt,normalMapObjectSpace:pt&&x.normalMapType===Od,normalMapTangentSpace:pt&&x.normalMapType===Pa,packedNormalMap:pt&&x.normalMapType===Pa&&f1(x.normalMap.format),metalnessMap:te,roughnessMap:se,anisotropy:de,anisotropyMap:Xt,clearcoat:z,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:V,diffuseRoughness:ze,diffuseRoughnessMap:et,dispersion:ee,retroreflection:ge,iridescence:ot,iridescenceMap:j,iridescenceThicknessMap:lt,sheen:Ne,sheenColorMap:ut,sheenRoughnessMap:J,specularMap:K,specularColorMap:ht,specularIntensityMap:Tt,transmission:kt,transmissionMap:U,thicknessMap:Z,gradientMap:nt,opaque:x.transparent===!1&&x.blending===pr&&x.alphaToCoverage===!1,alphaMap:rt,alphaTest:mt,alphaHash:vt,combine:x.combine,mapUv:zt&&p(x.map.channel),aoMapUv:ct&&p(x.aoMap.channel),lightMapUv:at&&p(x.lightMap.channel),bumpMapUv:wt&&p(x.bumpMap.channel),normalMapUv:pt&&p(x.normalMap.channel),displacementMapUv:$t&&p(x.displacementMap.channel),emissiveMapUv:Lt&&p(x.emissiveMap.channel),metalnessMapUv:te&&p(x.metalnessMap.channel),roughnessMapUv:se&&p(x.roughnessMap.channel),anisotropyMapUv:Xt&&p(x.anisotropyMap.channel),clearcoatMapUv:I&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(x.sheenRoughnessMap.channel),specularMapUv:K&&p(x.specularMap.channel),specularColorMapUv:ht&&p(x.specularColorMap.channel),specularIntensityMapUv:Tt&&p(x.specularIntensityMap.channel),transmissionMapUv:U&&p(x.transmissionMap.channel),thicknessMapUv:Z&&p(x.thicknessMap.channel),alphaMapUv:rt&&p(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(pt||de),vertexNormals:!!B.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!B.attributes.uv&&(zt||rt),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||B.attributes.normal===void 0&&pt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:_t,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:gt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(yt=>yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:zt&&x.map.isVideoTexture===!0&&ae.getTransfer(x.map.colorSpace)===me,decodeVideoTextureEmissive:Lt&&x.emissiveMap.isVideoTexture===!0&&ae.getTransfer(x.emissiveMap.colorSpace)===me,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Be,flipSided:x.side===Qe,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Vt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&x.extensions.multiDraw===!0||Te)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Pt.vertexUv1s=l.has(1),Pt.vertexUv2s=l.has(2),Pt.vertexUv3s=l.has(3),l.clear(),Pt}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let A in x.defines)b.push(A),b.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(d(b,x),m(b,x)),b.push(x.customProgramCacheKey),b.join()}function d(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function M(x){let b=u[x.type],A;if(b){let E=gi[b];A=np.clone(E.uniforms)}else A=x.uniforms;return A}function v(x,b){let A=h.get(b);return A!==void 0?++A.usedTimes:(A=new h1(i,b,x,s),c.push(A),h.set(b,A)),A}function y(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:M,acquireProgram:v,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:S}}function p1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function m1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function bp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Sp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,g,_,d,m){let M=i[t];return M===void 0?(M={id:u.id,object:u,geometry:p,material:g,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:d,group:m},i[t]=M):(M.id=u.id,M.object=u,M.geometry=p,M.material=g,M.materialVariant=a(u),M.groupOrder=_,M.renderOrder=u.renderOrder,M.z=d,M.group=m),t++,M}function l(u,p,g,_,d,m,M){M.reversedDepth===!0&&(d=-d);let v=o(u,p,g,_,d,m);g.transmission>0?n.push(v):g.transparent===!0?s.push(v):e.push(v)}function c(u,p,g,_,d,m){let M=o(u,p,g,_,d,m);g.transmission>0?n.unshift(M):g.transparent===!0?s.unshift(M):e.unshift(M)}function h(u,p){e.length>1&&e.sort(u||m1),n.length>1&&n.sort(p||bp),s.length>1&&s.sort(p||bp)}function f(){for(let u=t,p=i.length;u<p;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function g1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Sp,i.set(n,[a])):s>=r.length?(a=new Sp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function x1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Ft};break;case"SpotLight":e={position:new F,direction:new F,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function _1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var v1=0;function y1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function M1(i){let t=new x1,e=_1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new oe,a=new oe;function o(c){let h=0,f=0,u=0,p=0,g=0,_=0,d=0,m=0,M=0,v=0,y=0,w=0,S=0,x=0,b=0,A=0;c.sort(y1);for(let C=0,D=c.length;C<D;C++){let L=c[C],B=L.color,H=L.intensity,N=L.distance,P=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ji?P=L.shadow.map.texture:P=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=B.r*H,f+=B.g*H,u+=B.b*H;else if(L.isSunLight){let k=t.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let G=L.shadow,q=e.get(L);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[g]=q,n.sunShadowMap[g]=P;let tt=G.getViewportCount();for(let gt=0;gt<tt;gt++)n.sunShadowMatrix[_+gt]=G.getMatrix(gt),n.sunShadowCascade[_+gt]=G._cascadeData[gt];_+=tt,g++}n.sun[p]=k,p++}else if(L.isDirectionalLight){let k=t.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let G=L.shadow,q=e.get(L);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=P,n.directionalShadowMatrix[d]=L.shadow.matrix,w++}n.directional[d]=k,d++}else if(L.isSpotLight){let k=t.get(L);k.position.setFromMatrixPosition(L.matrixWorld),k.color.copy(B).multiplyScalar(H),k.distance=N,k.coneCos=Math.cos(L.angle),k.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),k.decay=L.decay,n.spot[M]=k;let G=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,G.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[M]=G.matrix,L.castShadow){let q=e.get(L);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,n.spotShadow[M]=q,n.spotShadowMap[M]=P,x++}M++}else if(L.isRectAreaLight){let k=t.get(L);k.color.copy(B).multiplyScalar(H),k.halfWidth.set(L.width*.5,0,0),k.halfHeight.set(0,L.height*.5,0),n.rectArea[v]=k,v++}else if(L.isPointLight){let k=t.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),k.distance=L.distance,k.decay=L.decay,L.castShadow){let G=L.shadow,q=e.get(L);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,q.shadowCameraNear=G.camera.near,q.shadowCameraFar=G.camera.far,n.pointShadow[m]=q,n.pointShadowMap[m]=P,n.pointShadowMatrix[m]=L.shadow.matrix,S++}n.point[m]=k,m++}else if(L.isHemisphereLight){let k=t.get(L);k.skyColor.copy(L.color).multiplyScalar(H),k.groundColor.copy(L.groundColor).multiplyScalar(H),n.hemi[y]=k,y++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let E=n.hash;(E.sunLength!==p||E.directionalLength!==d||E.pointLength!==m||E.spotLength!==M||E.rectAreaLength!==v||E.hemiLength!==y||E.numSunShadows!==g||E.numDirectionalShadows!==w||E.numPointShadows!==S||E.numSpotShadows!==x||E.numSpotMaps!==b)&&(n.sun.length=p,n.directional.length=d,n.spot.length=M,n.rectArea.length=v,n.point.length=m,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-A,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=A,E.sunLength=p,E.directionalLength=d,E.pointLength=m,E.spotLength=M,E.rectAreaLength=v,E.hemiLength=y,E.numSunShadows=g,E.numDirectionalShadows=w,E.numPointShadows=S,E.numSpotShadows=x,E.numSpotMaps=b,n.version=v1++)}function l(c,h){let f=0,u=0,p=0,g=0,_=0,d=0,m=h.matrixWorldInverse;for(let M=0,v=c.length;M<v;M++){let y=c[M];if(y.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),f++}else if(y.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(y.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let w=n.point[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),p++}else if(y.isHemisphereLight){let w=n.hemi[d];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),d++}}}return{setup:o,setupView:l,state:n}}function wp(i){let t=new M1(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function b1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new wp(i),t.set(s,[o])):r>=a.length?(o=new wp(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var S1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w1=`uniform sampler2D shadow_pass;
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
}`,E1=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],T1=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Ep=new oe,Da=new F,Mu=new F;function A1(i,t,e){let n=new Xi,s=new st,r=new st,a=new Me,o=new cl,l=new hl,c={},h=e.maxTextureSize,f={[Ji]:Qe,[Qe]:Ji,[Be]:Be},u=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:S1,fragmentShader:w1}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new he;g.setAttribute("position",new ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ot(g,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ma;let m=this.type;this.render=function(S,x,b){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||S.length===0)return;this.type===wl&&(Gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ma);let A=i.getRenderTarget(),E=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),D=i.state;D.setBlending(vs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let L=m!==this.type;L&&x.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(H=>H.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,H=S.length;B<H;B++){let N=S[B],P=N.shadow;if(P===void 0){Gt("WebGLShadowMap:",N,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let k=P.getFrameExtents();s.multiply(k),r.copy(P.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,P.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,P.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(P.camera._reversedDepth=G,P.map===null||L===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===dr){if(N.isPointLight){Gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new wn(s.x,s.y,{format:ji,type:Jn,minFilter:fn,magFilter:fn,generateMipmaps:!1}),P.map.texture.name=N.name+".shadowMap",P.map.depthTexture=new Ii(s.x,s.y,mn),P.map.depthTexture.name=N.name+".shadowMapDepth",P.map.depthTexture.format=oi,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Pe,P.map.depthTexture.magFilter=Pe}else N.isPointLight?(P.map=new Ua(s.x),P.map.depthTexture=new ia(s.x,Zn)):(P.map=new wn(s.x,s.y),P.map.depthTexture=new Ii(s.x,s.y,Zn)),P.map.depthTexture.name=N.name+".shadowMap",P.map.depthTexture.format=oi,this.type===Ma?(P.map.depthTexture.compareFunction=G?au:ru,P.map.depthTexture.minFilter=fn,P.map.depthTexture.magFilter=fn):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Pe,P.map.depthTexture.magFilter=Pe);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);let q=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();N.isPointLight!==!0&&P.updateMatrices(N,b);let tt=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:b.layers;for(let gt=0;gt<q;gt++){let St=P.getCamera(gt);if(N.isPointLight){let Y=P.camera,xt=P.matrix,Et=N.distance||Y.far;Et!==Y.far&&(Y.far=Et,Y.updateProjectionMatrix()),Da.setFromMatrixPosition(N.matrixWorld),Y.position.copy(Da),Mu.copy(Y.position),Mu.add(E1[gt]),Y.up.copy(T1[gt]),Y.lookAt(Mu),Y.updateMatrixWorld(),xt.makeTranslation(-Da.x,-Da.y,-Da.z),Ep.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),P._frustum.setFromProjectionMatrix(Ep,Y.coordinateSystem,Y.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)i.setRenderTarget(P.map,gt),i.clear();else{gt===0&&(i.setRenderTarget(P.map),i.clear());let Y=P.getViewport(gt);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),D.viewport(a)}n=P.getFrustum(gt),y(x,b,St,N,tt,this.type)}P.isPointLightShadow!==!0&&this.type===dr&&M(P,b),P.needsUpdate=!1}m=this.type,d.needsUpdate=!1,i.setRenderTarget(A,E,C)};function M(S,x){let b=t.update(_);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new wn(s.x,s.y,{format:ji,type:Jn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,b,u,_,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,b,p,_,null)}function v(S,x,b,A){let E=null,C=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)E=C;else if(E=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=E.uuid,L=x.uuid,B=c[D];B===void 0&&(B={},c[D]=B);let H=B[L];H===void 0&&(H=E.clone(),B[L]=H,x.addEventListener("dispose",w)),E=H}if(E.visible=x.visible,E.wireframe=x.wireframe,A===dr?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:f[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,b.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let D=i.properties.get(E);D.light=b}return E}function y(S,x,b,A,E,C){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===dr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let B=t.update(S),H=S.material;if(Array.isArray(H)){let N=B.groups;for(let P=0,k=N.length;P<k;P++){let G=N[P],q=H[G.materialIndex];if(q&&q.visible){let tt=v(S,q,A,C);S.onBeforeShadow(i,S,x,b,B,tt,G),i.renderBufferDirect(b,null,B,tt,S,G),S.onAfterShadow(i,S,x,b,B,tt,G)}}}else if(H.visible){let N=v(S,H,A,C);S.onBeforeShadow(i,S,x,b,B,N,null),i.renderBufferDirect(b,null,B,N,S,null),S.onAfterShadow(i,S,x,b,B,N,null)}}let L=S.children;for(let B=0,H=L.length;B<H;B++)y(L[B],x,b,A,E,C)}function w(S){S.target.removeEventListener("dispose",w);for(let b in c){let A=c[b],E=S.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}function R1(i,t){function e(){let U=!1,Z=new Me,nt=null,rt=new Me(0,0,0,0);return{setMask:function(mt){nt!==mt&&!U&&(i.colorMask(mt,mt,mt,mt),nt=mt)},setLocked:function(mt){U=mt},setClear:function(mt,vt,Vt,it,Yt){Yt===!0&&(mt*=it,vt*=it,Vt*=it),Z.set(mt,vt,Vt,it),rt.equals(Z)===!1&&(i.clearColor(mt,vt,Vt,it),rt.copy(Z))},reset:function(){U=!1,nt=null,rt.set(-1,0,0,0)}}}function n(){let U=!1,Z=!1,nt=null,rt=null,mt=null;return{setReversed:function(vt){if(Z!==vt){let Vt=t.get("EXT_clip_control");vt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),Z=vt;let it=mt;mt=null,this.setClear(it)}},getReversed:function(){return Z},setTest:function(vt){vt?_t(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(vt){nt!==vt&&!U&&(i.depthMask(vt),nt=vt)},setFunc:function(vt){if(Z&&(vt=$d[vt]),rt!==vt){switch(vt){case Bo:i.depthFunc(i.NEVER);break;case zo:i.depthFunc(i.ALWAYS);break;case ko:i.depthFunc(i.LESS);break;case js:i.depthFunc(i.LEQUAL);break;case Ho:i.depthFunc(i.EQUAL);break;case Go:i.depthFunc(i.GEQUAL);break;case Vo:i.depthFunc(i.GREATER);break;case Wo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=vt}},setLocked:function(vt){U=vt},setClear:function(vt){mt!==vt&&(mt=vt,Z&&(vt=1-vt),i.clearDepth(vt))},reset:function(){U=!1,nt=null,rt=null,mt=null,Z=!1}}}function s(){let U=!1,Z=null,nt=null,rt=null,mt=null,vt=null,Vt=null,it=null,Yt=null;return{setTest:function(Pt){U||(Pt?_t(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(Pt){Z!==Pt&&!U&&(i.stencilMask(Pt),Z=Pt)},setFunc:function(Pt,yt,Zt){(nt!==Pt||rt!==yt||mt!==Zt)&&(i.stencilFunc(Pt,yt,Zt),nt=Pt,rt=yt,mt=Zt)},setOp:function(Pt,yt,Zt){(vt!==Pt||Vt!==yt||it!==Zt)&&(i.stencilOp(Pt,yt,Zt),vt=Pt,Vt=yt,it=Zt)},setLocked:function(Pt){U=Pt},setClear:function(Pt){Yt!==Pt&&(i.clearStencil(Pt),Yt=Pt)},reset:function(){U=!1,Z=null,nt=null,rt=null,mt=null,vt=null,Vt=null,it=null,Yt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,g=[],_=null,d=!1,m=null,M=null,v=null,y=null,w=null,S=null,x=null,b=new Ft(0,0,0),A=0,E=!1,C=null,D=null,L=null,B=null,H=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,k=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(G)[1]),P=k>=1):G.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),P=k>=2);let q=null,tt={},gt=i.getParameter(i.SCISSOR_BOX),St=i.getParameter(i.VIEWPORT),Y=new Me().fromArray(gt),xt=new Me().fromArray(St);function Et(U,Z,nt,rt){let mt=new Uint8Array(4),vt=i.createTexture();i.bindTexture(U,vt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<nt;Vt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(Z+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return vt}let Nt={};Nt[i.TEXTURE_2D]=Et(i.TEXTURE_2D,i.TEXTURE_2D,1),Nt[i.TEXTURE_CUBE_MAP]=Et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[i.TEXTURE_2D_ARRAY]=Et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Nt[i.TEXTURE_3D]=Et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(i.DEPTH_TEST),a.setFunc(js),pt(!1),$t(zh),_t(i.CULL_FACE),at(vs);function _t(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Ut(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Te(U,Z){return U===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Z&&u[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),u[i.DRAW_FRAMEBUFFER]=Z,u[i.READ_FRAMEBUFFER]=Z,!0):u[U]===Z?!1:(i.bindFramebuffer(U,Z),u[U]=Z,!0)}function zt(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),u[U]||null}function Kt(U,Z){let nt=g,rt=!1;if(U){nt=p.get(Z),nt===void 0&&(nt=[],p.set(Z,nt));let mt=U.textures;if(nt.length!==mt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Vt=mt.length;vt<Vt;vt++)nt[vt]=i.COLOR_ATTACHMENT0+vt;nt.length=mt.length,rt=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,rt=!0);rt&&i.drawBuffers(nt)}function le(U){return _!==U?(i.useProgram(U),_=U,!0):!1}let Q={[ys]:i.FUNC_ADD,[gd]:i.FUNC_SUBTRACT,[xd]:i.FUNC_REVERSE_SUBTRACT};Q[_d]=i.MIN,Q[vd]=i.MAX;let ct={[yd]:i.ZERO,[Md]:i.ONE,[bd]:i.SRC_COLOR,[Gh]:i.SRC_ALPHA,[Rd]:i.SRC_ALPHA_SATURATE,[Td]:i.DST_COLOR,[wd]:i.DST_ALPHA,[Sd]:i.ONE_MINUS_SRC_COLOR,[Vh]:i.ONE_MINUS_SRC_ALPHA,[Ad]:i.ONE_MINUS_DST_COLOR,[Ed]:i.ONE_MINUS_DST_ALPHA,[Cd]:i.CONSTANT_COLOR,[Id]:i.ONE_MINUS_CONSTANT_COLOR,[Pd]:i.CONSTANT_ALPHA,[Ld]:i.ONE_MINUS_CONSTANT_ALPHA};function at(U,Z,nt,rt,mt,vt,Vt,it,Yt,Pt){if(U===vs){d===!0&&(Ut(i.BLEND),d=!1);return}if(d===!1&&(_t(i.BLEND),d=!0),U!==md){if(U!==m||Pt!==E){if((M!==ys||w!==ys)&&(i.blendEquation(i.FUNC_ADD),M=ys,w=ys),Pt)switch(U){case pr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ba:i.blendFunc(i.ONE,i.ONE);break;case kh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ht("WebGLState: Invalid blending: ",U);break}else switch(U){case pr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ba:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case kh:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hh:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",U);break}v=null,y=null,S=null,x=null,b.set(0,0,0),A=0,m=U,E=Pt}return}mt=mt||Z,vt=vt||nt,Vt=Vt||rt,(Z!==M||mt!==w)&&(i.blendEquationSeparate(Q[Z],Q[mt]),M=Z,w=mt),(nt!==v||rt!==y||vt!==S||Vt!==x)&&(i.blendFuncSeparate(ct[nt],ct[rt],ct[vt],ct[Vt]),v=nt,y=rt,S=vt,x=Vt),(it.equals(b)===!1||Yt!==A)&&(i.blendColor(it.r,it.g,it.b,Yt),b.copy(it),A=Yt),m=U,E=!1}function wt(U,Z){U.side===Be?Ut(i.CULL_FACE):_t(i.CULL_FACE);let nt=U.side===Qe;Z&&(nt=!nt),pt(nt),U.blending===pr&&U.transparent===!1?at(vs):at(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let rt=U.stencilWrite;o.setTest(rt),rt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),te(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(U){C!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),C=U)}function $t(U){U!==dd?(_t(i.CULL_FACE),U!==D&&(U===zh?i.cullFace(i.BACK):U===pd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),D=U}function Lt(U){U!==L&&(P&&i.lineWidth(U),L=U)}function te(U,Z,nt){U?(_t(i.POLYGON_OFFSET_FILL),(B!==Z||H!==nt)&&(B=Z,H=nt,a.getReversed()&&(Z=-Z,nt=-nt),i.polygonOffset(Z,nt))):Ut(i.POLYGON_OFFSET_FILL)}function se(U){U?_t(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function de(U){U===void 0&&(U=i.TEXTURE0+N-1),q!==U&&(i.activeTexture(U),q=U)}function z(U,Z,nt){nt===void 0&&(q===null?nt=i.TEXTURE0+N-1:nt=q);let rt=tt[nt];rt===void 0&&(rt={type:void 0,texture:void 0},tt[nt]=rt),(rt.type!==U||rt.texture!==Z)&&(q!==nt&&(i.activeTexture(nt),q=nt),i.bindTexture(U,Z||Nt[U]),rt.type=U,rt.texture=Z)}function ze(){let U=tt[q];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ee(){try{i.compressedTexImage2D(...arguments)}catch(U){Ht("WebGLState:",U)}}function ge(){try{i.compressedTexImage3D(...arguments)}catch(U){Ht("WebGLState:",U)}}function ot(){try{i.texSubImage2D(...arguments)}catch(U){Ht("WebGLState:",U)}}function Ne(){try{i.texSubImage3D(...arguments)}catch(U){Ht("WebGLState:",U)}}function kt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Ht("WebGLState:",U)}}function Xt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Ht("WebGLState:",U)}}function I(){try{i.texStorage2D(...arguments)}catch(U){Ht("WebGLState:",U)}}function T(){try{i.texStorage3D(...arguments)}catch(U){Ht("WebGLState:",U)}}function V(){try{i.texImage2D(...arguments)}catch(U){Ht("WebGLState:",U)}}function et(){try{i.texImage3D(...arguments)}catch(U){Ht("WebGLState:",U)}}function j(U){return f[U]!==void 0?f[U]:i.getParameter(U)}function lt(U,Z){f[U]!==Z&&(i.pixelStorei(U,Z),f[U]=Z)}function ut(U){Y.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Y.copy(U))}function J(U){xt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),xt.copy(U))}function K(U,Z){let nt=c.get(Z);nt===void 0&&(nt=new WeakMap,c.set(Z,nt));let rt=nt.get(U);rt===void 0&&(rt=i.getUniformBlockIndex(Z,U.name),i.uniformBlockBinding(Z,rt,rt),nt.set(U,rt))}function ht(U,Z,nt){let mt=c.get(Z).get(U);l[mt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,mt,nt),l[mt]=nt)}function Tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},q=null,tt={},u={},l={},p=new WeakMap,g=[],_=null,d=!1,m=null,M=null,v=null,y=null,w=null,S=null,x=null,b=new Ft(0,0,0),A=0,E=!1,C=null,D=null,L=null,B=null,H=null,Y.set(0,0,i.canvas.width,i.canvas.height),xt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_t,disable:Ut,bindFramebuffer:Te,getBoundFramebuffer:zt,drawBuffers:Kt,useProgram:le,setBlending:at,setMaterial:wt,setFlipSided:pt,setCullFace:$t,setLineWidth:Lt,setPolygonOffset:te,setScissorTest:se,activeTexture:de,bindTexture:z,unbindTexture:ze,compressedTexImage2D:ee,compressedTexImage3D:ge,texImage2D:V,texImage3D:et,pixelStorei:lt,getParameter:j,updateUBOMapping:K,uniformBlockBinding:ht,texStorage2D:I,texStorage3D:T,texSubImage2D:ot,texSubImage3D:Ne,compressedTexSubImage2D:kt,compressedTexSubImage3D:Xt,scissor:ut,viewport:J,reset:Tt}}function C1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,h=new WeakMap,f=new Set,u,p=new WeakMap,g=new Set,_=new FinalizationRegistry(I=>g.delete(I)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,T){return d?new OffscreenCanvas(I,T):Zr("canvas")}function M(I,T,V){let et=1,j=Xt(I);if((j.width>V||j.height>V)&&(et=V/Math.max(j.width,j.height)),et<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let lt=Math.floor(et*j.width),ut=Math.floor(et*j.height);u===void 0&&(u=m(lt,ut));let J=T?m(lt,ut):u;return J.width=lt,J.height=ut,J.getContext("2d").drawImage(I,0,0,lt,ut),Gt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+lt+"x"+ut+")."),J}else return"data"in I&&Gt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),I;return I}function v(I){return I.type===mn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function y(I){i.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(I,T,V,et,j,lt=!1){if(I!==null){if(i[I]!==void 0)return i[I];Gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ut;et&&(ut=t.get("EXT_texture_norm16"),ut||Gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=T;if(T===i.RED&&(V===i.FLOAT&&(J=i.R32F),V===i.HALF_FLOAT&&(J=i.R16F),V===i.UNSIGNED_BYTE&&(J=i.R8),V===i.UNSIGNED_SHORT&&ut&&(J=ut.R16_EXT),V===i.SHORT&&ut&&(J=ut.R16_SNORM_EXT)),T===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.R8UI),V===i.UNSIGNED_SHORT&&(J=i.R16UI),V===i.UNSIGNED_INT&&(J=i.R32UI),V===i.BYTE&&(J=i.R8I),V===i.SHORT&&(J=i.R16I),V===i.INT&&(J=i.R32I)),T===i.RG&&(V===i.FLOAT&&(J=i.RG32F),V===i.HALF_FLOAT&&(J=i.RG16F),V===i.UNSIGNED_BYTE&&(J=i.RG8),V===i.UNSIGNED_SHORT&&ut&&(J=ut.RG16_EXT),V===i.SHORT&&ut&&(J=ut.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RG8UI),V===i.UNSIGNED_SHORT&&(J=i.RG16UI),V===i.UNSIGNED_INT&&(J=i.RG32UI),V===i.BYTE&&(J=i.RG8I),V===i.SHORT&&(J=i.RG16I),V===i.INT&&(J=i.RG32I)),T===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGB8UI),V===i.UNSIGNED_SHORT&&(J=i.RGB16UI),V===i.UNSIGNED_INT&&(J=i.RGB32UI),V===i.BYTE&&(J=i.RGB8I),V===i.SHORT&&(J=i.RGB16I),V===i.INT&&(J=i.RGB32I)),T===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),V===i.UNSIGNED_INT&&(J=i.RGBA32UI),V===i.BYTE&&(J=i.RGBA8I),V===i.SHORT&&(J=i.RGBA16I),V===i.INT&&(J=i.RGBA32I)),T===i.RGB&&(V===i.UNSIGNED_SHORT&&ut&&(J=ut.RGB16_EXT),V===i.SHORT&&ut&&(J=ut.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),T===i.RGBA){let K=lt?Yr:ae.getTransfer(j);V===i.FLOAT&&(J=i.RGBA32F),V===i.HALF_FLOAT&&(J=i.RGBA16F),V===i.UNSIGNED_BYTE&&(J=K===me?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&ut&&(J=ut.RGBA16_EXT),V===i.SHORT&&ut&&(J=ut.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(I,T){let V;return I?T===null||T===Zn||T===bs?V=i.DEPTH24_STENCIL8:T===mn?V=i.DEPTH32F_STENCIL8:T===mr&&(V=i.DEPTH24_STENCIL8,Gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Zn||T===bs?V=i.DEPTH_COMPONENT24:T===mn?V=i.DEPTH_COMPONENT32F:T===mr&&(V=i.DEPTH_COMPONENT16),V}function b(I,T){return v(I)===!0||I.isFramebufferTexture&&I.minFilter!==Pe&&I.minFilter!==fn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function A(I){let T=new WeakRef(I);n.get(I).__ref=T,g.add(T),_.register(I,T,T)}function E(I){let T=n.get(I).__ref;T!==void 0&&(g.delete(T),_.unregister(T))}function C(I){L(I.target)}function D(I){B(I.target)}function L(I){I.removeEventListener("dispose",C),E(I),N(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&f.delete(I)}function B(I){I.removeEventListener("dispose",D),E(I),k(I)}function H(){for(let I of g){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?B(T):L(T))}g.clear(),f.clear()}function N(I){let T=n.get(I);if(T.__webglInit===void 0)return;let V=I.source,et=p.get(V);if(et){let j=et[T.__cacheKey];j.usedTimes--,j.usedTimes===0&&P(I),Object.keys(et).length===0&&p.delete(V)}n.remove(I)}function P(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let V=I.source,et=p.get(V);delete et[T.__cacheKey],a.memory.textures--}function k(I){let T=n.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let V=I.depthTexture;if(V&&V.renderTarget===I&&L(V),I.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(T.__webglFramebuffer[j]))for(let lt=0;lt<T.__webglFramebuffer[j].length;lt++)i.deleteFramebuffer(T.__webglFramebuffer[j][lt]);else i.deleteFramebuffer(T.__webglFramebuffer[j]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[j])}else{if(Array.isArray(T.__webglFramebuffer))for(let j=0;j<T.__webglFramebuffer.length;j++)i.deleteFramebuffer(T.__webglFramebuffer[j]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let j=0;j<T.__webglColorRenderbuffer.length;j++)T.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[j]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let et=I.textures;for(let j=0,lt=et.length;j<lt;j++){let ut=n.get(et[j]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),a.memory.textures--),n.remove(et[j])}n.remove(I)}let G=0;function q(){G=0}function tt(){return G}function gt(I){G=I}function St(){let I=G;return I>=s.maxTextures&&Gt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,I}function Y(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function xt(I,T){let V=n.get(I);if(I.isVideoTexture&&Ne(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&V.__version!==I.version){let et=I.image;if(et===null)Gt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Gt("WebGLRenderer: Texture marked for update but image is incomplete");else{at(V,I,T);return}}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+T)}function Et(I,T){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){at(V,I,T);return}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+T)}function Nt(I,T){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){at(V,I,T);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+T)}function _t(I,T){let V=n.get(I);if(I.version>0&&V.__version!==I.version){wt(V,I,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+T)}let Ut={[Vn]:i.REPEAT,[ri]:i.CLAMP_TO_EDGE,[Xo]:i.MIRRORED_REPEAT},Te={[Pe]:i.NEAREST,[Tl]:i.NEAREST_MIPMAP_NEAREST,[jh]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[Ud]:i.LINEAR_MIPMAP_NEAREST,[Ms]:i.LINEAR_MIPMAP_LINEAR},zt={[zd]:i.NEVER,[ou]:i.ALWAYS,[kd]:i.LESS,[ru]:i.LEQUAL,[Hd]:i.EQUAL,[au]:i.GEQUAL,[Gd]:i.GREATER,[Vd]:i.NOTEQUAL};function Kt(I,T){let V=T.magFilter,et=T.minFilter;if(T.type===mn&&T.format!==oi&&T.format!==pi&&t.has("OES_texture_float_linear")===!1&&((V!==Pe||et!==Pe&&et!==Tl)&&ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Pe,et=et!==Pe&&et!==fn&&T.mipmaps.length>0?Tl:Pe),i.texParameteri(I,i.TEXTURE_WRAP_S,Ut[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Ut[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Ut[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Te[V]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Te[et]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,zt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Pe||T.minFilter!==jh&&T.minFilter!==Ms||T.type===mn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function le(I,T){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",C),A(T));let et=T.source,j=p.get(et);j===void 0&&(j={},p.set(et,j));let lt=Y(T);if(lt!==I.__cacheKey){j[lt]===void 0&&(j[lt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),j[lt].usedTimes++;let ut=j[I.__cacheKey];ut!==void 0&&(j[I.__cacheKey].usedTimes--,ut.usedTimes===0&&P(T)),I.__cacheKey=lt,I.__webglTexture=j[lt].texture}return V}function Q(I,T,V){return Math.floor(Math.floor(I/V)/T)}function ct(I,T,V,et){let lt=I.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,V,et,T.data);else{lt.sort((Tt,U)=>Tt.start-U.start);let ut=0;for(let Tt=1;Tt<lt.length;Tt++){let U=lt[ut],Z=lt[Tt],nt=U.start+U.count,rt=Q(Z.start,T.width,4),mt=Q(U.start,T.width,4);Z.start<=nt+1&&rt===mt&&Q(Z.start+Z.count-1,T.width,4)===rt?U.count=Math.max(U.count,Z.start+Z.count-U.start):(++ut,lt[ut]=Z)}lt.length=ut+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),ht=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Tt=0,U=lt.length;Tt<U;Tt++){let Z=lt[Tt],nt=Math.floor(Z.start/4),rt=Math.ceil(Z.count/4),mt=nt%T.width,vt=Math.floor(nt/T.width),Vt=rt,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(i.TEXTURE_2D,0,mt,vt,Vt,it,V,et,T.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht)}}function at(I,T,V){let et=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(et=i.TEXTURE_3D);let j=le(I,T),lt=T.source;e.bindTexture(et,I.__webglTexture,i.TEXTURE0+V);let ut=n.get(lt);if(lt.version!==ut.__version||j===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let it=ae.getPrimaries(ae.workingColorSpace),Yt=T.colorSpace===jn?null:ae.getPrimaries(T.colorSpace),Pt=T.colorSpace===jn||it===Yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let K=M(T.image,!1,s.maxTextureSize);K=kt(T,K);let ht=r.convert(T.format,T.colorSpace),Tt=r.convert(T.type),U=S(T.internalFormat,ht,Tt,T.normalized,T.colorSpace,T.isVideoTexture);Kt(et,T);let Z,nt=T.mipmaps,rt=T.isVideoTexture!==!0,mt=ut.__version===void 0||j===!0,vt=lt.dataReady,Vt=b(T,K);if(T.isDepthTexture)U=x(T.format===pi,T.type),mt&&(rt?e.texStorage2D(i.TEXTURE_2D,1,U,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,U,K.width,K.height,0,ht,Tt,null));else if(T.isDataTexture)if(nt.length>0){rt&&mt&&e.texStorage2D(i.TEXTURE_2D,Vt,U,nt[0].width,nt[0].height);for(let it=0,Yt=nt.length;it<Yt;it++)Z=nt[it],rt?vt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,ht,Tt,Z.data):e.texImage2D(i.TEXTURE_2D,it,U,Z.width,Z.height,0,ht,Tt,Z.data);T.generateMipmaps=!1}else rt?(mt&&e.texStorage2D(i.TEXTURE_2D,Vt,U,K.width,K.height),vt&&ct(T,K,ht,Tt)):e.texImage2D(i.TEXTURE_2D,0,U,K.width,K.height,0,ht,Tt,K.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){rt&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,U,nt[0].width,nt[0].height,K.depth);for(let it=0,Yt=nt.length;it<Yt;it++)if(Z=nt[it],T.format!==Kn)if(ht!==null)if(rt){if(vt)if(T.layerUpdates.size>0){let Pt=pu(Z.width,Z.height,T.format,T.type);for(let yt of T.layerUpdates){let Zt=Z.data.subarray(yt*Pt/Z.data.BYTES_PER_ELEMENT,(yt+1)*Pt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,yt,Z.width,Z.height,1,ht,Zt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Z.width,Z.height,K.depth,ht,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,U,Z.width,Z.height,K.depth,0,Z.data,0,0);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Z.width,Z.height,K.depth,ht,Tt,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,U,Z.width,Z.height,K.depth,0,ht,Tt,Z.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{rt&&mt&&e.texStorage2D(i.TEXTURE_2D,Vt,U,nt[0].width,nt[0].height);for(let it=0,Yt=nt.length;it<Yt;it++)Z=nt[it],T.format!==Kn?ht!==null?rt?vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,ht,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,it,U,Z.width,Z.height,0,Z.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?vt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,ht,Tt,Z.data):e.texImage2D(i.TEXTURE_2D,it,U,Z.width,Z.height,0,ht,Tt,Z.data)}else if(T.isDataArrayTexture)if(rt){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,U,K.width,K.height,K.depth),vt)if(T.layerUpdates.size>0){let it=pu(K.width,K.height,T.format,T.type);for(let Yt of T.layerUpdates){let Pt=K.data.subarray(Yt*it/K.data.BYTES_PER_ELEMENT,(Yt+1)*it/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Yt,K.width,K.height,1,ht,Tt,Pt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ht,Tt,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,U,K.width,K.height,K.depth,0,ht,Tt,K.data);else if(T.isData3DTexture)rt?(mt&&e.texStorage3D(i.TEXTURE_3D,Vt,U,K.width,K.height,K.depth),vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ht,Tt,K.data)):e.texImage3D(i.TEXTURE_3D,0,U,K.width,K.height,K.depth,0,ht,Tt,K.data);else if(T.isFramebufferTexture){if(mt)if(rt)e.texStorage2D(i.TEXTURE_2D,Vt,U,K.width,K.height);else{let it=K.width,Yt=K.height;for(let Pt=0;Pt<Vt;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,U,it,Yt,0,ht,Tt,null),it>>=1,Yt>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==it){it.appendChild(K),f.add(T),it.onpaint=Zt=>{let ke=Zt.changedElements;for(let Fn of f)ke.includes(Fn.image)&&(Fn.needsUpdate=!0)},it.requestPaint();return}let Yt;try{Yt=it.getElementImageDefaultSize(K)}catch(Zt){if(Zt.name!=="InvalidStateError")throw Zt;it.requestPaint();return}let Pt=Math.ceil(Yt.width),yt=Math.ceil(Yt.height);if(Pt===0||yt===0)return;(mt||I.__width!==Pt||I.__height!==yt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Pt,yt,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Pt,I.__height=yt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Pt,height:yt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(rt&&mt){let it=Xt(nt[0]);e.texStorage2D(i.TEXTURE_2D,Vt,U,it.width,it.height)}for(let it=0,Yt=nt.length;it<Yt;it++)Z=nt[it],rt?vt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,ht,Tt,Z):e.texImage2D(i.TEXTURE_2D,it,U,ht,Tt,Z);T.generateMipmaps=!1}else if(rt){if(mt){let it=Xt(K);e.texStorage2D(i.TEXTURE_2D,Vt,U,it.width,it.height)}vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,Tt,K)}else e.texImage2D(i.TEXTURE_2D,0,U,ht,Tt,K);v(T)&&T.mipmapsAutoUpdate===!0&&y(et),ut.__version=lt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function wt(I,T,V){if(T.image.length!==6)return;let et=le(I,T),j=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+V);let lt=n.get(j);if(j.version!==lt.__version||et===!0){e.activeTexture(i.TEXTURE0+V);let ut=ae.getPrimaries(ae.workingColorSpace),J=T.colorSpace===jn?null:ae.getPrimaries(T.colorSpace),K=T.colorSpace===jn||ut===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ht=T.isCompressedTexture||T.image[0].isCompressedTexture,Tt=T.image[0]&&T.image[0].isDataTexture,U=[];for(let yt=0;yt<6;yt++)!ht&&!Tt?U[yt]=M(T.image[yt],!0,s.maxCubemapSize):U[yt]=Tt?T.image[yt].image:T.image[yt],U[yt]=kt(T,U[yt]);let Z=U[0],nt=r.convert(T.format,T.colorSpace),rt=r.convert(T.type),mt=S(T.internalFormat,nt,rt,T.normalized,T.colorSpace),vt=T.isVideoTexture!==!0,Vt=lt.__version===void 0||et===!0,it=j.dataReady,Yt=b(T,Z);Kt(i.TEXTURE_CUBE_MAP,T);let Pt;if(T.isDepthTexture){if(mt=x(T.format===pi,T.type),Vt)if(vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,mt,Z.width,Z.height);else for(let yt=0;yt<6;yt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,mt,Z.width,Z.height,0,nt,rt,null)}else if(ht){vt&&Vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,mt,Z.width,Z.height);for(let yt=0;yt<6;yt++){Pt=U[yt].mipmaps;for(let Zt=0;Zt<Pt.length;Zt++){let ke=Pt[Zt];T.format!==Kn?nt!==null?vt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt,0,0,ke.width,ke.height,nt,ke.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt,mt,ke.width,ke.height,0,ke.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt,0,0,ke.width,ke.height,nt,rt,ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt,mt,ke.width,ke.height,0,nt,rt,ke.data)}}}else{if(Pt=T.mipmaps,vt&&Vt){Pt.length>0&&Yt++;let yt=Xt(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,mt,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(Tt){vt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,U[yt].width,U[yt].height,nt,rt,U[yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,mt,U[yt].width,U[yt].height,0,nt,rt,U[yt].data);for(let Zt=0;Zt<Pt.length;Zt++){let Fn=Pt[Zt].image[yt].image;vt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt+1,0,0,Fn.width,Fn.height,nt,rt,Fn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt+1,mt,Fn.width,Fn.height,0,nt,rt,Fn.data)}}else{vt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,nt,rt,U[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,mt,nt,rt,U[yt]);for(let Zt=0;Zt<Pt.length;Zt++){let ke=Pt[Zt];vt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt+1,0,0,nt,rt,ke.image[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt+1,mt,nt,rt,ke.image[yt])}}}v(T)&&T.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),lt.__version=j.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function pt(I,T,V,et,j,lt){let ut=r.convert(V.format,V.colorSpace),J=r.convert(V.type),K=S(V.internalFormat,ut,J,V.normalized,V.colorSpace),ht=n.get(T),Tt=n.get(V);if(Tt.__renderTarget=T,!ht.__hasExternalTextures){let U=Math.max(1,T.width>>lt),Z=Math.max(1,T.height>>lt);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,lt,K,U,Z,T.depth,0,ut,J,null):e.texImage2D(j,lt,K,U,Z,0,ut,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),ot(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,j,Tt.__webglTexture,0,ge(T)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,j,Tt.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function $t(I,T,V){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let et=T.depthTexture,j=et&&et.isDepthTexture?et.type:null,lt=x(T.stencilBuffer,j),ut=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ot(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(T),lt,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(T),lt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,lt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,I)}else{let et=T.textures;for(let j=0;j<et.length;j++){let lt=et[j],ut=r.convert(lt.format,lt.colorSpace),J=r.convert(lt.type),K=S(lt.internalFormat,ut,J,lt.normalized,lt.colorSpace);ot(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(T),K,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(T),K,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,K,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(I,T,V){let et=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(T.depthTexture);j.__renderTarget=T;let lt=et?T.depthTexture.image[0]:T.depthTexture.image;(!j.__webglTexture||lt.width!==T.width||lt.height!==T.height)&&(lt.width=T.width,lt.height=T.height,T.depthTexture.needsUpdate=!0),et?_t(T.depthTexture,0):xt(T.depthTexture,0);let ut=j.__webglTexture,J=ge(T),K=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,ht=T.depthTexture.format===pi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===oi)ot(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,K,ut,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ht,K,ut,0);else if(T.depthTexture.format===pi)ot(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,K,ut,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ht,K,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function te(I){let T=n.get(I),V=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let et=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),et){let j=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,et.removeEventListener("dispose",j)};et.addEventListener("dispose",j),T.__depthDisposeCallback=j}T.__boundDepthTexture=et}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(V)for(let et=0;et<6;et++)Lt(T.__webglFramebuffer[et],I,et);else I.texture.mipmaps.length>0?Lt(T.__webglFramebuffer[0],I,0):Lt(T.__webglFramebuffer,I,0);else if(V){T.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[et]),T.__webglDepthbuffer[et]===void 0)T.__webglDepthbuffer[et]=i.createRenderbuffer(),$t(T.__webglDepthbuffer[et],I,!1);else{let j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=T.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,lt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),$t(T.__webglDepthbuffer,I,!1);else{let j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function se(I,T,V){let et=n.get(I);T!==void 0&&pt(et.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&te(I)}function de(I){let T=I.texture,V=n.get(I),et=n.get(T);I.addEventListener("dispose",D),A(I);let j=I.textures,lt=I.isWebGLCubeRenderTarget===!0,ut=j.length>1;if(ut||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=T.version,a.memory.textures++),lt){V.__webglFramebuffer=[];for(let J=0;J<6;J++)if(T.mipmaps.length>0){V.__webglFramebuffer[J]=[];for(let K=0;K<T.mipmaps.length;K++)V.__webglFramebuffer[J][K]=i.createFramebuffer()}else V.__webglFramebuffer[J]=i.createFramebuffer()}else{if(T.mipmaps.length>0){V.__webglFramebuffer=[];for(let J=0;J<T.mipmaps.length;J++)V.__webglFramebuffer[J]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(ut)for(let J=0,K=j.length;J<K;J++){let ht=n.get(j[J]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&ot(I)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let J=0;J<j.length;J++){let K=j[J];V.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[J]);let ht=r.convert(K.format,K.colorSpace),Tt=r.convert(K.type),U=S(K.internalFormat,ht,Tt,K.normalized,K.colorSpace,I.isXRRenderTarget===!0),Z=ge(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,U,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,V.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),$t(V.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),Kt(i.TEXTURE_CUBE_MAP,T);for(let J=0;J<6;J++)if(T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)pt(V.__webglFramebuffer[J][K],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else pt(V.__webglFramebuffer[J],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);v(T)?y(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let J=0,K=j.length;J<K;J++){let ht=j[J],Tt=n.get(ht),U=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(U=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(U,Tt.__webglTexture),Kt(U,ht),pt(V.__webglFramebuffer,I,ht,i.COLOR_ATTACHMENT0+J,U,0),v(ht)&&y(U)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(J=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,et.__webglTexture),Kt(J,T),T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)pt(V.__webglFramebuffer[K],I,T,i.COLOR_ATTACHMENT0,J,K);else pt(V.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,J,0);v(T)?y(J):T.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&te(I)}function z(I){let T=I.textures;for(let V=0,et=T.length;V<et;V++){let j=T[V];if(v(j)&&j.mipmapsAutoUpdate===!0){let lt=w(I),ut=n.get(j).__webglTexture;e.bindTexture(lt,ut),y(lt),e.unbindTexture()}}}let ze=[];function ee(I){if(I.samples>0){if(ot(I)===!1){let T=I.textures,V=I.width,et=I.height,j=i.COLOR_BUFFER_BIT,lt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(I),J=T.length>1;if(J)for(let ht=0;ht<T.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let ht=0;ht<T.length;ht++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[ht]);let Tt=n.get(T[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Tt,0)}i.blitFramebuffer(0,0,V,et,0,0,V,et,j,i.NEAREST),l===!0&&(ze.length=0,ze.push(i.COLOR_ATTACHMENT0+ht),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&ze.push(lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ze))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let ht=0;ht<T.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,ut.__webglColorRenderbuffer[ht]);let Tt=n.get(T[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,Tt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function ge(I){return Math.min(s.maxSamples,I.samples)}function ot(I){let T=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ne(I){let T=a.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function kt(I,T){let V=I.colorSpace,et=I.format,j=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==$r&&V!==jn&&(ae.getTransfer(V)===me?(et!==Kn||j!==vn)&&Gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",V)),T}function Xt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=St,this.resetTextureUnits=q,this.getTextureUnits=tt,this.setTextureUnits=gt,this.setTexture2D=xt,this.setTexture2DArray=Et,this.setTexture3D=Nt,this.setTextureCube=_t,this.rebindTextures=se,this.setupRenderTarget=de,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=ot,this.dispose=H}function I1(i,t){function e(n,s=jn){let r,a=ae.getTransfer(s);if(n===vn)return i.UNSIGNED_BYTE;if(n===Rl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Cl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===eu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qh)return i.BYTE;if(n===tu)return i.SHORT;if(n===mr)return i.UNSIGNED_SHORT;if(n===Al)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===mn)return i.FLOAT;if(n===Jn)return i.HALF_FLOAT;if(n===iu)return i.ALPHA;if(n===su)return i.RGB;if(n===Kn)return i.RGBA;if(n===oi)return i.DEPTH_COMPONENT;if(n===pi)return i.DEPTH_STENCIL;if(n===Il)return i.RED;if(n===Pl)return i.RED_INTEGER;if(n===ji)return i.RG;if(n===Ll)return i.RG_INTEGER;if(n===Dl)return i.RGBA_INTEGER;if(n===Ea||n===Ta||n===Aa||n===Ra)if(a===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Nl||n===Ul||n===Fl||n===Ol)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Nl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bl||n===zl||n===kl||n===Hl||n===Gl||n===Ca||n===Vl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Bl||n===zl)return a===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===kl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Hl)return r.COMPRESSED_R11_EAC;if(n===Gl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ca)return r.COMPRESSED_RG11_EAC;if(n===Vl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Wl||n===Xl||n===ql||n===$l||n===Yl||n===Zl||n===Jl||n===Kl||n===jl||n===Ql||n===tc||n===ec||n===nc||n===ic)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ql)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$l)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Kl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ql)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ec)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ic)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sc||n===rc||n===ac)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===sc)return a===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===oc||n===lc||n===Ia||n===cc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===oc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var P1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L1=`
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

}`,Cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new sa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new _n({vertexShader:P1,fragmentShader:L1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ot(new je(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Iu=class extends li{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,g=null,_=typeof XRWebGLBinding<"u",d=new Cu,m={},M=e.getContextAttributes(),v=null,y=null,w=[],S=[],x=new st,b=null,A=null,E=new Ke;E.viewport=new Me;let C=new Ke;C.viewport=new Me;let D=[E,C],L=new bl,B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let xt=w[Y];return xt===void 0&&(xt=new nr,w[Y]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(Y){let xt=w[Y];return xt===void 0&&(xt=new nr,w[Y]=xt),xt.getGripSpace()},this.getHand=function(Y){let xt=w[Y];return xt===void 0&&(xt=new nr,w[Y]=xt),xt.getHandSpace()};function N(Y){let xt=S.indexOf(Y.inputSource);if(xt===-1)return;let Et=w[xt];Et!==void 0&&(Et.update(Y.inputSource,Y.frame,c||a),Et.dispatchEvent({type:Y.type,data:Y.inputSource}))}function P(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",k);for(let Y=0;Y<w.length;Y++){let xt=S[Y];xt!==null&&(S[Y]=null,w[Y].disconnect(xt))}B=null,H=null,d.reset();for(let Y in m)delete m[Y];if(t.setRenderTarget(v),p=null,u=null,f=null,s=null,y=null,St.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),A!==null){let Y=A.camera;Y.fov=A.fov,Y.zoom=A.zoom,Y.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",P),s.addEventListener("inputsourceschange",k),M.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Nt=null,_t=null;M.depth&&(_t=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=M.stencil?pi:oi,Nt=M.stencil?bs:Zn);let Ut={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ut),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new wn(u.textureWidth,u.textureHeight,{format:Kn,type:vn,depthTexture:new Ii(u.textureWidth,u.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Et={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new wn(p.framebufferWidth,p.framebufferHeight,{format:Kn,type:vn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),St.setContext(s),St.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function k(Y){for(let xt=0;xt<Y.removed.length;xt++){let Et=Y.removed[xt],Nt=S.indexOf(Et);Nt>=0&&(S[Nt]=null,w[Nt].disconnect(Et))}for(let xt=0;xt<Y.added.length;xt++){let Et=Y.added[xt],Nt=S.indexOf(Et);if(Nt===-1){for(let Ut=0;Ut<w.length;Ut++)if(Ut>=S.length){S.push(Et),Nt=Ut;break}else if(S[Ut]===null){S[Ut]=Et,Nt=Ut;break}if(Nt===-1)break}let _t=w[Nt];_t&&_t.connect(Et)}}function G(Y,xt){xt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(xt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let xt=Y.near,Et=Y.far;d.texture!==null&&(d.depthNear>0&&(xt=d.depthNear),d.depthFar>0&&(Et=d.depthFar)),L.near=C.near=E.near=xt,L.far=C.far=E.far=Et,(B!==L.near||H!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,H=L.far),L.layers.mask=Y.layers.mask|6,E.layers.mask=L.layers.mask&-5,C.layers.mask=L.layers.mask&-3;let Nt=Y.parent,_t=L.cameras;G(L,Nt);for(let Ut=0;Ut<_t.length;Ut++)G(_t[Ut],Nt);L.projectionMatrix.copy(E.projectionMatrix),L.projectionMatrixInverse.copy(E.projectionMatrixInverse),A===null&&Y.isPerspectiveCamera&&(A={camera:Y,fov:Y.fov,zoom:Y.zoom}),q(Y,L,Nt)};function q(Y,xt,Et){Et===null?Y.matrix.copy(xt.matrixWorld):(Y.matrix.copy(Et.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(xt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(xt.projectionMatrix),Y.projectionMatrixInverse.copy(xt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=$o*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(L)},this.getCameraTexture=function(Y){return m[Y]};let tt=null;function gt(Y,xt){if(h=xt.getViewerPose(c||a),g=xt,h!==null){let Et=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let Nt=!1;Et.length!==L.cameras.length&&(L.cameras.length=0,Nt=!0);for(let zt=0;zt<Et.length;zt++){let Kt=Et[zt],le=null;if(p!==null)le=p.getViewport(Kt);else{let ct=f.getViewSubImage(u,Kt);le=ct.viewport,zt===0&&(t.setRenderTargetTextures(y,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(y))}let Q=D[zt];Q===void 0&&(Q=new Ke,Q.layers.enable(zt),Q.viewport=new Me,D[zt]=Q),Q.matrix.fromArray(Kt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Kt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(le.x,le.y,le.width,le.height),zt===0&&(L.matrix.copy(Q.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Nt===!0&&L.cameras.push(Q)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let zt=f.getDepthInformation(Et[0]);zt&&zt.isValid&&zt.texture&&d.init(zt,s.renderState)}if(_t&&_t.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let zt=0;zt<Et.length;zt++){let Kt=Et[zt].camera;if(Kt){let le=m[Kt];le||(le=new sa,m[Kt]=le);let Q=f.getCameraImage(Kt);le.sourceTexture=Q}}}}for(let Et=0;Et<w.length;Et++){let Nt=S[Et],_t=w[Et];Nt!==null&&_t!==void 0&&_t.update(Nt,xt,c||a)}tt&&tt(Y,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),g=null}let St=new Tp;St.setAnimationLoop(gt),this.setAnimationLoop=function(Y){tt=Y},this.dispose=function(){}}},D1=new oe,Fp=new qt;Fp.set(-1,0,0,0,1,0,0,0,1);function N1(i,t){function e(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function n(d,m){m.color.getRGB(d.fogColor.value,uu(i)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,M,v,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),f(d,m)):m.isMeshPhongMaterial?(r(d,m),h(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),u(d,m),m.isMeshPhysicalMaterial&&p(d,m,y)):m.isMeshMatcapMaterial?(r(d,m),g(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),_(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(a(d,m),m.isLineDashedMaterial&&o(d,m)):m.isPointsMaterial?l(d,m,M,v):m.isSpriteMaterial?c(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,e(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===Qe&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,e(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===Qe&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,e(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,e(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let M=t.get(m),v=M.envMap,y=M.envMapRotation;v&&(d.envMap.value=v,d.envMapRotation.value.setFromMatrix4(D1.makeRotationFromEuler(y)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Fp),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,d.aoMapTransform))}function a(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform))}function o(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function l(d,m,M,v){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*M,d.scale.value=v*.5,m.map&&(d.map.value=m.map,e(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function h(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function f(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function u(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,M){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Qe&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=M.texture,d.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,m){m.matcap&&(d.matcap.value=m.matcap)}function _(d,m){let M=t.get(m).light;d.referencePosition.value.setFromMatrixPosition(M.matrixWorld),d.nearDistance.value=M.shadow.camera.near,d.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function U1(i,t,e,n){let s={},r={};function a(M,v){let y=v.program;n.uniformBlockBinding(M,y,s[M.id])}function o(M,v){let y=s[M.id];y===void 0&&(g(M),y=l(M),s[M.id]=y,M.addEventListener("dispose",d));let w=v.program;n.updateUBOMapping(M,w);let S=t.render.frame;r[M.id]!==S&&(c(M),r[M.id]=S)}function l(M){let v=i.createBuffer(),y=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,y,w),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(M){let v=s[M.id],y=M.uniforms,w=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let S=0,x=y.length;S<x;S++){let b=y[S];if(Array.isArray(b))for(let A=0,E=b.length;A<E;A++)h(b[A],S,A,w);else h(b,S,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,v,y,w){if(u(M,v,y,w)===!0){let S=M.__offset,x=M.value;if(Array.isArray(x)){let b=0;for(let A=0;A<x.length;A++){let E=x[A],C=_(E,!0);f(E,M.__data,b),b+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,M.__data)}}function f(M,v,y){typeof M=="number"||typeof M=="boolean"?v[y]=M:M.isMatrix3?(v[y]=M.elements[0],v[y+1]=M.elements[1],v[y+2]=M.elements[2],v[y+3]=0,v[y+4]=M.elements[3],v[y+5]=M.elements[4],v[y+6]=M.elements[5],v[y+7]=0,v[y+8]=M.elements[6],v[y+9]=M.elements[7],v[y+10]=M.elements[8],v[y+11]=0):ArrayBuffer.isView(M)?v.set(M.subarray(0,v.length-y),y):M.toArray(v,y)}function u(M,v,y,w){let S=M.value,x=v+"_"+y;if(Array.isArray(S)){w[x]===void 0&&(w[x]=[]);let b=w[x],A=!1;for(let E=0;E<S.length;E++)p(S[E],b,E)===!0&&(A=!0);return A}return p(S,w,x)}function p(M,v,y){if(v[y]===void 0)return typeof M=="number"||typeof M=="boolean"?v[y]=M:ArrayBuffer.isView(M)?v[y]=M.slice():v[y]=M.clone(),!0;{let w=v[y];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return v[y]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(w.equals(M)===!1)return w.copy(M),!0}}return!1}function g(M){let v=M.uniforms,y=0,w=16;for(let x=0,b=v.length;x<b;x++){let A=Array.isArray(v[x])?v[x]:[v[x]];for(let E=0,C=A.length;E<C;E++){let D=A[E],L=Array.isArray(D.value)?D.value:[D.value],B=Array.isArray(v[x])||Array.isArray(D.value),H=y;for(let P=0,k=L.length;P<k;P++){let G=L[P],q=_(G,B),tt=y%w,gt=tt%q.boundary,St=tt+gt;y+=gt,St!==0&&w-St<q.storage&&(y+=w-St),P===0&&(H=y),y+=q.storage}let N=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new N((y-H)/Float32Array.BYTES_PER_ELEMENT),D.__offset=H}}let S=y%w;return S>0&&(y+=w-S),M.__size=y,M.__cache={},this}function _(M,v){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?Gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):Gt("WebGLRenderer: Unsupported uniform value type.",M),v===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function d(M){let v=M.target;v.removeEventListener("dispose",d),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:m}}var F1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mi=null;function O1(){return mi===null&&(mi=new ta(F1,16,16,ji,Jn),mi.name="DFG_LUT",mi.minFilter=fn,mi.magFilter=fn,mi.wrapS=ri,mi.wrapT=ri,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi}var xr=class{constructor(t={}){let{canvas:e=Wd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=vn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=p,d=new Set([Dl,Ll,Pl]),m=new Set([vn,Zn,mr,bs,Rl,Cl]),M=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,x=[],b=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,C=!1,D=null,L=null,B=null,H=null;this._outputColorSpace=Ge;let N=0,P=0,k=null,G=-1,q=null,tt=new Me,gt=new Me,St=null,Y=new Ft(0),xt=0,Et=e.width,Nt=e.height,_t=1,Ut=null,Te=null,zt=new Me(0,0,Et,Nt),Kt=new Me(0,0,Et,Nt),le=!1,Q=new Xi,ct=new Ko,at=!1,wt=!1,pt=new oe,$t=new F,Lt=new Me,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function de(){return k===null?_t:1}let z=n;function ze(R,O){return e.getContext(R,O)}let ee,ge,ot,Ne,kt,Xt,I,T,V,et,j,lt,ut,J,K,ht,Tt,U,Z,nt,rt,mt,vt;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),z===null){let O="webgl2";if(z=ze(O,R),z===null)throw ze(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(R){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Ht("WebGLRenderer: "+R.message),R}function Vt(){ee=new Y_(z),ee.init(),rt=new I1(z,ee),ge=new O_(z,ee,t,rt),ot=new R1(z,ee),ge.reversedDepthBuffer&&u&&ot.buffers.depth.setReversed(!0),L=z.createFramebuffer(),B=z.createFramebuffer(),H=z.createFramebuffer(),Ne=new K_(z),kt=new p1,Xt=new C1(z,ee,ot,kt,ge,rt,Ne),I=new $_(E),T=new J0(z),mt=new U_(z,T),V=new Z_(z,T,Ne,mt),et=new Q_(z,V,T,mt,Ne),U=new j_(z,ge,Xt),K=new B_(kt),j=new d1(E,I,ee,ge,mt,K),lt=new N1(E,kt),ut=new g1,J=new b1(ee),Tt=new N_(E,I,ot,et,g,l),ht=new A1(E,et,ge),vt=new U1(z,Ne,ge,ot),Z=new F_(z,ee,Ne),nt=new J_(z,ee,Ne),Ne.programs=j.programs,E.capabilities=ge,E.extensions=ee,E.properties=kt,E.renderLists=ut,E.shadowMap=ht,E.state=ot,E.info=Ne}_!==vn&&(A=new ev(_,e.width,e.height,o,s,r));let it=new Iu(E,z);this.xr=it,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let R=ee.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ee.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(R){R===void 0||R===_t||(_t=R,this.setSize(Et,Nt,!1))},this.getSize=function(R){return R.set(Et,Nt)},this.setSize=function(R,O,$=!0){if(it.isPresenting){Gt("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=R,Nt=O,e.width=Math.floor(R*_t),e.height=Math.floor(O*_t),$===!0&&(e.style.width=R+"px",e.style.height=O+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,R,O)},this.getDrawingBufferSize=function(R){return R.set(Et*_t,Nt*_t).floor()},this.setDrawingBufferSize=function(R,O,$){Et=R,Nt=O,_t=$,e.width=Math.floor(R*$),e.height=Math.floor(O*$),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,R,O)},this.setEffects=function(R){if(_===vn){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let O=0;O<R.length;O++)if(R[O].isOutputPass===!0){Gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(tt)},this.getViewport=function(R){return R.copy(zt)},this.setViewport=function(R,O,$,W){R.isVector4?zt.set(R.x,R.y,R.z,R.w):zt.set(R,O,$,W),ot.viewport(tt.copy(zt).multiplyScalar(de()).round())},this.getScissor=function(R){return R.copy(Kt)},this.setScissor=function(R,O,$,W){R.isVector4?Kt.set(R.x,R.y,R.z,R.w):Kt.set(R,O,$,W),ot.scissor(gt.copy(Kt).multiplyScalar(de()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(R){ot.setScissorTest(le=R)},this.setOpaqueSort=function(R){Ut=R},this.setTransparentSort=function(R){Te=R},this.getClearColor=function(R){return R.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(R=!0,O=!0,$=!0){let W=0;if(R){let X=!1;if(k!==null){let ft=k.texture.format;X=d.has(ft)}if(X){let ft=k.texture.type,At=m.has(ft),dt=Tt.getClearColor(),bt=Tt.getClearAlpha(),Dt=dt.r,Wt=dt.g,re=dt.b;At?(M[0]=Dt,M[1]=Wt,M[2]=re,M[3]=bt,z.clearBufferuiv(z.COLOR,0,M)):(v[0]=Dt,v[1]=Wt,v[2]=re,v[3]=bt,z.clearBufferiv(z.COLOR,0,v))}else W|=z.COLOR_BUFFER_BIT}O&&(W|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),D=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),A!==null&&A.dispose(),Tt.dispose(),ut.dispose(),J.dispose(),Xt.dispose(),kt.dispose(),I.dispose(),et.dispose(),V.dispose(),mt.dispose(),vt.dispose(),j.dispose(),it.dispose(),it.removeEventListener("sessionstart",ef),it.removeEventListener("sessionend",nf),ss.stop()};function Yt(R){R.preventDefault(),Jr("WebGLRenderer: Context Lost."),C=!0}function Pt(){Jr("WebGLRenderer: Context Restored."),C=!1;let R=Ne.autoReset,O=ht.enabled,$=ht.autoUpdate,W=ht.needsUpdate,X=ht.type;Vt(),Ne.autoReset=R,ht.enabled=O,ht.autoUpdate=$,ht.needsUpdate=W,ht.type=X}function yt(R){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Zt(R){let O=R.target;O.removeEventListener("dispose",Zt),ke(O)}function ke(R){Fn(R),kt.remove(R)}function Fn(R){let O=kt.get(R).programs;O!==void 0&&(O.forEach(function($){j.releaseProgram($)}),(R.isShaderMaterial||R.isNodeMaterial)&&j.releaseShaderCache(R))}this.renderBufferDirect=function(R,O,$,W,X,ft){O===null&&(O=te);let At=X.isMesh&&X.matrixWorld.determinantAffine()<0,dt=bm(R,O,$,W,X);ot.setMaterial(W,At);let bt=$.index,Dt=1;if(W.wireframe===!0){if(bt=V.getWireframeAttribute($),bt===void 0)return;Dt=2}let Wt=$.drawRange,re=$.attributes.position,It=Wt.start*Dt,ne=(Wt.start+Wt.count)*Dt;ft!==null&&(It=Math.max(It,ft.start*Dt),ne=Math.min(ne,(ft.start+ft.count)*Dt)),bt!==null?(It=Math.max(It,0),ne=Math.min(ne,bt.count)):re!=null&&(It=Math.max(It,0),ne=Math.min(ne,re.count));let Ue=ne-It;if(Ue<0||Ue===1/0)return;mt.setup(X,W,dt,$,bt);let we,xe=Z;if(bt!==null&&(we=T.get(bt),xe=nt,xe.setIndex(we)),X.isMesh)W.wireframe===!0?(ot.setLineWidth(W.wireframeLinewidth*de()),xe.setMode(z.LINES)):xe.setMode(z.TRIANGLES);else if(X.isLine){let tn=W.linewidth;tn===void 0&&(tn=1),ot.setLineWidth(tn*de()),X.isLineSegments?xe.setMode(z.LINES):X.isLineLoop?xe.setMode(z.LINE_LOOP):xe.setMode(z.LINE_STRIP)}else X.isPoints?xe.setMode(z.POINTS):X.isSprite&&xe.setMode(z.TRIANGLES);if(X.isBatchedMesh)if(ee.get("WEBGL_multi_draw"))xe.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let tn=X._multiDrawStarts,Rt=X._multiDrawCounts,hn=X._multiDrawCount,pe=bt?T.get(bt).bytesPerElement:1,rs=kt.get(W).currentProgram.getUniforms();for(let en=0;en<hn;en++)rs.setValue(z,"_gl_DrawID",en),xe.render(tn[en]/pe,Rt[en])}else if(X.isInstancedMesh)xe.renderInstances(It,Ue,X.count);else if($.isInstancedBufferGeometry){let tn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Rt=Math.min($.instanceCount,tn);xe.renderInstances(It,Ue,Rt)}else xe.render(It,Ue)};function tf(R,O,$,W){D!==null&&R.isNodeMaterial&&D.setObject(W,R),at===!0&&K.setState(R,$,!1),R.transparent===!0&&R.side===Be&&R.forceSinglePass===!1?(R.side=Qe,R.needsUpdate=!0,Rr(R,O,W),R.side=Ji,R.needsUpdate=!0,Rr(R,O,W),R.side=Be):Rr(R,O,W)}this.compile=function(R,O,$=null){$===null&&($=R),D!==null&&D.renderStart(R,O,$),S=J.get($),S.init(O),b.push(S),$.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),R!==$&&R.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),D!==null&&D.updateLights(S.state.lightsArray),wt=this.localClippingEnabled,at=K.init(this.clippingPlanes,wt),at===!0&&K.setGlobalState(this.clippingPlanes,O),D!==null&&ht.render(S.state.shadowsArray,$,O);let W=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ft=X.material;if(ft)if(Array.isArray(ft))for(let At=0;At<ft.length;At++){let dt=ft[At];tf(dt,$,O,X),W.add(dt)}else tf(ft,$,O,X),W.add(ft)}),S=b.pop(),D!==null&&D.renderEnd(),W},this.compileAsync=function(R,O,$=null){let W=this.compile(R,O,$);return new Promise(X=>{function ft(){if(W.forEach(function(At){let bt=kt.get(At).currentProgram;(bt===void 0||bt.isReady())&&W.delete(At)}),W.size===0){X(R);return}setTimeout(ft,10)}ee.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Gc=null;function ym(R){Gc&&Gc(R)}function ef(){ss.stop()}function nf(){ss.start()}let ss=new Tp;ss.setAnimationLoop(ym),typeof self<"u"&&ss.setContext(self),this.setAnimationLoop=function(R){Gc=R,it.setAnimationLoop(R),R===null?ss.stop():ss.start()},it.addEventListener("sessionstart",ef),it.addEventListener("sessionend",nf),this.render=function(R,O){if(O!==void 0&&O.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(R,O);let $=it.enabled===!0&&it.isPresenting===!0,W=A!==null&&(k===null||$)&&A.begin(E,k);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(O),O=it.getCamera()),R.isScene===!0&&R.onBeforeRender(E,R,O,k),S=J.get(R,b.length),S.init(O),S.state.textureUnits=Xt.getTextureUnits(),b.push(S),pt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ct.setFromArrayCamera(O):Q.setFromProjectionMatrix(pt,In,O.reversedDepth),wt=this.localClippingEnabled,at=K.init(this.clippingPlanes,wt),w=ut.get(R,x.length),w.init(),x.push(w),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let At=E.xr.getDepthSensingMesh();At!==null&&Vc(At,O,-1/0,E.sortObjects)}Vc(R,O,0,E.sortObjects),w.finish(),D!==null&&D.updateLights(S.state.lightsArray),E.sortObjects===!0&&w.sort(Ut,Te),se=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,se&&Tt.addToRenderList(w,R),this.info.autoReset===!0&&this.info.reset(),at===!0&&K.beginShadows();let X=S.state.shadowsArray;if(ht.render(X,R,O),at===!0&&K.endShadows(),(W&&A.hasRenderPass())===!1){let At=w.opaque,dt=w.transmissive;if(S.setupLights(),O.isArrayCamera){let bt=O.cameras;if(dt.length>0)for(let Dt=0,Wt=bt.length;Dt<Wt;Dt++){let re=bt[Dt];rf(At,dt,R,re)}se&&Tt.render(R);for(let Dt=0,Wt=bt.length;Dt<Wt;Dt++){let re=bt[Dt];sf(w,R,re,re.viewport)}}else dt.length>0&&rf(At,dt,R,O),se&&Tt.render(R),sf(w,R,O)}k!==null&&P===0&&(Xt.updateMultisampleRenderTarget(k),Xt.updateRenderTargetMipmap(k)),W&&A.end(E),R.isScene===!0&&R.onAfterRender(E,R,O),mt.resetDefaultState(),G=-1,q=null,b.pop(),b.length>0?(S=b[b.length-1],Xt.setTextureUnits(S.state.textureUnits),at===!0&&K.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,D!==null&&D.renderEnd()};function Vc(R,O,$,W){if(R.visible===!1)return;if(R.layers.test(O.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(O);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){let At=O.isArrayCamera?ct:Q;if(!R.frustumCulled||R.intersectsFrustum(At)){W&&Lt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(pt);let dt=et.update(R),bt=R.material;bt.visible&&w.push(R,dt,bt,$,Lt.z,null,O)}}else if(R.isMesh||R.isLine||R.isPoints){let At=O.isArrayCamera?ct:Q;if(!R.frustumCulled||R.intersectsFrustum(At)){let dt=et.update(R),bt=R.material;if(W&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Lt.copy(R.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Lt.copy(dt.boundingSphere.center)),Lt.applyMatrix4(R.matrixWorld).applyMatrix4(pt)),Array.isArray(bt)){let Dt=dt.groups;for(let Wt=0,re=Dt.length;Wt<re;Wt++){let It=Dt[Wt],ne=bt[It.materialIndex];ne&&ne.visible&&w.push(R,dt,ne,$,Lt.z,It,O)}}else bt.visible&&w.push(R,dt,bt,$,Lt.z,null,O)}}}let ft=R.children;for(let At=0,dt=ft.length;At<dt;At++)Vc(ft[At],O,$,W)}function sf(R,O,$,W){let{opaque:X,transmissive:ft,transparent:At}=R;S.setupLightsView($),at===!0&&K.setGlobalState(E.clippingPlanes,$),W&&ot.viewport(tt.copy(W)),X.length>0&&Ya(X,O,$),ft.length>0&&Ya(ft,O,$),At.length>0&&Ya(At,O,$),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function rf(R,O,$,W){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let It=ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new wn(1,1,{generateMipmaps:!0,type:It?Jn:vn,minFilter:Ms,samples:Math.max(4,ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ae.workingColorSpace})}let ft=S.state.transmissionRenderTarget[W.id],At=W.viewport||tt;ft.setSize(At.z*E.transmissionResolutionScale,At.w*E.transmissionResolutionScale);let dt=E.getRenderTarget(),bt=E.getActiveCubeFace(),Dt=E.getActiveMipmapLevel();E.setRenderTarget(ft),E.getClearColor(Y),xt=E.getClearAlpha(),xt<1&&E.setClearColor(16777215,.5),E.clear(),se&&Tt.render($);let Wt=E.toneMapping;E.toneMapping=di;let re=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),at===!0&&K.setGlobalState(E.clippingPlanes,W),Ya(R,$,W),Xt.updateMultisampleRenderTarget(ft),Xt.updateRenderTargetMipmap(ft),ee.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let ne=0,Ue=O.length;ne<Ue;ne++){let we=O[ne],{object:xe,geometry:tn,material:Rt,group:hn}=we;if(Rt.side===Be&&xe.layers.test(W.layers)){let pe=Rt.side;Rt.side=Qe,Rt.needsUpdate=!0,af(xe,$,W,tn,Rt,hn),Rt.side=pe,Rt.needsUpdate=!0,It=!0}}It===!0&&(Xt.updateMultisampleRenderTarget(ft),Xt.updateRenderTargetMipmap(ft))}E.setRenderTarget(dt,bt,Dt),E.setClearColor(Y,xt),re!==void 0&&(W.viewport=re),E.toneMapping=Wt}function Ya(R,O,$){let W=O.isScene===!0?O.overrideMaterial:null;for(let X=0,ft=R.length;X<ft;X++){let At=R[X],{object:dt,geometry:bt,group:Dt}=At,Wt=At.material;Wt.allowOverride===!0&&W!==null&&(Wt=W),dt.layers.test($.layers)&&af(dt,O,$,bt,Wt,Dt)}}function af(R,O,$,W,X,ft){D!==null&&X.isNodeMaterial&&D.setObject(R,X),R.onBeforeRender(E,O,$,W,X,ft),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(E,O,$,W,R,ft),X.transparent===!0&&X.side===Be&&X.forceSinglePass===!1?(X.side=Qe,X.needsUpdate=!0,E.renderBufferDirect($,O,W,X,R,ft),X.side=Ji,X.needsUpdate=!0,E.renderBufferDirect($,O,W,X,R,ft),X.side=Be):E.renderBufferDirect($,O,W,X,R,ft),R.onAfterRender(E,O,$,W,X,ft)}function of(R){let O=0;for(let $ of R)$.texture!==null&&O++;return O}function Rr(R,O,$){O.isScene!==!0&&(O=te);let W=kt.get(R),X=S.state.lights,ft=S.state.shadowsArray,At=X.state.version,dt=j.getParameters(R,X.state,ft,O,$,S.state.lightProbeGridArray),bt=j.getProgramCacheKey(dt),Dt=W.programs;W.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let Wt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;W.envMap=I.get(R.envMap||W.environment,Wt),W.envMapRotation=W.environment!==null&&R.envMap===null?O.environmentRotation:R.envMapRotation,Dt===void 0&&(R.addEventListener("dispose",Zt),Dt=new Map,W.programs=Dt,W.programVariants=new Map);let re=Dt.get(bt);if(re!==void 0){if(W.currentProgram===re&&W.lightsStateVersion===At)return cf(R,dt),re}else dt.uniforms=j.getUniforms(R),D!==null&&R.isNodeMaterial&&D.build(R,$,dt),R.onBeforeCompile(dt,E),re=j.acquireProgram(dt,bt),Dt.set(bt,re),W.uniforms=dt.uniforms;let It=W.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(It.clippingPlanes=K.uniform),cf(R,dt),W.needsLights=wm(R),W.lightsStateVersion=At,W.needsLights&&(It.ambientLightColor.value=X.state.ambient,It.sunLights.value=X.state.sun,It.sunLightShadows.value=X.state.sunShadow,It.directionalLights.value=X.state.directional,It.directionalLightShadows.value=X.state.directionalShadow,It.spotLights.value=X.state.spot,It.spotLightShadows.value=X.state.spotShadow,It.rectAreaLights.value=X.state.rectArea,It.ltc_1.value=X.state.rectAreaLTC1,It.ltc_2.value=X.state.rectAreaLTC2,It.pointLights.value=X.state.point,It.pointLightShadows.value=X.state.pointShadow,It.hemisphereLights.value=X.state.hemi,It.sunShadowMatrix.value=X.state.sunShadowMatrix,It.sunShadowCascade.value=X.state.sunShadowCascade,It.directionalShadowMatrix.value=X.state.directionalShadowMatrix,It.spotLightMatrix.value=X.state.spotLightMatrix,It.spotLightMap.value=X.state.spotLightMap,It.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=of(S.state.lightProbeGridArray),W.currentProgram=re,W.uniformsList=null,re}function Mm(R,O,$,W,X){let ft=kt.get(R),At=ft.currentProgram.id+","+W+","+X,dt=ft.programVariants.get(At);return dt===void 0?(dt=Rr(R,O,$),ft.programVariants.set(At,dt)):(ft.currentProgram=dt,ft.uniformsList=null,ft.outputColorSpace=W,ft.toneMapping=X),dt}function lf(R){if(R.uniformsList===null){let O=R.currentProgram.getUniforms();R.uniformsList=gr.seqWithValue(O.seq,R.uniforms)}return R.uniformsList}function cf(R,O){let $=kt.get(R);$.outputColorSpace=O.outputColorSpace,$.batching=O.batching,$.batchingColor=O.batchingColor,$.instancing=O.instancing,$.instancingColor=O.instancingColor,$.instancingMorph=O.instancingMorph,$.skinning=O.skinning,$.morphTargets=O.morphTargets,$.morphNormals=O.morphNormals,$.morphColors=O.morphColors,$.morphTargetsCount=O.morphTargetsCount,$.numClippingPlanes=O.numClippingPlanes,$.numIntersection=O.numClipIntersection,$.vertexAlphas=O.vertexAlphas,$.vertexTangents=O.vertexTangents,$.toneMapping=O.toneMapping}function bm(R,O,$,W,X){O.isScene!==!0&&(O=te),Xt.resetTextureUnits();let ft=O.fog,At=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,dt=k===null?E.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:ae.workingColorSpace,bt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Dt=I.get(W.envMap||At,bt),Wt=W.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,re=!!$.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),It=!!$.morphAttributes.position,ne=!!$.morphAttributes.normal,Ue=!!$.morphAttributes.color,we=di;W.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(we=E.toneMapping);let xe=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,tn=xe!==void 0?xe.length:0,Rt=kt.get(W),hn=S.state.lights;if(at===!0&&(wt===!0||R!==q)){let Ae=R===q&&W.id===G;K.setState(W,R,Ae)}let pe=!1,rs=!1;W.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==hn.state.version||X.isBatchedMesh&&Rt.batching===!1||!X.isBatchedMesh&&Rt.batching===!0||X.isBatchedMesh&&Rt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Rt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Rt.instancing===!1||!X.isInstancedMesh&&Rt.instancing===!0||X.isSkinnedMesh&&Rt.skinning===!1||!X.isSkinnedMesh&&Rt.skinning===!0||X.isInstancedMesh&&Rt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Rt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Rt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Rt.instancingMorph===!1&&X.morphTexture!==null||Rt.envMap!==Dt||W.fog===!0&&Rt.fog!==ft||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==K.numPlanes||Rt.numIntersection!==K.numIntersection)||Rt.vertexAlphas!==Wt||Rt.vertexTangents!==re||Rt.morphTargets!==It||Rt.morphNormals!==ne||Rt.morphColors!==Ue||Rt.morphTargetsCount!==tn||Rt.numLightProbeGrids!==of(S.state.lightProbeGridArray)?pe=!0:(Rt.outputColorSpace!==dt||Rt.toneMapping!==we)&&(rs=!0):(pe=!0,Rt.__version=W.version);let en=Rt.currentProgram;(pe===!0||rs===!0)&&(en=rs===!0?Mm(W,O,X,dt,we):Rr(W,O,X),D&&W.isNodeMaterial&&D.onUpdateProgram(W,en,Rt));let Za=!1,Oi=!1,as=!1,ce=en.getUniforms(),Ze=Rt.uniforms;if(ot.useProgram(en.program)&&(Za=!0,Oi=!0,as=!0),W.id!==G&&(G=W.id,Oi=!0),Za||q!==R){ot.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ce.setValue(z,"projectionMatrix",R.projectionMatrix),ce.setValue(z,"viewMatrix",R.matrixWorldInverse);let Ve=ce.map.cameraPosition;Ve!==void 0&&Ve.setValue(z,$t.setFromMatrixPosition(R.matrixWorld)),ge.logarithmicDepthBuffer&&ce.setValue(z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ce.setValue(z,"isOrthographic",R.isOrthographicCamera===!0),q!==R&&(q=R,Oi=!0,as=!0)}if(Rt.needsLights&&(hn.state.sunShadowMap.length>0&&ce.setValue(z,"sunShadowMap",hn.state.sunShadowMap,Xt),hn.state.directionalShadowMap.length>0&&ce.setValue(z,"directionalShadowMap",hn.state.directionalShadowMap,Xt),hn.state.spotShadowMap.length>0&&ce.setValue(z,"spotShadowMap",hn.state.spotShadowMap,Xt),hn.state.pointShadowMap.length>0&&ce.setValue(z,"pointShadowMap",hn.state.pointShadowMap,Xt)),X.isSkinnedMesh){ce.setOptional(z,X,"bindMatrix"),ce.setOptional(z,X,"bindMatrixInverse");let Ae=X.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),ce.setValue(z,"boneTexture",Ae.boneTexture,Xt))}X.isBatchedMesh&&(ce.setOptional(z,X,"batchingTexture"),ce.setValue(z,"batchingTexture",X._matricesTexture,Xt),ce.setOptional(z,X,"batchingIdTexture"),ce.setValue(z,"batchingIdTexture",X._indirectTexture,Xt),ce.setOptional(z,X,"batchingColorTexture"),X._colorsTexture!==null&&ce.setValue(z,"batchingColorTexture",X._colorsTexture,Xt));let On=$.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&U.update(X,$,en),(Oi||Rt.receiveShadow!==X.receiveShadow)&&(Rt.receiveShadow=X.receiveShadow,ce.setValue(z,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(Ze.envMapIntensity.value=O.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=O1()),Oi){if(ce.setValue(z,"toneMappingExposure",E.toneMappingExposure),Rt.needsLights&&Sm(Ze,as),ft&&W.fog===!0&&lt.refreshFogUniforms(Ze,ft),lt.refreshMaterialUniforms(Ze,W,_t,Nt,S.state.transmissionRenderTarget[R.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let Ae=y,Ve=0;for(let ei of S.state.lightProbeGridArray)ei.texture!==null&&(Ae.textures[Ve]=ei.texture,Ae.min[Ve]=ei.boundingBox.min,Ae.max[Ve]=ei.boundingBox.max,Ae.resolution[Ve]=ei.resolution,Ae.intensity[Ve]=ei.intensity,Ve++);for(let ei in Ae)Ae[ei].length=Ve;Ze.probesSH.value=Ae.textures,Ze.probesMin.value=Ae.min,Ze.probesMax.value=Ae.max,Ze.probesResolution.value=Ae.resolution,Ze.probesIntensity.value=Ae.intensity}gr.upload(z,lf(Rt),Ze,Xt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(gr.upload(z,lf(Rt),Ze,Xt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ce.setValue(z,"center",X.center),ce.setValue(z,"modelViewMatrix",X.modelViewMatrix),ce.setValue(z,"normalMatrix",X.normalMatrix),ce.setValue(z,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Ae=W.uniformsGroups;for(let Ve=0,ei=Ae.length;Ve<ei;Ve++){let uf=Ae[Ve];vt.update(uf,en),vt.bind(uf,en)}}return en}function Sm(R,O){R.ambientLightColor.needsUpdate=O,R.sunLights.needsUpdate=O,R.sunLightShadows.needsUpdate=O,R.directionalLights.needsUpdate=O,R.directionalLightShadows.needsUpdate=O,R.pointLights.needsUpdate=O,R.pointLightShadows.needsUpdate=O,R.spotLights.needsUpdate=O,R.spotLightShadows.needsUpdate=O,R.rectAreaLights.needsUpdate=O,R.hemisphereLights.needsUpdate=O}function wm(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(R,O,$){let W=kt.get(R);W.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),kt.get(R.texture).__webglTexture=O,kt.get(R.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:$,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,O){let $=kt.get(R);$.__webglFramebuffer=O,$.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(R,O=0,$=0){k=R,N=O,P=$;let W=null,X=!1,ft=!1;if(R){let dt=kt.get(R);if(dt.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(z.FRAMEBUFFER,dt.__webglFramebuffer),tt.copy(R.viewport),gt.copy(R.scissor),St=R.scissorTest,ot.viewport(tt),ot.scissor(gt),ot.setScissorTest(St),G=-1;return}else if(dt.__webglFramebuffer===void 0)Xt.setupRenderTarget(R);else if(dt.__hasExternalTextures)Xt.rebindTextures(R,kt.get(R.texture).__webglTexture,kt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Wt=R.depthTexture;if(dt.__boundDepthTexture!==Wt){if(Wt!==null&&kt.has(Wt)&&(R.width!==Wt.image.width||R.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(R)}}let bt=R.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(ft=!0);let Dt=kt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Dt[O])?W=Dt[O][$]:W=Dt[O],X=!0):R.samples>0&&Xt.useMultisampledRTT(R)===!1?W=kt.get(R).__webglMultisampledFramebuffer:Array.isArray(Dt)?W=Dt[$]:W=Dt,tt.copy(R.viewport),gt.copy(R.scissor),St=R.scissorTest}else tt.copy(zt).multiplyScalar(_t).round(),gt.copy(Kt).multiplyScalar(_t).round(),St=le;if($!==0&&(W=L),ot.bindFramebuffer(z.FRAMEBUFFER,W)&&ot.drawBuffers(R,W),ot.viewport(tt),ot.scissor(gt),ot.setScissorTest(St),X){let dt=kt.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,dt.__webglTexture,$)}else if(ft){let dt=O;for(let bt=0;bt<R.textures.length;bt++){let Dt=kt.get(R.textures[bt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+bt,Dt.__webglTexture,$,dt)}}else if(R!==null&&$!==0){let dt=kt.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,dt.__webglTexture,$)}G=-1};function hf(R){let O=kt.get(R);return(O.__readFormat!==R.format||O.__readType!==R.type)&&(O.__readFormat=R.format,O.__readType=R.type,O.__formatReadable=ge.textureFormatReadable(R.format),O.__typeReadable=ge.textureTypeReadable(R.type)),O}this.readRenderTargetPixels=function(R,O,$,W,X,ft,At,dt=0){if(!(R&&R.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=kt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&At!==void 0&&(bt=bt[At]),Array.isArray(bt)&&(bt=bt[0]),bt){let Dt=ot.getBoundFramebuffer(z.READ_FRAMEBUFFER);ot.bindFramebuffer(z.READ_FRAMEBUFFER,bt);try{let Wt=R.textures[dt],re=Wt.format,It=Wt.type;R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+dt);let ne=hf(Wt);if(ne.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ne.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=R.width-W&&$>=0&&$<=R.height-X&&z.readPixels(O,$,W,X,rt.convert(re),rt.convert(It),ft)}finally{ot.bindFramebuffer(z.READ_FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(R,O,$,W,X,ft,At,dt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=kt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&At!==void 0&&(bt=bt[At]),Array.isArray(bt)&&(bt=bt[0]),bt)if(O>=0&&O<=R.width-W&&$>=0&&$<=R.height-X){let Dt=ot.getBoundFramebuffer(z.READ_FRAMEBUFFER);ot.bindFramebuffer(z.READ_FRAMEBUFFER,bt);let Wt=R.textures[dt],re=Wt.format,It=Wt.type;R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+dt);let ne=hf(Wt);if(ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ue=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ue),z.bufferData(z.PIXEL_PACK_BUFFER,ft.byteLength,z.STREAM_READ),z.readPixels(O,$,W,X,rt.convert(re),rt.convert(It),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(z.READ_FRAMEBUFFER,Dt);let we=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await qd(z,we,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ue),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ft),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Ue),z.deleteSync(we),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,O=null,$=0){let W=Math.pow(2,-$),X=Math.floor(R.image.width*W),ft=Math.floor(R.image.height*W),At=O!==null?O.x:0,dt=O!==null?O.y:0;Xt.setTexture2D(R,0),ot.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,$,0,0,At,dt,X,ft),ot.unbindTexture()},this.copyTextureToTexture=function(R,O,$=null,W=null,X=0,ft=0){let At,dt,bt,Dt,Wt,re,It,ne,Ue,we=R.isCompressedTexture?R.mipmaps[ft]:R.image;if($!==null)At=$.max.x-$.min.x,dt=$.max.y-$.min.y,bt=$.isBox3?$.max.z-$.min.z:1,Dt=$.min.x,Wt=$.min.y,re=$.isBox3?$.min.z:0;else{let ce=Math.pow(2,-X);At=Math.floor(R.width*ce),dt=Math.floor(R.height*ce),R.isDataArrayTexture?bt=we.depth:R.isData3DTexture?bt=Math.floor(we.depth*ce):bt=1,Dt=0,Wt=0,re=0}W!==null?(It=W.x,ne=W.y,Ue=W.z):(It=0,ne=0,Ue=0);let xe=rt.convert(O.format),tn=rt.convert(O.type),Rt;O.isData3DTexture?(Xt.setTexture3D(O,0),Rt=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Xt.setTexture2DArray(O,0),Rt=z.TEXTURE_2D_ARRAY):(Xt.setTexture2D(O,0),Rt=z.TEXTURE_2D),ot.activeTexture(z.TEXTURE0),ot.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),ot.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ot.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let hn=ot.getParameter(z.UNPACK_ROW_LENGTH),pe=ot.getParameter(z.UNPACK_IMAGE_HEIGHT),rs=ot.getParameter(z.UNPACK_SKIP_PIXELS),en=ot.getParameter(z.UNPACK_SKIP_ROWS),Za=ot.getParameter(z.UNPACK_SKIP_IMAGES);ot.pixelStorei(z.UNPACK_ROW_LENGTH,we.width),ot.pixelStorei(z.UNPACK_IMAGE_HEIGHT,we.height),ot.pixelStorei(z.UNPACK_SKIP_PIXELS,Dt),ot.pixelStorei(z.UNPACK_SKIP_ROWS,Wt),ot.pixelStorei(z.UNPACK_SKIP_IMAGES,re);let Oi=R.isDataArrayTexture||R.isData3DTexture,as=O.isDataArrayTexture||O.isData3DTexture;if(R.isDepthTexture){let ce=kt.get(R),Ze=kt.get(O),On=kt.get(ce.__renderTarget),Ae=kt.get(Ze.__renderTarget);ot.bindFramebuffer(z.READ_FRAMEBUFFER,On.__webglFramebuffer),ot.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Ve=0;Ve<bt;Ve++)Oi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,kt.get(R).__webglTexture,X,re+Ve),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,kt.get(O).__webglTexture,ft,Ue+Ve)),z.blitFramebuffer(Dt,Wt,Dt+At,Wt+dt,It,ne,It+At,ne+dt,z.DEPTH_BUFFER_BIT,z.NEAREST);ot.bindFramebuffer(z.READ_FRAMEBUFFER,null),ot.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(X!==0||R.isRenderTargetTexture||kt.has(R)){let ce=kt.get(R),Ze=kt.get(O);ot.bindFramebuffer(z.READ_FRAMEBUFFER,B),ot.bindFramebuffer(z.DRAW_FRAMEBUFFER,H);for(let On=0;On<bt;On++)Oi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ce.__webglTexture,X,re+On):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ce.__webglTexture,X),as?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ze.__webglTexture,ft,Ue+On):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ze.__webglTexture,ft),X!==0?z.blitFramebuffer(Dt,Wt,Dt+At,Wt+dt,It,ne,It+At,ne+dt,z.COLOR_BUFFER_BIT,z.NEAREST):as?z.copyTexSubImage3D(Rt,ft,It,ne,Ue+On,Dt,Wt,At,dt):z.copyTexSubImage2D(Rt,ft,It,ne,Dt,Wt,At,dt);ot.bindFramebuffer(z.READ_FRAMEBUFFER,null),ot.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else as?R.isDataTexture||R.isData3DTexture?z.texSubImage3D(Rt,ft,It,ne,Ue,At,dt,bt,xe,tn,we.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(Rt,ft,It,ne,Ue,we.width,we.height,bt,xe,we.data):z.texSubImage3D(Rt,ft,It,ne,Ue,At,dt,bt,xe,tn,we):R.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ft,It,ne,At,dt,xe,tn,we.data):R.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ft,It,ne,we.width,we.height,xe,we.data):z.texSubImage2D(z.TEXTURE_2D,ft,It,ne,At,dt,xe,tn,we);ot.pixelStorei(z.UNPACK_ROW_LENGTH,hn),ot.pixelStorei(z.UNPACK_IMAGE_HEIGHT,pe),ot.pixelStorei(z.UNPACK_SKIP_PIXELS,rs),ot.pixelStorei(z.UNPACK_SKIP_ROWS,en),ot.pixelStorei(z.UNPACK_SKIP_IMAGES,Za),ft===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&z.generateMipmap(Rt),ot.unbindTexture()},this.initRenderTarget=function(R){kt.get(R).__webglFramebuffer===void 0&&Xt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Xt.setTextureCube(R,0):R.isData3DTexture?Xt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Xt.setTexture2DArray(R,0):Xt.setTexture2D(R,0),ot.unbindTexture()},this.resetState=function(){N=0,P=0,k=null,ot.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};function ue(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new he;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in f.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(f.attributes[g]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in f.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(f.morphAttributes[g]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let g=0;g<p.count;++g)f.push(p.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Op(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let p=[];for(let _=0;_<a[h].length;++_)p.push(a[h][_][u]);let g=Op(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Op(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?mn:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new ye(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,p=h.count;u<p;u++)for(let g=0;g<e;g++){let _=h.getComponent(u,g);o.setComponent(u+f,g,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var B1=new Float64Array(1),RS=new Int32Array(B1.buffer);var Oa=(i,t,e=7,n=2)=>`<circle cx="${i}" cy="${t}" r="${e}" fill="#fff"/><circle cx="${i+n}" cy="${t+1}" r="${e*.55}" fill="#1b1512"/>`,xi=(i=50,t=13,e,n)=>Oa(50-t,i,e,n)+Oa(50+t,i,e,n),Fa=(i=66,t=12,e="#1b1512")=>`<path d="M${50-t} ${i}q${t} ${t*1.1} ${t*2} 0" fill="none" stroke="${e}" stroke-width="4" stroke-linecap="round"/>`,vc=(i=63,t=13)=>`<path d="M${50-t} ${i}h${t*2}q-2 ${t*1.2} -${t} ${t*1.2}t-${t} -${t*1.2}z" fill="#5a1420"/><path d="M${50-t+2} ${i}h${t*2-4}v4h-${t*2-4}z" fill="#fff"/>`,Bp=(i=62,t="#ff6b5e")=>`<circle cx="26" cy="${i}" r="5" fill="${t}" opacity=".5"/><circle cx="74" cy="${i}" r="5" fill="${t}" opacity=".5"/>`,zp=[{name:"Uva",bg:"#2f6b3c",art:`<path d="M50 22q-2-10 6-16" stroke="#7a4a22" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M52 18q14-14 28-4q-12 12-28 4z" fill="#6fae3a"/><circle cx="50" cy="56" r="35" fill="#c4e05a"/><ellipse cx="36" cy="37" rx="9" ry="5" fill="#eef9b0" transform="rotate(-32 36 37)"/>${xi(54)}${vc(66)}`},{name:"Gamba",bg:"#0f6c7a",art:`<path d="M36 26Q22 2 8 12M62 26Q78 0 92 14" stroke="#d8452e" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M50 18c26 0 34 20 32 42S64 92 44 90c10-6 10-10 6-14C28 76 18 62 18 48S30 18 50 18z" fill="#ff7a59"/><path d="M80 48q-10 6-24 4M80 62q-10 4-22 0M74 76q-8 0-16-6" stroke="#d8452e" stroke-width="4" fill="none" stroke-linecap="round"/>${Oa(34,42,8,-2)}${Oa(54,38,8,-2)}<path d="M28 58q10 8 20 0" stroke="#5a1420" stroke-width="4" fill="none" stroke-linecap="round"/>`},{name:"Corcho",bg:"#7b2436",art:`<path d="M24 34q0-20 26-20t26 20l-8 12H32z" fill="#e2b47c"/><path d="M32 46h36l6 40q-24 10-48 0z" fill="#d19a5b"/><path d="M30 44h40" stroke="#a9743a" stroke-width="4"/><g fill="#a9743a"><circle cx="40" cy="26" r="2.5"/><circle cx="60" cy="24" r="2"/><circle cx="34" cy="78" r="2.5"/><circle cx="66" cy="74" r="2.5"/></g>${xi(56,11,7,0)}${Fa(70,9)}`},{name:"Polvor\xF3n",bg:"#a63d6f",art:`<path d="M10 44l14 6-14 14zM90 44l-14 6 14 14z" fill="#fff3d6"/><rect x="18" y="26" width="64" height="56" rx="26" fill="#f7dfb0"/><path d="M24 38q26-16 52 0" stroke="#fff8e6" stroke-width="7" fill="none" stroke-linecap="round"/><g fill="#c98d4b"><circle cx="34" cy="74" r="2"/><circle cx="66" cy="72" r="2.4"/><circle cx="52" cy="78" r="2"/></g>${xi(52,12)}${Bp(62)}${Fa(63,8)}`},{name:"Aceituna",bg:"#c94f2c",art:`<ellipse cx="50" cy="54" rx="31" ry="37" fill="#7d9a34"/><ellipse cx="50" cy="20" rx="10" ry="7" fill="#e2422f"/><ellipse cx="36" cy="34" rx="7" ry="4" fill="#b8cf70" transform="rotate(-35 36 34)"/>${xi(50,12)}<path d="M31 40l12 4M69 40l-12 4" stroke="#35430f" stroke-width="4" stroke-linecap="round"/>${Fa(68,9)}`},{name:"Turr\xF3n",bg:"#e0a92e",art:`<rect x="17" y="20" width="66" height="66" rx="9" fill="#8a4a24"/><rect x="17" y="20" width="66" height="14" rx="7" fill="#fff0d0"/><g fill="#f1cf94"><ellipse cx="29" cy="74" rx="6" ry="4"/><ellipse cx="73" cy="78" rx="6" ry="4" transform="rotate(-30 73 78)"/><ellipse cx="72" cy="42" rx="5" ry="3"/></g>${xi(53,13)}${vc(66,11)}`},{name:"Rosc\xF3n",bg:"#3d4fa3",art:`<circle cx="50" cy="52" r="36" fill="#dd9a4c"/><path d="M20 38a36 36 0 0 1 60 0l-8 4a26 26 0 0 0-44 0z" fill="#fff4dc"/><g><circle cx="30" cy="28" r="5" fill="#e2422f"/><circle cx="50" cy="20" r="5" fill="#5fae48"/><circle cx="70" cy="28" r="5" fill="#f28a1e"/></g>${xi(54,13)}<circle cx="50" cy="72" r="7" fill="#5a1420"/>`},{name:"Burbuja",bg:"#174f73",art:`<circle cx="50" cy="52" r="36" fill="#9fdcee"/><path d="M24 44a28 28 0 0 1 18-20" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="83" cy="20" r="7" fill="#9fdcee"/><circle cx="93" cy="36" r="4" fill="#9fdcee"/>${xi(52,13,8)}${Fa(68,8)}${Bp(66,"#ff9ec0")}`},{name:"Croqueta",bg:"#2d7d6b",art:`<rect x="22" y="14" width="56" height="76" rx="28" fill="#c97a26"/><g fill="#eaa94c"><circle cx="34" cy="30" r="3"/><circle cx="52" cy="22" r="3"/><circle cx="68" cy="34" r="3"/><circle cx="30" cy="66" r="3"/><circle cx="70" cy="70" r="3"/><circle cx="50" cy="82" r="3"/><circle cx="60" cy="40" r="2"/></g>${xi(48,11)}${vc(62,10)}`},{name:"Carb\xF3n",bg:"#d9d2c3",art:`<path d="M28 22l26-10 26 18 8 32-18 24-36 4-22-22 2-28z" fill="#2c2a33"/><path d="M28 22l14 14 38-6M42 36l-8 20" stroke="#4d4a58" stroke-width="4" fill="none"/>${xi(54,13,8)}<path d="M38 74q12-9 24 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`},{name:"Mandarina",bg:"#5b3a8c",art:`<circle cx="50" cy="56" r="34" fill="#ff9326"/><path d="M50 24q-10-16-26-10q6 14 26 10z" fill="#4c9a3c"/><g fill="#d96f0c"><circle cx="28" cy="70" r="2"/><circle cx="72" cy="72" r="2"/><circle cx="64" cy="34" r="2"/></g>${Oa(37,52)}<path d="M57 53q7-7 14 0" stroke="#1b1512" stroke-width="4" fill="none" stroke-linecap="round"/>${Fa(66,12)}`},{name:"Campana",bg:"#1f7f8e",art:`<circle cx="50" cy="84" r="8" fill="#b57a10"/><path d="M50 12c22 0 26 20 27 38l10 24q-37 12-74 0l10-24c1-18 5-38 27-38z" fill="#f4c23c"/><path d="M34 26q-6 8-6 20" stroke="#fff0b8" stroke-width="6" fill="none" stroke-linecap="round"/>${xi(48,12)}${vc(60,10)}`}],Ba=i=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="256" height="256"><circle cx="50" cy="50" r="50" fill="${zp[i].bg}"/><g transform="translate(9 9) scale(.82)">${zp[i].art}</g></svg>`,za=i=>"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(i),kp=["#e4412f","#f2b632","#3fa7d6","#7fc241","#f277a8","#ff8330","#8f6be0","#20b39a","#f5efe0","#c23b78","#4c66d9","#a3642f"],Mc=[{name:"Rojos",c:"#e4412f"},{name:"Dorados",c:"#f2b632"},{name:"Azules",c:"#3fa7d6"},{name:"Verdes",c:"#7fc241"}],ln=i=>i.team>=0?Mc[i.team].c:kp[i.n%kp.length],Di=(i,t)=>`<path d="${i}" fill="${t}" stroke="#fff" stroke-width="4" stroke-linejoin="round" paint-order="stroke"/>`,z1={cava:`${Di("M32 5l22 22v13L32 19 10 40V27z","#ffd23f")}${Di("M32 25l22 22v13L32 39 10 60V47z","#ff7a2f")}`,uva:'<circle cx="32" cy="34" r="23" fill="none" stroke="#fff" stroke-width="9"/><circle cx="32" cy="34" r="23" fill="none" stroke="#1b1512" stroke-width="4"/><path d="M32 2v16M32 50v14M0 34h16M48 34h16" stroke="#fff" stroke-width="9"/><path d="M32 4v13M32 51v11M2 34h13M49 34h13" stroke="#1b1512" stroke-width="4"/><circle cx="32" cy="35" r="12.5" fill="#b6dc3c"/><ellipse cx="27.5" cy="30" rx="4" ry="2.4" fill="#f3fbc4" transform="rotate(-35 27.500 30)"/><path d="M32 23q0-6 6-7" stroke="#6a3f1c" stroke-width="3.5" fill="none" stroke-linecap="round"/>',turron:`${Di("M8 47q-6-9 5-11 2-9 12-6 7-7 15-1 11-3 12 7 11 3 5 12-3 8-12 6-7 7-15 2-9 5-13-2-7 1-9-7z","#8a4a24")}<path d="M16 26l17-9 16 8-17 9z" fill="#fff0d0"/><path d="M16 26l16 8v13l-16-8z" fill="#c9884c"/><path d="M32 34l17-9v13l-17 9z" fill="#a9693d"/><g fill="#fff0d0"><circle cx="22" cy="35" r="2.4"/><circle cx="28" cy="41" r="2"/><circle cx="41" cy="36" r="2.4"/></g><path d="M9 14l5 6M32 5v7M55 14l-5 6" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>`,confeti:`${Di("M3 33q13-18 29-18t29 18q-13 18-29 18T3 33z","#fff")}<circle cx="32" cy="33" r="12" fill="#2b2a33"/><circle cx="36" cy="29" r="3.5" fill="#fff"/><path d="M9 58L55 8" stroke="#fff" stroke-width="13" stroke-linecap="round"/><path d="M9 58L55 8" stroke="#e4412f" stroke-width="7" stroke-linecap="round"/><g><rect x="8" y="9" width="8" height="8" fill="#ffd23f" transform="rotate(20 12 13)"/><rect x="50" y="48" width="8" height="8" fill="#5ec8ff" transform="rotate(35 54 52)"/><circle cx="26" cy="7" r="4" fill="#ff8ac0"/><circle cx="38" cy="58" r="4" fill="#8fe04a"/></g>`,burbuja:`${Di("M32 4l23 8v18q0 20-23 31Q9 50 9 30V12z","#38b6ff")}<path d="M32 10l17 6v14q0 15-17 24z" fill="#1d8fe0"/><path d="M17 19v10q0 7 5 13" stroke="#d9f5ff" stroke-width="5" fill="none" stroke-linecap="round"/>`,campana:`${Di("M5 55q0-7 7-7h30q9 0 9-9V24q0-7 6-7t6 7q0 7-1 12-3 21-20 21H8q-3 0-3-2z","#f4c26a")}<circle cx="25" cy="32" r="20" fill="#e4572f" stroke="#fff" stroke-width="4"/><path d="M25 33q0-5 5-4 6 2 3 9-5 7-13 3-9-7-3-17 8-9 18-3" fill="none" stroke="#ffd9a8" stroke-width="4" stroke-linecap="round"/><path d="M54 19l-3-11M60 19l3-11" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M54 19l-3-11M60 19l3-11" stroke="#c98d3a" stroke-width="2.5" stroke-linecap="round"/><circle cx="57" cy="25" r="2.4" fill="#1b1512"/>`,cohete:`<g transform="rotate(45 32 32)">${Di("M25 48q7 22 14 0z","#ffd23f")}${Di("M20 32L8 47v8l14-6zM44 32l12 15v8l-14-6z","#c92f20")}${Di("M32-3q15 12 13 33 0 12-4 20H23q-4-8-4-20Q17 9 32-3z","#ff5140")}<path d="M32-3q9 7 12 18H20q3-11 12-18z" fill="#fff"/><circle cx="32" cy="27" r="7" fill="#7fd0ff" stroke="#fff" stroke-width="3"/></g>`},ka=i=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-3 -3 70 70">${z1[i]||""}</svg>`,bc=(()=>{let i="",t=0;return[3,4,3,2].forEach((e,n)=>{for(let s=0;s<e;s++){let r=50+(s-(e-1)/2)*19.5,a=36+n*16.3;i+=`<g class="g" style="--i:${t++}"><circle cx="${r}" cy="${a}" r="10.6" fill="#c4e05a"/><ellipse cx="${r-3.6}" cy="${a-4}" rx="3.4" ry="1.9" fill="#f3fbc4" transform="rotate(-35 ${r-3.6} ${a-4})"/></g>`}}),`<svg xmlns="http://www.w3.org/2000/svg" viewBox="8 0 86 98"><path d="M50 30Q48 14 58 6" stroke="#a9743a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M54 20q18-20 36-6q-14 18-36 6z" fill="#6fae3a"/>${i}</svg>`})(),Sc=(i,t)=>i.ph&&i.ph!==!0&&t?`/api/r/${t}/photo?id=${i.id}&v=${i.ph}`:i.photo||za(Ba(i.av||0)),yc=new Map;function Lu(i){return yc.has(i)||yc.set(i,new Promise((t,e)=>{let n=new Image;n.onload=()=>t(n),n.onerror=()=>{yc.delete(i),e()},n.src=i})),yc.get(i)}var _i=i=>{let t=document.createElement("template");return t.innerHTML=i.trim(),t.content.firstElementChild},$e=i=>String(i).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),wc=i=>{let t=Math.floor(i/6e4),e=i%6e4/1e3;return(t?t+":"+e.toFixed(2).padStart(5,"0"):e.toFixed(2)).replace(".",",")};var Ha=new F;function Dn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Ha.copy(t),Ha[n]=0,Ha.normalize();let c=.5*a/(a+o),h=1-Ha.angleTo(i)/l;return Math.sign(Ha[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Ec=class i extends an{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new F,c=new F,h=new F(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,g=f.length/6,_=new F,d=.5/a;for(let m=0,M=0;m<f.length;m+=3,M+=2)switch(l.fromArray(f,m),c.copy(l),c.x-=Math.sign(c.x)*d,c.y-=Math.sign(c.y)*d,c.z-=Math.sign(c.z)*d,c.normalize(),f[m+0]=h.x*Math.sign(l.x)+c.x*r,f[m+1]=h.y*Math.sign(l.y)+c.y*r,f[m+2]=h.z*Math.sign(l.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/g)){case 0:_.set(1,0,0),p[M+0]=Dn(_,c,"z","y",r,n),p[M+1]=1-Dn(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),p[M+0]=1-Dn(_,c,"z","y",r,n),p[M+1]=1-Dn(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),p[M+0]=1-Dn(_,c,"x","z",r,t),p[M+1]=Dn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),p[M+0]=1-Dn(_,c,"x","z",r,t),p[M+1]=1-Dn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),p[M+0]=1-Dn(_,c,"x","y",r,t),p[M+1]=1-Dn(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),p[M+0]=Dn(_,c,"x","y",r,t),p[M+1]=1-Dn(_,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Hp=new F,Gp=new Sn,Vp=new Wn(0,0,0,"YXZ"),Du=new F(1,1,1),Nu=new oe,Tc=new oe,Ac=new oe().makeScale(0,0,0),Qt=(i,t,e=0)=>{i=i.index?i.toNonIndexed():i;let n=i.attributes.position.count,s=new Float32Array(n*3),r=new Ft(t),a=new Float32Array(n).fill(e);for(let o=0;o<n;o++)r.toArray(s,o*3);return i.setAttribute("color",new ye(s,3)),i.setAttribute("tint",new ye(a,1)),i.deleteAttribute("uv"),i},Wp=(i,t,e,n,s,r,a,o=2)=>new Ec(i,t,e,o,n).translate(s,r,a),Xp=(i,t,e,n,s,r=1,a=1,o=0)=>{let l=i.attributes.position;for(let c=0;c<l.count;c++){let h=Math.max(0,Math.min(1,(l.getZ(c)-t)/(e-t)));l.setX(c,l.getX(c)*(n+(s-n)*h)),l.setY(c,o+(l.getY(c)-o)*(r+(a-r)*h))}return i.computeVertexNormals(),i},k1=(i,t,e,n=8)=>{let s=new F().subVectors(t,i),r=new Le(e,e,s.length(),n);return r.applyQuaternion(new Sn().setFromUnitVectors(new F(0,1,0),s.clone().normalize())),r.translate((i.x+t.x)/2,(i.y+t.y)/2,(i.z+t.z)/2)},qp=(i,t,e)=>new F(i,t,e),yr="#25242d",Fu="#d5dbe2",ws="#fff4dc",Yp="#ffc93c";function Ou(i,t,e){if(e>1)return ue([Qt(new Le(i,i,t,12).rotateZ(Math.PI/2),yr),Qt(new Le(i*.55,i*.55,t*1.03,8).rotateZ(Math.PI/2),Fu)]);let n=t/2,s=e?14:26,r=[[.55,-n],[.86,-n],[.97,-n*.72],[1,-n*.3],[1,n*.3],[.97,n*.72],[.86,n],[.55,n]].map(([o,l])=>new st(o*i,l)),a=[Qt(new _s(r,s).rotateZ(Math.PI/2),yr),Qt(new Le(i*.56,i*.56,t*.82,s).rotateZ(Math.PI/2),Fu),Qt(new Le(i*.2,i*.2,t*1.06,8).rotateZ(Math.PI/2),Yp)];for(let o=0;o<5;o++)a.push(Qt(new an(t*.94,i*.5,i*.13).translate(0,i*.32,0).rotateX(o/5*6.283),"#8d949e"));return ue(a)}var Zp=[[-1.03,.43,-1.2,.43,.44],[1.03,.43,-1.2,.43,.44],[-1.12,.54,1.12,.54,.62],[1.12,.54,1.12,.54,.62]];function Jp(i){let t=i?1:3,e=[],n=i>1?(s,r,a,o,l,c,h)=>Math.min(s,r,a)<.33?new an(s,r,a).translate(l,c,h):Wp(s,r,a,o,l,c,h,1):Wp;e.push(Qt(n(1.75,.16,3.5,.07,0,.3,0,t),yr)),e.push(Qt(Xp(n(1.28,.5,1.75,.2,0,.58,-1.12,t),-2,-.25,.62,1.05,.62,1.12,.34),"#fff",1)),e.push(Qt(Xp(n(.36,.06,1.7,.03,0,.86,-1.1,t),-2,-.25,.7,1.1,1,1).rotateX(.115).translate(0,-.075,0),ws)),e.push(Qt(n(2,.2,.3,.1,0,.34,-2.02,t),ws),Qt(n(1.2,.12,.34,.06,0,.5,-2.02,t),"#fff",1));for(let s of[-1,1])e.push(Qt(n(.5,.42,1.35,.19,s*.86,.5,0,t),"#fff",1),Qt(n(.1,.1,1.05,.05,s*1.1,.58,0,t),ws)),e.push(Qt(new Le(.15,.19,.95,i?8:14).rotateX(1.25).translate(s*.36,.82,1.72),Fu),Qt(new Le(.11,.11,.04,8).rotateX(1.25).translate(s*.36,.975,2.17),"#3a3036")),e.push(Qt(new xn(.13,i?6:12,i?5:8).translate(s*.4,.66,-1.83),Yp)),e.push(Qt(n(.09,.55,.3,.04,s*.55,1.12,1.55,t),yr)),e.push(Qt(k1(qp(s*.42,1.36,.32),qp(s*.3,1.12,-.34),.1,i?6:10),"#fff",1),Qt(new xn(.15,i?6:12,i?5:8).translate(s*.27,1.12,-.38),ws));return e.push(Qt(n(1.1,.95,.3,.14,0,.98,.92,t).rotateX(-.1),yr),Qt(n(.9,.5,.75,.14,0,.66,1.38,t),"#4b4a57")),e.push(Qt(n(1.95,.1,.48,.05,0,1.42,1.62,t),"#fff",1),Qt(n(.09,.32,.56,.04,-.98,1.45,1.62,t),ws),Qt(n(.09,.32,.56,.04,.98,1.45,1.62,t),ws)),e.push(Qt(new Yn(.27,.05,i?5:8,i?10:20).rotateX(-.45).translate(0,1.08,-.44),yr)),e.push(Qt(new Pi(.36,.42,i?4-i:6,i?8:16).translate(0,1.18,.4),"#fff",1),Qt(new Le(.24,.28,.14,12).translate(0,1.66,.38),ws)),e}var $p=i=>ue([...Jp(i),...Zp.map(([t,e,n,s,r])=>Ou(s,r,i).translate(t,e,n))]),H1,Kp=()=>H1||={fleet:$p(1),far:$p(2),hero:ue(Jp(!1)),wf:Ou(.43,.44),wr:Ou(.54,.62),flame:ue([-1,1].flatMap(i=>[Qt(new $n(.24,1.5,8).rotateX(Math.PI/2).translate(i*.36,1,2.9),"#ff8a1e"),Qt(new $n(.13,1,8).rotateX(Math.PI/2).translate(i*.36,1,2.68),"#fff2b0")])),bub:new xn(2.5,20,14).translate(0,1.4,0),sh:new je(4.6,5.8).rotateX(-Math.PI/2)},Rc;function G1(){if(Rc)return Rc;let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);return e.addColorStop(0,"#ffffff"),e.addColorStop(.45,"#d2d2d8"),e.addColorStop(.62,"#8f8c9c"),e.addColorStop(1,"#4e4a60"),t.fillStyle=e,t.fillRect(0,0,256,256),e=t.createRadialGradient(92,66,2,92,66,70),e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.28,"rgba(255,255,255,.75)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,256,256),e=t.createRadialGradient(128,128,96,128,128,128),e.addColorStop(0,"rgba(255,220,190,0)"),e.addColorStop(1,"rgba(255,220,190,.5)"),t.fillStyle=e,t.fillRect(0,0,256,256),Rc=new Ln(i),Rc}function Pc(i={},t=null){let e=new Tn({matcap:G1(),vertexColors:!0,...i});return e.onBeforeCompile=n=>{n.uniforms.uT={value:t||new Ft("#fff")},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float tint;
uniform vec3 uT;`).replace("#include <color_vertex>",`vColor = vec4(1.0);
#ifdef USE_INSTANCING_COLOR
 vec3 tc = instanceColor.rgb;
#else
 vec3 tc = uT;
#endif
 vColor.rgb = color * mix(vec3(1.0), tc, tint);`),n.fragmentShader=n.fragmentShader.replace("vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;","vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb * 1.35 + smoothstep(.9, 1.0, matcapColor.g) * .5;")},e.customProgramCacheKey=()=>"kart"+(i.transparent?"t":""),e}var Uu,jp=()=>{if(Uu)return Uu;let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,14,64,64,62);return e.addColorStop(0,"rgba(0,0,0,.62)"),e.addColorStop(.6,"rgba(0,0,0,.34)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Uu=new Ln(i)},ts=192,es=264;function Mr(i,t,e,n,s){i.clearRect(t,e,ts,es),i.save(),i.translate(t,e),i.scale(.75,.75),i.save(),i.beginPath(),i.arc(128,224,118,0,7),i.fillStyle="#fff",i.fill(),i.beginPath(),i.arc(128,224,112,0,7),i.fillStyle=n,i.fill(),i.beginPath(),i.arc(128,224,101,0,7),i.clip(),s&&i.drawImage(s,27,123,202,202),i.restore(),i.save(),i.translate(128,122),i.rotate(-.12),i.beginPath(),i.moveTo(0,-104),i.lineTo(54,8),i.quadraticCurveTo(0,28,-54,8),i.closePath(),i.fillStyle=n,i.fill(),i.save(),i.clip(),i.strokeStyle="rgba(255,244,220,.95)",i.lineWidth=13;for(let r=-1;r<4;r++)i.beginPath(),i.moveTo(-60,-60+r*34),i.lineTo(60,-92+r*34),i.stroke();i.restore(),i.strokeStyle="#fff",i.lineWidth=5,i.lineJoin="round",i.stroke(),i.restore(),i.beginPath(),i.arc(114,21,18,0,7),i.fillStyle="#fff4dc",i.fill(),i.restore()}var Lc=(i,t)=>Lu(Sc(i,t)).catch(()=>Lu(za(Ba(i.av||0)))),V1=`attribute vec3 iPos; attribute vec4 iInfo; varying vec2 vUv; uniform vec2 uGrid; uniform float uSize;
void main(){ float c = mod(iInfo.x, uGrid.x), r = floor(iInfo.x / uGrid.x); vUv = vec2((c + uv.x) / uGrid.x, 1.0 - (r + 1.0 - uv.y) / uGrid.y);
 vec4 mv = viewMatrix * vec4(iPos, 1.0); vec2 q = position.xy * vec2(1.85 / iInfo.z, 2.55 * iInfo.z) * uSize * iInfo.w; float s = sin(iInfo.y), k = cos(iInfo.y); mv.xy += vec2(q.x * k - q.y * s, q.x * s + q.y * k); gl_Position = projectionMatrix * mv; }`,W1=`uniform sampler2D map; uniform float uA; varying vec2 vUv; void main(){ vec4 c = texture2D(map, vUv); if (c.a < .4) discard; gl_FragColor = vec4(c.rgb, uA); #include <colorspace_fragment>
}`.replace("uA); #include",`uA);
#include`),Cc=class{constructor(t,e,{code:n,big:s,opacity:r=1}){let a=this.n=Math.max(1,e.length),o=Kp(),l=r<1,c=s?o.fleet:o.far;this.i=new Map(e.map((v,y)=>[v.id,y])),this.m=[];let h=(v,y,w=0)=>{let S=new Xn(v,y,a);S.frustumCulled=!1,S.renderOrder=w,S.instanceMatrix.setUsage(La);for(let x=0;x<a;x++)S.setMatrixAt(x,Ac);return t.add(S),this.m.push(S),S};this.sh=h(o.sh,new Ce({map:jp(),transparent:!0,depthWrite:!1,opacity:l?.5:1}),1),l&&(this.pre=h(c,new Ce({colorWrite:!1,transparent:!0}),2)),this.body=h(c,Pc(l?{transparent:!0,opacity:r,depthWrite:!1}:{}),3),this.pre&&(this.pre.instanceMatrix=this.body.instanceMatrix);let f=new Ft;e.forEach((v,y)=>this.body.setColorAt(y,f.set(ln(v)))),this.fl=h(o.flame,new Ce({vertexColors:!0,transparent:l,opacity:l?.7:1}),4),this.bub=h(o.bub,new Ce({color:"#8fe0ff",transparent:!0,opacity:l?.16:.3,depthWrite:!1}),6);let u=Math.min(a,8),p=Math.ceil(a/u),g=document.createElement("canvas");g.width=u*ts,g.height=p*es;let _=g.getContext("2d"),d=this.tex=new Ln(g);d.colorSpace=Ge,d.anisotropy=2,e.forEach((v,y)=>{let w=S=>{Mr(_,y%u*ts,Math.floor(y/u)*es,ln(v),S),clearTimeout(this.up),this.up=setTimeout(()=>{d.needsUpdate=!0},60)};w(),Lc(v,n).then(w).catch(()=>{})});let m=new je(1,1),M=new ya;M.index=m.index,M.setAttribute("position",m.attributes.position),M.setAttribute("uv",m.attributes.uv),M.instanceCount=a,this.hp=new Ci(new Float32Array(a*3),3).setUsage(La),this.hi=new Ci(new Float32Array(a*4),4).setUsage(La),M.setAttribute("iPos",this.hp),M.setAttribute("iInfo",this.hi),this.head=new Ot(M,new _n({vertexShader:V1,fragmentShader:W1,transparent:l,uniforms:{map:{value:d},uGrid:{value:new st(u,p)},uSize:{value:1},uA:{value:l?Math.min(1,r+.22):1}}})),this.head.frustumCulled=!1,this.head.renderOrder=5,t.add(this.head)}set(t,e,n,s){let r=this.i.get(t);if(r==null)return;if(e.hide){for(let l of this.m)l!==this.pre&&l.setMatrixAt(r,Ac);this.hi.setXYZW(r,r,0,1,0);return}Nu.compose(Hp.set(n.x,n.y+e.lift,n.z),Gp.setFromEuler(Vp.set(e.pitch,e.ry,e.roll)),Du.set(1,1,1)),this.body.setMatrixAt(r,Nu);let o=e.hy<-.2?0:Math.max(.45,1-e.hy*.05);Tc.compose(Hp.set(n.x,e.gy+.12,n.z),Gp.setFromEuler(Vp.set(Math.atan(n.ty),e.ry,0)),Du.set(o,1,o)),Du.set(1,1,1),this.sh.setMatrixAt(r,Tc),e.hot?this.fl.setMatrixAt(r,Tc.copy(Nu).multiply(new oe().makeScale(e.rk?1.5:1,1,1+(e.rk?.35:.05)+Math.random()*.16))):this.fl.setMatrixAt(r,Ac),e.sh?this.bub.setMatrixAt(r,Tc.makeScale(1,1,1).setPosition(n.x,n.y,n.z)):this.bub.setMatrixAt(r,Ac),this.hp.setXYZ(r,n.x+e.bx*.3,n.y+2.62+e.lift,n.z+e.bz*.3),this.hi.setXYZW(r,r,e.hr,e.sq,1)}flush(){for(let t of this.m)t!==this.pre&&(t.instanceMatrix.needsUpdate=!0);this.hp.needsUpdate=this.hi.needsUpdate=!0}},Ic=class{constructor(t,e,n){let s=Kp(),r=ln(e),a=Pc({},new Ft(r));this.g=new We,this.b=new We,this.b.rotation.order="YXZ",this.g.add(this.b),this.b.add(new Ot(s.hero,a)),this.w=Zp.map(([h,f,u],p)=>{let g=new We,_=new Ot(p<2?s.wf:s.wr,a);return g.position.set(h,f,u),g.add(_),this.b.add(g),{s:g,m:_}}),this.sh=new Ot(s.sh,new Ce({map:jp(),transparent:!0,depthWrite:!1})),this.sh.rotation.order="YXZ",this.sh.position.y=.11,this.sh.renderOrder=1,this.g.add(this.sh),this.fl=new Ot(s.flame,new Ce({vertexColors:!0})),this.b.add(this.fl),this.bub=new Ot(s.bub,new Ce({color:"#8fe0ff",transparent:!0,opacity:.3,depthWrite:!1})),this.bub.renderOrder=6,this.g.add(this.bub);let o=document.createElement("canvas");o.width=ts,o.height=es;let l=o.getContext("2d"),c=new Ln(o);c.colorSpace=Ge,Mr(l,0,0,r),Lc(e,n).then(h=>{Mr(l,0,0,r,h),c.needsUpdate=!0}).catch(()=>{}),this.head=new Ri(new ui({map:c,alphaTest:.4})),this.g.add(this.head),t.add(this.g),this.spin=0}set(t,e,n,s,r){this.g.visible=!t.hide,this.g.position.set(e.x,e.y,e.z),this.b.position.y=t.lift,this.b.rotation.set(t.pitch,t.ry,t.roll),this.sh.rotation.set(Math.atan(e.ty),t.ry,0),this.sh.position.y=.12-t.hy,this.sh.visible=t.hy>-.2,this.sh.scale.setScalar(Math.max(.45,1-t.hy*.05)),this.spin=(this.spin+s*n*1.4)%6.283,this.w.forEach(({s:a,m:o},l)=>{o.rotation.x=-this.spin,l<2&&(a.rotation.y=-(r||0)*.5)}),this.fl.visible=t.hot,t.hot&&this.fl.scale.set(t.rk?1.5:1,1,1+(t.rk?.35:.05)+Math.random()*.16),this.bub.visible=t.sh,this.head.scale.set(1.6/t.sq,2.2*t.sq,1),this.head.material.rotation=t.hr,this.head.position.set(t.bx*.3,2.5+t.lift,t.bz*.3)}};function Qp(i,t,e,n,s){let r=t.fl|0,a=r&ve.DRIFTL?-1:r&ve.DRIFTR?1:0,o=h=>1-Math.exp(-n*h);i.yaw+=((t.h||0)+a*.19-i.yaw)*o(9),i.rl+=((a?-a*.05:-(t.st||0)*.05)-i.rl)*o(9),r&ve.SPIN?i.spin+=n*13:i.spin&&(i.spin=i.spin%6.283+n*13,i.spin>=6.283&&(i.spin=0)),i.ry=Math.atan2(-e.tx,-e.tz)-i.yaw-i.spin;let l=t.y||0,c=n>0?(l-(i.py??l))/n:0;return i.py=l,i.tilt=(i.tilt||0)+(Math.max(-.5,Math.min(.5,c*.035))-(i.tilt||0))*o(8),r&ve.TRICK?i.flip=Math.min(1,(i.flip||0)+n*1.9):i.flip=0,i.pitch=Math.atan(e.ty)+i.tilt,i.roll=i.rl+(r&ve.OFF?Math.sin(s*38+i.bob)*.04:0),i.flip&&(i.roll+=i.flip*6.283),i.lift=(i.flip?Math.sin(i.flip*Math.PI)*.9:0)+Math.abs(Math.sin(s*15+i.bob))*.035+(r&ve.SPIN?Math.abs(Math.sin(i.spin))*.5:0),i.sq=1+Math.sin(s*9+i.bob)*.03,i.hr=-i.yaw*.22+(r&ve.SPIN?Math.sin(i.spin*2)*.5:0),i.hot=!!(r&(ve.BOOST|ve.ROCKET)),i.rk=!!(r&ve.ROCKET),i.sh=!!(r&ve.SHIELD),i.bx=-e.tx*1.25,i.bz=-e.tz*1.25,i.dr=a,i}var X1={city:{sky:["#0b1a3a","#28397a","#e07a5a"],fog:"#43467a",fogD:[100,350],ground:"#1d434a",road:"#3a3d52",side:"#24564a",curb:["#e4412f","#fff4dc"],wall:"#f2c14e",wall2:"#e4412f",skirt:"#4b4f6b",sun:["#ffe2b8",2],amb:["#a4b4ff","#4a6a60",2.1],stars:!0},snow:{sky:["#3f9fd0","#9fdcf0","#fff1dc"],fog:"#d9eef2",fogD:[110,380],ground:"#eef6f7",road:"#7a6a72",side:"#fbf4ea",curb:["#c8324a","#ffffff"],wall:"#8a4a24",wall2:"#f1cf94",skirt:"#a9693d",sun:["#fff6e0",2.4],amb:["#d8f2ff","#e8dccb",1.8]},harbor:{sky:["#4a2a6e","#e8596a","#ffc46b"],fog:"#f08a6a",fogD:[120,420],ground:"#1f6f86",road:"#5b4a5e",side:"#d9a066",curb:["#fff4dc","#1f7f8e"],wall:"#fff4dc",wall2:"#e4412f",skirt:"#7a4a3a",sun:["#ffd09a",2.3],amb:["#ffc0b0","#4a5a80",1.7]}},ns=i=>new Ft(i),vi=(i,t)=>{i=i.index?i.toNonIndexed():i;let e=i.attributes.position.count,n=new Float32Array(e*3),s=ns(t);for(let r=0;r<e;r++)s.toArray(n,r*3);return i.setAttribute("color",new ye(n,3)),i.deleteAttribute("uv"),i},Ye=(i,t,e,n,s,r,a,o=0)=>{let l=new an(i,t,e);return o&&l.rotateX(o),l.translate(n,s,r),vi(l,a)},be=(i,t,e,n,s,r,a,o=10,l)=>{let c=new Le(i,t,e,o);return l&&c.rotateZ(Math.PI/2),c.translate(n,s,r),vi(c,a)},Ee=(i,t,e,n,s,r=1)=>{let a=new qi(i,r);return a.translate(t,e,n),vi(a,s)};var Bu=i=>()=>(i=i*16807%2147483647)/2147483647,Je=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Ln(n);return s.colorSpace=Ge,s};function br(i,t,e,n,s,r,a,o,l=0){let c=i.L;o&&(o=c/Math.round(c/o));let h=[],f=[],u=[],p=[],g={};for(let m=0;m<=c;m++){let M=m%c;ie(i,M,0,g);let v=typeof e=="function"?e(g.y,M):g.y+e,y=typeof s=="function"?s(g.y,M):g.y+s;if(h.push(g.x-g.tz*t,v,g.z+g.tx*t,g.x-g.tz*n,y,g.z+g.tx*n),r){let w=ns(r(M));f.push(w.r,w.g,w.b,w.r,w.g,w.b)}if(l?u.push(-l*m/o,l<0?1:0,-l*m/o,l<0?0:1):o&&u.push(0,m/o,1,m/o),m<c&&!i.inGap(m)&&!i.inGap(m+1)){let w=m*2;p.push(w,w+1,w+2,w+1,w+3,w+2)}}let _=new he;_.setAttribute("position",new Bt(h,3)),r&&_.setAttribute("color",new Bt(f,3)),o&&_.setAttribute("uv",new Bt(u,2)),_.setIndex(p),_.computeVertexNormals();let d=new Ot(_,a);return d.matrixAutoUpdate=!1,d}function q1(i,t){return Je(512,112,e=>{e.font='800 60px "Figtree Variable", sans-serif';let n=Math.min(490,e.measureText(i).width+56);e.fillStyle="rgba(14,42,34,.9)",e.beginPath(),e.roundRect(256-n/2,12,n,86,43),e.fill(),e.fillStyle=t,e.beginPath(),e.arc(256-n/2+28,55,10,0,7),e.fill(),e.fillStyle="#fff4dc",e.textAlign="center",e.textBaseline="middle",e.fillText(i,266,58,n-50)})}var Dc=class i{constructor(t,e,{code:n="",big:s=!1,dpr:r=2}={}){this.T=e,this.code=n,this.big=s,this.karts=new Map,this.fc=0,this.th=X1[e.theme];let a=this.r=new xr({canvas:t,antialias:!0,powerPreference:"high-performance"});this.maxPR=Math.min(devicePixelRatio||1,r),this.pr=this.maxPR,a.setPixelRatio(this.pr),this.scene=new ms,this.cam=new Ke(70,1,.3,900),this.tmp={},this.v=new F,this.look=new F,this.stat=[],this.build(),this.sc(new Ot(ue(this.stat),this.vc)).receiveShadow=!0,this.stat=null,this.parts(),this.resize(),a.compile(this.scene,this.cam)}resize(){let t=this.r.domElement,e=t.clientWidth||innerWidth,n=t.clientHeight||innerHeight;e===this.w&&n===this.hh||(this.w=e,this.hh=n,this.r.setSize(e,n,!1),this.cam.aspect=e/n,this.cam.updateProjectionMatrix())}people(t,e){let n=t.find(s=>s.id===e);n&&(this.hero=new Ic(this.scene,n,this.code)),this.fleet=new Cc(this.scene,t.filter(s=>s!==n),{code:this.code,big:this.big,opacity:this.big?1:.38});for(let s of t){let r={p:s,c:ln(s),spin:0,yaw:0,rl:0,bob:Math.random()*9};this.karts.set(s.id,r),this.big&&this.label(r)}this.big&&(this.fleet.body.castShadow=!0,this.gm.castShadow=!0,this.fleet.sh.material.opacity=.45),this.r.compile(this.scene,this.cam)}streaks(t,e){if(!this.sl){let a=new Float32Array(204),o=new he;o.setAttribute("position",new ye(a,3)),this.sl=new ea(o,new lr({color:"#ffffff",transparent:!0,opacity:0,fog:!1,depthTest:!1})),this.sl.frustumCulled=!1,this.sl.renderOrder=9,this.sl.q=Array.from({length:34},()=>({a:Math.random()*6.28,r:1.5+Math.random()*1.6,z:Math.random()*14})),this.cam.add(this.sl),this.scene.add(this.cam)}let n=this.sl.material;if(n.opacity+=((t?.55:0)-n.opacity)*Math.min(1,e*8),this.sl.visible=n.opacity>.02,!this.sl.visible)return;let s=this.sl.geometry.attributes.position;this.sl.q.forEach((r,a)=>{r.z-=e*38,r.z<1&&(r.z=14,r.a=Math.random()*6.28);let o=Math.cos(r.a)*r.r,l=Math.sin(r.a)*r.r*1.5;s.setXYZ(a*2,o,l,-r.z),s.setXYZ(a*2+1,o,l,-r.z-1.7)}),s.needsUpdate=!0}near(t){let e=this.T.L;this.cm.visible=_e(t+110,e)<175||_e(t-this.ms+110,e)<150}sc(t){return t.matrixAutoUpdate=!1,t.updateMatrix(),this.scene.add(t),t}pace(t){t>.4||(this.ft=(this.ft||16)*.95+t*1e3*.05,!(++this.fc<70||this.lock)&&(this.fc=0,this.try&&(this.ft>this.try*.9&&(this.pr=this.old,this.lock=!0,this.r.setPixelRatio(this.pr)),this.try=0),this.ft>20&&this.pr>1&&!this.lock&&(this.old=this.pr,this.try=this.ft,this.pr=Math.max(1,this.pr*.78),this.r.setPixelRatio(this.pr))))}build(){let t=this.T,e=this.th,n=this.scene,s=Bu(77+t.L);n.fog=new ps(e.fog,...e.fogD);let r=new xn(700,24,14),a=r.attributes.position,o=[],[l,c,h]=e.sky.map(ns);for(let N=0;N<a.count;N++){let P=a.getY(N)/700,k=new Ft;P>.34?k.copy(c).lerp(l,Math.min(1,(P-.34)*1.8)):k.copy(h).lerp(c,Math.max(0,(P+.02)/.36)),o.push(k.r,k.g,k.b)}if(r.setAttribute("color",new Bt(o,3)),this.sky=new Ot(r,new Ce({vertexColors:!0,side:Qe,fog:!1,depthWrite:!1})),this.sky.renderOrder=-1,n.add(this.sky),e.stars){let N=[];for(let k=0;k<420;k++){let G=s()*6.28,q=.18+s()*.8,tt=Math.sqrt(1-q*q);N.push(Math.cos(G)*tt*640,q*640,Math.sin(G)*tt*640)}let P=new he;P.setAttribute("position",new Bt(N,3)),this.stars=new fi(P,new qn({color:"#fff4dc",size:2.2,sizeAttenuation:!1,fog:!1})),n.add(this.stars)}n.add(new ga(...e.amb));let f=new va(...e.sun);f.position.set(-60,90,40),n.add(f),this.sun=f,this.big&&(this.r.shadowMap.enabled=!0,this.r.shadowMap.type=wl,f.castShadow=!0,f.shadow.mapSize.set(2048,2048),Object.assign(f.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:10,far:260}),f.shadow.bias=-.0012,n.add(f.target));let u=new Ot(new gs(700,40).rotateX(-Math.PI/2),new pn({map:this.floor(s)}));u.position.y=t.theme==="harbor"?-2.2:-.05,n.add(u);let p=u.position.y,g=new pn({vertexColors:!0,side:Be});this.vc=g;let _=Je(512,512,N=>{N.fillStyle=e.road,N.fillRect(0,0,512,512);for(let P=0;P<5200;P++){N.fillStyle=`rgba(${s()>.5?"255,255,255":"0,0,0"},${s()*.075})`;let k=1+s()*3;N.fillRect(s()*512,s()*512,k,k)}for(let[P,k]of[[150,44],[362,44]]){let G=N.createLinearGradient(P-k,0,P+k,0);G.addColorStop(0,"rgba(0,0,0,0)"),G.addColorStop(.5,"rgba(0,0,0,.2)"),G.addColorStop(1,"rgba(0,0,0,0)"),N.fillStyle=G,N.fillRect(P-k,0,k*2,512)}N.fillStyle="rgba(255,244,220,.92)",N.beginPath(),N.roundRect(249,20,14,210,7),N.fill(),N.fillRect(12,0,9,512),N.fillRect(491,0,9,512)});_.wrapT=Vn,_.anisotropy=8,this.sc(br(t,-8,0,8,0,null,new pn({map:_,side:Be}),14)).receiveShadow=!0;let d=N=>e.curb[Math.floor(N/3)%2],m=N=>ns(e.side).offsetHSL(0,0,Math.floor(N/8)%2?.025:0),M=N=>Math.floor(N/6)%4?e.wall:e.wall2,v=11.8+1.1,y=Je(1024,64,N=>{[["UVALIMPIADAS","#e4412f","#fff4dc"],["\xA1FELIZ 2027!","#fff4dc","#a92619"],["12 UVAS, 12 VUELTAS","#1f6b43","#d8f07a"],["CAVA & TURR\xD3N","#f2b632","#4a2408"]].forEach(([k,G,q],tt)=>{N.fillStyle=G,N.fillRect(tt*256,0,256,64),N.fillStyle=q,N.fillRect(tt*256,0,256,5),N.fillRect(tt*256,59,256,5),N.font='30px "Bowlby One", sans-serif',N.textAlign="center",N.textBaseline="middle",N.fillText(k,tt*256+128,34,226)})});y.wrapS=y.wrapT=Vn,y.anisotropy=8;let w=new pn({map:y,side:Be});for(let N of[-1,1]){let P=(k,G,q,tt,gt)=>this.stat.push((N>0?br(t,k,G,q,tt,gt,g):br(t,-q,tt,-k,G,gt,g)).geometry.toNonIndexed());P(8-.05,.02,8+.3,.14,d),P(8+.3,.14,8+1.05,.02,d),P(8+1.05,.02,v,.02,m),N<0&&n.add(br(t,-v,1.05,-v,-.02,null,w,34,-1),br(t,v,-.02,v,1.05,null,w,34,1)),P(v,1.05,v+.35,1.05,()=>e.wall2),P(v+.35,1.05,v+.35,k=>k>4?k-1.3:p-.5,()=>e.skirt)}this.stat.push(br(t,v+.35,N=>N>4?N-1.3:p,-v-.35,N=>N>4?N-1.3:p,()=>e.skirt,g).geometry.toNonIndexed());let S=(N,P)=>{let k=1e9;for(let G=0;G<t.L;G+=3){let q=t.p[G];k=Math.min(k,(q[0]-N)**2+(q[2]-P)**2)}return Math.sqrt(k)},x=[];for(let N=0;N<t.L;N+=16)if(t.p[N][1]>4&&!t.inGap(N))for(let P of[-1,1]){let k=ie(t,N,P*(v-.5)),G=!0;for(let q=0;q<t.L;q+=2)Math.abs(t.p[q][1]-k.y)>4&&Math.hypot(t.p[q][0]-k.x,t.p[q][2]-k.z)<v+2&&(G=!1);G&&x.push(be(.9,1.2,k.y-p,k.x,(k.y+p)/2-.6,k.z,e.skirt,8))}this.stat.push(...x);let b=Je(256,64,N=>{for(let P=0;P<16;P++)for(let k=0;k<4;k++)N.fillStyle=(P+k)%2?"#1b1512":"#fff4dc",N.fillRect(P*16,k*16,16,16)}),A=(N,P,k,G=0)=>(ie(t,P,k,this.tmp),N.position.set(this.tmp.x,this.tmp.y+G,this.tmp.z),N.rotation.y=Math.atan2(-this.tmp.tx,-this.tmp.tz),N);n.add(A(new Ot(new je(16,3.4).rotateX(-Math.PI/2),new pn({map:b})),0,0,.05));let E=(N,P,k,G)=>{let q=new We,tt=v+.8;q.add(new Ot(ue([be(.55,.7,11,-tt,5,0,k),be(.55,.7,11,tt,5,0,k),Ye(tt*2+2,3.6,.8,0,11.2,0,k),Ee(1,-tt-1,13.6,0,G),Ee(1,tt+1,13.6,0,G)]),g));let gt=Je(1024,150,St=>{St.fillStyle=k,St.fillRect(0,0,1024,150),St.fillStyle=G,St.font='104px "Bowlby One", sans-serif',St.textAlign="center",St.textBaseline="middle",St.fillText(P,512,82,980)});for(let St of[0,Math.PI]){let Y=new Ot(new je(tt*2,3.5),new Ce({map:gt,fog:!1}));Y.position.set(0,11.2,St?-.42:.42),Y.rotation.y=St,q.add(Y)}n.add(A(q,N,0))};E(0,"UVALIMPIADAS","#e4412f","#fff4dc");let C=t.L*.5|0,D=N=>t.inGap(N)||t.ramps.some(P=>_e(N-P.s+18,t.L)<60)||t.obst.some(P=>_e(N-P.s+16,t.L)<32)||t.tunnel&&_e(N-t.tunnel.a+8,t.L)<t.tunnel.b-t.tunnel.a+16||t.cannon&&_e(N-t.cannon.a+24,t.L)<t.cannon.b-t.cannon.a+48;for(;D(C);)C++;this.ms=C,this.hard=D,E(C,"\xA1FELIZ 2027!","#0e2a22","#c4e05a");let L=["#ffd45e","#ff6b5e","#8fe07a","#7fd0ff","#ff9ec0"],B=[];for(let N=30;N<t.L;N+=42){if(Math.abs(N-C)<14||D(N))continue;let P=ie(t,N,-v,{}),k=ie(t,N,v,{}),G=!1;for(let q=0;q<t.L;q+=2)t.p[q][1]-P.y>5&&Math.hypot(t.p[q][0]-(P.x+k.x)/2,t.p[q][2]-(P.z+k.z)/2)<26&&(G=!0);if(!G){for(let q of[P,k])B.push(be(.16,.22,9.4,q.x,q.y+4.4,q.z,"#4a3a34",6));for(let q=1;q<12;q++){let tt=q/12;B.push(Ee(.27,P.x+(k.x-P.x)*tt,P.y+9-Math.sin(tt*Math.PI)*1.7,P.z+(k.z-P.z)*tt,L[q%5],1))}}}this.sc(new Ot(ue(B),new Ce({vertexColors:!0}))),this.crowd(s,v),this.features(v,p,A,s),this.decor(s,S,p),t.theme==="snow"&&this.clouds(s,"#ffffff"),t.theme==="harbor"&&this.clouds(s,"#ffb38a"),this.padTex=Je(128,128,N=>{N.fillStyle="#ff5a2c",N.fillRect(0,0,128,128),N.fillStyle="#ffe27a";for(let P of[0,64])N.beginPath(),N.moveTo(8,P+52),N.lineTo(64,P+8),N.lineTo(120,P+52),N.lineTo(120,P+28+24-24),N.lineTo(64,P-16),N.lineTo(8,P+28),N.fill()}),this.padTex.wrapT=Vn,this.padTex.repeat.set(1,1.5);for(let N of t.pads){let P=A(new Ot(new je(4.6,6).rotateX(-Math.PI/2),new Ce({map:this.padTex})),N.s,N.d,.08);ie(t,N.s,0,this.tmp),P.rotation.order="YXZ",P.rotation.x=Math.atan(this.tmp.ty),n.add(P)}let H=ue([Ye(1.75,1.6,1.75,0,0,0,"#ffffff"),Ye(1.95,.42,1.95,0,.78,0,"#ffffff"),Ye(.44,2.06,1.99,0,.02,0,"#fff4dc"),Ye(1.99,2.06,.44,0,.02,0,"#fff4dc"),Ee(.36,-.34,1.26,0,"#ffe08a",1),Ee(.36,.34,1.26,0,"#ffe08a",1)]);this.gm=new Xn(H,g,t.boxes.length),this.gm.frustumCulled=!1,n.add(this.gm),this.gp=t.boxes.map((N,P)=>(ie(t,N.s,N.d,this.tmp),this.gm.setColorAt(P,ns(["#ff4a36","#ffc22e","#2fb4ff","#7ed83a"][P%4])),{x:this.tmp.x,y:this.tmp.y+1.75,z:this.tmp.z,on:1,z0:1})),this.go=new Fe,this.traps=new Map,this.trapG=ue([Ye(2,.5,2,0,.25,0,"#8a4a24"),Ye(2.02,.16,2.02,0,.56,0,"#fff0d0"),Ee(.24,.5,.62,.3,"#f1cf94",0),Ee(.24,-.4,.62,-.5,"#f1cf94",0),be(1.7,1.9,.08,0,.05,0,"#b0703a",12)]),this.shots=[]}inst(t,e,n=this.vc){if(!e.length)return;let s=new Xn(t,n,e.length),r=new Fe;return e.forEach((a,o)=>{r.position.set(a.x,a.y||0,a.z),r.rotation.y=a.r||0,r.scale.set(a.s||1,a.h||a.s||1,a.s||1),r.updateMatrix(),s.setMatrixAt(o,r.matrix),a.c&&s.setColorAt(o,ns(a.c))}),s.frustumCulled=!1,this.scene.add(s),s}decor(t,e,n){let s=this.T.gaps.map(l=>{let c=ie(this.T,(l.a+l.b)/2,0,{}),h=this.T.cannon&&l.a>this.T.cannon.a;return{m:c,l:(l.b-l.a)/2+(h?34:38),w:h?52:33}}),r=l=>!s.some(({m:c,l:h,w:f})=>{let u=l.x-c.x,p=l.z-c.z;return Math.abs(u*c.tx+p*c.tz)<h&&Math.abs(-u*c.tz+p*c.tx)<f}),a=this.T,o=(l,c,h,f=0)=>{let u=[],p=0;for(;u.length<l&&p++<l*30;){let g=t()*a.L,_=(t()>.5?1:-1)*(c+t()*(h-c)),d=ie(a,g,_,{});r(d)&&e(d.x,d.z)>c-1&&!u.some(m=>Math.hypot(m.x-d.x,m.z-d.z)<f)&&u.push({x:d.x,z:d.z,y:n,r:Math.atan2(-d.tx,-d.tz)})}return u};if(a.theme==="city"){let l=Je(128,256,g=>{g.fillStyle="#fff",g.fillRect(0,0,128,256);for(let _=0;_<6;_++)for(let d=0;d<12;d++)g.fillStyle=t()>.45?"#ffe09a":"#2c3158",g.fillRect(8+_*20,8+d*21,12,13)}),c=o(74,25,80,13).map(g=>({...g,s:9+t()*4,h:14+t()*34,c:["#7a5a8c","#a8576a","#4c6a94","#c08a5a","#5a8a86"][t()*5|0]}));c.forEach(g=>g.y=g.h/2-1);let h=new an(1,1,1),f=[];for(let g=0;g<24;g++){let _=h.attributes.position.getY(g)<0?.42:1.1;f.push(_*.95,_*.92,_)}h.setAttribute("color",new Bt(f,3)),this.inst(h,c,new pn({map:l,vertexColors:!0,emissive:"#6a5648",emissiveMap:l})),this.inst(ue([Ye(1.12,.02,1.12,0,.505,0,"#fff4dc"),Ye(.5,.06,.4,.1,.53,.1,"#e4412f")]),c),this.inst(ue([be(.3,.4,2.4,0,1.2,0,"#6b4530",6),Ee(2,0,3.8,0,"#2f7a4a"),Ee(1.4,.9,5,.3,"#3f9a55")]),o(46,15,23,6).map(g=>({...g,s:.9+t()*.5})));let u=[be(.35,.5,3,0,13.6,0,"#7a4a22",6)],p=[[4,11],[6,9],[5,6.6],[3,4.4],[1,2.4]];for(let[g,_]of p)for(let d=0;d<g;d++){let m=d/g*6.28+_,M=g>1?.5+g*.33:0;u.push(Ee(1.55,Math.cos(m)*M,_,Math.sin(m)*M,d%2?"#c4e05a":"#aacb3e"))}this.inst(ue(u),o(9,17,24,30).map(g=>({...g,s:1+t()*.5})))}else if(a.theme==="snow"){let l=ue([be(.35,.45,1.6,0,.8,0,"#6b4530",6),be(0,2.3,3,0,2.8,0,"#2d7d6b",8),be(0,1.8,2.6,0,4.4,0,"#36927c",8),be(0,1.2,2.2,0,5.9,0,"#fff",8)]);this.inst(l,o(150,15,80,5).map(u=>({...u,s:.9+t()*1.1})));let c=[Ye(9,3,6,0,1.5,0,"#a9693d"),Ye(9.1,.7,6.1,0,3.2,0,"#fff6e2")];for(let u=0;u<16;u++){let p=Ee(.5,(t()-.5)*8,.5+t()*2,(t()>.5?1:-1)*3,"#f4d9a4",0);c.push(p)}this.inst(ue(c),o(16,22,50,16).map(u=>({...u,r:t()*6,s:1+t()*.9})));let h=[];for(let u=0;u<14;u++){let p=u>8?(u-8)/5*Math.PI:0;h.push(Ee(.62,u>8?1.5-Math.cos(p)*1.5:0,u>8?7.4+Math.sin(p)*1.5:.4+u*.82,0,u%2?"#e4412f":"#fff"))}this.inst(ue(h),o(22,14.5,17,16));let f=[];for(let u=0;u<22;u++){let p=u/22*6.28+t()*.2,g=250+t()*80;f.push({x:Math.cos(p)*g,z:Math.sin(p)*g,y:0,s:60+t()*50,h:50+t()*70,r:t()*6})}this.inst(ue([be(0,1,1,0,.5,0,"#a9d3df",6),be(0,.42,.42,0,.8,0,"#fff",6)]),f)}else{let l=[be(.25,.42,7,0,3.5,0,"#8a5a3a",6)];for(let g=0;g<7;g++){let _=new $n(.7,4.6,4);_.scale(1,1,.25),_.rotateX(Math.PI/2+.5),_.translate(0,6.6,1.9),_.rotateY(g/7*6.28),l.push(vi(_,g%2?"#2f8a5a":"#3fa76a"))}let c=o(56,15,22,7).map(g=>({...g,s:.9+t()*.5}));this.inst(ue(l),c),this.inst(be(3.2,4,2,0,.4,0,"#e3b475",10),c.map(g=>({...g,s:1})));let h=ue([be(2.4,2.4,9,0,4.5,0,"#1f5a3c",14),be(1,2.4,3.4,0,10.7,0,"#1f5a3c",14),be(.95,1,4.4,0,14.6,0,"#1f5a3c",12),be(1.1,1.05,2.8,0,16,0,"#f2c14e",12),be(2.46,2.46,4,0,5,0,"#fff4dc",14),be(2.5,2.5,.5,0,6.4,0,"#e4412f",14)]);this.inst(h,o(16,19,34,18).map(g=>({...g,s:1+t()*.7})));let f=ue([Ye(5,5,12,0,2.5,0,"#ffffff"),Ye(5.1,.3,12.1,0,5,0,"#dddddd")]);this.inst(f,o(40,24,52,13).flatMap(g=>{let _=1+t()*3|0;return[...Array(_)].map((d,m)=>({...g,y:n+m*5.2,c:["#e4412f","#1f7f8e","#f2b632","#5b3a8c","#e8e0cc"][t()*5|0]}))}));let u=ue([Ye(4,1.6,11,0,.6,0,"#fff4dc"),Ye(4.1,.5,11.1,0,1.3,0,"#e4412f"),Ye(2.6,2,3,0,2.4,1.5,"#fff"),be(.12,.16,11,0,7,-1,"#6b4530",6),(()=>{let g=new he;return g.setAttribute("position",new Bt([0,12,-1,0,3,-1,0,3,5],3)),g.computeVertexNormals(),vi(g,"#f2c14e")})()]);this.boats=this.inst(u,o(22,55,130,24).map(g=>({...g,s:1+t(),r:t()*6})));let p=new Ot(new gs(62,40),new Ce({color:"#fff0b0",fog:!1}));p.position.set(-420,70,-460),p.lookAt(0,20,0),this.scene.add(p)}}floor(t){let e=this.T.theme,n=Je(256,256,s=>{if(s.fillStyle=this.th.ground,s.fillRect(0,0,256,256),e==="harbor"){s.lineCap="round";for(let r=0;r<46;r++){let a=t()*256,o=t()*256,l=12+t()*34;s.strokeStyle=`rgba(${t()>.45?"190,240,240":"8,60,80"},${.12+t()*.22})`,s.lineWidth=2+t()*3;for(let[c,h]of[[0,0],[256,0],[-256,0]])s.beginPath(),s.moveTo(a+c,o+h),s.quadraticCurveTo(a+c+l/2,o+h-7,a+c+l,o+h),s.stroke()}}else if(e==="snow")for(let r=0;r<60;r++)s.fillStyle=`rgba(150,190,215,${t()*.16})`,s.beginPath(),s.ellipse(t()*256,t()*256,8+t()*26,5+t()*12,t(),0,7),s.fill();else{s.strokeStyle="rgba(255,255,255,.07)",s.lineWidth=3;for(let r=0;r<8;r++)for(let a=0;a<8;a++)s.fillStyle=`rgba(${t()>.5?"255,255,255":"0,0,0"},${t()*.07})`,s.fillRect(r*32,a*32,32,32),s.strokeRect(r*32,a*32,32,32)}});return n.wrapS=n.wrapT=Vn,n.repeat.set(70,70),n.anisotropy=4,e==="harbor"&&(this.water=n),n}features(t,e,n,s){let r=this.T,a=this.scene,o={},l=Je(256,128,d=>{d.fillStyle="#1b1512",d.fillRect(0,0,256,128),d.fillStyle="#ffc22e";for(let m=-1;m<5;m++)d.beginPath(),d.moveTo(m*64,128),d.lineTo(m*64+64,0),d.lineTo(m*64+96,0),d.lineTo(m*64+32,128),d.fill()}),c=Je(256,256,d=>{d.fillStyle="#e4412f",d.fillRect(0,0,256,256),d.fillStyle="#fff4dc";for(let m of[18,100,182])d.beginPath(),d.moveTo(30,m+56),d.lineTo(128,m),d.lineTo(226,m+56),d.lineTo(226,m+26+56-26),d.lineTo(226,m+56),d.lineTo(196,m+64),d.lineTo(128,m+28),d.lineTo(60,m+64),d.fill()}),h=(d,m)=>{let M=d.big?9:6,v=d.big?t-.2:d.w,y=[],w=[],S=(E,C,D)=>(ie(r,E,C,o),[o.x,o.y+D,o.z]),x=(E,C,D,L,B)=>{y.push(...E,...C,...D,...C,...L,...D),w.push(...B||[0,0,1,0,0,1,1,0,1,1,0,1])};for(let E=0;E<M;E++){let C=E/M,D=(E+1)/M,L=d.s-d.len*(1-C),B=d.s-d.len*(1-D),H=d.d-v,N=d.d+v,P=d.big?3:1;x(S(L,H,d.h*C+.06),S(L,N,d.h*C+.06),S(B,H,d.h*D+.06),S(B,N,d.h*D+.06),[0,C,P,C,0,D,P,C,P,D,0,D]);for(let k of[H,N])x(S(L,k,0),S(B,k,0),S(L,k,d.h*C+.06),S(B,k,d.h*D+.06),Array(12).fill(.02))}x(S(d.s,d.d-v,-.1),S(d.s,d.d+v,-.1),S(d.s,d.d-v,d.h+.06),S(d.s,d.d+v,d.h+.06),Array(12).fill(.02));let b=new he;b.setAttribute("position",new Bt(y,3)),b.setAttribute("uv",new Bt(w,2)),b.computeVertexNormals(),m.wrapS=Vn;let A=this.sc(new Ot(b,new pn({map:m,side:Be,emissive:"#ffffff",emissiveMap:m,emissiveIntensity:.35})));A.receiveShadow=!0};for(let d of r.ramps)h(d,c);for(let d of r.gaps)for(let[m,M]of[[Math.floor(d.a),-1],[Math.ceil(d.b)+1,1]]){ie(r,m,0,o);let v=o.y>4?1.7:o.y-e+.4,y=new Ot(new je(t*2+.7,v),new pn({map:l.clone(),side:Be,emissive:"#7a5a10",emissiveIntensity:.5}));y.material.map.wrapS=Vn,y.material.map.repeat.set(7,1),n(y,m,0,-v/2+.03),a.add(y)}if(r.cannon){let d=new We,m=new pn({color:"#2c8a55",transparent:!0,opacity:.5,side:Be,depthWrite:!1}),M=S=>new pn({side:Be,...S}),v=(S,x,b,A,E)=>{let C=new Ot(new Le(S,x,b,28,1,!0).rotateX(-Math.PI/2),E);return C.position.z=A,d.add(C),C};v(t,t,15,-6,m),v(6.2,t,8,-17.5,m),v(5.6,6.2,7,-25,M({color:"#f2c14e"})),v(6.6,6.6,1.6,-28.6,M({color:"#d99a24"})),v(t+.15,t+.15,1,1.5,M({color:"#f2c14e"}));let y=Je(1024,256,S=>{S.fillStyle="#fff4dc",S.fillRect(0,0,1024,256),S.fillStyle="#a92619",S.fillRect(0,14,1024,12),S.fillRect(0,230,1024,12),S.font='120px "Bowlby One", sans-serif',S.textAlign="center",S.textBaseline="middle";for(let x of[256,768])S.fillText("\xA1DESCORCHE!",x,134,480)}),w=new Ot(new Le(t+.12,t+.12,6.4,40,1,!0).rotateY(Math.PI/2).rotateZ(Math.PI/2).rotateY(Math.PI/2),M({map:y}));w.position.z=-6,d.add(w),n(d,r.cannon.a+2,0,1.6),d.rotateX(.13),a.add(d),this.bottle=d}if(this.ob=r.obst.map(d=>{let m=new We,M;d.t==="roll"?r.theme==="snow"?M=ue([Ee(d.r,0,0,0,"#ffffff",2),...[...Array(12)].map(()=>{let S=new F(s()-.5,s()-.5,s()-.5).setLength(d.r*.93);return Ee(.55,S.x,S.y,S.z,"#c9e3ef",0)})]):M=ue([Ee(d.r,0,0,0,"#b9d940",3),Ee(d.r*.32,-.9,1.6,.9,"#ecf7b0",1),be(.24,.36,1.8,0,d.r+.6,0,"#7a4a22",7),(()=>{let S=new qi(1,1);return S.scale(1.5,.22,.7),S.rotateZ(.35),S.translate(1.4,d.r+.75,0),vi(S,"#5fae48")})(),...[-1,1].flatMap(S=>[Ee(.55,S*.85,.35,d.r*.86,"#ffffff",1),Ee(.27,S*.85,.3,d.r*1.06,"#1b1512",1)])]):M=ue([Ee(d.r,0,0,0,"#e4412f",3),(()=>{let S=new Yn(d.r+.02,.24,6,30).rotateX(Math.PI/2);return vi(S,"#f2c14e")})(),be(.5,.6,.8,0,d.r+.2,0,"#f2c14e",10)]);let v=new Ot(M,this.vc);v.castShadow=this.big,m.add(v);let y=null;if(d.t==="pend"){y=new Ot(new Le(.13,.13,10,6).translate(0,5,0),new Ce({color:"#3a2a24"})),m.add(y);let S=new Ot(ue([be(.6,.8,15.5,-t-1.2,7,0,"#e08a1e",8),be(.6,.8,15.5,t+1.2,7,0,"#e08a1e",8),Ye(t*2+5,1.5,1.5,0,14.6,0,"#f2a93a"),Ye(3,1.2,2.2,0,13.6,0,"#4a3a34")]),this.vc);n(S,d.s,0),a.add(S)}let w=new Ot(new gs(d.r,20).rotateX(-Math.PI/2),new Ce({color:"#000",transparent:!0,opacity:.34,depthWrite:!1}));return m.add(w),a.add(m),ie(r,d.s,0,o),{o:d,g:m,m:v,sh:w,rope:y,ry:Math.atan2(-o.tx,-o.tz)}}),r.tunnel){this.rings=[];let d=["#ff5a7a","#ffc22e","#5ad0ff","#8fe04a"];for(let m=0,M=r.tunnel.a;M<r.tunnel.b;M+=4.6,m++){let v=new Ot(i.ring||=new Yn(t+.6,.34,6,26,Math.PI),new Ce({color:d[m%4],fog:!1}));n(v,M,0,.2),v.scale.y=.8,a.add(v),this.rings.push({m:v,i:m,c:new Ft(d[m%4])})}}let f=Je(256,128,d=>{d.fillStyle="#e4412f",d.fillRect(0,0,256,128),d.strokeStyle="#fff4dc",d.lineWidth=26,d.lineJoin="miter";for(let m of[40,120,200])d.beginPath(),d.moveTo(m-16,14),d.lineTo(m+26,64),d.lineTo(m-16,114),d.stroke()}),u=[],p=[];for(let d=0;d<r.L;d+=6){let m=r.k[d];if(Math.abs(m)<.026||r.inGap(d)||this.hard(d))continue;let M=ie(r,d,-Math.sign(m)*(t+.9),{});(m>0?p:u).push({x:M.x,y:M.y+2.3,z:M.z,r:Math.atan2(-M.tx,-M.tz)+Math.sign(m)*.35})}let g=d=>{let m=new je(4.4,2.1);if(d){let M=m.attributes.uv;for(let v=0;v<M.count;v++)M.setX(v,1-M.getX(v))}return m},_=new Ce({map:f,side:Be});this.inst(g(!1),p,_),this.inst(g(!0),u,_)}animate(t,e){this.water&&this.water.offset.set(t*.012,Math.sin(t*.4)*.02);for(let n of this.ob){let s=Ps(n.o,e,this.oq||={}),r=ie(this.T,n.o.s,s.d,this.tmp);if(n.g.position.set(r.x,r.y+s.y+n.o.r,r.z),n.sh.position.y=-s.y-n.o.r+.12,n.m.rotation.set(0,n.ry,0),n.rope){let a=n.rope;a.position.y=n.o.r*.9,a.rotation.order="YXZ",a.rotation.set(0,n.ry,s.a),n.m.rotation.order="YXZ",n.m.rotation.z=s.a}else this.T.theme==="snow"?(n.m.rotation.order="YXZ",n.m.rotation.z=s.a):(n.m.position.y=Math.abs(Math.sin(t*4))*.3,n.m.rotation.set(0,n.ry,Math.sin(t*4)*.16))}if(this.rings)for(let n of this.rings){let s=.35+.9*Math.pow(Math.max(0,Math.sin(t*5-n.i*.55)),2);n.m.material.color.copy(n.c).multiplyScalar(s)}}crowd(t,e){let n=this.T,s=ue([(()=>{let l=new Pi(.42,.75,2,6);return l.translate(0,.8,0),vi(l,"#ffffff")})(),vi(new xn(.36,7,5).translate(0,1.85,0),"#f0b98c"),(()=>{let l=new $n(.24,.6,7);return l.translate(0,2.42,0),vi(l,"#fff4dc")})()]),r=[];for(let[l,c]of[[-46,44],[this.ms-20,this.ms+20]])for(let h=l;h<c;h+=1.15)for(let f of[-1,1])for(let u=0;u<(this.big?3:2);u++){if(t()<.18)continue;let p=ie(n,h+t()*.5,f*(e+1.4+u*1.35),{});p.y>4||n.inGap(h)||r.push({x:p.x,y:p.y+.1+u*.5,z:p.z,r:Math.atan2(p.tx*0-p.tz*-f,p.tx*-f),s:.92+t()*.2,c:["#e4412f","#f2b632","#3fa7d6","#7fc241","#f277a8","#8f6be0","#20b39a"][t()*7|0]})}let a=new pn({vertexColors:!0});this.cu={value:0},a.onBeforeCompile=l=>{l.uniforms.uTime=this.cu,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.y += abs(sin(uTime * 5.5 + instanceMatrix[3].x * 1.7 + instanceMatrix[3].z * 2.3)) * .42;`)},this.cm=this.inst(s,r,a);let o=[];for(let[l,c]of[[-46,44],[this.ms-20,this.ms+20]])for(let h=l;h<c;h+=6)for(let f of[-1,1]){let u=ie(n,h+3,f*(e+2.9),{});if(u.y>4||n.inGap(h+3))continue;let p=Ye(4.6,1.1,6.2,0,-.55,0,"#6b4a3a");p.rotateY(Math.atan2(-u.tx,-u.tz)),p.translate(u.x,u.y,u.z),o.push(p)}o.length&&this.stat.push(...o)}clouds(t,e){let n=ue([Ee(5,0,0,0,e,2),Ee(3.8,5,-.6,.6,e,2),Ee(3.4,-5,-.8,0,e,2),Ee(2.8,8.5,-1.6,0,e,1),Ee(2.4,-8,-1.6,.4,e,1)]),s=[];for(let r=0;r<16;r++){let a=t()*6.28,o=230+t()*130;s.push({x:Math.cos(a)*o,z:Math.sin(a)*o,y:75+t()*75,r:-a,s:2.2+t()*2.6,h:1.4+t()*1.2})}this.inst(n,s,new Ce({vertexColors:!0,fog:!1}))}parts(){let t=this.N=this.big?900:380;this.pp=new Float32Array(t*3).fill(-999),this.pc=new Float32Array(t*3),this.pv=Array.from({length:t},()=>({l:0})),this.pi=0;let e=new he;e.setAttribute("position",new ye(this.pp,3)),e.setAttribute("color",new ye(this.pc,3)),this.pts=new fi(e,new qn({size:.5,map:Je(32,32,s=>{s.fillStyle="#fff",s.beginPath(),s.arc(16,16,15,0,7),s.fill()}),alphaTest:.4,vertexColors:!0})),this.pts.frustumCulled=!1,this.scene.add(this.pts);let n=new he;this.fN=this.big?700:260,this.fp=new Float32Array(this.fN*3).fill(-999),this.fc2=new Float32Array(this.fN*3),this.fv=Array.from({length:this.fN},()=>({l:0})),this.fi=0,n.setAttribute("position",new ye(this.fp,3)),n.setAttribute("color",new ye(this.fc2,3)),this.fire=new fi(n,new qn({size:this.big?5:4,sizeAttenuation:!1,vertexColors:!0,transparent:!0,fog:!1,depthWrite:!1,blending:ba})),this.fire.frustumCulled=!1,this.scene.add(this.fire),this.nextFire=1}puff(t,e,n,s,r=6,a=4,o=4,l=.6){let c=ns(s);for(let h=0;h<r;h++){let f=this.pi=(this.pi+1)%this.N,u=this.pv[f];u.l=u.m=l*(.6+Math.random()*.7),u.x=(Math.random()-.5)*a,u.y=Math.random()*o,u.z=(Math.random()-.5)*a,this.pp.set([t,e,n],f*3),this.pc.set([c.r,c.g,c.b],f*3)}}burst(t,e,n){let s=ns(["#ffd45e","#ff6b5e","#8fe07a","#7fd0ff","#ff9ec0"][Math.random()*5|0]);for(let r=0;r<(this.big?64:34);r++){let a=this.fi=(this.fi+1)%this.fN,o=this.fv[a],l=Math.random()*6.28,c=Math.acos(2*Math.random()-1),h=26+Math.random()*8;o.l=o.m=1.5+Math.random()*.5,o.x=Math.sin(c)*Math.cos(l)*h,o.y=Math.cos(c)*h,o.z=Math.sin(c)*Math.sin(l)*h,o.c=s,this.fp.set([t,e,n],a*3)}}label(t){let e=t.lab=new Ri(new ui({map:q1(t.p.name,t.c),depthTest:!this.big,transparent:!0}));return e.scale.set(5.2,1.14,1),e.renderOrder=8,this.scene.add(e),e}setKart(t,e,n,s,r=!1){let a=this.karts.get(t);if(!a)return;let o=ie(this.T,e.s,e.d,this.tmp),l=e.fl|0,c=e.y||0;if(a.gy=o.y,a.hy=c,o.y+=c,a.x=o.x,a.y=o.y,a.z=o.z,a.s=e.s,a.hide=r,Qp(a,e,o,n,s),l&ve.SLOW&&(o.x+=Math.sin(s*50)*.08),this.hero&&!this.fleet.i.has(t)?this.hero.set(a,o,n,e.v||0,e.st):this.fleet.set(t,a,o,s),a.lab&&a.lab.position.set(o.x,o.y+(a.ly||4.7),o.z),r||c>.3||c<0)return;let h=o.x-o.tx*1.5,f=o.z-o.tz*1.5;if(a.dr&&Math.random()<n*45)for(let p of[-1,1])this.puff(h-o.tz*p*1.1,o.y+.25,f+o.tx*p*1.1,e.hot===2?"#ffd23f":e.hot?"#4fd0ff":"#fff4dc",e.hot?2:1,3.4,3.4,.36);l&ve.OFF&&e.v>8&&Math.random()<n*24&&this.puff(h,o.y+.3,f,this.th.side,2,3,3.4,.5),l&ve.ROCKET&&Math.random()<n*50&&this.puff(h,o.y+.9,f,"#ff8330",3,3,2,.5)}trap(t){if(this.traps.has(t.id))return;let e=ie(this.T,t.s,t.d,this.tmp),n=new Ot(this.trapG,this.vc);n.position.set(e.x,e.y+.02,e.z),n.rotation.y=t.id,this.scene.add(n),this.traps.set(t.id,n)}untrap(t){let e=this.traps.get(t);e&&(this.puff(e.position.x,e.position.y+.5,e.position.z,"#a9693d",14,9,7),this.scene.remove(e),this.traps.delete(t))}shot(t){i.uv||=ue([Ee(.75,0,0,0,"#c4e05a"),Ee(.25,.3,.5,.2,"#f3fbc4",0),be(.07,.09,.5,0,.9,0,"#7a4a22",5)]);let e=new Ot(i.uv,this.vc);this.scene.add(e),this.shots.push({...t,g:e})}boxVisible(t,e){this.gp[t].on=e?1:0}tick(t,e,n,s){this.padTex.offset.y=-e*1.6,this.gp.forEach((a,o)=>{a.z0+=(a.on-a.z0)*Math.min(1,t*14);let l=this.go;l.position.set(a.x,a.y+Math.sin(e*2.4+o*.8)*.22,a.z),l.rotation.set(.12,e*1.5+o,0),l.scale.setScalar(Math.max(.001,a.z0)),l.updateMatrix(),this.gm.setMatrixAt(o,l.matrix)}),this.gm.instanceMatrix.needsUpdate=!0,this.cu&&(this.cu.value=e),this.animate(e,n);for(let a=this.shots.length-1;a>=0;a--){let o=this.shots[a],l=(n-o.at)/(o.hit-o.at);if(l>=1){this.scene.remove(o.g),this.shots.splice(a,1),this.puff(o.g.position.x,o.g.position.y,o.g.position.z,"#c4e05a",14,9,8);continue}let c=o.to&&s(o.to),h=Math.max(0,l),f=c?c.s:o.s+60,u=c?c.d:0,p=ie(this.T,o.s+2+(f-o.s-2)*h,o.d+(u-o.d)*h*h,this.tmp);o.g.position.set(p.x,p.y+1+Math.abs(Math.sin(e*9))*1.1,p.z),o.g.rotation.x+=t*12,Math.random()<t*30&&this.puff(p.x,p.y+1,p.z,"#aacb3e",1,1,1,.4)}let r=!1;for(let a=0;a<this.N;a++){let o=this.pv[a];if(o.l<=0)continue;r=!0,o.l-=t,o.y-=14*t;let l=a*3;if(o.l<=0){this.pp[l+1]=-999;continue}this.pp[l]+=o.x*t,this.pp[l+1]+=o.y*t,this.pp[l+2]+=o.z*t}if((r||this.anyP)&&(this.pts.geometry.attributes.position.needsUpdate=!0,this.pts.geometry.attributes.color.needsUpdate=!0),this.anyP=r,this.T.theme!=="snow"){if((this.nextFire-=t)<0){this.nextFire=this.party?.35:1+Math.random()*1.6;let a=Math.random()*6.28,o=230;this.burst(Math.cos(a)*o,95+Math.random()*60,Math.sin(a)*o)}for(let a=0;a<this.fN;a++){let o=this.fv[a];if(o.l<=0)continue;o.l-=t;let l=a*3;if(o.l<=0){this.fp[l+1]=-999;continue}o.y-=9*t;let c=1-t*.9;o.x*=c,o.y*=c,o.z*=c,this.fp[l]+=o.x*t,this.fp[l+1]+=o.y*t,this.fp[l+2]+=o.z*t;let h=Math.min(1,o.l/o.m*1.5);this.fc2[l]=o.c.r*h,this.fc2[l+1]=o.c.g*h,this.fc2[l+2]=o.c.b*h}this.fire.geometry.attributes.position.needsUpdate=!0,this.fire.geometry.attributes.color.needsUpdate=!0}}camAt(t,e,n,s,r,a,o,l=0){this.cam.position.set(t,e,n),this.cam.lookAt(s,r,a),l&&this.cam.rotateZ(l),o&&Math.abs(o-this.cam.fov)>.05&&(this.cam.fov=o,this.cam.updateProjectionMatrix())}light(t,e,n){this.sun.target.position.set(t,e,n),this.sun.position.set(t-60,e+95,n+40)}render(){this.fleet?.flush(),this.sky.position.copy(this.cam.position),this.sky.position.y=0,this.stars&&this.stars.position.copy(this.sky.position),this.r.render(this.scene,this.cam)}dispose(){this.r.setAnimationLoop(null),this.scene.traverse(t=>{t.isInstancedMesh&&t.dispose();let e=t.material;e&&(e.map?.dispose?.(),e.dispose?.())}),this.r.dispose(),this.r.forceContextLoss?.()}},Ga=class{constructor(){this.m=new Map}push(t){for(let[e,n,s,r,a,o,l=0]of t.k){let c=this.m.get(e);c||this.m.set(e,c={s:n,d:s,h:r,v:a,y:l,fl:o,cs:n,T:0}),Object.assign(c,{ts:n,td:s,th:r,tv:a,ty:l,fl:o,T:t.T})}}step(t,e){for(let n of this.m.values()){let s=Math.min(.45,Math.max(0,(e-n.T)/1e3)),r=n.ts+n.tv*s,a=r-n.s;Math.abs(a)>14?n.s=r:n.s+=n.tv*t+a*Math.min(1,t*6),n.d+=(n.td-n.d)*Math.min(1,t*8),n.h+=(n.th-n.h)*Math.min(1,t*10),n.v=n.tv,n.y+=((n.ty||0)-n.y)*Math.min(1,t*11),!n.ty&&Math.abs(n.y)<.05&&(n.y=0)}}get(t){return this.m.get(t)}};var Se,Ts,Ni,ku=!1,Nc=0,Es=0,tm,Uc=null,zu;function Fc(){if(!Se){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;Se=new i,Ts=Se.createGain();let t=Se.createDynamicsCompressor();Ts.connect(t).connect(Se.destination),Ni=Se.createGain(),Ni.gain.value=.32,Ni.connect(Ts),zu=Se.createBuffer(1,Se.sampleRate,Se.sampleRate);let e=zu.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1}Se.state!=="running"&&Se.resume().catch(()=>{})}var em=i=>{ku=i,Ts&&(Ts.gain.value=i?0:1)},Hu=()=>ku,Qn=i=>440*2**((i-69)/12);function fe(i,t,e,n="square",s=.12,r=null,a=Ts){let o=Se.createOscillator(),l=Se.createGain();o.type=n,o.frequency.setValueAtTime(i,t),r&&o.frequency.exponentialRampToValueAtTime(r,t+e),l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(s,t+.008),l.gain.exponentialRampToValueAtTime(8e-4,t+e),o.connect(l).connect(a),o.start(t),o.stop(t+e+.02)}function gn(i,t,e=.2,n=3e3,s="highpass",r=Ts){let a=Se.createBufferSource(),o=Se.createGain(),l=Se.createBiquadFilter();a.buffer=zu,l.type=s,l.frequency.value=n,o.gain.setValueAtTime(e,i),o.gain.exponentialRampToValueAtTime(8e-4,i+t),a.connect(l).connect(o).connect(r),a.start(i,Math.random()*.5),a.stop(i+t)}function Oe(i){if(!Se||ku||Se.state!=="running")return;let t=Se.currentTime+.005;({beep:()=>fe(440,t,.22,"square",.16),go:()=>{fe(880,t,.6,"square",.16),fe(1318,t,.6,"triangle",.16)},box:()=>[76,79,84].forEach((e,n)=>fe(Qn(e),t+n*.05,.12,"square",.07)),got:()=>[72,84].forEach((e,n)=>fe(Qn(e),t+n*.09,.2,"triangle",.2)),pad:()=>{fe(220,t,.4,"sawtooth",.12,900),gn(t,.35,.12,1200)},mini:()=>{fe(330,t,.25,"sawtooth",.09,990),gn(t,.2,.08,2e3)},cava:()=>{fe(160,t,.08,"sine",.5,700),gn(t+.04,.5,.18,4e3)},wall:()=>{fe(110,t,.16,"square",.18,50),gn(t,.12,.2,500,"lowpass")},hurt:()=>{[70,66,62,57].forEach((e,n)=>fe(Qn(e),t+n*.09,.14,"sawtooth",.12)),gn(t,.2,.2,800,"lowpass")},block:()=>{fe(1200,t,.25,"sine",.2,2400)},uva:()=>fe(900,t,.35,"triangle",.2,250),warn:()=>{fe(1046,t,.09,"square",.12),fe(1046,t+.14,.09,"square",.12)},trap:()=>fe(200,t,.18,"sine",.35,70),confeti:()=>{gn(t,.6,.2,2500),[84,88,91].forEach((e,n)=>fe(Qn(e),t+n*.06,.2,"triangle",.1))},campana:()=>[1,2.01,2.99,4.2].forEach((e,n)=>fe(220*e,t,2.2/(n+1),"sine",.3/(n+1))),cohete:()=>{fe(120,t,1.2,"sawtooth",.16,700),gn(t,1.2,.18,900)},lap:()=>[79,83,86].forEach((e,n)=>fe(Qn(e),t+n*.08,.2,"square",.09)),spark1:()=>fe(1400,t,.08,"square",.05),spark2:()=>fe(2e3,t,.1,"square",.06),join:()=>{fe(Qn(72+Math.floor(Math.random()*5)*2),t,.14,"triangle",.25),fe(Qn(84),t+.08,.16,"triangle",.18)},flap:()=>fe(300,t,.1,"triangle",.16,560),gate:()=>fe(988,t,.07,"square",.035),uvita:()=>{fe(1046,t,.07,"square",.07),fe(1568,t+.06,.12,"square",.07)},puff:()=>gn(t,.16,.12,900,"bandpass"),wind:()=>{gn(t,1.9,.26,700,"bandpass"),fe(260,t,1.6,"sine",.07,520)},fin:()=>[67,72,76,79,84].forEach((e,n)=>fe(Qn(e),t+n*.1,n===4?.7:.14,"square",.1)),drum:()=>{for(let e=0;e<22;e++)gn(t+e*.055,.05,.04+e*.008,900,"bandpass");gn(t+1.25,.9,.35,5e3)},boom:()=>{gn(t,.9,.35,260,"lowpass"),gn(t+.1,.7,.07,5e3)}}[i]||(()=>{}))()}var $1={lobby:{bpm:112,ch:[[60,64,67],[57,60,64],[65,69,72],[55,59,62]],mel:[0,-1,2,-1,1,-1,2,3,-1,2,-1,1,0,-1,-1,-1],bass:[1,0,0,1,0,0,1,0,1,0,0,1,0,0,1,0]},fly:{bpm:138,ch:[[62,66,69],[59,62,66],[55,59,62],[57,61,64]],mel:[2,-1,1,2,-1,3,-1,2,1,-1,2,-1,0,1,2,-1],bass:[1,0,0,1,0,0,1,0,1,0,1,0,1,0,0,1]},race:{bpm:158,ch:[[57,60,64],[53,57,60],[60,64,67],[55,59,62],[57,60,64],[53,57,60],[50,53,57],[52,56,59]],mel:[0,1,2,-1,3,-1,2,1,2,-1,1,0,1,2,1,-1],bass:[1,0,1,0,1,0,1,1,1,0,1,0,1,0,1,0]}};function Ui(i,t=!1){if(Uc===i){Ui.k=t?1.14:1;return}if(Uc=i,Ui.k=1,clearInterval(tm),!i||!Se){Se||(Uc=null);return}Nc=0,Es=Se.currentTime+.1,tm=setInterval(()=>{if(Se.state!=="running"){Es=Se.currentTime+.1;return}Es<Se.currentTime-.3&&(Es=Se.currentTime+.05);let e=$1[Uc];if(e)for(;Es<Se.currentTime+.18;){let n=60/e.bpm/4/Ui.k,s=Nc%16,r=Math.floor(Nc/16),a=e.ch[r%e.ch.length],o=Es;e.bass[s]&&fe(Qn(a[0]-24+(s%8===7?7:0)),o,n*1.7,"triangle",.42,null,Ni);let l=e.mel[(s+(r%4===3?3:0))%16];l>=0&&r%8!==7&&fe(Qn(a[l%3]+(l>2?12:0)+12),o,n*1.5,"square",.1,null,Ni),s%4===2&&a.forEach(c=>fe(Qn(c),o,n*1.1,"sawtooth",.035,null,Ni)),s%8===0&&fe(120,o,.13,"sine",.6,42,Ni),s%8===4&&gn(o,.12,.22,1800,"highpass",Ni),s%2===0&&gn(o,.03,.08,8e3,"highpass",Ni),Nc++,Es+=n}},60)}var QS=Object.keys(Qa);function Gu(i,t,e,n){let s=i.width,r=i.getContext("2d");if(i.T!==t){i.T=t;let o=1e9,l=-1e9,c=1e9,h=-1e9;for(let _ of t.p)o=Math.min(o,_[0]),l=Math.max(l,_[0]),c=Math.min(c,_[2]),h=Math.max(h,_[2]);let f=(s-34)/Math.max(l-o,h-c);i.f=(_,d)=>[s/2+(_-(o+l)/2)*f,s/2+(d-(c+h)/2)*f];let u=i.bg=document.createElement("canvas");u.width=u.height=s;let p=u.getContext("2d");p.lineJoin="round";for(let[_,d]of[[s*.06,"rgba(10,30,24,.85)"],[s*.034,"#fff4dc"]])p.lineWidth=_,p.strokeStyle=d,p.beginPath(),t.p.forEach((m,M)=>{let v=i.f(m[0],m[2]);M?p.lineTo(...v):p.moveTo(...v)}),p.closePath(),p.stroke();let g=i.f(t.p[0][0],t.p[0][2]);p.fillStyle="#e4412f",p.save(),p.translate(...g),p.rotate(Math.atan2(t.tan[0][2],t.tan[0][0])),p.fillRect(-s*.011,-s*.045,s*.022,s*.09),p.restore()}r.clearRect(0,0,s,s),r.drawImage(i.bg,0,0);let a={};for(let[o,l,c,h]of e){ie(t,l,c,a);let f=i.f(a.x,a.z),u=s*(o===n?.05:.034);r.beginPath(),r.arc(...f,u+2,0,7),r.fillStyle=o===n?"#fff":"#10291f",r.fill(),r.beginPath(),r.arc(...f,u,0,7),r.fillStyle=h,r.fill()}}var nm=i=>i.circuit+(i.mirror?"-":"+"),yi=null;function Vu(i,t,e=!1){if(yi&&yi.key===nm(i))return;Wu();let n=document.createElement("canvas");n.className="gl",n.style.cssText="position:fixed;left:0;top:0;width:100%;height:100%;visibility:hidden;z-index:-2",document.body.append(n);try{yi={key:nm(i),cv:n,w:new Dc(n,Is(i.circuit,i.mirror),{code:t,big:e,dpr:e?1.75:2})}}catch{n.remove(),yi=null}}function im(i,t,e){Vu(i,t,e);let n=yi;return yi=null,n}function Wu(){yi&&(yi.w.dispose(),yi.cv.remove(),yi=null)}var wr=i=>{if(i<=0)return 0;let t=24/.6;return i<t?33*i+.3*i*i:33*t+.3*t*t+57*(i-t)},Z1=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Sr=new Map;function Er(i){if(Sr.has(i))return Sr.get(i);let t=Z1(i),e=[],n=62,s=46;for(let a=0;a<160;a++){let o=Math.max(19.6,30.5-a*.45),l=a>11&&a%5===2&&!e[a-1].twin,c=!l&&a>6&&t()<Math.min(.55,.2+a*.012)?{a:4+t()*Math.min(6,2+a*.12),w:1.6+t()*1.1,p:t()*6}:null,h=(c?c.a:0)+7+o/2,f=l?8:Math.min(32,17+a*1.2),u=(t()<.5?-1:1)*f*(l?t():.35+t()*.65),p=s+u;(p<h||p>91-h)&&(p=s-u),p=Math.max(h,Math.min(91-h,p)),a&&(n+=l?25:45+Math.min(11,a*.3)),e.push({i:a,x:n,c:p,gap:c?o+1.5:o,mv:c,twin:l}),s=p}let r={g:e};return Sr.set(i,r),Sr.size>6&&Sr.delete(Sr.keys().next().value),r}var Va=(i,t)=>i.mv?i.c+Math.sin(t*i.mv.w+i.mv.p)*i.mv.a:i.c,$u={NECK:2.9,BODY:6.2,NL:15},sm=()=>({a:1,y:46,v:0,t:0,fly:!1,dead:!1,g:0,scores:[],far:0,st:{flaps:0}});function Xu(i,t,e,n=()=>{}){if(i.dead){i.v+=262*t,i.y+=i.v*t;return}if(!i.fly)return;i.t+=t,i.v=Math.min(105,i.v+262*t),i.y+=i.v*t;let s=wr(i.t),{NECK:r,BODY:a,NL:o}=$u;for(i.y<3.3&&(i.y=3.3,i.v=Math.max(0,i.v));e.g[i.g].x+r<s;)i.g++,n("gate");let l=i.y>91-3.3;for(let c=Math.max(0,i.g-1);c<=i.g+1;c++){let h=e.g[c],f=Math.abs(h.x-s);if(f>a+3.3)continue;let u=Math.abs(i.y-Va(h,i.t))-h.gap/2;(u+3.3>0&&f<r+3.3*.72||u+3.3>o&&f<a+3.3*.72)&&(l=!0)}l&&Yu(i,n)}function Yu(i,t=()=>{}){i.dead||!i.fly||(i.dead=!0,i.fly=!1,i.v=-62,i.scores.push(i.g),i.far=Math.max(i.far,wr(i.t)),t("crash"))}function qu(i,t=()=>{}){i.dead||(i.fly=!0,i.v=-73,i.st.flaps++,t("flap"))}function rm(i){return i.a>=3?!1:(i.a++,i.y=46,i.v=0,i.t=0,i.g=0,i.dead=!1,i.fly=!1,!0)}var Oc=class{constructor(t,e,{now:n,startAt:s,send:r}){this.C=Er(t),this.now=n,this.startAt=s,this.send=r,this.b=e.map(({id:a},o)=>({id:a,k:sm(),t0:0,wait:.2+Math.random()*1.2,err:0,et:0,cd:0,skill:(o*.618+Math.random()*.35)%1}))}fx(){}step(t){let e=(this.now()-this.startAt)/1e3;if(!(e<0))for(let n of this.b){let s=n.k;if(s.end)continue;if(e>120&&s.fly&&Yu(s,()=>this.crash(n)),s.dead||!s.fly){if(s.dead&&Xu(s,t,this.C),(n.wait-=t)>0||e>120)continue;if(s.dead&&!rm(s)){s.end=!0;continue}qu(s),n.t0=Math.round(e*1e3)}if(Xu(s,t,this.C,l=>{l==="crash"&&this.crash(n)}),!s.fly)continue;(n.et-=t)<0&&(n.et=.35+Math.random()*.6,n.err=(Math.random()-.5)*(5.5+s.g*.42)*(2.1-1.35*n.skill));let r=this.C.g[s.g],a=wr(s.t),o=Va(r,s.t+.08)+4.6+n.err;n.cd-=t,s.y>o&&s.v>-14&&n.cd<=0&&(r.x-a<40||s.y>52)&&(qu(s),n.cd=.1)}}crash(t){t.wait=1.5+Math.random(),this.send(t.id,{t:"crash",a:t.k.a,g:t.k.scores.at(-1),d:Math.round(wr(t.k.t)*10)/10,y:Math.round(t.k.y),st:t.k.st})}pack(){let t=Math.round(this.now());return this.b.filter(e=>!e.k.end&&!e.k.dead).map(({id:e,k:n,t0:s})=>[e,+n.y.toFixed(1),Math.round(n.v),n.a,n.fly?Math.max(1,s):0,n.g,t])}};var Bc=i=>50-i,yn=i=>new Ft(i),Tr=210,J1=2*Math.atan(50/Tr)*180/Math.PI,K1=[{a:"#4a5fd0",b:"#f08fb0",c:"#ffdba6",cl:"#fff0e2",f:"#f9bda6",s:"#fff1c0",g:1,st:0,y:30},{a:"#2a2478",b:"#b4489a",c:"#ff9a72",cl:"#f6b3cc",f:"#d8739c",s:"#ffb27a",g:1,st:.25,y:2},{a:"#050a28",b:"#1c2c78",c:"#5c62c4",cl:"#96a2ea",f:"#3f4aa0",s:"#eef0ff",g:.3,st:1,y:34},{a:"#2a86cc",b:"#8fd6ea",c:"#fff2bd",cl:"#ffffff",f:"#cdebf0",s:"#fffbe0",g:1,st:0,y:24}],Zu=K1.map(i=>({...i,a:yn(i.a),b:yn(i.b),c:yn(i.c),cl:yn(i.cl),f:yn(i.f),s:yn(i.s)})),j1,Q1,lm=i=>{let t=Je(256,256,i);return t.colorSpace=jn,t},Wa=()=>j1||=lm(i=>{let t=i.createLinearGradient(0,0,0,256);t.addColorStop(0,"#fff"),t.addColorStop(.3,"#f6eff6"),t.addColorStop(.56,"#cfbfe0"),t.addColorStop(1,"#7f6fb4"),i.fillStyle=t,i.fillRect(0,0,256,256),t=i.createRadialGradient(96,60,4,96,60,120),t.addColorStop(0,"rgba(255,255,255,.95)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,256,256)}),am=()=>Q1||=lm(i=>{let t=i.createLinearGradient(0,0,256,0);t.addColorStop(0,"#e9fff2"),t.addColorStop(.07,"#8d9a92"),t.addColorStop(.2,"#c4cfc8"),t.addColorStop(.27,"#ffffff"),t.addColorStop(.34,"#ffffff"),t.addColorStop(.4,"#b0bcb4"),t.addColorStop(.72,"#5c6660"),t.addColorStop(.9,"#8c9a92"),t.addColorStop(1,"#f4fff9"),i.fillStyle=t,i.fillRect(0,0,256,256),t=i.createLinearGradient(0,0,0,256),t.addColorStop(0,"rgba(255,255,255,.35)"),t.addColorStop(.5,"rgba(255,255,255,0)"),t.addColorStop(1,"rgba(0,0,30,.3)"),i.fillStyle=t,i.fillRect(0,0,256,256)}),om=(i,t=.55)=>(i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;",`vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb * 1.3 + smoothstep(.86, 1.0, matcapColor.g) * ${t.toFixed(2)};`)},i.customProgramCacheKey=()=>"gl"+t,i);function ty(i,t){return Je(512,384,e=>{i&&(e.translate(512,384),e.rotate(Math.PI)),e.fillStyle=t[0],e.fillRect(0,0,512,384),e.strokeStyle=t[1],e.lineWidth=7,e.strokeRect(150,20,212,344),e.lineWidth=2.5,e.strokeRect(162,32,188,320),e.fillStyle=t[1],e.textAlign="center",e.textBaseline="middle",e.font='52px "Bowlby One", sans-serif',e.fillText("CAVA",256,92,170),e.font='800 22px "Figtree Variable", sans-serif',e.fillText("GRAN RESERVA",256,134,166);let n=[[3,0],[4,1],[3,2],[2,3]];for(let[s,r]of n)for(let a=0;a<s;a++)e.beginPath(),e.arc(256+(a-(s-1)/2)*23,180+r*20,11,0,7),e.fillStyle=r%2?"#a9c93e":"#c4e05a",e.fill();e.fillStyle=t[1],e.font='50px "Bowlby One", sans-serif',e.fillText("2027",256,306,170)})}var ey,ny=()=>ey||=(()=>{let{NECK:i,BODY:t,NL:e}=$u,n=(a,o)=>new st(a,o),s=(a,o=34)=>new _s(a,o),r=[];for(let a=0;a<=12;a++){let o=a/12,l=o*o*(3-2*o);r.push(n(i*.92+(t-i*.92)*l,-e*.78-o*e*.72))}return{glass:s([n(i*.92,-e*.45),...r,n(t,-120)]),foil:s([n(0,.02),n(i*.8,0),n(i*1.14,-.35),n(i*1.2,-1),n(i*1.14,-1.8),n(i*.98,-2.2),n(i*.96,-e*.5),n(i*1.06,-e*.52),n(i*1.06,-e*.57),n(i*.93,-e*.6)]),label:new Le(t+.06,t+.06,19,40,1,!0,0,Math.PI*2).rotateY(Math.PI).translate(0,-e*1.5-14,0),ring:new Le(t+.1,t+.1,1,40,1,!0).translate(0,-e*1.5-3.4,0)}})(),iy,sy=()=>iy||=(()=>{let i=[Qt(new Pi(1.75,3.4,6,18).rotateZ(Math.PI/2),"#dba56a"),Qt(new Le(1.95,1.95,.8,20).rotateZ(Math.PI/2).translate(1.5,0,0),"#c48a4e"),Qt(new xn(1.7,18,10,0,6.3,0,1.4).rotateZ(-Math.PI/2).translate(2.25,0,0),"#ffc93c"),Qt(new Yn(1.82,.13,6,22).rotateY(Math.PI/2).translate(-.2,0,0),"#fff4dc"),Qt(new Yn(1.82,.13,6,22).rotateY(Math.PI/2).translate(-1.4,0,0),"#fff4dc")];for(let[n,s,r]of[[-.8,.9,1.45],[.5,-.8,1.55],[-2.2,-.5,1.5],[-.1,1.3,1.1]])i.push(Qt(new xn(.2,6,5).translate(n,s,r),"#a9743a"));i.push(Qt(new Le(.62,.95,1.1,14).rotateZ(-Math.PI/2).translate(-3.9,0,0),"#d5dbe2"));let t=new hr;t.moveTo(0,0),t.quadraticCurveTo(.4,2.6,-1.6,4.9),t.quadraticCurveTo(-3.1,4.6,-2.8,3.4),t.quadraticCurveTo(-3.9,3.1,-3.3,1.9),t.quadraticCurveTo(-3.7,.9,-2.4,0),t.closePath();let e=new da(t,{depth:.3,bevelEnabled:!0,bevelSize:.16,bevelThickness:.14,bevelSegments:2,curveSegments:8}).translate(1.1,0,-.15);return{body:ue(i),wing:Qt(e,"#ffffff",0),tip:Qt(e.clone().scale(.74,.66,1.25).translate(-.05,.1,0),"#ffffff",1)}})(),Xa=class{constructor(t,e,{code:n="",tv:s=!1}={}){this.C=Er(e),this.tv=s,this.code=n,this.k=new Map,this.t=0,this.X=0,this.cy=0,this.sh=0,this.sg=0;let r=this.rnd=Bu(31),a=this.r=new xr({canvas:t,antialias:!0,powerPreference:"high-performance"});this.max=Math.min(devicePixelRatio||1,s?1.75:2),this.pr=this.max,a.setPixelRatio(this.pr),this.fc=0;let o=this.scene=new ms;this.cam=new Ke(J1,1,40,1500),o.fog=new ps("#f9bda6",Tr+10,Tr+620),this.u={a:{value:yn("#000")},b:{value:yn("#000")},c:{value:yn("#000")},sun:{value:new st(.7,.6)},s:{value:yn("#fff")},g:{value:1},asp:{value:1}};let l=new Ot(new je(2,2),new _n({depthWrite:!1,depthTest:!1,uniforms:this.u,vertexShader:"varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 1., 1.); }",fragmentShader:`varying vec2 v; uniform vec3 a, b, c, s; uniform vec2 sun; uniform float g, asp; void main(){ float h = v.y; vec3 k = mix(c, b, smoothstep(.12, .52, h)); k = mix(k, a, smoothstep(.46, 1.02, h)); vec2 q = (v - sun) * vec2(asp, 1.); float d = length(q); k += s * (exp(-d * 3.2) * .42 * g + exp(-d * 11.) * .35 * g); k = mix(k, s, smoothstep(.083, .078, d)); gl_FragColor = vec4(k, 1.);
#include <colorspace_fragment>
}`}));l.frustumCulled=!1,l.renderOrder=-10,o.add(l);let c=[];for(let f=0;f<260;f++)c.push((r()-.5)*1500,r()*420-30,-900);let h=new he;h.setAttribute("position",new Bt(c,3)),this.stars=new fi(h,new qn({color:"#fff4dc",size:s?3:2.6*Math.min(2,devicePixelRatio||1)*.6,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:0,depthWrite:!1})),o.add(this.stars),this.clouds(r),this.balloons(r),this.bottles(),this.particles(),this.resize(),this.mood(0,1)}resize(){let t=this.r.domElement,e=t.clientWidth||innerWidth,n=t.clientHeight||innerHeight;e===this.w&&n===this.h||(this.w=e,this.h=n,this.r.setSize(e,n,!1),this.cam.aspect=e/n,this.cam.updateProjectionMatrix(),this.W=100*e/n,this.u.asp.value=e/n,this.off=this.tv?this.W*.12:this.W*.235)}pace(t){t>.4||(this.ft=(this.ft||16)*.95+t*50,!(++this.fc<70||this.lock)&&(this.fc=0,this.try&&(this.ft>this.try*.9&&(this.pr=this.old,this.lock=!0,this.r.setPixelRatio(this.pr)),this.try=0),this.ft>20&&this.pr>1&&!this.lock&&(this.old=this.pr,this.try=this.ft,this.pr=Math.max(1,this.pr*.78),this.r.setPixelRatio(this.pr))))}clouds(t){let e=new qi(1,3),n=[[this.tv?92:46,-34,13,-47,6,7,12,.72],[this.tv?70:40,-150,-50,-48,12,15,26,.7],[this.tv?70:44,-420,-190,-62,24,34,64,.5]];this.cl=n.map(([r,a,o,l,c,h,f,u],p)=>{let g=new Tn({matcap:Wa()}),_=new Xn(e,g,r);_.frustumCulled=!1;let d=(Tr-a)/Tr*(this.tv?100:46)+f*1.6,m=d*2,M=Array.from({length:r},(v,y)=>({x:(y+t())/r*m,y:l+(t()-.6)*c,z:a+t()*(o-a),s:h+t()*(f-h),w:1.15+t()*.9,fl:u,a:t()*6}));return this.scene.add(_),{im:_,q:M,P:m,half:d,L:p}});let s=[];for(let r=0;r<22;r++)s.push({x:r/22*1100+t()*26,h:70+t()*100,w:62+t()*60,z:-460-t()*70});this.mt={q:s,P:1100,half:420,im:new Xn((()=>{let r=new $n(1,1,9,5).translate(0,.5,0),a=r.attributes.position;for(let l=0;l<a.count;l++){let c=a.getY(l),h=Math.atan2(a.getZ(l),a.getX(l)),f=1+Math.sin(h*3+c*7)*.13+Math.sin(h*5-c*4)*.07;a.setX(l,a.getX(l)*f),a.setZ(l,a.getZ(l)*f)}let o=r.toNonIndexed();return o.computeVertexNormals(),o})(),new Tn({matcap:Wa(),color:"#8d7fc0"}),s.length)},this.mt.im.frustumCulled=!1,this.scene.add(this.mt.im),this.o=new Fe}balloons(t){let e=[["#e4412f","#fff4dc"],["#f2b632","#a92619"],["#3fa7d6","#fff4dc"],["#7fc241","#f2c14e"],["#f277a8","#8f6be0"]];this.ba=e.map(([n,s],r)=>{let a=new xn(8,24,16),o=a.attributes.position;for(let _=0;_<o.count;_++){let d=o.getY(_);if(d<0){let m=1+d/8*.42*Math.min(1,-d/5);o.setX(_,o.getX(_)*m),o.setZ(_,o.getZ(_)*m),o.setY(_,d*1.28)}}let l=a.toNonIndexed();l.computeVertexNormals();let c=[],h=yn(n),f=yn(s);for(let _=0;_<l.attributes.position.count;_+=3){let d=l.attributes.position.getX(_)+l.attributes.position.getX(_+1)+l.attributes.position.getX(_+2),m=l.attributes.position.getZ(_)+l.attributes.position.getZ(_+1)+l.attributes.position.getZ(_+2),M=Math.floor((Math.atan2(m,d)+Math.PI)/6.2832*12)%2?h:f;for(let v=0;v<3;v++)c.push(M.r,M.g,M.b)}l.setAttribute("color",new Bt(c,3)),l.deleteAttribute("uv");let u=new an(3,2.4,3).translate(0,-15,0).toNonIndexed();u.deleteAttribute("uv");let p=[];for(let _=0;_<u.attributes.position.count;_++)p.push(.35,.2,.1);u.setAttribute("color",new Bt(p,3));let g=new Ot(ue([l,u]),new Tn({matcap:Wa(),vertexColors:!0}));return g.scale.setScalar(.8+t()*.8),this.scene.add(g),{m:g,x:r*118+t()*50,y:-6+t()*36,z:-110-t()*170,a:t()*6,P:590}})}bottles(){let t=ny(),e=[["#1f7a48",["#fff4dc","#a92619"]],["#b52c48",["#ffe9ec","#7b1a30"]],["#2a6fb0",["#eef8ff","#1b3f78"]]],n=om(new Tn({matcap:am(),color:"#f6bb35",side:Be}),.35);this.mt3=e.map(([s,r])=>({gl:om(new Tn({matcap:am(),color:s}),.5),l:[!1,!0].map(a=>new Tn({matcap:Wa(),map:ty(a,r)})),r:new Tn({matcap:Wa(),color:r[1]})})),this.bp=Array.from({length:this.tv?10:5},()=>{let s=r=>{let a=new We,o=new Ot(t.glass),l=new Ot(t.label),c=new Ot(t.ring),h=new Ot(t.ring);return h.position.y=-21.2,a.add(o,new Ot(t.foil,n),l,c,h),r&&(a.rotation.x=Math.PI),this.scene.add(a),{q:a,set:f=>{let u=this.mt3[f];o.material=u.gl,l.material=u.l[r?1:0],c.material=h.material=u.r}}};return{d:s(!1),u:s(!0),i:-1}})}particles(){let t=this.N=this.tv?700:300;this.pp=new Float32Array(t*3).fill(-9999),this.pc=new Float32Array(t*3),this.pv=Array.from({length:t},()=>({l:0})),this.pi=0;let e=new he;e.setAttribute("position",new ye(this.pp,3)),e.setAttribute("color",new ye(this.pc,3)),this.pts=new fi(e,new qn({size:2,map:Je(32,32,n=>{n.fillStyle="#fff",n.beginPath(),n.arc(16,16,15,0,7),n.fill()}),alphaTest:.4,vertexColors:!0,fog:!1})),this.pts.frustumCulled=!1,this.scene.add(this.pts)}puff(t,e,n,s=10,r=26,{vx:a=0,vy:o=0,g:l=60,l:c=.7,z:h=3}={}){for(let f=0;f<s;f++){let u=this.pi=(this.pi+1)%this.N,p=this.pv[u],g=Math.random()*6.28,_=r*(.25+Math.random()),d=yn(n[Math.random()*n.length|0]);p.l=c*(.5+Math.random()*.8),p.x=Math.cos(g)*_+a,p.y=Math.sin(g)*_+o,p.g=l,this.pp.set([t,Bc(e),h+(Math.random()-.5)*5],u*3),this.pc.set([d.r,d.g,d.b],u*3)}}mood(t,e){this.sg+=(t/11-this.sg)*e;let n=Math.min(Zu.length-1.001,Math.max(0,this.sg)),s=Math.floor(n),r=n-s,a=r*r*(3-2*r),o=Zu[s],l=Zu[s+1],c=(h,f)=>h.copy(o[f]).lerp(l[f],a);c(this.u.a.value,"a"),c(this.u.b.value,"b"),c(this.u.c.value,"c"),c(this.u.s.value,"s"),c(this.scene.fog.color,"f"),this.u.g.value=o.g+(l.g-o.g)*a,this.night=o.st+(l.st-o.st)*a,this.stars.material.opacity=this.night,this.u.sun.value.set(.74,(62+o.y+(l.y-o.y)*a)/124);for(let h of this.cl)c(h.im.material.color,"cl");this.mt.im.material.color.copy(this.scene.fog.color).lerp(this.u.a.value,.38);for(let h of this.ba)c(h.m.material.color,"cl")}add(t,{ghost:e=!1}={}){let n=ln(t),s=sy(),r=new We,a=e?{transparent:!0,opacity:.34}:{},o=Pc(a,yn(n)),l=new Ot(s.body,o);r.add(l);let c=[1,-1].map(_=>{let d=new We;return d.add(new Ot(s.wing,o),new Ot(s.tip,o)),d.position.set(-1.7,.6,_*1.5),r.add(d),d}),h=document.createElement("canvas");h.width=ts,h.height=es;let f=h.getContext("2d"),u=new Ln(h);u.colorSpace=Ge,u.anisotropy=4,Mr(f,0,0,n),Lc(t,this.code).then(_=>{Mr(f,0,0,n,_),u.needsUpdate=!0}).catch(()=>{});let p=new Ot(new je(7.4,7.4*es/ts).translate(0,7.4*es/ts*.135,0),new Ce({map:u,transparent:!0,alphaTest:e?.05:.3,opacity:e?.5:1,fog:!1,depthWrite:!e}));p.position.set(.5,1.5,6.5),p.renderOrder=e?1:3,r.add(p),l.position.y=c[0].position.y=c[1].position.y=-2,l.scale.setScalar(.86),e&&r.traverse(_=>{_.material&&(_.renderOrder||=1)}),this.scene.add(r);let g={p:t,c:n,G:r,h:p,W:c,cv:h,r:0,f:Math.random()*6};return this.k.set(t.id,g),g}label(t,e){let n=Je(512,110,r=>{r.font='800 58px "Figtree Variable", sans-serif',r.textAlign="center",r.textBaseline="middle",r.lineWidth=13,r.lineJoin="round",r.strokeStyle="rgba(20,20,60,.85)",r.strokeText(e,256,56,490),r.fillStyle="#fff4dc",r.fillText(e,256,56,490)}),s=new Ri(new ui({map:n,fog:!1,depthTest:!1}));s.scale.set(19,4.1,1),s.position.set(0,-6.6,4),s.renderOrder=6,t.G.add(s)}bird(t,e,n,s,r,{idle:a=!1,dead:o=!1,show:l=!0}={}){let c=this.k.get(t);if(!c||(c.G.visible=l&&n<135,!c.G.visible))return;let h=s<6&&!a&&!o;c.f+=r*(h?40:a?15:11);let f=Math.sin(c.f)*(h?.85:.42)+(h?.1:.5);if(c.W[0].rotation.x=f,c.W[1].rotation.x=-f,o)c.r-=r*11;else{let u=a?0:Math.max(-.95,Math.min(.42,-s/105));c.r+=(u-c.r)*(1-Math.exp(-r*(s<0?22:9)))}c.G.position.set(e,Bc(n),0),c.G.rotation.z=c.r,!o&&!a&&Math.random()<r*(h?46:16)&&this.puff(e-4.2,n+2.4+Math.sin(-c.r)*3,["#ffffff","#fff4dc","#ffe9b0"],1,5,{vx:14,vy:-12,g:8,l:.55,z:0})}frame(t,e,n,s,r,a=()=>0){this.t+=s,this.X=t,this.resize(),this.mood(r,1-Math.exp(-s*1.4));let o=t+this.off,l=this.o;this.cy+=(e-this.cy)*(1-Math.exp(-s*4)),this.sh=Math.max(0,this.sh-s*2.2);let c=this.sh*this.sh;this.cam.position.set(o+Math.sin(this.t*71)*c*2.6,this.cy*.1+Math.cos(this.t*83)*c*2.6,Tr),this.cam.lookAt(o+Math.sin(this.t*71)*c*2.6,this.cy*.02,0),this.stars.position.x=o*.985,this.stars.material.size=this.stars.material.size;let h=(_,d,m,M)=>{let v=_-M+m;return M-m+(v%d+d)%d};for(let{im:_,q:d,P:m,half:M,L:v}of this.cl)d.forEach((y,w)=>{let S=h(y.x+this.t*(v+1)*.8,m,M,o);l.position.set(S,y.y+Math.sin(this.t*.7+y.a)*.5,y.z),l.rotation.set(0,y.a,0),l.scale.set(y.s*y.w,y.s*y.fl,y.s),l.updateMatrix(),_.setMatrixAt(w,l.matrix)}),_.instanceMatrix.needsUpdate=!0;this.mt.q.forEach((_,d)=>{l.position.set(h(_.x,this.mt.P,this.mt.half+130,o),-96,_.z),l.rotation.set(0,d*1.7,0),l.scale.set(_.w,_.h,_.w*.7),l.updateMatrix(),this.mt.im.setMatrixAt(d,l.matrix)}),this.mt.im.instanceMatrix.needsUpdate=!0;for(let _ of this.ba)_.m.position.set(h(_.x-this.t*2,_.P,_.P/2,o),_.y+Math.sin(this.t*.5+_.a)*4,_.z),_.m.rotation.set(0,this.t*.2+_.a,Math.sin(this.t*.4+_.a)*.06);let f=o-this.W/2-14,u=o+this.W/2+14,p=0;for(let _ of this.C.g){if(_.x<f)continue;if(_.x>u||p>=this.bp.length)break;let d=this.bp[p++],m=Va(_,a(_)),M=_.mv?1:_.twin||this.C.g[_.i+1]?.twin?2:0;d.i!==_.i&&(d.i=_.i,d.d.set(M),d.u.set(M)),d.d.q.visible=d.u.q.visible=!0;let v=d.hop=Math.max(0,this.hit?.i===_.i?1-(this.t-this.hit.t)*3:0);d.d.q.position.set(_.x,Bc(m+_.gap/2)-v*.6,0),d.u.q.position.set(_.x,Bc(m-_.gap/2)+v*.6,0),d.d.q.rotation.y=.14,d.u.q.rotation.y=-.14,Math.random()<s*5&&this.puff(_.x,m+_.gap/2-.4,["#ffffff","#fff4dc"],1,2,{vy:9,g:-3,l:1,z:0})}for(;p<this.bp.length;p++){let _=this.bp[p];_.i=-1,_.d.q.visible=_.u.q.visible=!1}if(this.night>.5&&Math.random()<s*1.5){let _=o+(Math.random()-.5)*this.W*1.1,d=8+Math.random()*34,m=["#ffd45e","#ff6b7e","#8fe07a","#7fd0ff","#ff9ee0"][Math.random()*5|0];this.puff(_,d,[m,m,"#ffffff"],this.tv?46:26,30,{g:20,l:1.1,z:-60})}let g=this.pp;for(let _=0;_<this.N;_++){let d=this.pv[_];if(d.l<=0)continue;d.l-=s;let m=_*3;if(d.l<=0){g[m+1]=-9999;continue}d.y-=d.g*s,g[m]+=d.x*s,g[m+1]+=d.y*s}this.pts.geometry.attributes.position.needsUpdate=!0,this.pts.geometry.attributes.color.needsUpdate=!0,this.r.render(this.scene,this.cam)}dispose(){this.scene.traverse(t=>{t.isInstancedMesh&&t.dispose();let e=t.material;e&&!e.isDead&&(e.isDead=!0,e.map?.dispose?.(),e.dispose?.())}),this.r.dispose(),this.r.forceContextLoss?.()}};var ay=["#ffffff","#fff4dc","#ffe9b0"];var Ju=class{constructor(){this.m=new Map}push(t,e){for(let[n,s,r,a,o,l]of t){let c=this.m.get(n);if(c||this.m.set(n,c={b:[],a:0,t0:0,dead:0}),!a){c.end=!0;continue}(c.a!==a||!c.t0&&o)&&c.a!==a&&(c.dead=0,c.b=[]),c.a=a,c.dead||(c.t0=o);let h=(l-e)/1e3;l&&(!c.b.length||h>c.b[c.b.length-1][0])&&(c.b.push([h,s,r]),c.b.length>24&&c.b.shift())}}at(t,e){let n=this.m.get(t);if(!n)return null;if(n.dead){let o=e-n.dt;return o>1.3?null:{x:n.dx+o*9,y:n.dy-62*o+131*o*o,v:60,dead:!0,a:n.a}}if(n.end)return null;if(!n.t0)return{x:0,y:46,v:0,idle:!0,a:n.a};let s=n.b,r=46,a=0;if(s.length){let o=s.length-1;if(e>=s[o][0]){let l=Math.min(.3,e-s[o][0]);r=s[o][1]+s[o][2]*l+131*l*l,a=s[o][2]+262*l}else{for(;o>0&&s[o-1][0]>e;)o--;let l=s[Math.max(0,o-1)],c=s[o],h=c[0]>l[0]?Math.max(0,(e-l[0])/(c[0]-l[0])):0;r=l[1]+(c[1]-l[1])*h,a=l[2]+(c[2]-l[2])*h}}return{x:wr(e-n.t0/1e3),y:Math.min(r,90),v:a,t:e-n.t0/1e3,a:n.a}}crash(t,e){let n=this.m.get(t.id);n&&(n.dead=1,n.dt=e,n.dx=t.d,n.dy=t.y,t.end&&(n.end=!0))}};var zc=class{constructor(t,{P:e,now:n,send:s,code:r,before:a}){this.race=t,this.now=n,this.P=e,this.count=9,this.tr=new Ju,this.ids=t.ids,this.C=Er(t.seed),this.root=_i('<div id="tv" class="ftv"><canvas class="gl"></canvas><div class="lap"></div><div class="feed"></div><div class="big"></div><canvas class="strip"></canvas></div>'),document.body.insertBefore(this.root,a),this.q=l=>this.root.querySelector(l),this.w=new Xa(this.q(".gl"),t.seed,{code:r,tv:!0});for(let l of t.ids){let c=this.w.add(e(l));t.ids.length<=16&&this.w.label(c,e(l).name)}this.w.r.compile(this.w.scene,this.w.cam),this.x=0,this.y=46,this.lead=null;let o=t.ids.filter(l=>e(l).bot).map(l=>({id:l}));o.length&&(this.bd=new Oc(t.seed,o,{now:n,startAt:t.startAt,send:(l,c)=>s({t:"bot",id:l,m:c})})),this.lb=Date.now(),this.iv=setInterval(()=>{if(!this.bd)return;let l=Date.now(),c=Math.min(1,(l-this.lb)/1e3);for(this.lb=l;c>0;){let h=Math.min(c,.016666666666666666);this.bd.step(h),c-=h}l-(this.bs||0)>95&&(this.bs=l,s({t:"bots",k:this.bd.pack()}))},40),this.last=performance.now(),this.w.r.setAnimationLoop(()=>{!this.dead&&!this.pause&&this.frame()})}destroy(){this.dead=!0,clearInterval(this.iv),this.w.r.setAnimationLoop(null),this.w.dispose(),this.root.remove()}feed(t){let e=this.q(".feed"),n=_i(`<div>${t}</div>`);for(e.prepend(n);e.children.length>4;)e.lastChild.remove();setTimeout(()=>n.remove(),4200)}big(t,e=""){this.q(".big").innerHTML=t?`<div class="${e}">${t}</div>`:""}time(){return(this.now()-this.race.startAt)/1e3}msg(t){if(t.t==="s")this.tr.push(t.k,this.race.startAt);else if(t.t==="fx"&&t.f==="crash"){let e=this.P(t.id);if(this.tr.crash(t,this.time()-.2),this.w.puff(t.d,t.y,[...ay,"#ffd23f",ln(e)],40,52,{l:1.1}),Math.abs(t.d-this.x)<110){Oe("hurt"),this.w.sh=Math.max(this.w.sh,t.id===this.lead?.85:.35);let n=this.C.g.find(s=>Math.abs(s.x-t.d)<11);n&&(this.w.hit={i:n.i,t:this.w.t})}t.end&&this.feed(`<b style="color:${ln(e)}">${$e(e.name)}</b> agota sus intentos`)}}frame(){let t=performance.now(),e=(t-this.last)/1e3,n=Math.min(.1,e);this.last=t;let s=this.time(),r=this.w,a=[],o=0,l=Math.max(0,Math.ceil(-s));l!==this.count&&(l<=3&&l>0&&(this.big(l),Oe("beep")),l<=0&&this.count>0&&this.count<9&&(this.big("\xA1YA!","go"),Oe("go"),setTimeout(()=>this.big(""),800)),this.count=Math.max(0,l));let c=0;for(let m of this.ids){let M=s<0?{x:0,y:46,v:0,idle:!0,a:1}:this.tr.at(m,s-.2);M&&!M.dead&&o++,M&&a.push([m,M])}let h=a.filter(([,m])=>!m.idle&&!m.dead).sort((m,M)=>M[1].x-m[1].x),f=h.find(([m])=>m===this.lead);(!f||h[0]&&h[0][1].x>f[1].x+24)&&(this.hold>0&&!f?this.hold-=n:(f=h[0],f&&this.lead!==f[0]&&(this.lead=f[0]),this.hold=.9));let u=f?f[1].x:h[0]?h[0][1].x:a.length&&!a.some(([,m])=>m.dead)?0:this.x,p=Math.abs(u-this.x);this.x+=f&&p<6?u-this.x:(u-this.x)*(1-Math.exp(-n*(p>200?9:5))),f&&(this.y+=(f[1].y-this.y)*n*4,this.ct=f[1].t);let g=new Map;for(let[m,M]of a){let v=M.x,y=M.y;if(M.idle){let w=c++,S=Math.floor(w/6);v=-12-w%6*13-S%2*6,y=46+(S+1>>1)*(S%2?-13:13)+Math.sin(t/300+w)*1.6}g.set(m,[v,y]),r.bird(m,v,y,M.v,n,{idle:M.idle,dead:M.dead,show:Math.abs(v-this.x-r.off)<r.W/2+12})}for(let m of this.ids)g.has(m)||r.bird(m,0,300,0,n);r.frame(this.x,50-this.y,s,n,Math.max(0,this.C.g.findIndex(m=>m.x>this.x)),()=>this.ct||0),r.pace(e);let _=120-s,d=s<0?"":_<20?`Quedan ${Math.max(0,Math.ceil(_))} segundos`:o?`${o} ${o===1?"sigue":"siguen"} en juego`:"";if(this.s!==d){this.s=d;let m=this.q(".lap");m.textContent=d,m.hidden=!d,m.classList.toggle("hot",_<20)}this.strip(a)}strip(t){let e=this.q(".strip"),n=Math.min(2,devicePixelRatio||1),s=e.clientWidth*n,r=e.clientHeight*n;e.width!==Math.round(s)&&(e.width=s,e.height=r);let a=e.getContext("2d"),o=Math.max(this.mx||0,this.C.g[11].x,...t.map(([,f])=>f.x*1.08));this.mx=o;let l=r*.68,c=r*.4,h=s-r*.5;a.clearRect(0,0,s,r),a.lineCap="round",a.lineWidth=r*.13,a.strokeStyle="rgba(14,30,60,.55)",a.beginPath(),a.moveTo(c,l),a.lineTo(h,l),a.stroke(),a.fillStyle="rgba(255,244,220,.75)";for(let f of this.C.g){if(f.x>o)break;a.beginPath(),a.arc(c+(h-c)*f.x/o,l,r*.035,0,7),a.fill()}for(let[f,u]of[...t].sort((p,g)=>p[1].x-g[1].x)){if(u.idle)continue;let p=this.w.k.get(f),g=r*.92;p&&(a.globalAlpha=u.dead?.5:1,a.drawImage(p.cv,c+(h-c)*Math.min(1,u.x/o)-g*.36,l-g*.66,g*192/264,g))}a.globalAlpha=1}};function cm(i,t,e,n){let s=new Xa(i,t,{code:n,tv:!0}),r=Er(t);e.forEach(l=>s.add(l));let a=performance.now(),o=0;s.r.setAnimationLoop(()=>{if(!i.isConnected){s.r.setAnimationLoop(null),s.dispose();return}let l=performance.now(),c=Math.min(.05,(l-a)/1e3);a=l,o+=c,s.off=0;let h=40+o*26;s.off=0,e.forEach((f,u)=>{let p=h+14-u*13,g=r.g.find(v=>v.x>p)||r.g[0],_=g.i?r.g[g.i-1]:{x:0,c:46},d=Math.max(0,Math.min(1,(p-_.x)/(g.x-_.x))),m=d*d*(3-2*d),M=Math.sin(o*9+u*1.3);s.bird(f.id,p,_.c+(g.c-_.c)*m+M*1.8,M*26-5,c)}),s.frame(h,0,o,c,4+o*.7,()=>0)})}matchMedia("(pointer:coarse)").matches&&Math.min(innerWidth,innerHeight)<600&&!location.hash&&location.replace("/j");var De=i=>document.querySelector(i),Un=De("#app"),Nn,Ct=null,is=Ka.get("room"),Ar=null,Rn=null,Mi="",hm=new Set,qa=null;addEventListener("error",i=>{let t=i.target;t?.dataset?.av!=null&&!t.dataset.f&&(t.dataset.f=1,t.src=za(Ba(+t.dataset.av)))},!0);document.fonts?.load('800 20px "Figtree Variable"');document.fonts?.load('20px "Bowlby One"');var cn=i=>Ct.players.find(t=>t.id===i)||{id:i,name:"\u2014",n:0,av:0,team:-1},As=(i,t="")=>`<img class="face" style="--c:${ln(i)};${t}" src="${Sc(i,Ct.code)}" alt="" data-av="${i.av}">`,ti=(i,t={})=>Nn?.send({t:"cmd",c:i,...t});function ju(i=""){Mi="cover",Un.className="cover",Un.innerHTML=`<div class="logo">${bc}</div><h1>Uvalimpiadas</h1><p>Los juegos ol\xEDmpicos de tu Nochevieja</p><div class="row"><button class="btn" data-x="new">Abrir una sala</button>${is?`<button class="btn alt" data-x="back">Seguir en la sala ${is.code}</button>`:""}</div><p class="err">${i}</p>`}Un.addEventListener("click",async i=>{let t=i.target.closest("[data-x]");if(t){if(Fc(),t.dataset.x==="new"){t.disabled=!0;try{let e=await fetch("/api/rooms",{method:"POST"});if(!e.ok)throw 0;is=await e.json(),Ka.set("room",is),um()}catch{ju("No se ha podido abrir la sala. Comprueba la conexi\xF3n y vuelve a probar.")}}else if(t.dataset.x==="back"){try{if((await fetch(`/api/r/${is.code}/ws`)).status===404)return Ka.set("room",null),is=null,ju("Esa sala ha caducado. Abre una nueva.")}catch{}um()}}});function um(){Nn=new Ja(is.code,"?host="+is.token,oy);try{document.documentElement.requestFullscreen?.().catch(()=>{})}catch{}navigator.wakeLock?.request("screen").catch(()=>{}),document.addEventListener("visibilitychange",()=>{document.hidden||navigator.wakeLock?.request("screen").catch(()=>{})}),De("#bar").hidden=!1}function oy(i){if(i.t==="open")De("#off").hidden=!0;else if(i.t==="down")i.n>1&&(De("#off").hidden=!1);else if(i.t==="state"){let t=!Ct;Ct=i;let e=new Set(i.players.map(n=>n.id));if(!t)for(let n of i.players)!hm.has(n.id)&&!n.bot&&Oe("join");hm=e,Rn&&Ct.phase!=="race"&&(Rn.destroy(),Rn=null,Ar=null),Ct.phase!=="intro"&&Ct.phase!=="race"&&Wu(),ly()}else i.t==="race"?(Ar=i,Rn&&(Rn.destroy(),Rn=null),Rn=Ar.game==="vuelo"?new zc(Ar,{P:cn,now:()=>Nn.now(),send:t=>Nn.send(t),code:Ct.code,before:De("#bar")}):new Qu(Ar),Ar.game==="vuelo"&&Ui("fly"),Mi="race"):i.t==="kicked"||i.t==="nope"||Rn&&Rn.msg(i)}function ly(){if(vm(),document.body.classList.toggle("uvas",Ct.mid),Ct.mid){gy();return}qa&&(cancelAnimationFrame(qa),qa=null,Mi="");let i={lobby:hy,intro:kc,results:dy,ranking:py,podium:my}[Ct.phase];if(Ct.phase==="race"){Un.className="race",Un.innerHTML="",Ui(Ct.intro?.game==="vuelo"?"fly":"race");return}Un.classList.remove("race"),Ui("lobby"),i?.()}function Fi(i,t){let e=Mi!==i;return(e||Fi.h!==t)&&(Mi=i,Fi.h=t,Un.className=i+(e?" in":""),Un.innerHTML=t),e}var pm=()=>`${location.origin}/j?${Ct.code}`;function cy(i){let t=mf(0,"M");t.addData(i),t.make();let e=t.getModuleCount(),n="";for(let s=0;s<e;s++)for(let r=0;r<e;r++)t.isDark(s,r)&&(n+=`M${r} ${s}h1v1h-1z`);return`<svg viewBox="-3 -3 ${e+6} ${e+6}" shape-rendering="crispEdges"><path d="${n}" fill="#0e2a22"/></svg>`}function hy(){let i=Ct.players.filter(h=>!h.bot),t=i.length,e=Ct.set.bots,n=t<=6?8.6:t<=12?6.8:t<=20?5.4:4.3,s=Ct.set.teams,r=s?Math.ceil(t/s):0,a=s===2?r<=9?5:3.6:s===3?r<=6?4.4:2.7:r<=6?3.1:2.4,o=Ct.set.teams?`<div class="tw" style="--n:${Ct.set.teams}">${Mc.slice(0,Ct.set.teams).map((h,f)=>`<div style="--t:${h.c}"><h3>${h.name}</h3><div class="wall" style="--z:${a}rem">${i.filter(u=>u.team===f).map(fm).join("")}</div></div>`).join("")}</div>`:`<div class="wall" style="--z:${n}rem">${i.map(fm).join("")}</div>`;Mi!=="lobby"&&Fi("lobby",`<section class="qr">${cy(pm())}<h2>Escanea y juega</h2><p>${$e(location.host)}/j<br>C\xF3digo <b>${Ct.code}</b></p></section><section class="who"><header><div class="logo">${bc}</div><div><h1>Uvalimpiadas</h1><p class="cnt"></p></div></header><div class="ws"></div></section>`),De(".cnt").textContent=t?`${t} ${t===1?"piloto":"pilotos"} en la parrilla${e?` y ${e} bots`:""}`:e?`${e} bots esperando rival`:"Coge el m\xF3vil, ponte un mote y a jugar";let l=De(".ws"),c=new Set([...l.querySelectorAll("[data-p]")].map(h=>h.dataset.p));l.innerHTML=t?o:`<div class="wall void" style="--z:8.6rem">${"<i></i>".repeat(6)}</div>`,l.querySelectorAll("[data-p]").forEach(h=>{c.has(h.dataset.p)||h.classList.add("new")})}var fm=i=>`<button class="p${i.on?"":" off"}" data-p="${i.id}" title="Opciones de ${$e(i.name)}">${As(i)}<b>${$e(i.name)}</b>${i.cap?"<em>Mando</em>":""}</button>`,uy=[["Toca para subir","Si no tocas, caes"],["Un punto por obst\xE1culo","Rozar una botella acaba el vuelo"],["Tres intentos","Solo cuenta el mejor"],["Dos minutos","Quien no apure, se queda sin tiempo"]];function fy(){let i=Ct.intro;Fi("intro",`<div class="mapw fv"><canvas></canvas></div><div><p class="rd">${Ct.dbl?"Gran final: puntos dobles":"Prueba "+Ct.round}</p><h1>Vuelo entre botellas</h1><p class="tg">Gana quien llegue m\xE1s lejos.</p><div class="its two">${uy.map(([t,e])=>`<div><span><b>${t}</b>${e}</span></div>`).join("")}</div><p class="cd"><span>Salimos en</span> <b></b></p></div>`)&&(Oe("campana"),cm(De(".fv canvas"),i.seed,Ct.players.filter(t=>t.on).slice(0,5),Ct.code)),mm(i)}var mm=i=>{clearInterval(kc.t);let t=()=>{let e=De(".cd b");if(!e||Ct.phase!=="intro")return clearInterval(kc.t);e.textContent=Math.max(0,Math.ceil((i.until-Nn.now())/1e3))};kc.t=setInterval(t,200),t()};function kc(){if(Ct.intro.game==="vuelo")return fy();let i=Ct.intro,t=Cs.find(e=>e.id===i.circuit);Fi("intro",`<div class="mapw"><canvas width="900" height="900"></canvas></div><div><p class="rd">${Ct.dbl?"Gran final: puntos dobles":"Prueba "+Ct.round}</p><h1>${t.name}${i.mirror?" al rev\xE9s":""}</h1><p class="tg">${t.tag}. ${i.laps} ${i.laps===1?"vuelta":"vueltas"}.</p><div class="its">${Object.entries(Qa).map(([e,n])=>`<div><i class="${n.kind}">${ka(e)}</i><span><b>${n.verb}</b>${n.hint}</span></div>`).join("")}</div><p class="cd"><span>Salimos en</span> <b></b></p></div>`)&&(Gu(De(".mapw canvas"),Is(i.circuit,i.mirror),[]),Oe("campana"),setTimeout(()=>{Ct.phase==="intro"&&Vu(i,Ct.code,!0)},700)),mm(i)}function dy(){let i=Ct.results,t=Cs.find(s=>s.id===i.circuit),e=t?"en "+t.name.replace(/^(Avenida|Puerto|Muelle)/,s=>({Avenida:"la Avenida",Puerto:"el Puerto",Muelle:"el Muelle"})[s]):`el vuelo con ${i.rows[0]?.txt||""}`,n=i.rows.length>10;Fi("results",`<section><h1>${$e(cn(i.rows[0]?.id).name)} gana ${e}</h1><ol class="${n?"two":""}" style="--r:${n?Math.ceil(i.rows.length/2):i.rows.length};--rh:${Math.min(3.7,27/(n?Math.ceil(i.rows.length/2):i.rows.length)-.5).toFixed(2)}rem">${i.rows.map((s,r)=>{let a=cn(s.id);return`<li style="--i:${r}"><span class="n">${s.pos}</span>${As(a)}<b>${$e(a.name)}</b><span class="t">${s.n??s.txt??(s.ms?wc(s.ms):s.pct+" %")}</span><span class="g">${a.bot?"bot":"+"+s.gain}</span></li>`}).join("")}</ol></section><aside><h2>Premios especiales</h2>${i.fast?`<div class="aw" style="--i:0">${As(cn(i.fast.id))}<div><b>Vuelta r\xE1pida</b><span>${$e(cn(i.fast.id).name)}, ${wc(i.fast.ms)}</span></div></div>`:""}${i.awards.map((s,r)=>`<div class="aw" style="--i:${r+1}">${As(cn(s.id))}<div><b>${$e(s.title)}</b><span>${$e(cn(s.id).name)}. ${$e(s.why)}</span></div></div>`).join("")}${!i.fast&&!i.awards.length?"<p>Hoy nadie ha hecho m\xE9ritos.</p>":""}</aside>`)&&Oe("fin")}var gm=()=>Ct.players.filter(i=>!i.bot).sort((i,t)=>t.pts-i.pts||t.wins-i.wins),xm=()=>Ct.set.teams?Mc.slice(0,Ct.set.teams).map((i,t)=>{let e=Ct.players.filter(n=>!n.bot&&n.team===t&&n.played);return{...i,i:t,pts:e.length?Math.round(e.reduce((n,s)=>n+s.pts,0)/e.length):0}}).sort((i,t)=>t.pts-i.pts):[];function py(){let i=gm(),t=Math.max(1,i[0]?.pts||1),e=i.length>11?Math.ceil(i.length/2):i.length,n=[...i].sort((a,o)=>o.pts-o.last-(a.pts-a.last)),s=xm();if(Fi("ranking",`<header><h1>Clasificaci\xF3n general</h1><p>${Ct.round} ${Ct.round===1?"prueba disputada":"pruebas disputadas"}</p></header>${s.length?`<div class="teams">${s.map(a=>`<div style="--t:${a.c}"><b>${a.name}</b><span>${a.pts}</span></div>`).join("")}<p>Media de puntos por equipo</p></div>`:""}<ol class="${e<i.length?"two":""}" style="--r:${e};--rh:${Math.min(4,(s.length?24:29)/Math.max(1,e)-.5).toFixed(2)}rem">${i.map((a,o)=>`<li data-id="${a.id}"><span class="n">${o+1}</span>${As(a)}<div class="bar"><b>${$e(a.name)}</b><i style="width:${Math.max(3,a.pts/t*100)}%;--c:${ln(a)}"></i></div><span class="pt">${a.pts}</span></li>`).join("")}</ol>${i.length?"":'<p class="none">A\xFAn no hay puntos: falta la primera prueba.</p>'}`)&&i.some(a=>a.last)){let a=Object.fromEntries([...Un.querySelectorAll("li")].map(h=>[h.dataset.id,h])),o=i.map(h=>a[h.id].getBoundingClientRect());n.forEach((h,f)=>{let u=i.indexOf(h),p=a[h.id],g=o[f],_=o[u];p.querySelector(".pt").textContent=h.pts-h.last,p.animate([{transform:`translate(${g.left-_.left}px,${g.top-_.top}px)`},{transform:`translate(${g.left-_.left}px,${g.top-_.top}px)`,offset:.45},{transform:"none"}],{duration:2200,easing:"cubic-bezier(.3,0,.2,1)"})});let l=performance.now(),c=()=>{let h=Math.min(1,Math.max(0,(performance.now()-l-250)/900));Mi==="ranking"&&(i.forEach(f=>{let u=Un.querySelector(`li[data-id="${f.id}"] .pt`);u&&(u.textContent=Math.round(f.pts-f.last*(1-h)))}),h<1&&requestAnimationFrame(c))};c()}}function my(){let i=gm().slice(0,3),t=xm();Fi("podium",`<h1>${i[0]?"Y el oro ol\xEDmpico es para\u2026":"Sin medallas todav\xEDa"}</h1><div class="pod">${[1,0,2].map(e=>i[e]?`<div class="s${e}">${As(i[e])}<b>${$e(i[e].name)}</b><div><span>${e+1}</span><small>${i[e].pts} puntos</small></div></div>`:"<div></div>").join("")}</div>${t.length?`<p class="tm" style="--t:${t[0].c}">Equipo campe\xF3n: <b>${t[0].name}</b></p>`:""}<canvas class="conf"></canvas>`)&&(Oe("drum"),setTimeout(()=>{Mi!=="podium"||!i[0]||(De(".podium h1").textContent=`\xA1${i[0].name}!`,Oe("fin"),_m(De(".conf")))},3300))}function _m(i){if(!i)return;let t=i.getBoundingClientRect();i.width=t.width,i.height=t.height;let e=i.getContext("2d"),n=Array.from({length:260},()=>({x:Math.random()*i.width,y:-Math.random()*i.height,v:120+Math.random()*220,r:Math.random()*6,s:8+Math.random()*14,c:["#e4412f","#f2b632","#3fa7d6","#c4e05a","#f277a8","#fff4dc"][Math.random()*6|0]})),s=performance.now(),r=a=>{if(!i.isConnected)return;let o=Math.min(.05,(a-s)/1e3);s=a,e.clearRect(0,0,i.width,i.height);for(let l of n){l.y+=l.v*o,l.r+=o*4,l.y>i.height+20&&(l.y=-20),e.save(),e.translate(l.x+Math.sin(l.r)*14,l.y),e.rotate(l.r),e.fillStyle=l.c;let c=Math.abs(Math.cos(l.r*1.4));e.fillRect(-l.s/2,-l.s*c/2,l.s,l.s*c+1),e.restore()}requestAnimationFrame(r)};requestAnimationFrame(r)}function gy(){Ui(null),Mi!=="mid"&&(Fi("mid",`<div class="logo">${bc}</div><div><h1></h1><p></p></div>`),Rn&&(Rn.pause=!0)),cancelAnimationFrame(qa);let i=new Date,t=i.getMonth()===0&&i.getDate()===1?i.getFullYear():i.getFullYear()+1,e=+new Date(t,0,1),n=-2,s=!1,r=()=>{if(Mi!=="mid")return;let a=e-Date.now(),o=De(".mid h1"),l=De(".mid p"),c,h;if(a>0){let f=Math.ceil(a/1e3),u=Math.floor(f/86400),p=Math.floor(f%86400/3600),g=Math.floor(f%3600/60),_=d=>String(d).padStart(2,"0");c=u?`${u} ${u===1?"d\xEDa":"d\xEDas"}`:f>60?`${p?p+":":""}${_(g)}:${_(f%60)}`:String(f),h=u?`y ${_(p)}:${_(g)}:${_(f%60)} para ${t}`:f>60?`para ${t}`:"Doce uvas a mano"}else{let f=Math.floor(-a/3e3);if(f<12)c=String(f+1),h="campanadas",f!==n&&f>=0&&(n=f,Oe("campana"),document.querySelectorAll(".mid .g").forEach((u,p)=>u.classList.toggle("eat",11-p<f+1)));else if(c=`\xA1Feliz ${t}!`,h="La primera prueba del a\xF1o os espera",!s){s=!0,Oe("fin");let u=_i('<canvas class="conf"></canvas>');Un.append(u),_m(u)}}o.textContent!==c&&(o.textContent=c),l.textContent!==h&&(l.textContent=h),qa=requestAnimationFrame(r)};r()}var $a=(i,t,e)=>`<label>${t}<select data-s="${i}">${e.map(([n,s])=>`<option value="${n}"${String(Ct.set[i])===String(n)?" selected":""}>${s}</option>`).join("")}</select></label>`;function vm(){let i=Ct.phase,t=Ct.players.some(r=>r.on),e={lobby:["race",Ct.round?"Siguiente prueba":"Empezar"],intro:["skip","Salir ya"],results:["next","Ver clasificaci\xF3n"],ranking:["race","Siguiente prueba"],podium:["reset","Nuevas olimpiadas"],race:["stop","Terminar prueba"]}[i],n=`<button class="btn main" data-c="${e[0]}"${i==="lobby"&&!t?" disabled":""}>${e[1]}</button>${i==="ranking"?'<button class="btn gold" data-c="final">Gran final x2</button><button class="btn alt" data-c="podium">Podio</button>':""}${i==="ranking"||i==="podium"?'<button class="btn alt" data-c="lobby">Sala y QR</button>':""}${i==="lobby"&&Ct.round?'<button class="btn alt" data-c="stop">Clasificaci\xF3n</button>':""}
    ${i==="lobby"||i==="ranking"?$a("game","Juego",[["azar","Alternar"],["kart","Karts"],["vuelo","Vuelo"]])+(i==="lobby"?$a("teams","Equipos",[[0,"No"],[2,"2"],[3,"3"],[4,"4"]]):"")+(i==="lobby"&&Ct.set.teams?'<button class="btn alt" data-c="mix">Mezclar</button>':"")+'<button class="btn alt" data-u="test">Ajustes y pruebas</button>':""}
    <span class="sp"></span><button class="btn alt" data-u="mid">${Ct.mid?"Volver al juego":"Campanadas"}</button><button class="btn alt" data-u="mute">${Hu()?"Sin sonido":"Sonido"}</button><button class="btn alt" data-u="full">Ampliar</button>`,s=De("#bar");s.h!==n&&(s.h=n,s.innerHTML=n),s.classList.toggle("ghost",i==="race"||i==="intro"||Ct.mid)}De("#bar").addEventListener("click",i=>{let t=i.target.closest("button");if(t)if(Fc(),t.blur(),t.dataset.c){if(t.dataset.c==="reset"&&!Ku(t,"\xBFBorrar puntos?")||t.dataset.c==="stop"&&Ct.phase==="race"&&!Ku(t,"\xBFSeguro?"))return;ti(t.dataset.c)}else{if(t.dataset.u==="mid"&&Ct.phase==="race"&&!Ct.mid&&!Ku(t,"\xBFCortar prueba?"))return;Hc(t.dataset.u)}});function Ku(i,t){if(i.dataset.ok)return!0;let e=i.textContent;return i.dataset.ok=1,i.textContent=t,setTimeout(()=>{delete i.dataset.ok,i.textContent=e},2500),!1}De("#bar").addEventListener("change",i=>{let t=i.target,e=t.value;ti("set",{set:{[t.dataset.s]:isNaN(e)?e:+e}}),t.blur()});function Hc(i){i==="test"?xy():i==="mid"?ti("mid",{on:!Ct.mid}):i==="mute"?(em(!Hu()),vm()):i==="full"&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())}addEventListener("keydown",i=>{if(!(!Ct||i.repeat||i.metaKey||i.ctrlKey||i.target.tagName==="SELECT"))if(Fc(),i.key===" "||i.key==="Enter"){if(i.target.closest?.("#menu")||(i.preventDefault(),Ct.mid))return;let t={lobby:"race",intro:"skip",results:"next",ranking:"race"}[Ct.phase];t&&ti(t)}else i.key==="m"?Hc("mute"):i.key==="f"?Hc("full"):i.key==="c"&&Ct.phase!=="race"&&Hc("mid")});function xy(){De("#menu")?.remove();let i=_i(`<div id="menu" class="tests"><b>Karts</b>${$a("laps","Vueltas",[1,2,3,4,5].map(e=>[e,e]))+$a("circuit","Circuito",[["azar","Sorpresa"],...Cs.map(e=>[e.id,e.name])])}<b>Todos los juegos</b>${$a("bots","Bots",[0,2,4,6,7,8,10,12].map(e=>[e,e||"Ninguno"]))}<b>Pruebas</b><button class="btn" data-k="phone">Abrir un m\xF3vil en este PC</button><button class="btn alt" data-k="quick">Prueba r\xE1pida con 7 bots</button><button class="btn alt" data-k="fps">${Ct.set.fps?"Ocultar":"Mostrar"} fluidez en los m\xF3viles</button><button class="btn alt" data-k="clean">Volver a la normalidad</button><p>El m\xF3vil de prueba se maneja con el rat\xF3n, o con las flechas, espacio para el objeto y May\xFAs para frenar.</p></div>`);document.body.append(i);let t=De("[data-u=test]").getBoundingClientRect();i.style.left=Math.min(innerWidth-i.offsetWidth-12,t.left-i.offsetWidth/2)+"px",i.style.top=t.top-i.offsetHeight-14+"px",i.onchange=e=>{let n=e.target,s=n.value;ti("set",{set:{[n.dataset.s]:isNaN(s)?s:+s}})},i.onclick=e=>{let n=e.target.dataset.k;n&&(n==="phone"?window.open(pm()+"&prueba","uva"+Date.now(),"popup,width=412,height=860"):n==="fps"?ti("set",{set:{fps:!Ct.set.fps}}):n==="clean"?ti("set",{set:{fps:!1,bots:0,laps:3}}):(ti("set",{set:{bots:7,laps:1}}),setTimeout(()=>ti("race"),150)),i.remove())}}addEventListener("pointerdown",i=>{i.target.closest("#menu,[data-u=test],[data-p]")||De("#menu")?.remove()});var dm;addEventListener("pointermove",()=>{document.body.classList.add("awake"),clearTimeout(dm),dm=setTimeout(()=>document.body.classList.remove("awake"),2600)});Un.addEventListener("click",i=>{let t=i.target.closest("[data-p]");if(De("#menu")?.remove(),!t)return;let e=cn(t.dataset.p),n=t.getBoundingClientRect(),s=_i(`<div id="menu"><b>${$e(e.name)}</b><button class="btn alt" data-m="cap">${e.cap?"Quitar el mando":"Dar el mando"}</button><button class="btn" data-m="kick">Sacar de la sala</button></div>`);document.body.append(s),s.style.left=Math.min(innerWidth-s.offsetWidth-12,Math.max(12,n.left+n.width/2-s.offsetWidth/2))+"px",s.style.top=Math.min(innerHeight-s.offsetHeight-12,n.top+n.height*.55)+"px",s.onclick=r=>{let a=r.target.dataset.m;a&&(ti(a,{id:e.id}),s.remove())}});var Qu=class{constructor(t){this.race=t;let e=this.T=Is(t.circuit,t.mirror);this.goal=e.L*t.laps,this.t=0,this.fins=[...t.order||[]],this.times=new Map,this.g=new Ga,this.traps=new Map,this.root=_i(`<div id="tv"><div class="lap"></div><canvas class="map" width="420" height="420"></canvas><div class="feed"></div><div class="big"></div><div class="cam"></div>${t.dbl?'<div class="x2">Puntos dobles</div>':""}</div>`),document.body.insertBefore(this.root,De("#bar")),this.q=a=>this.root.querySelector(a);let n=im(t,Ct.code,!0);n.cv.style.cssText="",this.root.prepend(n.cv),this.w=n.w,this.w.resize();let s=t.ids.map(cn);this.w.people(s,null),t.ids.forEach((a,o)=>{let l=[a,-5-Math.floor(o/4)*4.2-o%4*.7,[-5.4,-1.8,1.8,5.4][o%4],0,0,0];this.g.push({T:Nn.now(),k:[l]})});for(let a of t.traps||[])this.w.trap(a);let r=t.ids.map((a,o)=>({id:a,slot:o})).filter(a=>cn(a.id).bot);r.length&&(this.bd=new Lr({T:e,goal:this.goal},r,{now:()=>Nn.now(),startAt:t.startAt,send:(a,o)=>Nn.send({t:"bot",id:a,m:o})})),this.shot={k:"pre",until:0},this.jumps=e.gaps.map(a=>{let o=e.cannon&&a.a>e.cannon.a&&a.a<e.cannon.b;return{a:a.a-(o?46:30),m:(a.a+a.b)/2,b:a.b,c:o}}),this.count=9,this.last=performance.now(),this.onR=()=>this.w.resize(),addEventListener("resize",this.onR),this.w.r.setAnimationLoop(()=>this.frame()),this.lb=Date.now(),this.iv=setInterval(()=>this.bots(),50)}destroy(){clearInterval(this.iv),removeEventListener("resize",this.onR),this.dead=!0,this.w.dispose(),this.root.remove()}bots(){if(!this.bd)return;let t=Date.now(),e=Math.min(1,(t-this.lb)/1e3);this.lb=t;let n=this.order(),s=new Map(n.map((a,o)=>[a[0],o+1])),r=Math.max(...n.map(a=>a[1]));for(;e>0;){let a=Math.min(e,.025);this.bd.step(a,s,r),e-=a}t-(this.bs||0)>95&&(this.bs=t,Nn.send({t:"bots",k:this.bd.pack()}))}order(){let t=e=>{let n=this.fins.indexOf(e);return n<0?999:n};return[...this.w.karts.keys()].map(e=>[e,this.g.get(e)?.s||0]).sort((e,n)=>t(e[0])-t(n[0])||n[1]-e[1])}msg(t){t.t==="s"?this.g.push(t):t.t==="fx"&&(this.bd?.fx(t),this.fx(t))}fx(t){let e=this.w,n=r=>`<b style="color:${ln(cn(r))}">${$e(cn(r).name)}</b>`,s=e.karts.get(t.by);if(t.f==="trap")e.trap(t);else if(t.f==="trapgone")e.untrap(t.id);else if(t.f==="uva")e.shot(t),Oe("uva"),t.to&&this.cut(t.to,"front",3.4,t.hit-Nn.now()+1300);else if(t.f==="hit"){let r=e.karts.get(t.to);r&&e.puff(r.x,r.y+1.5,r.z,t.w==="uva"?"#c4e05a":"#a9693d",26,12,11,.9),Oe("hurt"),t.by!==t.to?this.feed(`${n(t.by)} ${ka(t.w)} ${n(t.to)}`):this.feed(`${n(t.to)} pisa su propio turr\xF3n`)}else t.f==="block"?Oe("block"):t.f==="cava"||t.f==="cohete"?Oe(t.f==="cohete"?"cohete":"cava"):t.f==="confeti"||t.f==="campana"?(Oe(t.f),s&&e.puff(s.x,s.y+3,s.z,"#f2b632",40,20,16,1.2),this.feed(`${n(t.by)} ${ka(t.f)} ${t.to.length>1?`a ${t.to.length} rivales`:t.to[0]?n(t.to[0]):""}`)):t.f==="fin"?(this.fins.includes(t.id)||this.fins.push(t.id),this.times.set(t.id,t.ms),t.pos===1&&(Oe("fin"),this.big(`\xA1Gana ${$e(cn(t.id).name)}!`,"win"),setTimeout(()=>this.big(""),3200),e.party=!0,this.cut(t.id,"front",9,4500,!0)),this.feed(`${n(t.id)} cruza la meta`)):t.f==="closing"&&(this.closing=t.until)}feed(t){let e=this.q(".feed"),n=_i(`<div>${t}</div>`);for(e.prepend(n);e.children.length>4;)e.lastChild.remove();setTimeout(()=>n.remove(),5e3)}big(t,e=""){this.q(".big").innerHTML=`<div class="${e}">${t}</div>`}cut(t,e,n,s,r){!r&&(this.t-(this.cutT||0)<2.6||Math.random()<.35)||(this.cutT=this.t,this.shot={id:t,k:e,side:Math.random()>.5?1:-1,until:this.t+Math.max(n||3,(s||4e3)/1e3)},this.snap=!0)}direct(t){if(this.shot.k!=="jump"&&this.t-(this.jt||-9)>11)for(let o of this.jumps){let l=t.find(([c,h])=>!this.fins.includes(c)&&_e(h-o.a,this.T.L)<9);if(l){this.jt=this.cutT=this.t,this.shot={id:l[0],k:"jump",side:Math.random()>.5?1:-1,s:o.m,c:o.c,until:this.t+(o.c?4.2:3)},this.snap=!0;return}}if(this.t<this.shot.until&&(this.shot.k!=="side"||Math.abs(this.g.get(this.shot.id)?.s-this.shot.s)<48))return;let e=t.filter(o=>!this.fins.includes(o[0]));e.length||(e=t);let n=e[0],s=-1;e.slice(0,8).forEach((o,l)=>{let c=e[l+1],h=c?o[1]-c[1]:60,f=(c?22/(4+h):.5)+(l===0?1.6:1/(l+1))+Math.random()*1.5;f>s&&(s=f,n=o)});let r=["chase","front","heli","side","chase","front"],a;do a=r[Math.random()*r.length|0];while(a===this.shot.k);this.cutT=this.t,this.shot={id:n[0],k:a,side:Math.random()>.5?1:-1,s:n[1]+34,until:this.t+5+Math.random()*2.5},this.snap=!0}frame(){if(this.dead||Ct.mid)return;let t=performance.now(),e=Math.min(.1,(t-this.last)/1e3);this.last=t,this.t+=e;let n=Nn.now(),s=this.race,r=this.w,a=this.T,o=this.t;r.resize(),this.g.step(e,n);let l=Math.ceil((s.startAt-n)/1e3);l!==this.count&&(l<=3&&l>0&&(this.big(l),Oe("beep")),l<=0&&this.count>0&&this.count<9&&(this.big("\xA1YA!","go"),Oe("go"),setTimeout(()=>this.big(""),900)),this.count=Math.max(0,l));let c=this.order();for(let[y]of r.karts){let w=this.g.get(y);w&&r.setKart(y,{...w,hot:1},e,o,r.karts.get(y).near)}r.tick(e,o,n,y=>this.g.get(y)),this.board(c,n);let h={},f={},u,p,g=52,_=5;if(n<s.startAt+900){let y=Math.max(0,1-(s.startAt-n)/5500),w=s.ids.length,S=8+Math.ceil(w/4)*4.2;if(y<.55){let x=y/.55;ie(a,17-x*6,7-x*13,h),ie(a,-6-x*S*.4,0,f),u=[h.x,h.y+2.4+x*2,h.z],p=[f.x,f.y+1.6,f.z],this.pk!==1&&(this.pk=1,this.snap=!0)}else ie(a,-S-7,0,h),ie(a,14,0,f),u=[h.x,h.y+6.5,h.z],p=[f.x,f.y+1,f.z],this.pk!==2&&(this.pk=2,this.snap=!0)}else{this.direct(c);let y=this.shot,w=this.g.get(y.id)||this.g.get(c[0][0]);if(ie(a,w.s,w.d,f),f.y+=w.y||0,p=[f.x,f.y+1.7,f.z],y.k==="jump"){if(ie(a,y.s,y.side*(y.c?46:27),h),u=[h.x,h.y+(y.c?13:5.5),h.z],g=y.c?50:46,_=9,!y.c){let S=ie(a,y.s,0,{});p=[S.x+(f.x-S.x)*.45,S.y+2.4,S.z+(f.z-S.z)*.45]}}else if(y.k==="chase"){ie(a,w.s-12,w.d*.7,h);let S=ie(a,w.s+7,w.d*.6,{});u=[h.x,Math.max(h.y,f.y-1)+5.4,h.z],p=[S.x,S.y+1.2+(w.y||0)*.8,S.z],_=7}else if(y.k==="front"){ie(a,w.s+11.5,w.d*.5+y.side*4.2,h),u=[h.x,h.y+3.1+(w.y||0)*.8,h.z];let S=ie(a,w.s-5,w.d*.7,{});p=[(f.x+S.x)/2,f.y+1.8,(f.z+S.z)/2],_=8}else if(y.k==="heli"){ie(a,w.s-16,y.side*17,h),u=[h.x,h.y+27,h.z];let S=ie(a,w.s+4,0,{});p=[S.x,S.y,S.z],g=46,_=3}else ie(a,y.s,y.side*(11.8+.6),h),u=[h.x,h.y+3.4,h.z],g=Math.max(26,58-Math.hypot(h.x-f.x,h.z-f.z)*.7),_=12}let d=this.c||={p:[...u],l:[...p],f:g},m=this.snap?1:Math.min(1,e*_);this.snap=!1;for(let y=0;y<3;y++)d.p[y]+=(u[y]-d.p[y])*m,d.l[y]+=(p[y]-d.l[y])*Math.min(1,m*1.5);d.f+=(g-d.f)*Math.min(1,m);let M=d.f;r.camAt(...d.p,...d.l,M),r.light(...d.l);let v=n>s.startAt+900?this.shot.id:null;for(let[y,w]of r.karts){let S=Math.hypot(w.x-d.p[0],w.y-d.p[1],w.z-d.p[2]),x=Math.max(.75,Math.min(5,S*M/1050))*(y===v?1.2:1);w.lab.scale.set(5.2*x,1.14*x,1),w.ly=4.25+x*.75,w.lab.position.y=w.y+w.ly,w.lab.material.opacity=S>60&&y!==v?0:1,w.near=S<7&&y!==v,w.lab.visible=!w.near}r.pace(e),r.render()}board(t,e){if(e-(this.bt||0)<160)return;this.bt=e;let n=t[0]?.[1]||0,s=Math.min(this.race.laps,Math.max(1,Math.floor(n/this.T.L)+1));this.q(".lap").textContent=this.closing?`La meta cierra en ${Math.max(0,Math.ceil((this.closing-e)/1e3))}`:s===this.race.laps?"\xDAltima vuelta":`Vuelta ${s} de ${this.race.laps}`,this.q(".lap").classList.toggle("hot",!!this.closing||s===this.race.laps),s===this.race.laps&&Ui("race",!0),Gu(this.q(".map"),this.T,[...t].reverse().map(([a,o])=>[a,o,0,ln(cn(a))]),t[0]?.[0]);let r=this.g.get(this.shot.id);this.q(".cam").innerHTML=r&&e>this.race.startAt+900&&this.camId!==this.shot.id?(this.camId=this.shot.id,`${As(cn(this.shot.id))}<b>${$e(cn(this.shot.id).name)}</b>`):this.q(".cam").innerHTML}};(()=>{let i=De(".bub"),t=i.getContext("2d"),e=[],n=0,s=()=>{i.width=innerWidth/2,i.height=innerHeight/2,e=Array.from({length:70},()=>({x:Math.random()*i.width,y:Math.random()*i.height,r:1.5+Math.random()**3*15,p:Math.random()*6}))};s(),addEventListener("resize",s);let r=a=>{if(requestAnimationFrame(r),Rn||a-n<32)return;let o=Math.min(.06,(a-n)/1e3);n=a,t.clearRect(0,0,i.width,i.height);for(let l of e){l.y-=(9+l.r*2.4)*o,l.y<-20&&(l.y=i.height+20,l.x=Math.random()*i.width);let c=l.x+Math.sin(a/900+l.p)*5;t.beginPath(),t.arc(c,l.y,l.r,0,7),t.fillStyle="rgba(196,224,90,.09)",t.fill(),t.beginPath(),t.arc(c-l.r*.35,l.y-l.r*.35,l.r*.2,0,7),t.fillStyle="rgba(255,244,220,.28)",t.fill()}};requestAnimationFrame(r)})();ju();window.UVA={get tv(){return Rn},get S(){return Ct},get net(){return Nn},cmd:ti};

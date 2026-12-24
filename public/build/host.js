var Ds=function(n,t){let s=n,r=Br[t],a=null,o=0,l=null,c=[],h={},f=function(x,M){o=s*4+17,a=(function(A){let E=new Array(A);for(let C=0;C<A;C+=1){E[C]=new Array(A);for(let D=0;D<A;D+=1)E[C][D]=null}return E})(o),u(0,0),u(o-7,0),u(0,o-7),_(),m(),g(x,M),s>=7&&d(x),l==null&&(l=y(s,r,c)),b(l,M)},u=function(x,M){for(let A=-1;A<=7;A+=1)if(!(x+A<=-1||o<=x+A))for(let E=-1;E<=7;E+=1)M+E<=-1||o<=M+E||(0<=A&&A<=6&&(E==0||E==6)||0<=E&&E<=6&&(A==0||A==6)||2<=A&&A<=4&&2<=E&&E<=4?a[x+A][M+E]=!0:a[x+A][M+E]=!1)},p=function(){let x=0,M=0;for(let A=0;A<8;A+=1){f(!0,A);let E=kn.getLostPoint(h);(A==0||x>E)&&(x=E,M=A)}return M},m=function(){for(let x=8;x<o-8;x+=1)a[x][6]==null&&(a[x][6]=x%2==0);for(let x=8;x<o-8;x+=1)a[6][x]==null&&(a[6][x]=x%2==0)},_=function(){let x=kn.getPatternPosition(s);for(let M=0;M<x.length;M+=1)for(let A=0;A<x.length;A+=1){let E=x[M],C=x[A];if(a[E][C]==null)for(let D=-2;D<=2;D+=1)for(let L=-2;L<=2;L+=1)D==-2||D==2||L==-2||L==2||D==0&&L==0?a[E+D][C+L]=!0:a[E+D][C+L]=!1}},d=function(x){let M=kn.getBCHTypeNumber(s);for(let A=0;A<18;A+=1){let E=!x&&(M>>A&1)==1;a[Math.floor(A/3)][A%3+o-8-3]=E}for(let A=0;A<18;A+=1){let E=!x&&(M>>A&1)==1;a[A%3+o-8-3][Math.floor(A/3)]=E}},g=function(x,M){let A=r<<3|M,E=kn.getBCHTypeInfo(A);for(let C=0;C<15;C+=1){let D=!x&&(E>>C&1)==1;C<6?a[C][8]=D:C<8?a[C+1][8]=D:a[o-15+C][8]=D}for(let C=0;C<15;C+=1){let D=!x&&(E>>C&1)==1;C<8?a[8][o-C-1]=D:C<9?a[8][15-C-1+1]=D:a[8][15-C-1]=D}a[o-8][8]=!x},b=function(x,M){let A=-1,E=o-1,C=7,D=0,L=kn.getMaskFunction(M);for(let B=o-1;B>0;B-=2)for(B==6&&(B-=1);;){for(let H=0;H<2;H+=1)if(a[E][B-H]==null){let N=!1;D<x.length&&(N=(x[D]>>>C&1)==1),L(E,B-H)&&(N=!N),a[E][B-H]=N,C-=1,C==-1&&(D+=1,C=7)}if(E+=A,E<0||o<=E){E-=A,A=-A;break}}},v=function(x,M){let A=0,E=0,C=0,D=new Array(M.length),L=new Array(M.length);for(let P=0;P<M.length;P+=1){let k=M[P].dataCount,G=M[P].totalCount-k;E=Math.max(E,k),C=Math.max(C,G),D[P]=new Array(k);for(let wt=0;wt<D[P].length;wt+=1)D[P][wt]=255&x.getBuffer()[wt+A];A+=k;let X=kn.getErrorCorrectPolynomial(G),gt=zr(D[P],X.getLength()-1).mod(X);L[P]=new Array(X.getLength()-1);for(let wt=0;wt<L[P].length;wt+=1){let Y=wt+gt.getLength()-L[P].length;L[P][wt]=Y>=0?gt.getAt(Y):0}}let B=0;for(let P=0;P<M.length;P+=1)B+=M[P].totalCount;let H=new Array(B),N=0;for(let P=0;P<E;P+=1)for(let k=0;k<M.length;k+=1)P<D[k].length&&(H[N]=D[k][P],N+=1);for(let P=0;P<C;P+=1)for(let k=0;k<M.length;k+=1)P<L[k].length&&(H[N]=L[k][P],N+=1);return H},y=function(x,M,A){let E=Af.getRSBlocks(x,M),C=Rf();for(let L=0;L<A.length;L+=1){let B=A[L];C.put(B.getMode(),4),C.put(B.getLength(),kn.getLengthInBits(B.getMode(),x)),B.write(C)}let D=0;for(let L=0;L<E.length;L+=1)D+=E[L].dataCount;if(C.getLengthInBits()>D*8)throw"code length overflow. ("+C.getLengthInBits()+">"+D*8+")";for(C.getLengthInBits()+4<=D*8&&C.put(0,4);C.getLengthInBits()%8!=0;)C.putBit(!1);for(;!(C.getLengthInBits()>=D*8||(C.put(236,8),C.getLengthInBits()>=D*8));)C.put(17,8);return v(C,E)};h.addData=function(x,M){M=M||"Byte";let A=null;switch(M){case"Numeric":A=Zm(x);break;case"Alphanumeric":A=Jm(x);break;case"Byte":A=Km(x);break;case"Kanji":A=jm(x);break;default:throw"mode:"+M}c.push(A),l=null},h.isDark=function(x,M){if(x<0||o<=x||M<0||o<=M)throw x+","+M;return a[x][M]},h.getModuleCount=function(){return o},h.make=function(){if(s<1){let x=1;for(;x<40;x++){let M=Af.getRSBlocks(x,r),A=Rf();for(let C=0;C<c.length;C++){let D=c[C];A.put(D.getMode(),4),A.put(D.getLength(),kn.getLengthInBits(D.getMode(),x)),D.write(A)}let E=0;for(let C=0;C<M.length;C++)E+=M[C].dataCount;if(A.getLengthInBits()<=E*8)break}s=x}f(!1,p())},h.createTableTag=function(x,M){x=x||2,M=typeof M>"u"?x*4:M;let A="";A+='<table style="',A+=" border-width: 0px; border-style: none;",A+=" border-collapse: collapse;",A+=" padding: 0px; margin: "+M+"px;",A+='">',A+="<tbody>";for(let E=0;E<h.getModuleCount();E+=1){A+="<tr>";for(let C=0;C<h.getModuleCount();C+=1)A+='<td style="',A+=" border-width: 0px; border-style: none;",A+=" border-collapse: collapse;",A+=" padding: 0px; margin: 0px;",A+=" width: "+x+"px;",A+=" height: "+x+"px;",A+=" background-color: ",A+=h.isDark(E,C)?"#000000":"#ffffff",A+=";",A+='"/>';A+="</tr>"}return A+="</tbody>",A+="</table>",A},h.createSvgTag=function(x,M,A,E){let C={};typeof arguments[0]=="object"&&(C=arguments[0],x=C.cellSize,M=C.margin,A=C.alt,E=C.title),x=x||2,M=typeof M>"u"?x*4:M,A=typeof A=="string"?{text:A}:A||{},A.text=A.text||null,A.id=A.text?A.id||"qrcode-description":null,E=typeof E=="string"?{text:E}:E||{},E.text=E.text||null,E.id=E.text?E.id||"qrcode-title":null;let D=h.getModuleCount()*x+M*2,L,B,H,N,P="",k;for(k="l"+x+",0 0,"+x+" -"+x+",0 0,-"+x+"z ",P+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',P+=C.scalable?"":' width="'+D+'px" height="'+D+'px"',P+=' viewBox="0 0 '+D+" "+D+'" ',P+=' preserveAspectRatio="xMinYMin meet"',P+=E.text||A.text?' role="img" aria-labelledby="'+w([E.id,A.id].join(" ").trim())+'"':"",P+=">",P+=E.text?'<title id="'+w(E.id)+'">'+w(E.text)+"</title>":"",P+=A.text?'<description id="'+w(A.id)+'">'+w(A.text)+"</description>":"",P+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',P+='<path d="',H=0;H<h.getModuleCount();H+=1)for(N=H*x+M,L=0;L<h.getModuleCount();L+=1)h.isDark(H,L)&&(B=L*x+M,P+="M"+B+","+N+k);return P+='" stroke="transparent" fill="black"/>',P+="</svg>",P},h.createDataURL=function(x,M){x=x||2,M=typeof M>"u"?x*4:M;let A=h.getModuleCount()*x+M*2,E=M,C=A-M;return i0(A,A,function(D,L){if(E<=D&&D<C&&E<=L&&L<C){let B=Math.floor((D-E)/x),H=Math.floor((L-E)/x);return h.isDark(H,B)?0:1}else return 1})},h.createImgTag=function(x,M,A){x=x||2,M=typeof M>"u"?x*4:M;let E=h.getModuleCount()*x+M*2,C="";return C+="<img",C+=' src="',C+=h.createDataURL(x,M),C+='"',C+=' width="',C+=E,C+='"',C+=' height="',C+=E,C+='"',A&&(C+=' alt="',C+=w(A),C+='"'),C+="/>",C};let w=function(x){let M="";for(let A=0;A<x.length;A+=1){let E=x.charAt(A);switch(E){case"<":M+="&lt;";break;case">":M+="&gt;";break;case"&":M+="&amp;";break;case'"':M+="&quot;";break;default:M+=E;break}}return M},S=function(x){x=typeof x>"u"?2:x;let A=h.getModuleCount()*1+x*2,E=x,C=A-x,D,L,B,H,N,P={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},k={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},G="";for(D=0;D<A;D+=2){for(B=Math.floor((D-E)/1),H=Math.floor((D+1-E)/1),L=0;L<A;L+=1)N="\u2588",E<=L&&L<C&&E<=D&&D<C&&h.isDark(B,Math.floor((L-E)/1))&&(N=" "),E<=L&&L<C&&E<=D+1&&D+1<C&&h.isDark(H,Math.floor((L-E)/1))?N+=" ":N+="\u2588",G+=x<1&&D+1>=C?k[N]:P[N];G+=`
`}return A%2&&x>0?G.substring(0,G.length-A-1)+Array(A+1).join("\u2580"):G.substring(0,G.length-1)};return h.createASCII=function(x,M){if(x=x||1,x<2)return S(M);x-=1,M=typeof M>"u"?x*2:M;let A=h.getModuleCount()*x+M*2,E=M,C=A-M,D,L,B,H,N=Array(x+1).join("\u2588\u2588"),P=Array(x+1).join("  "),k="",G="";for(D=0;D<A;D+=1){for(B=Math.floor((D-E)/x),G="",L=0;L<A;L+=1)H=1,E<=L&&L<C&&E<=D&&D<C&&h.isDark(B,Math.floor((L-E)/x))&&(H=0),G+=H?N:P;for(B=0;B<x;B+=1)k+=G+`
`}return k.substring(0,k.length-1)},h.renderTo2dContext=function(x,M){M=M||2;let A=h.getModuleCount();for(let E=0;E<A;E++)for(let C=0;C<A;C++)x.fillStyle=h.isDark(E,C)?"black":"white",x.fillRect(C*M,E*M,M,M)},h};Ds.stringToBytes=function(n){let t=[];for(let e=0;e<n.length;e+=1){let i=n.charCodeAt(e);t.push(i&255)}return t};Ds.createStringToBytes=function(n,t){let e=(function(){let s=t0(n),r=function(){let l=s.read();if(l==-1)throw"eof";return l},a=0,o={};for(;;){let l=s.read();if(l==-1)break;let c=r(),h=r(),f=r(),u=String.fromCharCode(l<<8|c),p=h<<8|f;o[u]=p,a+=1}if(a!=t)throw a+" != "+t;return o})(),i=63;return function(s){let r=[];for(let a=0;a<s.length;a+=1){let o=s.charCodeAt(a);if(o<128)r.push(o);else{let l=e[s.charAt(a)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(i)}}return r}};var ni={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},Br={L:1,M:0,Q:3,H:2},zn={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},kn=(function(){let n=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,i=21522,s={},r=function(a){let o=0;for(;a!=0;)o+=1,a>>>=1;return o};return s.getBCHTypeInfo=function(a){let o=a<<10;for(;r(o)-r(t)>=0;)o^=t<<r(o)-r(t);return(a<<10|o)^i},s.getBCHTypeNumber=function(a){let o=a<<12;for(;r(o)-r(e)>=0;)o^=e<<r(o)-r(e);return a<<12|o},s.getPatternPosition=function(a){return n[a-1]},s.getMaskFunction=function(a){switch(a){case zn.PATTERN000:return function(o,l){return(o+l)%2==0};case zn.PATTERN001:return function(o,l){return o%2==0};case zn.PATTERN010:return function(o,l){return l%3==0};case zn.PATTERN011:return function(o,l){return(o+l)%3==0};case zn.PATTERN100:return function(o,l){return(Math.floor(o/2)+Math.floor(l/3))%2==0};case zn.PATTERN101:return function(o,l){return o*l%2+o*l%3==0};case zn.PATTERN110:return function(o,l){return(o*l%2+o*l%3)%2==0};case zn.PATTERN111:return function(o,l){return(o*l%3+(o+l)%2)%2==0};default:throw"bad maskPattern:"+a}},s.getErrorCorrectPolynomial=function(a){let o=zr([1],0);for(let l=0;l<a;l+=1)o=o.multiply(zr([1,Hn.gexp(l)],0));return o},s.getLengthInBits=function(a,o){if(1<=o&&o<10)switch(a){case ni.MODE_NUMBER:return 10;case ni.MODE_ALPHA_NUM:return 9;case ni.MODE_8BIT_BYTE:return 8;case ni.MODE_KANJI:return 8;default:throw"mode:"+a}else if(o<27)switch(a){case ni.MODE_NUMBER:return 12;case ni.MODE_ALPHA_NUM:return 11;case ni.MODE_8BIT_BYTE:return 16;case ni.MODE_KANJI:return 10;default:throw"mode:"+a}else if(o<41)switch(a){case ni.MODE_NUMBER:return 14;case ni.MODE_ALPHA_NUM:return 13;case ni.MODE_8BIT_BYTE:return 16;case ni.MODE_KANJI:return 12;default:throw"mode:"+a}else throw"type:"+o},s.getLostPoint=function(a){let o=a.getModuleCount(),l=0;for(let f=0;f<o;f+=1)for(let u=0;u<o;u+=1){let p=0,m=a.isDark(f,u);for(let _=-1;_<=1;_+=1)if(!(f+_<0||o<=f+_))for(let d=-1;d<=1;d+=1)u+d<0||o<=u+d||_==0&&d==0||m==a.isDark(f+_,u+d)&&(p+=1);p>5&&(l+=3+p-5)}for(let f=0;f<o-1;f+=1)for(let u=0;u<o-1;u+=1){let p=0;a.isDark(f,u)&&(p+=1),a.isDark(f+1,u)&&(p+=1),a.isDark(f,u+1)&&(p+=1),a.isDark(f+1,u+1)&&(p+=1),(p==0||p==4)&&(l+=3)}for(let f=0;f<o;f+=1)for(let u=0;u<o-6;u+=1)a.isDark(f,u)&&!a.isDark(f,u+1)&&a.isDark(f,u+2)&&a.isDark(f,u+3)&&a.isDark(f,u+4)&&!a.isDark(f,u+5)&&a.isDark(f,u+6)&&(l+=40);for(let f=0;f<o;f+=1)for(let u=0;u<o-6;u+=1)a.isDark(u,f)&&!a.isDark(u+1,f)&&a.isDark(u+2,f)&&a.isDark(u+3,f)&&a.isDark(u+4,f)&&!a.isDark(u+5,f)&&a.isDark(u+6,f)&&(l+=40);let c=0;for(let f=0;f<o;f+=1)for(let u=0;u<o;u+=1)a.isDark(u,f)&&(c+=1);let h=Math.abs(100*c/o/o-50)/5;return l+=h*10,l},s})(),Hn=(function(){let n=new Array(256),t=new Array(256);for(let i=0;i<8;i+=1)n[i]=1<<i;for(let i=8;i<256;i+=1)n[i]=n[i-4]^n[i-5]^n[i-6]^n[i-8];for(let i=0;i<255;i+=1)t[n[i]]=i;let e={};return e.glog=function(i){if(i<1)throw"glog("+i+")";return t[i]},e.gexp=function(i){for(;i<0;)i+=255;for(;i>=256;)i-=255;return n[i]},e})(),zr=function(n,t){if(typeof n.length>"u")throw n.length+"/"+t;let e=(function(){let s=0;for(;s<n.length&&n[s]==0;)s+=1;let r=new Array(n.length-s+t);for(let a=0;a<n.length-s;a+=1)r[a]=n[a+s];return r})(),i={};return i.getAt=function(s){return e[s]},i.getLength=function(){return e.length},i.multiply=function(s){let r=new Array(i.getLength()+s.getLength()-1);for(let a=0;a<i.getLength();a+=1)for(let o=0;o<s.getLength();o+=1)r[a+o]^=Hn.gexp(Hn.glog(i.getAt(a))+Hn.glog(s.getAt(o)));return zr(r,0)},i.mod=function(s){if(i.getLength()-s.getLength()<0)return i;let r=Hn.glog(i.getAt(0))-Hn.glog(s.getAt(0)),a=new Array(i.getLength());for(let o=0;o<i.getLength();o+=1)a[o]=i.getAt(o);for(let o=0;o<s.getLength();o+=1)a[o]^=Hn.gexp(Hn.glog(s.getAt(o))+r);return zr(a,0).mod(s)},i},Af=(function(){let n=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(s,r){let a={};return a.totalCount=s,a.dataCount=r,a},e={},i=function(s,r){switch(r){case Br.L:return n[(s-1)*4+0];case Br.M:return n[(s-1)*4+1];case Br.Q:return n[(s-1)*4+2];case Br.H:return n[(s-1)*4+3];default:return}};return e.getRSBlocks=function(s,r){let a=i(s,r);if(typeof a>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let o=a.length/3,l=[];for(let c=0;c<o;c+=1){let h=a[c*3+0],f=a[c*3+1],u=a[c*3+2];for(let p=0;p<h;p+=1)l.push(t(f,u))}return l},e})(),Rf=function(){let n=[],t=0,e={};return e.getBuffer=function(){return n},e.getAt=function(i){let s=Math.floor(i/8);return(n[s]>>>7-i%8&1)==1},e.put=function(i,s){for(let r=0;r<s;r+=1)e.putBit((i>>>s-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(i){let s=Math.floor(t/8);n.length<=s&&n.push(0),i&&(n[s]|=128>>>t%8),t+=1},e},Zm=function(n){let t=ni.MODE_NUMBER,e=n,i={};i.getMode=function(){return t},i.getLength=function(a){return e.length},i.write=function(a){let o=e,l=0;for(;l+2<o.length;)a.put(s(o.substring(l,l+3)),10),l+=3;l<o.length&&(o.length-l==1?a.put(s(o.substring(l,l+1)),4):o.length-l==2&&a.put(s(o.substring(l,l+2)),7))};let s=function(a){let o=0;for(let l=0;l<a.length;l+=1)o=o*10+r(a.charAt(l));return o},r=function(a){if("0"<=a&&a<="9")return a.charCodeAt(0)-48;throw"illegal char :"+a};return i},Jm=function(n){let t=ni.MODE_ALPHA_NUM,e=n,i={};i.getMode=function(){return t},i.getLength=function(r){return e.length},i.write=function(r){let a=e,o=0;for(;o+1<a.length;)r.put(s(a.charAt(o))*45+s(a.charAt(o+1)),11),o+=2;o<a.length&&r.put(s(a.charAt(o)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return i},Km=function(n){let t=ni.MODE_8BIT_BYTE,e=n,i=Ds.stringToBytes(n),s={};return s.getMode=function(){return t},s.getLength=function(r){return i.length},s.write=function(r){for(let a=0;a<i.length;a+=1)r.put(i[a],8)},s},jm=function(n){let t=ni.MODE_KANJI,e=n,i=Ds.stringToBytes;(function(a,o){let l=i(a);if(l.length!=2||(l[0]<<8|l[1])!=o)throw"sjis not supported."})("\u53CB",38726);let s=i(n),r={};return r.getMode=function(){return t},r.getLength=function(a){return~~(s.length/2)},r.write=function(a){let o=s,l=0;for(;l+1<o.length;){let c=(255&o[l])<<8|255&o[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),a.put(c,13),l+=2}if(l<o.length)throw"illegal char at "+(l+1)},r},Cf=function(){let n=[],t={};return t.writeByte=function(e){n.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,i,s){i=i||0,s=s||e.length;for(let r=0;r<s;r+=1)t.writeByte(e[r+i])},t.writeString=function(e){for(let i=0;i<e.length;i+=1)t.writeByte(e.charCodeAt(i))},t.toByteArray=function(){return n},t.toString=function(){let e="";e+="[";for(let i=0;i<n.length;i+=1)i>0&&(e+=","),e+=n[i];return e+="]",e},t},Qm=function(){let n=0,t=0,e=0,i="",s={},r=function(o){i+=String.fromCharCode(a(o&63))},a=function(o){if(o<0)throw"n:"+o;if(o<26)return 65+o;if(o<52)return 97+(o-26);if(o<62)return 48+(o-52);if(o==62)return 43;if(o==63)return 47;throw"n:"+o};return s.writeByte=function(o){for(n=n<<8|o&255,t+=8,e+=1;t>=6;)r(n>>>t-6),t-=6},s.flush=function(){if(t>0&&(r(n<<6-t),n=0,t=0),e%3!=0){let o=3-e%3;for(let l=0;l<o;l+=1)i+="="}},s.toString=function(){return i},s},t0=function(n){let t=n,e=0,i=0,s=0,r={};r.read=function(){for(;s<8;){if(e>=t.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=t.charAt(e);if(e+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;i=i<<6|a(l.charCodeAt(0)),s+=6}let o=i>>>s-8&255;return s-=8,o};let a=function(o){if(65<=o&&o<=90)return o-65;if(97<=o&&o<=122)return o-97+26;if(48<=o&&o<=57)return o-48+52;if(o==43)return 62;if(o==47)return 63;throw"c:"+o};return r},e0=function(n,t){let e=n,i=t,s=new Array(n*t),r={};r.setPixel=function(c,h,f){s[h*e+c]=f},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(i),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(i),c.writeByte(0);let h=2,f=o(h);c.writeByte(h);let u=0;for(;f.length-u>255;)c.writeByte(255),c.writeBytes(f,u,255),u+=255;c.writeByte(f.length-u),c.writeBytes(f,u,f.length-u),c.writeByte(0),c.writeString(";")};let a=function(c){let h=c,f=0,u=0,p={};return p.write=function(m,_){if(m>>>_)throw"length over";for(;f+_>=8;)h.writeByte(255&(m<<f|u)),_-=8-f,m>>>=8-f,u=0,f=0;u=m<<f|u,f=f+_},p.flush=function(){f>0&&h.writeByte(u)},p},o=function(c){let h=1<<c,f=(1<<c)+1,u=c+1,p=l();for(let b=0;b<h;b+=1)p.add(String.fromCharCode(b));p.add(String.fromCharCode(h)),p.add(String.fromCharCode(f));let m=Cf(),_=a(m);_.write(h,u);let d=0,g=String.fromCharCode(s[d]);for(d+=1;d<s.length;){let b=String.fromCharCode(s[d]);d+=1,p.contains(g+b)?g=g+b:(_.write(p.indexOf(g),u),p.size()<4095&&(p.size()==1<<u&&(u+=1),p.add(g+b)),g=b)}return _.write(p.indexOf(g),u),_.write(f,u),_.flush(),m.toByteArray()},l=function(){let c={},h=0,f={};return f.add=function(u){if(f.contains(u))throw"dup key:"+u;c[u]=h,h+=1},f.size=function(){return h},f.indexOf=function(u){return c[u]},f.contains=function(u){return typeof c[u]<"u"},f};return r},i0=function(n,t,e){let i=e0(n,t);for(let o=0;o<t;o+=1)for(let l=0;l<n;l+=1)i.setPixel(l,o,e(l,o));let s=Cf();i.write(s);let r=Qm(),a=s.toByteArray();for(let o=0;o<a.length;o+=1)r.writeByte(a[o]);return r.flush(),"data:image/gif;base64,"+r},If=Ds,ob=Ds.stringToBytes;var ro=class{constructor(t,e,i){Object.assign(this,{code:t,query:e,on:i,off:0,rtt:1e9,tries:0,dead:!1}),this.open(),addEventListener("visibilitychange",()=>{document.hidden||this.poke()}),addEventListener("online",()=>this.poke())}now(){return Date.now()+this.off}poke(){this.dead||(!this.ws||this.ws.readyState>1?(clearTimeout(this.re),this.open()):(this.last=Date.now(),this.sync()))}open(){if(this.ws&&this.ws.readyState<2)return;let t=this.ws=new WebSocket(`${location.protocol==="https:"?"wss":"ws"}://${location.host}/api/r/${this.code}/ws${this.query||""}`);t.onopen=()=>{this.tries=0,this.last=Date.now(),this.rtt=1e9,this.sync(),setTimeout(()=>this.sync(),300),setTimeout(()=>this.sync(),900),this.on({t:"open"}),clearInterval(this.hb),this.hb=setInterval(()=>{Date.now()-this.last>14e3?(t.close(),this.down(t)):t.readyState===1&&t.send("ping"),Math.random()<.2&&this.sync()},4e3)},t.onmessage=e=>{if(this.last=Date.now(),e.data==="pong")return;let i=JSON.parse(e.data);if(i.t==="c"){let s=Date.now()-i.a;s<this.rtt*1.2&&(this.rtt=Math.min(this.rtt,s),this.off=i.T+s/2-Date.now());return}i.T&&this.rtt===1e9&&(this.off=i.T-Date.now()),this.on(i)},t.onclose=()=>this.down(t)}down(t){t!==this.ws||t.isDown||(t.isDown=!0,clearInterval(this.hb),!this.dead&&(this.on({t:"down",n:++this.tries}),this.re=setTimeout(()=>this.open(),Math.min(4e3,300*this.tries))))}sync(){this.send({t:"c",a:Date.now()})}send(t){return this.ws&&this.ws.readyState===1?(this.ws.send(JSON.stringify(t)),!0):!1}},ao={get(n){try{return JSON.parse(localStorage.getItem("uva:"+n))}catch{return null}},set(n,t){try{t==null?localStorage.removeItem("uva:"+n):localStorage.setItem("uva:"+n,JSON.stringify(t))}catch{}}};var Ns=[{id:"uvas",name:"Avenida de las Uvas",tag:"Salto del puente, t\xFAnel de luces y uvas gigantes",theme:"city",len:880,off:46,pts:[[90,0,-122],[20,0,-128],[-60,0,-122],[-120,0,-94],[-142,0,-40],[-120,2,8],[-70,6,24],[-20,9,16],[30,9,4],[80,6,-4],[126,2,14],[146,0,62],[116,0,108],[58,0,116],[18,0,86],[4,0,40],[-2,0,0],[-6,0,-38],[18,0,-72],[62,0,-74],[108,0,-62],[156,0,-78],[150,0,-122]],ft:[{t:"gap",at:[3,9,11],len:17},{t:"tunnel",at:[66,0,-74],len:62},{t:"roll",at:[-138,0,-62]},{t:"roll",at:[138,0,86],ph:2},{t:"ramp",at:[-66,0,-121],d:4.6},{t:"ramp",at:[62,0,116],d:-4.6}]},{id:"turron",name:"Puerto del Turr\xF3n",tag:"Subida al pico, salto del barranco y bolas de nieve",theme:"snow",len:860,off:40,pts:[[-70,0,104],[0,0,110],[76,1,104],[130,4,70],[124,8,24],[84,11,-2],[70,13,-40],[106,15,-74],[94,16,-120],[40,16,-132],[-20,10,-128],[-78,7,-112],[-114,5,-72],[-84,3,-34],[-34,2,-28],[-20,2,10],[-58,1,34],[-108,1,24],[-146,0,54],[-120,0,96]],ft:[{t:"gap",at:[8,13,-131],len:18},{t:"roll",at:[-62,2,-30]},{t:"roll",at:[-88,1,28],ph:3},{t:"roll",at:[128,6,46],ph:1},{t:"ramp",at:[70,1,105],d:4.6},{t:"ramp",at:[-96,6,-96],d:-4.6}]},{id:"cava",name:"Muelle del Cava",tag:"Vuelo en botella y gr\xFAas que se balancean",theme:"harbor",len:940,off:44,pts:[[-100,0,90],[-20,0,98],[60,0,92],[126,1,74],[150,3,20],[122,4,-30],[74,4,-46],[42,3,-84],[70,2,-122],[50,2,-150],[0,2,-150],[-60,2,-142],[-112,2,-120],[-138,1,-74],[-104,1,-38],[-56,1,-32],[-42,0,6],[-84,0,30],[-134,0,40],[-142,0,74]],ft:[{t:"cannon",at:[30,2,-152],to:[-84,2,-134]},{t:"pend",at:[144,2,-2]},{t:"pend",at:[-80,1,-33],ph:2},{t:"ramp",at:[58,0,92],d:-4.6},{t:"ramp",at:[66,4,-50],d:4.6}]}],n0=(n,t,e,i,s)=>.5*(2*t+(e-n)*s+(2*n-5*t+4*e-i)*s*s+(3*t-n-3*e+i)*s*s*s);function nh(n,t){let e=n.length,i=[0];for(let o=0;o<e;o++){let l=n[o],c=n[(o+1)%e];i.push(i[o]+Math.hypot(c[0]-l[0],c[2]-l[2]))}let s=i[e],r=[],a=0;for(let o=0;o<t;o++){let l=s*o/t;for(;i[a+1]<l;)a++;let c=n[a],h=n[(a+1)%e],f=(l-i[a])/(i[a+1]-i[a]||1);r.push([c[0]+(h[0]-c[0])*f,c[1]+(h[1]-c[1])*f,c[2]+(h[2]-c[2])*f])}return{out:r,L:s}}var Pf=(n,t,e,i)=>{let s=n[(t-1+e)%e],r=n[t],a=n[(t+1)%e],o=(r[0]-s[0])/i,l=(r[2]-s[2])/i,c=(a[0]-r[0])/i,h=(a[2]-r[2])/i;return(o*h-l*c)/i},sh=new Map;function Us(n,t=!1){let e=n+t;if(sh.has(e))return sh.get(e);let i=Ns.find(v=>v.id===n)||Ns[0],s=[],r=i.pts,a=r.length;for(let v=0;v<a;v++)for(let y=0;y<24;y++){let w=[0,1,2].map(S=>n0(r[(v-1+a)%a][S],r[v][S],r[(v+1)%a][S],r[(v+2)%a][S],y/24));t&&(w[0]=-w[0]),w[1]=Math.max(0,w[1]),s.push(w)}let o=i.len,l=nh(s,o),c=o/l.L;s=l.out.map(v=>[v[0]*c,v[1],v[2]*c]);for(let v=0;v<400;v++){let y=0;for(let w=0;w<o;w++)y=Math.max(y,Math.abs(Pf(s,w,o,1)));if(v>12&&y<1/19)break;s=s.map((w,S)=>{let x=s[(S-1+o)%o],M=s[(S+1)%o];return w.map((A,E)=>A*.4+(x[E]+M[E])*.3)}),v%10===9&&(l=nh(s,o),c=o/l.L,s=l.out.map(w=>[w[0]*c,w[1],w[2]*c]))}l=nh(s,o),c=o/l.L,s=l.out.map(v=>[v[0]*c,v[1]+.35,v[2]*c]),s=s.map((v,y)=>s[(y+i.off)%o]);let h=s.map((v,y)=>Pf(s,y,o,1));for(let v=0;v<6;v++)h=h.map((y,w)=>(h[(w-1+o)%o]+2*y+h[(w+1)%o])/4);let f=s.map((v,y)=>{let w=s[(y-1+o)%o],S=s[(y+1)%o],x=S[0]-w[0],M=S[2]-w[2],A=Math.hypot(x,M);return[x/A,(S[1]-w[1])/A,M/A]}),u={id:i.id,name:i.name,tag:i.tag,theme:i.theme,mirror:t,L:o,p:s,tan:f,k:h},p=t?-1:1,m=v=>{let y=0,w=1e9;return s.forEach((S,x)=>{let M=(S[0]-v[0]*p)**2+(S[2]-v[2])**2+((S[1]-v[1])*4)**2;M<w&&(w=M,y=x)}),y};u.ramps=[],u.gaps=[],u.obst=[],u.tunnel=null,u.cannon=null;let _=[[o-26,o+16]];for(let v of i.ft){let y=m(v.at);if(v.t==="gap")u.gaps.push({a:y-v.len/2,b:y+v.len/2}),u.ramps.push({s:y-v.len/2,d:0,w:8+4.6,len:9,h:2,big:!0}),_.push([y-34,y+46]);else if(v.t==="ramp")u.ramps.push({s:y,d:v.d*p,w:2.7,len:6,h:1.5}),_.push([y-14,y+30]);else if(v.t==="cannon"){let w=m(v.to);w<y&&(w+=o),u.cannon={a:y,b:w,h:17},u.gaps.push({a:y+24,b:w-5}),_.push([y-14,w+24])}else v.t==="tunnel"?u.tunnel={a:y-v.len/2,b:y+v.len/2}:(u.obst.push({t:v.t,s:y,r:v.t==="roll"?2.5:2.3,ph:v.ph||0,id:u.obst.length}),_.push([y-9,y+9]))}u.inGap=v=>{let y=ve(v,o);return u.gaps.some(w=>ve(y-w.a,o)<w.b-w.a)};let d=v=>_.some(([y,w])=>ve(v-y,o)<w-y),g=v=>{let y=d(v%o)?50:0;for(let w=-6;w<14;w++)y+=Math.abs(h[(v+w+o)%o]);return y},b=(v,y)=>{let w=v,S=1e9;for(let x=Math.round(v);x<y;x++){let M=g(x%o);M<S&&(S=M,w=x)}return w%o};return u.boxes=[],[.1,.32,.55,.78].forEach(v=>{let y=b(o*v,o*(v+.12));[-6,-2,2,6].forEach(w=>u.boxes.push({s:y,d:w}))}),u.pads=[[.03,-4],[.24,4.5],[.46,-4],[.68,4],[.88,0]].map(([v,y])=>({s:b(o*v,o*(v+.07)),d:y*p})),sh.set(e,u),u}var ve=(n,t)=>(n%t+t)%t;function ne(n,t,e,i={}){let s=ve(t,n.L),r=Math.floor(s),a=s-r,o=(r+1)%n.L,l=n.p[r%n.L],c=n.p[o],h=n.tan[r%n.L],f=n.tan[o],u=h[0]+(f[0]-h[0])*a,p=h[2]+(f[2]-h[2])*a,m=Math.hypot(u,p)||1;return u/=m,p/=m,i.tx=u,i.tz=p,i.ty=h[1]+(f[1]-h[1])*a,i.x=l[0]+(c[0]-l[0])*a-p*e,i.y=l[1]+(c[1]-l[1])*a,i.z=l[2]+(c[2]-l[2])*a+u*e,i}var Lf=(n,t)=>n.k[Math.floor(ve(t,n.L))%n.L],rh=n=>({s:-5-Math.floor(n/4)*4.2-n%4*.7,d:[-5.4,-1.8,1.8,5.4][n%4]});function Df(n,t,e){for(let i of n.ramps){let s=ve(t-i.s+i.len,n.L);if(s<=i.len&&Math.abs(e-i.d)<i.w)return{r:i,y:i.h*s/i.len}}return null}function Fs(n,t,e={}){let i=t/1e3+n.ph;if(n.t==="roll")e.d=Math.sin(i*.95)*7.6,e.y=0,e.a=-e.d/n.r;else{let s=Math.sin(i*1.25)*.95;e.d=Math.sin(s)*11,e.y=11*(1-Math.cos(s))+.2,e.a=s}return e}var Nf=27,ye={BOOST:1,SHIELD:2,SPIN:4,DRIFTL:8,DRIFTR:16,FIN:32,OFF:64,ROCKET:128,SLOW:256,TRICK:512},Uf=21,oo={},ah=(n,t)=>({s:n,d:t,h:0,v:0,st:0,drift:0,hold:0,charge:0,boost:0,spin:0,slow:0,rocket:0,shield:0,safe:0,y:0,vy:0,air:0,trick:0,fall:0,can:null,lock:!1,was:!1,item:null,roll:0,off:!1,boxT:{},padT:0,bumpT:0,fin:!1,stats:{wall:0,off:0,drift:0,boxes:0,turbo:0,hurt:0,trick:0,fall:0}});function oh(n,t,e,i,s,r=1,a=()=>{},o=1,l=!1){for(let v of["boost","spin","slow","rocket","shield","safe","padT","bumpT"])n[v]>0&&(n[v]=Math.max(0,n[v]-e));let c=Lf(i,n.s),h=n.rocket>0||n.fin;if(n.spin>0&&(t=0),h&&(t=0,o=1,l=!1),n.fall>0){if(n.fall-=e,n.vy-=Uf*1.4*e,n.y+=n.vy*e,n.v*=1-e,n.s+=n.v*e,n.fall<=0){let v=i.gaps.find(y=>ve(n.s-y.a+25,i.L)<y.b-y.a+50)||{b:n.s};n.s+=ve(v.b+5-n.s+i.L/2,i.L)-i.L/2,n.d=0,n.h=0,n.v=9,n.y=4,n.vy=0,n.air=.01,n.fall=0,n.safe=2,a("back")}return}let f=i.cannon;if(f&&!n.can&&n.v>2&&n.y<3&&ve(n.s-f.a,i.L)<3&&(n.can={s:n.s,d:n.d,y:n.y},n.drift=0,n.spin=0,a("cannon")),n.can){let v=f.b-f.a,y=Math.min(1,(n.s-n.can.s)/v),w=S=>1-Math.exp(-e*S);n.v+=(56-n.v)*w(3),n.s+=n.v*e,n.d+=(0-n.d)*w(2.5)+t*e*5,n.d=Math.max(-6,Math.min(6,n.d)),n.h+=(t*.25-n.h)*w(6),n.y=Math.sin(Math.PI*Math.pow(y,.85))*f.h,n.air=1,n.was=l,y>=1&&(n.can=null,n.y=0,n.vy=0,n.air=0,cs(n,1.1),a("land"));return}let u=l&&!n.was;if(n.was=l,n.y>.5&&n.air&&u&&!n.trick&&!n.spin&&(n.trick=1,n.lock=!0,n.stats.trick++,a("trick")),l||(n.lock=!1),(n.lock||n.air)&&(l=!1),o<0&&n.v>.5&&(l=!0),n.st+=(t-n.st)*Math.min(1,e*15),!n.drift&&l&&o>0&&Math.abs(t)>.15&&n.v>11&&!n.spin&&!n.off&&!n.air&&(n.drift=Math.sign(t),n.charge=0,a("drift")),n.drift){let v=n.charge;n.charge+=e*(.7+.45*Math.abs(t)),n.stats.drift+=e,v<.6&&n.charge>=.6&&a("spark1"),v<1.5&&n.charge>=1.5&&a("spark2"),(!l||o<=0||n.spin||n.air||n.v<9)&&(n.charge>.6&&o>0&&!n.spin&&(cs(n,n.charge>1.5?1.35:.75),a("mini")),n.drift=0,n.charge=0,o>0&&(n.lock=l)),o>0&&(l=!1)}l&&o>0&&Math.abs(t)>.15&&!n.drift&&(l=n.v>13),n.off=!n.air&&Math.abs(n.d)>8+.4;let p=Nf*r;n.rocket>0?p*=1.6:n.boost>0?p*=1.36:(n.off&&(p*=.62),n.drift&&(p*=.97)),n.slow>0&&!n.rocket&&(p*=.62),n.fin&&(p=Nf*.62);let m=n.boost>0||n.rocket>0;!m&&!n.fin&&(p*=Math.max(0,o)),n.spin>0?n.v+=(Math.min(3,Math.max(0,n.v))-n.v)*Math.min(1,e*4):l&&!n.rocket?(n.boost=0,n.v=n.v>0?Math.max(0,n.v-40*e):Math.min(0,n.v+40*e)):o<0?n.v=Math.max(-9*Math.min(1,-o*1.2),n.v-15*e):n.v<0?n.v=Math.min(0,n.v+(o>0?34:14)*e):n.v<p?n.v=Math.min(p,n.v+(m?46:17)*e):n.v=Math.max(p,n.v-(n.air?1:o>.05||m?20:11)*e),n.off&&(n.stats.off+=e);let _=n.v*Math.cos(n.h)/Math.max(.35,1-n.d*c)*e;if(h)n.h+=(-n.d*.05-n.h)*Math.min(1,e*5);else{let v=Math.max(-.7,Math.min(1,n.v/12)),y=Math.min(1,Math.abs(n.v)/9),w=n.drift?n.drift*(.7+.6*Math.max(-1,Math.min(1,n.st*n.drift))):n.st*1.45;n.h+=w*v*e*(n.air?.45:1)-c*_*.5,n.h-=n.h*e*y*(n.drift?.15:2.8-2.4*Math.min(1,Math.abs(t)*2.5))}if(n.h=Math.max(-.95,Math.min(.95,n.h)),n.d+=n.v*Math.sin(n.h)*e,Math.abs(n.d)>11.8){let v=Math.sign(n.d);n.d=v*11.8,n.h*v>0&&(!n.bumpT&&n.h*v>.12&&(n.v*=.72,n.stats.wall++,n.bumpT=.6,a("wall")),n.h=-v*.1)}let d=n.s;n.s=Math.max(-32,n.s+_);let g=Df(i,n.s,n.d);if(n.air){n.vy-=Uf*e,n.y+=n.vy*e;let v=g?g.y:0;if(n.y<=v&&n.vy<0){if(!g&&i.inGap(n.s)){Ff(n,a);return}n.y=v,n.vy=0,n.air=0,n.trick?(cs(n,1),n.trick=0,a("perfect")):a("land")}}else if(g)n.y=g.y,n.on=g.r;else if(n.on){let v=n.on;n.on=null,_>0&&n.v>(v.big?7:9)&&n.y>v.h*.45?(n.air=1,n.vy=v.big?9.6:3.4+n.v*.17,v.big&&(n.v=Math.max(n.v,25)),n.drift=0,n.charge=0,a("jump")):(n.air=1,n.vy=0)}else if(i.inGap(n.s)){Ff(n,a);return}for(let v of i.obst){let y=ve(n.s-v.s+6,i.L)-6;if(Math.abs(y)<v.r+1.1&&(Fs(v,s,oo),Math.abs(n.d-oo.d)<v.r+.7&&n.y<oo.y+v.r*2&&oo.y<n.y+2)){let w=kr(n);w&&a(w==="ok"?"smash":"saved")}}if(n.fin||n.y>1.6)return;let b=(v,y)=>ve(v-d+y,i.L)<_+2*y;if(!n.padT){for(let v of i.pads)if(Math.abs(n.d-v.d)<2.7&&b(v.s,1.8)){cs(n,.95),n.padT=1,n.stats.turbo++,a("pad");break}}i.boxes.forEach((v,y)=>{Math.abs(n.d-v.d)<1.75&&b(v.s,1.3)&&!(n.boxT[y]>s)&&(n.boxT[y]=s+3500,n.stats.boxes++,a("box"),!n.item&&!n.roll&&(n.roll=s+1100))})}function Ff(n,t){n.fall=1.25,n.vy=Math.min(0,n.vy),n.air=1,n.drift=0,n.boost=0,n.rocket=0,n.trick=0,n.stats.fall++,t("fall")}var cs=(n,t)=>{n.boost=Math.max(n.boost,t)},lh=n=>(n.boost>0?ye.BOOST:0)|(n.shield>0?ye.SHIELD:0)|(n.spin>0?ye.SPIN:0)|(n.drift<0?ye.DRIFTL:n.drift>0?ye.DRIFTR:0)|(n.fin?ye.FIN:0)|(n.off?ye.OFF:0)|(n.rocket>0?ye.ROCKET:0)|(n.slow>0?ye.SLOW:0)|(n.trick?ye.TRICK:0);function kr(n){return n.rocket>0||n.safe>0||n.fin||n.can||n.fall>0?null:n.shield>0?(n.shield=0,n.safe=.8,"shield"):(n.spin=1.15,n.safe=2.6,n.boost=0,n.drift=0,n.charge=0,n.stats.hurt++,"ok")}var ch=(n,t)=>t?.985:1+Math.min(.09,Math.max(0,n-8)/900);var lo={cava:{verb:"Turbo",kind:"ayuda",hint:"Sales disparado"},uva:{verb:"Disparo",kind:"ataque",hint:"Va solo a por quien tengas delante"},turron:{verb:"Trampa",kind:"trampa",hint:"Deja turr\xF3n pegajoso detr\xE1s de ti"},confeti:{verb:"Cegar",kind:"ataque",hint:"Tapa la pantalla a los de delante"},burbuja:{verb:"Escudo",kind:"ayuda",hint:"Para el pr\xF3ximo golpe"},campana:{verb:"Frenar",kind:"ataque",hint:"Los de delante van a paso de caracol"},cohete:{verb:"Cohete",kind:"ayuda",hint:"Conduce solo y a toda velocidad"}},s0={cava:n=>2+2*n,uva:n=>n<.02?0:2.6,turron:n=>3.2*(1-n)+.2,confeti:n=>n<.02?0:1.6*(1-Math.abs(n-.5)),burbuja:n=>2.4*(1-n)+.4,campana:n=>n>.6?.9:0,cohete:n=>n>.7?2.6*n:0};function hh(n,t=Math.random){let e=Object.entries(s0).map(([s,r])=>[s,r(n)]),i=t()*e.reduce((s,r)=>s+r[1],0);for(let[s,r]of e)if(i-=r,i<=0&&r)return s;return"cava"}var Hr=class{constructor(t,e,{now:i,startAt:s,send:r}){this.T=t.T,this.goal=t.goal,this.now=i,this.startAt=s,this.send=r,this.b=e.map(({id:a,slot:o},l)=>{let c=rh(o),h=.86+.115*(l*.618%1);return{id:a,k:ah(c.s,c.d),skill:h,line:(Math.random()-.5)*7,lineT:0,useAt:0,best:0,lapAt:s,lap:0,traps:new Map}})}fx(t){for(let e of this.b)t.f==="trap"?e.traps.set(t.id,t):t.f==="trapgone"?e.traps.delete(t.id):t.f==="uva"&&t.to===e.id?e.inc={by:t.by,at:t.hit}:t.f==="campana"&&t.to.includes(e.id)&&!e.k.rocket?e.k.shield?e.k.shield=0:e.k.slow=2.2:t.f==="confeti"&&t.to.includes(e.id)&&(e.blind=this.now()+2500)}step(t,e,i){let s=this.now();if(s<this.startAt)return;let r=this.T;for(let a of this.b){let o=a.k;if((a.lineT-=t)<0){a.lineT=1.5+Math.random()*2.5,a.line=(Math.random()-.5)*9;let g=r.boxes.filter(b=>{let v=ve(b.s-o.s,r.L);return v>5&&v<70});g.length&&!o.item&&(a.line=g[Math.random()*g.length|0].d)}let l=0;for(let g=4;g<16;g+=4)l+=r.k[Math.floor(ve(o.s+g,r.L))]/3;let c=a.line+l*45;c=Math.max(-5.6,Math.min(5.6,c));for(let g of a.traps.values())ve(g.s-o.s,r.L)<18&&Math.abs(g.d-o.d)<2.2&&a.skill>.9&&(c=g.d>0?g.d-4.5:g.d+4.5);for(let g of r.obst){let b=ve(g.s-o.s,r.L);if(b>1&&b<34){let v=Fs(g,s+b/Math.max(9,o.v)*1e3).d;Math.abs(v-o.d)<4.6&&a.skill>.88&&(c=v>0?v-6:v+6)}}let f=(Math.max(-.5,Math.min(.5,(c-o.d)*.13))-o.h)*3.2+l*9;a.blind>s&&(f+=Math.sin(s/160)*.7);let u=e.get(a.id)||1,p=e.size||1;o.v>18&&!o.air&&Math.abs(l)>.024&&Math.abs(f)>.3&&a.skill>.9&&!o.off&&(a.dr=Math.max(a.dr||0,s+260));let m=o.air&&o.y>1.2&&!o.trick&&(a.tk??=Math.random()<.6);if(o.air||(a.tk=void 0),oh(o,Math.max(-1,Math.min(1,f)),t,r,s,a.skill*ch(i-o.s,u===1),void 0,1,o.air?!!m:a.dr>s&&(o.drift!==0||Math.abs(f)>.25)),o.roll&&s>o.roll&&(o.roll=0,o.item=hh(p>1?(u-1)/(p-1):0),a.useAt=s+900+Math.random()*3500),o.item&&s>a.useAt&&!o.fin&&(Of(o,o.item),this.send(a.id,{t:"use",i:o.item}),o.item=null),a.inc&&s>=a.inc.at){let g=kr(o);this.send(a.id,{t:"hit",by:a.inc.by,ok:g==="ok"}),a.inc=null}let _=Bf(o,a.traps,a.id,s,r);_&&(a.traps.delete(_.id),this.send(a.id,{t:"trap",id:_.id,ok:kr(o)==="ok"}));let d=Math.floor(o.s/r.L);if(d>a.lap){let g=s-a.lapAt;(!a.best||g<a.best)&&(a.best=g),a.lapAt=s,a.lap=d}!o.fin&&o.s>=this.goal&&(o.fin=!0,this.send(a.id,{t:"fin",ms:s-this.startAt,best:a.best,st:o.stats}))}}pack(){let t=this.now();return this.b.map(({id:e,k:i})=>[e,+i.s.toFixed(2),+i.d.toFixed(2),+i.h.toFixed(2),+i.v.toFixed(1),lh(i),t,+i.y.toFixed(1)])}};function Of(n,t){t==="cava"?(cs(n,1.5),n.stats.turbo++):t==="burbuja"?n.shield=9:t==="cohete"&&(n.rocket=3.2,n.spin=0,n.slow=0)}function Bf(n,t,e,i,s){if(n.y>.9||n.fall>0)return null;for(let r of t.values()){if(r.by===e&&i-r.at<1800)continue;if(ve(n.s-r.s+1.5,s.L)<3&&Math.abs(n.d-r.d)<1.7)return r}return null}var Rd=0,jh=1,Cd=2;var Ia=1,Dl=2,_r=3,Kn=0,ti=1,ze=2,bs=0,vr=1,Pa=2,Qh=3,tu=4,Id=5;var Ms=100,Pd=101,Ld=102,Dd=103,Nd=104,Ud=200,Fd=201,Od=202,Bd=203,eu=204,iu=205,zd=206,kd=207,Hd=208,Gd=209,Vd=210,Wd=211,qd=212,Xd=213,$d=214,$o=0,Yo=1,Zo=2,nr=3,Jo=4,Ko=5,jo=6,Qo=7,Nl=0,Yd=1,Zd=2,pn=0,nu=1,su=2,ru=3,au=4,ou=5,lu=6,cu=7;var hu=300,Nn=301,jn=302,La=303,Da=304,Vi=1e3,an=1001,tl=1002,Ne=1003,Ul=1004;var uu=1005;var ui=1006,Jd=1007;var Ss=1008;var _i=1009,fu=1010,du=1011,yr=1012,Fl=1013,Zi=1014,pi=1015,Ji=1016,Ol=1017,Bl=1018,ws=1020,pu=35902,mu=35899,gu=1021,xu=1022,Ki=1023,ln=1026,mn=1027,zl=1028,kl=1029,Qn=1030,Hl=1031;var Gl=1033,Na=33776,Ua=33777,Fa=33778,Oa=33779,Vl=35840,Wl=35841,ql=35842,Xl=35843,$l=36196,Yl=37492,Zl=37496,Jl=37488,Kl=37489,Ba=37490,jl=37491,Ql=37808,tc=37809,ec=37810,ic=37811,nc=37812,sc=37813,rc=37814,ac=37815,oc=37816,lc=37817,cc=37818,hc=37819,uc=37820,fc=37821,dc=36492,pc=36494,mc=36495,gc=36283,xc=36284,za=36285,_c=36286;var ea=2300,el=2301,qo=2302,kh=2303,Hh=2400,Gh=2401,Vh=2402;var Kd=3200;var ka=0,jd=1,ji="",Ve="srgb",ia="srgb-linear",na="linear",me="srgb";var Xo=7680;var Qd=519,tp=512,ep=513,ip=514,_u=515,np=516,sp=517,vu=518,yu=519,bu=35044,Ha=35048;var Mu="300 es",Ci=2e3,sr=2001;function r0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var a0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(a0.Float16Array=Float16Array);function o0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function sa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function rp(){let n=sa("canvas");return n.style.display="block",n}var zf={},rr=null;function ra(...n){let t="THREE."+n.shift();rr?rr("log",t,...n):console.log(t,...n)}function ap(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Gt(...n){n=ap(n);let t="THREE."+n.shift();if(rr)rr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Ht(...n){n=ap(n);let t="THREE."+n.shift();if(rr)rr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function on(...n){let t=n.join(" ");t in zf||(zf[t]=!0,Gt(...n))}function op(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var lp={[$o]:$o,[Zo]:jo,[Jo]:Jo,[nr]:Ko,[Yo]:Yo,[jo]:Zo,[Qo]:Qo,[Ko]:nr},cn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},si=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var uh=Math.PI/180,il=180/Math.PI;function ts(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(si[n&255]+si[n>>8&255]+si[n>>16&255]+si[n>>24&255]+"-"+si[t&255]+si[t>>8&255]+"-"+si[t>>16&15|64]+si[t>>24&255]+"-"+si[e&63|128]+si[e>>8&255]+"-"+si[e>>16&255]+si[e>>24&255]+si[i&255]+si[i>>8&255]+si[i>>16&255]+si[i>>24&255]).toLowerCase()}function jt(n,t,e){return Math.max(t,Math.min(e,n))}function l0(n,t){return(n%t+t)%t}function fh(n,t,e){return(1-e)*n+e*t}function vc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function yc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=yc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function hp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=yc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Ru=class Ru{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ru.prototype.isVector2=!0;var st=Ru,Mi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[a+0],p=r[a+1],m=r[a+2],_=r[a+3];if(f!==_||l!==u||c!==p||h!==m){let d=l*u+c*p+h*m+f*_;d<0&&(u=-u,p=-p,m=-m,_=-_,d=-d);let g=1-o;if(d<.9995){let b=Math.acos(d),v=Math.sin(b);g=Math.sin(g*b)/v,o=Math.sin(o*b)/v,l=l*g+u*o,c=c*g+p*o,h=h*g+m*o,f=f*g+_*o}else{l=l*g+u*o,c=c*g+p*o,h=h*g+m*o,f=f*g+_*o;let b=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=b,c*=b,h*=b,f*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a],u=r[a+1],p=r[a+2],m=r[a+3];return t[e]=o*m+h*f+l*p-c*u,t[e+1]=l*m+h*u+c*f-o*p,t[e+2]=c*m+h*p+o*u-l*f,t[e+3]=h*m-o*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(r/2),u=l(i/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f-u*p*m;break;case"YXZ":this._x=u*h*f+c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f+u*p*m;break;case"ZXY":this._x=u*h*f-c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f-u*p*m;break;case"ZYX":this._x=u*h*f-c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f+u*p*m;break;case"YZX":this._x=u*h*f+c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f-u*p*m;break;case"XZY":this._x=u*h*f-c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f+u*p*m;break;default:Gt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>f){let p=2*Math.sqrt(1+i-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-i-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Cu=class Cu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return dh.copy(this).projectOnVector(t),this.sub(dh)}reflect(t){return this.sub(dh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Cu.prototype.isVector3=!0;var F=Cu,dh=new F,kf=new Mi,Iu=class Iu{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],p=i[5],m=i[8],_=s[0],d=s[3],g=s[6],b=s[1],v=s[4],y=s[7],w=s[2],S=s[5],x=s[8];return r[0]=a*_+o*b+l*w,r[3]=a*d+o*v+l*S,r[6]=a*g+o*y+l*x,r[1]=c*_+h*b+f*w,r[4]=c*d+h*v+f*S,r[7]=c*g+h*y+f*x,r[2]=u*_+p*b+m*w,r[5]=u*d+p*v+m*S,r[8]=u*g+p*y+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,p=c*r-a*l,m=e*f+i*u+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=f*_,t[1]=(s*c-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=p*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return on("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ph.makeScale(t,e)),this}rotate(t){return on("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ph.makeRotation(-t)),this}translate(t,e){return on("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ph.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Iu.prototype.isMatrix3=!0;var Xt=Iu,ph=new Xt,Hf=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gf=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function c0(){let n={enabled:!0,workingColorSpace:ia,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===me&&(s.r=Cn(s.r),s.g=Cn(s.g),s.b=Cn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===me&&(s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ji?na:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ia]:{primaries:t,whitePoint:i,transfer:na,toXYZ:Hf,fromXYZ:Gf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:i,transfer:me,toXYZ:Hf,fromXYZ:Gf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),n}var ae=c0();function Cn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ir(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Bs,nl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Bs===void 0&&(Bs=sa("canvas")),Bs.width=t.width,Bs.height=t.height;let s=Bs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Bs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=sa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Cn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Cn(e[i]/255)*255):e[i]=Cn(e[i]);return{data:e,width:t.width,height:t.height}}else return Gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},h0=0,ar=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=ts(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(mh(s[a].image)):r.push(mh(s[a]))}else r=mh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function mh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?nl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Gt("Texture: Unable to serialize Texture."),{})}var u0=0,gh=new F,fi=class n extends cn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=an,s=an,r=ui,a=Ss,o=Ki,l=_i,c=n.DEFAULT_ANISOTROPY,h=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=ts(),this.name="",this.source=new ar(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gh).x}get height(){return this.source.getSize(gh).y}get depth(){return this.source.getSize(gh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Gt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vi:t.x=t.x-Math.floor(t.x);break;case an:t.x=t.x<0?0:1;break;case tl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vi:t.y=t.y-Math.floor(t.y);break;case an:t.y=t.y<0?0:1;break;case tl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fi.DEFAULT_IMAGE=null;fi.DEFAULT_MAPPING=hu;fi.DEFAULT_ANISOTROPY=1;var Pu=class Pu{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=jt(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],m=l[9],_=l[2],d=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(m-d)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(m+d)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(p+1)/2,w=(g+1)/2,S=(h+u)/4,x=(f+_)/4,M=(m+d)/4;return v>y&&v>w?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=S/i,r=x/i):y>w?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=S/s,r=M/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=x/r,s=M/r),this.set(i,s,r,e),this}let b=Math.sqrt((d-m)*(d-m)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(d-m)/b,this.y=(f-_)/b,this.z=(u-h)/b,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Pu.prototype.isVector4=!0;var Me=Pu,sl=class extends cn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ui,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new fi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ui,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ar(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Si=class extends sl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},aa=class extends fi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var rl=class extends fi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ll=class Ll{constructor(t,e,i,s,r,a,o,l,c,h,f,u,p,m,_,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,f,u,p,m,_,d)}set(t,e,i,s,r,a,o,l,c,h,f,u,p,m,_,d){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=p,g[7]=m,g[11]=_,g[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ll().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/zs.setFromMatrixColumn(t,0).length(),r=1/zs.setFromMatrixColumn(t,1).length(),a=1/zs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*f,m=o*h,_=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+m*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=m+p*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,m=c*h,_=c*f;e[0]=u+_*o,e[4]=m*o-p,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=p*o-m,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,m=c*h,_=c*f;e[0]=u-_*o,e[4]=-a*f,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,p=a*f,m=o*h,_=o*f;e[0]=l*h,e[4]=m*c-p,e[8]=u*c+_,e[1]=l*f,e[5]=_*c+u,e[9]=p*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,p=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=_-u*f,e[8]=m*f+p,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*f+m,e[10]=u-_*f}else if(t.order==="XZY"){let u=a*l,p=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=a*h,e[9]=p*f-m,e[2]=m*f-p,e[6]=o*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(f0,t,d0)}lookAt(t,e,i){let s=this.elements;return yi.subVectors(t,e),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),Gn.crossVectors(i,yi),Gn.lengthSq()===0&&(Math.abs(i.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),Gn.crossVectors(i,yi)),Gn.normalize(),co.crossVectors(yi,Gn),s[0]=Gn.x,s[4]=co.x,s[8]=yi.x,s[1]=Gn.y,s[5]=co.y,s[9]=yi.y,s[2]=Gn.z,s[6]=co.z,s[10]=yi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],p=i[13],m=i[2],_=i[6],d=i[10],g=i[14],b=i[3],v=i[7],y=i[11],w=i[15],S=s[0],x=s[4],M=s[8],A=s[12],E=s[1],C=s[5],D=s[9],L=s[13],B=s[2],H=s[6],N=s[10],P=s[14],k=s[3],G=s[7],X=s[11],tt=s[15];return r[0]=a*S+o*E+l*B+c*k,r[4]=a*x+o*C+l*H+c*G,r[8]=a*M+o*D+l*N+c*X,r[12]=a*A+o*L+l*P+c*tt,r[1]=h*S+f*E+u*B+p*k,r[5]=h*x+f*C+u*H+p*G,r[9]=h*M+f*D+u*N+p*X,r[13]=h*A+f*L+u*P+p*tt,r[2]=m*S+_*E+d*B+g*k,r[6]=m*x+_*C+d*H+g*G,r[10]=m*M+_*D+d*N+g*X,r[14]=m*A+_*L+d*P+g*tt,r[3]=b*S+v*E+y*B+w*k,r[7]=b*x+v*C+y*H+w*G,r[11]=b*M+v*D+y*N+w*X,r[15]=b*A+v*L+y*P+w*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],m=t[3],_=t[7],d=t[11],g=t[15],b=l*p-c*u,v=o*p-c*f,y=o*u-l*f,w=a*p-c*h,S=a*u-l*h,x=a*f-o*h;return e*(_*b-d*v+g*y)-i*(m*b-d*w+g*S)+s*(m*v-_*w+g*x)-r*(m*y-_*S+d*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],m=t[12],_=t[13],d=t[14],g=t[15],b=e*o-i*a,v=e*l-s*a,y=e*c-r*a,w=i*l-s*o,S=i*c-r*o,x=s*c-r*l,M=h*_-f*m,A=h*d-u*m,E=h*g-p*m,C=f*d-u*_,D=f*g-p*_,L=u*g-p*d,B=b*L-v*D+y*C+w*E-S*A+x*M;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/B;return t[0]=(o*L-l*D+c*C)*H,t[1]=(s*D-i*L-r*C)*H,t[2]=(_*x-d*S+g*w)*H,t[3]=(u*S-f*x-p*w)*H,t[4]=(l*E-a*L-c*A)*H,t[5]=(e*L-s*E+r*A)*H,t[6]=(d*y-m*x-g*v)*H,t[7]=(h*x-u*y+p*v)*H,t[8]=(a*D-o*E+c*M)*H,t[9]=(i*E-e*D-r*M)*H,t[10]=(m*S-_*y+g*b)*H,t[11]=(f*y-h*S-p*b)*H,t[12]=(o*A-a*C-l*M)*H,t[13]=(e*C-i*A+s*M)*H,t[14]=(_*v-m*w-d*b)*H,t[15]=(h*w-f*v+u*b)*H,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,p=r*h,m=r*f,_=a*h,d=a*f,g=o*f,b=l*c,v=l*h,y=l*f,w=i.x,S=i.y,x=i.z;return s[0]=(1-(_+g))*w,s[1]=(p+y)*w,s[2]=(m-v)*w,s[3]=0,s[4]=(p-y)*S,s[5]=(1-(u+g))*S,s[6]=(d+b)*S,s[7]=0,s[8]=(m+v)*x,s[9]=(d-b)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=zs.set(s[0],s[1],s[2]).length(),o=zs.set(s[4],s[5],s[6]).length(),l=zs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Bi.copy(this);let c=1/a,h=1/o,f=1/l;return Bi.elements[0]*=c,Bi.elements[1]*=c,Bi.elements[2]*=c,Bi.elements[4]*=h,Bi.elements[5]*=h,Bi.elements[6]*=h,Bi.elements[8]*=f,Bi.elements[9]*=f,Bi.elements[10]*=f,e.setFromRotationMatrix(Bi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Ci,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),p=(i+s)/(i-s),m,_;if(l)m=r/(a-r),_=a*r/(a-r);else if(o===Ci)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===sr)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Ci,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),p=-(i+s)/(i-s),m,_;if(l)m=1/(a-r),_=a/(a-r);else if(o===Ci)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===sr)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Ll.prototype.isMatrix4=!0;var oe=Ll,zs=new F,Bi=new oe,f0=new F(0,0,0),d0=new F(1,1,1),Gn=new F,co=new F,yi=new F,Vf=new oe,Wf=new Mi,Wi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Vf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wf.setFromEuler(this),this.setFromQuaternion(Wf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wi.DEFAULT_ORDER="XYZ";var oa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},p0=0,qf=new F,ks=new Mi,wn=new oe,ho=new F,Gr=new F,m0=new F,g0=new Mi,Xf=new F(1,0,0),$f=new F(0,1,0),Yf=new F(0,0,1),Zf={type:"added"},x0={type:"removed"},Hs={type:"childadded",child:null},xh={type:"childremoved",child:null},_h=!0,vh=!0,Be=class n extends cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new F,e=new Wi,i=new Mi,s=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new Xt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=_h,this.matrixWorldAutoUpdate=vh,this.matrixWorldNeedsUpdate=!1,this.layers=new oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.multiply(ks),this}rotateOnWorldAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.premultiply(ks),this}rotateX(t){return this.rotateOnAxis(Xf,t)}rotateY(t){return this.rotateOnAxis($f,t)}rotateZ(t){return this.rotateOnAxis(Yf,t)}translateOnAxis(t,e){return qf.copy(t).applyQuaternion(this.quaternion),this.position.add(qf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xf,t)}translateY(t){return this.translateOnAxis($f,t)}translateZ(t){return this.translateOnAxis(Yf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ho.copy(t):ho.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt(Gr,ho,this.up):wn.lookAt(ho,Gr,this.up),this.quaternion.setFromRotationMatrix(wn),s&&(wn.extractRotation(s.matrixWorld),ks.setFromRotationMatrix(wn),this.quaternion.premultiply(ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zf),Hs.child=t,this.dispatchEvent(Hs),Hs.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(x0),xh.child=t,this.dispatchEvent(xh),xh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zf),Hs.child=t,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,t,m0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,g0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return on('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_h}static set DEFAULT_MATRIX_AUTO_UPDATE(t){on('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_h=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return on('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){on('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vh=t}};Be.DEFAULT_UP=new F(0,1,0);var Xe=class extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}},_0={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let d=e.getJointPose(_,i),g=this._getHandJoint(c,_);d!==null&&(g.matrix.fromArray(d.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=d.radius),g.visible=d!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,m=.005;c.inputState.pinching&&u>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Xe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},up={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},hs={h:0,s:0,l:0};function yh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ft=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ae.workingColorSpace){if(t=l0(t,1),e=jt(e,0,1),i=jt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=yh(a,r,t+1/3),this.g=yh(a,r,t),this.b=yh(a,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=Ve){function i(r){r!==void 0&&parseFloat(r)<1&&Gt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Gt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Gt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){let i=up[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Gt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cn(t.r),this.g=Cn(t.g),this.b=Cn(t.b),this}copyLinearToSRGB(t){return this.r=ir(t.r),this.g=ir(t.g),this.b=ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return ae.workingToColorSpace(ri.copy(this),t),Math.round(jt(ri.r*255,0,255))*65536+Math.round(jt(ri.g*255,0,255))*256+Math.round(jt(ri.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(ri.copy(this),e);let i=ri.r,s=ri.g,r=ri.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(ri.copy(this),e),t.r=ri.r,t.g=ri.g,t.b=ri.b,t}getStyle(t=Ve){ae.workingToColorSpace(ri.copy(this),t);let e=ri.r,i=ri.g,s=ri.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(hs),zi.s===0&&(zi.h=hs.h),hs.s===0&&(hs.h=zi.h);let i=fh(zi.h,hs.h,e),s=fh(zi.s,hs.s,e),r=fh(zi.l,hs.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ri=new Ft;Ft.NAMES=up;var gs=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ft(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},xs=class extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wi,this.environmentIntensity=1,this.environmentRotation=new Wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ki=new F,En=new F,bh=new F,Tn=new F,Gs=new F,Vs=new F,Jf=new F,Mh=new F,Sh=new F,wh=new F,Eh=new Me,Th=new Me,Ah=new Me,lr=class n{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ki.subVectors(t,e),s.cross(ki);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ki.subVectors(s,e),En.subVectors(i,e),bh.subVectors(t,e);let a=ki.dot(ki),o=ki.dot(En),l=ki.dot(bh),c=En.dot(En),h=En.dot(bh),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-p-m,m,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Tn)===null?!1:Tn.x>=0&&Tn.y>=0&&Tn.x+Tn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Tn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Tn.x),l.addScaledVector(a,Tn.y),l.addScaledVector(o,Tn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Eh.setScalar(0),Th.setScalar(0),Ah.setScalar(0),Eh.fromBufferAttribute(t,e),Th.fromBufferAttribute(t,i),Ah.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Eh,r.x),a.addScaledVector(Th,r.y),a.addScaledVector(Ah,r.z),a}static isFrontFacing(t,e,i,s){return ki.subVectors(i,e),En.subVectors(t,e),ki.cross(En).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ki.subVectors(this.c,this.b),En.subVectors(this.a,this.b),ki.cross(En).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Gs.subVectors(s,i),Vs.subVectors(r,i),Mh.subVectors(t,i);let l=Gs.dot(Mh),c=Vs.dot(Mh);if(l<=0&&c<=0)return e.copy(i);Sh.subVectors(t,s);let h=Gs.dot(Sh),f=Vs.dot(Sh);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Gs,a);wh.subVectors(t,r);let p=Gs.dot(wh),m=Vs.dot(wh);if(m>=0&&p<=m)return e.copy(r);let _=p*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(Vs,o);let d=h*m-p*f;if(d<=0&&f-h>=0&&p-m>=0)return Jf.subVectors(r,s),o=(f-h)/(f-h+(p-m)),e.copy(s).addScaledVector(Jf,o);let g=1/(d+_+u);return a=_*g,o=u*g,e.copy(i).addScaledVector(Gs,a).addScaledVector(Vs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hn=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Hi):Hi.fromBufferAttribute(r,a),Hi.applyMatrix4(t.matrixWorld),this.expandByPoint(Hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),uo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),uo.copy(i.boundingBox)),uo.applyMatrix4(t.matrixWorld),this.union(uo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Hi),Hi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Vr),fo.subVectors(this.max,Vr),Ws.subVectors(t.a,Vr),qs.subVectors(t.b,Vr),Xs.subVectors(t.c,Vr),!Rh(v0,Ws,qs,Xs,fo)))return!1;Vn.subVectors(qs,Ws),Wn.subVectors(Xs,qs),us.subVectors(Ws,Xs);let e=[0,-Vn.z,Vn.y,0,-Wn.z,Wn.y,0,-us.z,us.y,Vn.z,0,-Vn.x,Wn.z,0,-Wn.x,us.z,0,-us.x,-Vn.y,Vn.x,0,-Wn.y,Wn.x,0,-us.y,us.x,0];return Rh(e,Ws,qs,Xs,fo)?(po.crossVectors(Vn,Wn),e=[po.x,po.y,po.z],Rh(e,Ws,qs,Xs,fo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(An),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},An=[new F,new F,new F,new F,new F,new F,new F,new F],Hi=new F,uo=new hn,Ws=new F,qs=new F,Xs=new F,Vn=new F,Wn=new F,us=new F,Vr=new F,fo=new F,po=new F,fs=new F,v0=[1,0,0,0,1,0,0,0,1];function Rh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){fs.fromArray(n,r);let o=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),l=t.dot(fs),c=e.dot(fs),h=i.dot(fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ge=new F,mo=new st,y0=0,be=class extends cn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:y0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=bu,this.updateRanges=[],this.gpuType=pi,this.version=0,this._normalizationScale=t!==void 0?yc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)mo.fromBufferAttribute(this,e),mo.applyMatrix3(t),this.setXY(e,mo.x,mo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):cp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):hp(t,this.array)}};var cr=class extends be{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var hr=class extends be{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Bt=class extends be{constructor(t,e,i){super(new Float32Array(t),e,i)}},b0=new hn,Wr=new F,Ch=new F,un=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):b0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wr.subVectors(t,this.center);let e=Wr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Wr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ch.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wr.copy(t.center).add(Ch)),this.expandByPoint(Wr.copy(t.center).sub(Ch))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},M0=0,Ri=new oe,Ih=new Be,$s=new F,bi=new hn,qr=new hn,sn=new F,go=new F,xo=new F,he=class n extends cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(r0(t)?hr:cr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ri.makeRotationFromQuaternion(t),this.applyMatrix4(Ri),this}rotateX(t){return Ri.makeRotationX(t),this.applyMatrix4(Ri),this}rotateY(t){return Ri.makeRotationY(t),this.applyMatrix4(Ri),this}rotateZ(t){return Ri.makeRotationZ(t),this.applyMatrix4(Ri),this}translate(t,e,i){return Ri.makeTranslation(t,e,i),this.applyMatrix4(Ri),this}scale(t,e,i){return Ri.makeScale(t,e,i),this.applyMatrix4(Ri),this}lookAt(t){return Ih.lookAt(t),Ih.updateMatrix(),this.applyMatrix4(Ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Bt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];bi.setFromBufferAttribute(r),this.morphTargetsRelative?(go.addVectors(this.boundingBox.min,bi.min),xo.addVectors(this.boundingBox.max,bi.max),this.boundingBox.expandByPoint(go),this.boundingBox.expandByPoint(xo)):(this.boundingBox.expandByPoint(bi.min),this.boundingBox.expandByPoint(bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(bi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];qr.setFromBufferAttribute(o),this.morphTargetsRelative?(go.addVectors(bi.min,qr.min),xo.addVectors(bi.max,qr.max),bi.expandByPoint(go),bi.expandByPoint(xo)):(bi.expandByPoint(qr.min),bi.expandByPoint(qr.max))}bi.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)sn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(sn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)sn.fromBufferAttribute(o,c),l&&($s.fromBufferAttribute(t,c),sn.add($s)),s=Math.max(s,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new be(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let A=0;A<i.count;A++)o[A]=new F,l[A]=new F;let h=new F,f=new F,u=new F,p=new st,m=new st,_=new st,d=new F,g=new F;function b(A,E,C){c[A]=c[E]=c[C]=1,h.fromBufferAttribute(i,A),f.fromBufferAttribute(i,E),u.fromBufferAttribute(i,C),p.fromBufferAttribute(r,A),m.fromBufferAttribute(r,E),_.fromBufferAttribute(r,C),f.sub(h),u.sub(h),m.sub(p),_.sub(p);let D=1/(m.x*_.y-_.x*m.y);isFinite(D)&&(d.copy(f).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(D),g.copy(u).multiplyScalar(m.x).addScaledVector(f,-_.x).multiplyScalar(D),o[A].add(d),o[E].add(d),o[C].add(d),l[A].add(g),l[E].add(g),l[C].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let A=0,E=v.length;A<E;++A){let C=v[A],D=C.start,L=C.count;for(let B=D,H=Math.min(t.count,D+L);B<H;B+=3)b(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let y=new F,w=new F,S=new F,x=new F;function M(A){S.fromBufferAttribute(s,A),x.copy(S);let E=o[A];y.copy(E),y.sub(S.multiplyScalar(S.dot(E))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),w.crossVectors(x,E);let D=w.dot(l[A])<0?-1:1;a.setXYZW(A,y.x,y.y,y.z,D)}for(let A=0,E=i.count;A<E;++A)c[A]&&M(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,f=new F;if(t)for(let u=0,p=t.count;u<p;u+=3){let m=t.getX(u+0),_=t.getX(u+1),d=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,d),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,d),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),p=0,m=0;for(let _=0,d=l.length;_<d;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let g=0;g<h;g++)u[m++]=c[p++]}return new be(u,h,f)}if(this.index===null)return Gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},la=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=bu,this.updateRanges=[],this.version=0,this.uuid=ts()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Kf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Kf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Kf(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ts()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var hi=new F,ur=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?yc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)hi.fromBufferAttribute(this,e),hi.applyMatrix4(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)hi.fromBufferAttribute(this,e),hi.applyNormalMatrix(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)hi.fromBufferAttribute(this,e),hi.transformDirection(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ra("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ra("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):cp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):hp(t,this.data.array)}},Ph=new F,S0=new F,w0=new Xt,Gi=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ph.subVectors(i,e).cross(S0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Ph),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||w0.getNormalMatrix(t),s=this.coplanarPoint(Ph).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},E0=0,Ii=class extends cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=ts(),this.name="",this.type="Material",this.blending=vr,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eu,this.blendDst=iu,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xo,this.stencilZFail=Xo,this.stencilZPass=Xo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Gt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Gt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Gi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new st().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},fn=class extends Ii{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ys,Xr=new F,Zs=new F,Js=new F,Ks=new st,$r=new st,fp=new oe,_o=new F,Yr=new F,vo=new F,jf=new st,Lh=new st,Qf=new st,In=class extends Be{constructor(t=new fn){if(super(),this.isSprite=!0,this.type="Sprite",Ys===void 0){Ys=new he;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new la(e,5);Ys.setIndex([0,1,2,0,2,3]),Ys.setAttribute("position",new ur(i,3,0,!1)),Ys.setAttribute("uv",new ur(i,2,3,!1))}this.geometry=Ys,this.material=t,this.center=new st(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ht('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zs.setFromMatrixScale(this.matrixWorld),fp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Js.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zs.multiplyScalar(-Js.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;yo(_o.set(-.5,-.5,0),Js,a,Zs,s,r),yo(Yr.set(.5,-.5,0),Js,a,Zs,s,r),yo(vo.set(.5,.5,0),Js,a,Zs,s,r),jf.set(0,0),Lh.set(1,0),Qf.set(1,1);let o=t.ray.intersectTriangle(_o,Yr,vo,!1,Xr);if(o===null&&(yo(Yr.set(-.5,.5,0),Js,a,Zs,s,r),Lh.set(0,1),o=t.ray.intersectTriangle(_o,vo,Yr,!1,Xr),o===null))return;let l=t.ray.origin.distanceTo(Xr);l<t.near||l>t.far||e.push({distance:l,point:Xr.clone(),uv:lr.getInterpolation(Xr,_o,Yr,vo,jf,Lh,Qf,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function yo(n,t,e,i,s,r){Ks.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?($r.x=r*Ks.x-s*Ks.y,$r.y=s*Ks.x+r*Ks.y):$r.copy(Ks),n.copy(t),n.x+=$r.x,n.y+=$r.y,n.applyMatrix4(fp)}var Rn=new F,Dh=new F,bo=new F,Mo=new F,fr=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Rn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Rn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Rn.copy(this.origin).addScaledVector(this.direction,e),Rn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Dh.copy(t).add(e).multiplyScalar(.5),bo.copy(e).sub(t).normalize(),Mo.copy(this.origin).sub(Dh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(bo),o=Mo.dot(this.direction),l=-Mo.dot(bo),c=Mo.lengthSq(),h=Math.abs(1-a*a),f,u,p,m;if(h>0)if(f=a*l-o,u=a*o-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let _=1/h;f*=_,u*=_,p=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Dh).addScaledVector(bo,u),p}intersectSphere(t,e){if(t.radius<0)return null;Rn.subVectors(t.center,this.origin);let i=Rn.dot(this.direction),s=Rn.dot(Rn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Rn)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,p=t.z-a.z,m=e.x-a.x,_=e.y-a.y,d=e.z-a.z,g=i.x-a.x,b=i.y-a.y,v=i.z-a.z,y=Math.abs(l),w=Math.abs(c),S=Math.abs(h),x,M,A,E,C,D,L,B,H,N,P,k;if(y>=w&&y>=S?(A=l,D=f,H=m,k=g,l>=0?(x=c,M=h,E=u,C=p,L=_,B=d,N=b,P=v):(x=h,M=c,E=p,C=u,L=d,B=_,N=v,P=b)):w>=S?(A=c,D=u,H=_,k=b,c>=0?(x=h,M=l,E=p,C=f,L=d,B=m,N=v,P=g):(x=l,M=h,E=f,C=p,L=m,B=d,N=g,P=v)):(A=h,D=p,H=d,k=v,h>=0?(x=l,M=c,E=f,C=u,L=m,B=_,N=g,P=b):(x=c,M=l,E=u,C=f,L=_,B=m,N=b,P=g)),A===0)return null;let G=x/A,X=M/A,tt=1/A,gt=E-G*D,wt=C-X*D,Y=L-G*H,xt=B-X*H,Tt=N-G*k,Nt=P-X*k,_t=Tt*xt-Nt*Y,Ut=gt*Nt-wt*Tt,Ae=Y*wt-xt*gt;if(s){if(_t<0||Ut<0||Ae<0)return null}else if((_t<0||Ut<0||Ae<0)&&(_t>0||Ut>0||Ae>0))return null;let zt=_t+Ut+Ae;if(zt===0)return null;let Kt=tt*(_t*D+Ut*H+Ae*k);return(zt>0?Kt<0:Kt>0)?null:this.at(Kt/zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ie=class extends Ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=Nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},td=new oe,ds=new fr,So=new un,ed=new F,wo=new F,Eo=new F,To=new F,id=new F,nd=new F,sd=new F,Ao=new st,Ro=new st,Co=new st,Nh=new Me,Io=new Me,rd=new F,Po=new F,Ot=class extends Be{constructor(t=new he,e=new Ie){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Io.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Nh.fromBufferAttribute(a[c],e),o?Io.addScaledVector(Nh,f):Io.addScaledVector(Nh.sub(i),f))}i.add(Io)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),So.copy(i.boundingSphere),So.applyMatrix4(r),ds.copy(t.ray).recast(t.near),!(So.containsPoint(ds.origin)===!1&&(ds.intersectSphere(So,ed)===null||ds.origin.distanceToSquared(ed)>(t.far-t.near)**2))&&(td.copy(r).invert(),ds.copy(t.ray).applyMatrix4(td),!(i.boundingBox!==null&&ds.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ds)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){let d=u[m],g=a[d.materialIndex],b=Math.max(d.start,p.start),v=Math.min(o.count,Math.min(d.start+d.count,p.start+p.count));for(let y=b,w=v;y<w;y+=3){let S=o.getX(y),x=o.getX(y+1),M=o.getX(y+2);s=Lo(this,g,t,i,c,h,f,S,x,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let d=m,g=_;d<g;d+=3){let b=o.getX(d),v=o.getX(d+1),y=o.getX(d+2);s=Lo(this,a,t,i,c,h,f,b,v,y),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){let d=u[m],g=a[d.materialIndex],b=Math.max(d.start,p.start),v=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let y=b,w=v;y<w;y+=3){let S=y,x=y+1,M=y+2;s=Lo(this,g,t,i,c,h,f,S,x,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let d=m,g=_;d<g;d+=3){let b=d,v=d+1,y=d+2;s=Lo(this,a,t,i,c,h,f,b,v,y),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function T0(n,t,e,i,s,r,a,o){let l;if(t.side===ti?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Kn,o),l===null)return null;Po.copy(o),Po.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Po);return c<e.near||c>e.far?null:{distance:c,point:Po.clone(),object:n}}function Lo(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,wo),n.getVertexAttribute("position",l,Eo),n.getVertexAttribute("position",c,To);let h=T0(n,t,e,i,wo,Eo,To,rd);if(h){let f=new F;lr.getBarycoord(rd,wo,Eo,To,f),s&&(n.getVertexAttribute("uv",o,Ao),n.getVertexAttribute("uv",l,Ro),n.getVertexAttribute("uv",c,Co),h.uv=new st().addScaledVector(Ao,f.x).addScaledVector(Ro,f.y).addScaledVector(Co,f.z)),r&&(n.getVertexAttribute("uv1",o,Ao),n.getVertexAttribute("uv1",l,Ro),n.getVertexAttribute("uv1",c,Co),h.uv1=new st().addScaledVector(Ao,f.x).addScaledVector(Ro,f.y).addScaledVector(Co,f.z)),a&&(n.getVertexAttribute("normal",o,id),n.getVertexAttribute("normal",l,nd),n.getVertexAttribute("normal",c,sd),h.normal=new F().addScaledVector(id,f.x).addScaledVector(nd,f.y).addScaledVector(sd,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};lr.getNormal(wo,Eo,To,u.normal),h.face=u,h.barycoord=f}return h}var ca=class extends fi{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Ne,h=Ne,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pn=class extends be{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},js=new oe,ad=new oe,Do=[],od=new hn,A0=new oe,Zr=new Ot,Jr=new un,qi=class extends Ot{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Pn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,A0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new hn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,js),od.copy(t.boundingBox).applyMatrix4(js),this.boundingBox.union(od)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new un),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,js),Jr.copy(t.boundingSphere).applyMatrix4(js),this.boundingSphere.union(Jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Zr.geometry=this.geometry,Zr.material=this.material,Zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(i),t.ray.intersectsSphere(Jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,js),ad.multiplyMatrices(i,js),Zr.matrixWorld=ad,Zr.raycast(t,Do);for(let a=0,o=Do.length;a<o;a++){let l=Do[a];l.instanceId=r,l.object=this,e.push(l)}Do.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Pn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ca(new Float32Array(s*this.count),s,this.count,zl,pi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ps=new un,R0=new st(.5,.5),No=new F,Xn=class{constructor(t=new Gi,e=new Gi,i=new Gi,s=new Gi,r=new Gi,a=new Gi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ci,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],m=r[8],_=r[9],d=r[10],g=r[11],b=r[12],v=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-a,p-h,g-m,w-b).normalize(),s[1].setComponents(c+a,p+h,g+m,w+b).normalize(),s[2].setComponents(c+o,p+f,g+_,w+v).normalize(),s[3].setComponents(c-o,p-f,g-_,w-v).normalize(),i)s[4].setComponents(l,u,d,y).normalize(),s[5].setComponents(c-l,p-u,g-d,w-y).normalize();else if(s[4].setComponents(c-l,p-u,g-d,w-y).normalize(),e===Ci)s[5].setComponents(c+l,p+u,g+d,w+y).normalize();else if(e===sr)s[5].setComponents(l,u,d,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(t){ps.center.set(0,0,0);let e=R0.distanceTo(t.center);return ps.radius=.7071067811865476+e,ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(No.x=s.normal.x>0?t.max.x:t.min.x,No.y=s.normal.y>0?t.max.y:t.min.y,No.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(No)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ld=new oe,al=class n{constructor(){this.coordinateSystem=Ci,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ld.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Xn),i[s].setFromProjectionMatrix(ld,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Xn),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var dr=class extends Ii{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ol=new F,ll=new F,cd=new oe,Kr=new fr,Uo=new un,Uh=new F,hd=new F,cl=class extends Be{constructor(t=new he,e=new dr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ol.fromBufferAttribute(e,s-1),ll.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ol.distanceTo(ll);t.setAttribute("lineDistance",new Bt(i,1))}else Gt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Uo.copy(i.boundingSphere),Uo.applyMatrix4(s),Uo.radius+=r,t.ray.intersectsSphere(Uo)===!1)return;cd.copy(s).invert(),Kr.copy(t.ray).applyMatrix4(cd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let p=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=p,d=m-1;_<d;_+=c){let g=h.getX(_),b=h.getX(_+1),v=Fo(this,t,Kr,l,g,b,_);v&&e.push(v)}if(this.isLineLoop){let _=h.getX(m-1),d=h.getX(p),g=Fo(this,t,Kr,l,_,d,m-1);g&&e.push(g)}}else{let p=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let _=p,d=m-1;_<d;_+=c){let g=Fo(this,t,Kr,l,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){let _=Fo(this,t,Kr,l,m-1,p,m-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Fo(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(ol.fromBufferAttribute(o,s),ll.fromBufferAttribute(o,r),e.distanceSqToSegment(ol,ll,Uh,hd)>i)return;Uh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Uh);if(!(c<t.near||c>t.far))return{distance:c,point:hd.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var ud=new F,fd=new F,ha=class extends cl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)ud.fromBufferAttribute(e,s),fd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ud.distanceTo(fd);t.setAttribute("lineDistance",new Bt(i,1))}else Gt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Xi=class extends Ii{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},dd=new oe,Wh=new fr,Oo=new un,Bo=new F,dn=class extends Be{constructor(t=new he,e=new Xi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Oo.copy(i.boundingSphere),Oo.applyMatrix4(s),Oo.radius+=r,t.ray.intersectsSphere(Oo)===!1)return;dd.copy(s).invert(),Wh.copy(t.ray).applyMatrix4(dd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=u,_=p;m<_;m++){let d=c.getX(m);Bo.fromBufferAttribute(f,d),pd(Bo,d,l,s,t,e,this)}}else{let u=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let m=u,_=p;m<_;m++)Bo.fromBufferAttribute(f,m),pd(Bo,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function pd(n,t,e,i,s,r,a){let o=Wh.distanceSqToPoint(n);if(o<e){let l=new F;Wh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ua=class extends fi{constructor(t=[],e=Nn,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Pi=class extends fi{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ln=class extends fi{constructor(t,e,i=Zi,s,r,a,o=Ne,l=Ne,c,h=ln,f=1){if(h!==ln&&h!==mn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ar(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},fa=class extends Ln{constructor(t,e=Zi,i=Nn,s,r,a=Ne,o=Ne,l,c=ln){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},da=class extends fi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ai=class n extends he{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,p=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(f,2));function m(_,d,g,b,v,y,w,S,x,M,A){let E=y/x,C=w/M,D=y/2,L=w/2,B=S/2,H=x+1,N=M+1,P=0,k=0,G=new F;for(let X=0;X<N;X++){let tt=X*C-L;for(let gt=0;gt<H;gt++){let wt=gt*E-D;G[_]=wt*b,G[d]=tt*v,G[g]=B,c.push(G.x,G.y,G.z),G[_]=0,G[d]=0,G[g]=S>0?1:-1,h.push(G.x,G.y,G.z),f.push(gt/x),f.push(1-X/M),P+=1}}for(let X=0;X<M;X++)for(let tt=0;tt<x;tt++){let gt=u+tt+H*X,wt=u+tt+H*(X+1),Y=u+(tt+1)+H*(X+1),xt=u+(tt+1)+H*X;l.push(gt,wt,xt),l.push(wt,Y,xt),k+=6}o.addGroup(p,k,A),p+=k,u+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Dn=class n extends he{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,p=2*f+u,m=i*2+r,_=s+1,d=new F,g=new F;for(let b=0;b<=m;b++){let v=0,y=0,w=0,S=0;if(b<=i){let A=b/i,E=A*Math.PI/2;y=-h-t*Math.cos(E),w=t*Math.sin(E),S=-t*Math.cos(E),v=A*f}else if(b<=i+r){let A=(b-i)/r;y=-h+A*e,w=t,S=0,v=f+A*u}else{let A=(b-i-r)/i,E=A*Math.PI/2;y=h+t*Math.sin(E),w=t*Math.cos(E),S=t*Math.sin(E),v=f+u+A*f}let x=Math.max(0,Math.min(1,v/p)),M=0;b===0?M=-.5/s:b===m&&(M=.5/s);for(let A=0;A<=s;A++){let E=A/s,C=E*Math.PI*2,D=Math.sin(C),L=Math.cos(C);g.x=-w*L,g.y=y,g.z=w*D,o.push(g.x,g.y,g.z),d.set(-w*L,S,w*D),d.normalize(),l.push(d.x,d.y,d.z),c.push(E+M,x)}if(b>0){let A=(b-1)*_;for(let E=0;E<s;E++){let C=A+E,D=A+E+1,L=b*_+E,B=b*_+E+1;a.push(C,D,L),a.push(D,B,L)}}}this.setIndex(a),this.setAttribute("position",new Bt(o,3)),this.setAttribute("normal",new Bt(l,3)),this.setAttribute("uv",new Bt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},_s=class n extends he{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new F,h=new st;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let p=i+f/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(o,3)),this.setAttribute("uv",new Bt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ue=class n extends he{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],m=0,_=[],d=i/2,g=0;b(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Bt(f,3)),this.setAttribute("normal",new Bt(u,3)),this.setAttribute("uv",new Bt(p,2));function b(){let y=new F,w=new F,S=0,x=(e-t)/i;for(let M=0;M<=r;M++){let A=[],E=M/r,C=E*(e-t)+t;for(let D=0;D<=s;D++){let L=D/s,B=L*l+o,H=Math.sin(B),N=Math.cos(B);w.x=C*H,w.y=-E*i+d,w.z=C*N,f.push(w.x,w.y,w.z),y.set(H,x,N).normalize(),u.push(y.x,y.y,y.z),p.push(L,1-E),A.push(m++)}_.push(A)}for(let M=0;M<s;M++)for(let A=0;A<r;A++){let E=_[A][M],C=_[A+1][M],D=_[A+1][M+1],L=_[A][M+1];(t>0||A!==0)&&(h.push(E,C,L),S+=3),(e>0||A!==r-1)&&(h.push(C,D,L),S+=3)}c.addGroup(g,S,0),g+=S}function v(y){let w=m,S=new st,x=new F,M=0,A=y===!0?t:e,E=y===!0?1:-1;for(let D=1;D<=s;D++)f.push(0,d*E,0),u.push(0,E,0),p.push(.5,.5),m++;let C=m;for(let D=0;D<=s;D++){let B=D/s*l+o,H=Math.cos(B),N=Math.sin(B);x.x=A*N,x.y=d*E,x.z=A*H,f.push(x.x,x.y,x.z),u.push(0,E,0),S.x=H*.5+.5,S.y=N*.5*E+.5,p.push(S.x,S.y),m++}for(let D=0;D<s;D++){let L=w+D,B=C+D;y===!0?h.push(B,B+1,L):h.push(B+1,B,L),M+=3}c.addGroup(g,M,y===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$i=class n extends Ue{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hl=class n extends he{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Bt(r,3)),this.setAttribute("normal",new Bt(r.slice(),3)),this.setAttribute("uv",new Bt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let v=new F,y=new F,w=new F;for(let S=0;S<e.length;S+=3)p(e[S+0],v),p(e[S+1],y),p(e[S+2],w),l(v,y,w,b)}function l(b,v,y,w){let S=w+1,x=[];for(let M=0;M<=S;M++){x[M]=[];let A=b.clone().lerp(y,M/S),E=v.clone().lerp(y,M/S),C=S-M;for(let D=0;D<=C;D++)D===0&&M===S?x[M][D]=A:x[M][D]=A.clone().lerp(E,D/C)}for(let M=0;M<S;M++)for(let A=0;A<2*(S-M)-1;A++){let E=Math.floor(A/2);A%2===0?(u(x[M][E+1]),u(x[M+1][E]),u(x[M][E])):(u(x[M][E+1]),u(x[M+1][E+1]),u(x[M+1][E]))}}function c(b){let v=new F;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(b),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let b=new F;for(let v=0;v<r.length;v+=3){b.x=r[v+0],b.y=r[v+1],b.z=r[v+2];let y=d(b)/2/Math.PI+.5,w=g(b)/Math.PI+.5;a.push(y,1-w)}m(),f()}function f(){for(let b=0;b<a.length;b+=6){let v=a[b+0],y=a[b+2],w=a[b+4],S=Math.max(v,y,w),x=Math.min(v,y,w);S>.9&&x<.1&&(v<.2&&(a[b+0]+=1),y<.2&&(a[b+2]+=1),w<.2&&(a[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function p(b,v){let y=b*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function m(){let b=new F,v=new F,y=new F,w=new F,S=new st,x=new st,M=new st;for(let A=0,E=0;A<r.length;A+=9,E+=6){b.set(r[A+0],r[A+1],r[A+2]),v.set(r[A+3],r[A+4],r[A+5]),y.set(r[A+6],r[A+7],r[A+8]),S.set(a[E+0],a[E+1]),x.set(a[E+2],a[E+3]),M.set(a[E+4],a[E+5]),w.copy(b).add(v).add(y).divideScalar(3);let C=d(w);_(S,E+0,b,C),_(x,E+2,v,C),_(M,E+4,y,C)}}function _(b,v,y,w){w<0&&b.x===1&&(a[v]=b.x-1),y.x===0&&y.z===0&&(a[v]=w/2/Math.PI+.5)}function d(b){return Math.atan2(b.z,-b.x)}function g(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var wi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Gt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new st:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new F,s=[],r=[],a=[],o=new F,l=new oe;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(jt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(jt(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},pr=class extends wi{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new st){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*f+this.aX,c=u*f+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ul=class extends pr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Su(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var md=new F,gd=new F,Fh=new Su,Oh=new Su,Bh=new Su,fl=class extends wi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new F){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(gd.subVectors(s[0],s[1]).add(s[0]),c=gd);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(md.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=md),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),p),_=Math.pow(f.distanceToSquared(u),p),d=Math.pow(u.distanceToSquared(h),p);_<1e-4&&(_=1),m<1e-4&&(m=_),d<1e-4&&(d=_),Fh.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,_,d),Oh.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,_,d),Bh.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,_,d)}else this.curveType==="catmullrom"&&(Fh.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Oh.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Bh.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(Fh.calc(l),Oh.calc(l),Bh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function xd(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function C0(n,t){let e=1-n;return e*e*t}function I0(n,t){return 2*(1-n)*n*t}function P0(n,t){return n*n*t}function Qr(n,t,e,i){return C0(n,t)+I0(n,e)+P0(n,i)}function L0(n,t){let e=1-n;return e*e*e*t}function D0(n,t){let e=1-n;return 3*e*e*n*t}function N0(n,t){return 3*(1-n)*n*n*t}function U0(n,t){return n*n*n*t}function ta(n,t,e,i,s){return L0(n,t)+D0(n,e)+N0(n,i)+U0(n,s)}var pa=class extends wi{constructor(t=new st,e=new st,i=new st,s=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new st){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ta(t,s.x,r.x,a.x,o.x),ta(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},dl=class extends wi{constructor(t=new F,e=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new F){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ta(t,s.x,r.x,a.x,o.x),ta(t,s.y,r.y,a.y,o.y),ta(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ma=class extends wi{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pl=class extends wi{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ga=class extends wi{constructor(t=new st,e=new st,i=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new st){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Qr(t,s.x,r.x,a.x),Qr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ml=class extends wi{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Qr(t,s.x,r.x,a.x),Qr(t,s.y,r.y,a.y),Qr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xa=class extends wi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(xd(o,l.x,c.x,h.x,f.x),xd(o,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new st().fromArray(s))}return this}},qh=Object.freeze({__proto__:null,ArcCurve:ul,CatmullRomCurve3:fl,CubicBezierCurve:pa,CubicBezierCurve3:dl,EllipseCurve:pr,LineCurve:ma,LineCurve3:pl,QuadraticBezierCurve:ga,QuadraticBezierCurve3:ml,SplineCurve:xa}),gl=class extends wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new qh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},_a=class extends gl{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ma(this.currentPoint.clone(),new st(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ga(this.currentPoint.clone(),new st(t,e),new st(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new pa(this.currentPoint.clone(),new st(t,e),new st(i,s),new st(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new xa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new pr(t,e,i,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},mr=class extends _a{constructor(t){super(t),this.uuid=ts(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new _a().fromJSON(s))}return this}};function F0(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=dp(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=H0(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,f=l;for(let u=e;u<s;u+=e){let p=n[u],m=n[u+1];p<o&&(o=p),m<l&&(l=m),p>h&&(h=p),m>f&&(f=m)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return va(r,a,e,o,l,c,0),a}function dp(n,t,e,i,s){let r;if(s===j0(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=_d(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=_d(a/i|0,n[a],n[a+1],r);return r&&gr(r,r.next)&&(ba(r),r=r.next),r}function vs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(gr(e,e.next)||De(e.prev,e,e.next)===0)){if(ba(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function va(n,t,e,i,s,r,a){if(!n)return;!a&&r&&X0(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?B0(n,i,s,r):O0(n)){t.push(l.i,n.i,c.i),ba(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=z0(vs(n),t),va(n,t,e,i,s,r,2)):a===2&&k0(n,t,e,i,s,r):va(vs(n),t,e,i,s,r,1);break}}}function O0(n){let t=n.prev,e=n,i=n.next;if(De(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),p=Math.max(o,l,c),m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=p&&jr(s,o,r,l,a,c,m.x,m.y)&&De(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function B0(n,t,e,i){let s=n.prev,r=n,a=n.next;if(De(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,p=Math.min(o,l,c),m=Math.min(h,f,u),_=Math.max(o,l,c),d=Math.max(h,f,u),g=Xh(p,m,t,e,i),b=Xh(_,d,t,e,i),v=n.prevZ,y=n.nextZ;for(;v&&v.z>=g&&y&&y.z<=b;){if(v.x>=p&&v.x<=_&&v.y>=m&&v.y<=d&&v!==s&&v!==a&&jr(o,h,l,f,c,u,v.x,v.y)&&De(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=p&&y.x<=_&&y.y>=m&&y.y<=d&&y!==s&&y!==a&&jr(o,h,l,f,c,u,y.x,y.y)&&De(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=p&&v.x<=_&&v.y>=m&&v.y<=d&&v!==s&&v!==a&&jr(o,h,l,f,c,u,v.x,v.y)&&De(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=b;){if(y.x>=p&&y.x<=_&&y.y>=m&&y.y<=d&&y!==s&&y!==a&&jr(o,h,l,f,c,u,y.x,y.y)&&De(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function z0(n,t){let e=n;do{let i=e.prev,s=e.next.next;!gr(i,s)&&mp(i,e,e.next,s)&&ya(i,s)&&ya(s,i)&&(t.push(i.i,e.i,s.i),ba(e),ba(e.next),e=n=s),e=e.next}while(e!==n);return vs(e)}function k0(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Z0(a,o)){let l=gp(a,o);a=vs(a,a.next),l=vs(l,l.next),va(a,t,e,i,s,r,0),va(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function H0(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=dp(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Y0(c))}s.sort(G0);for(let r=0;r<s.length;r++)e=V0(s[r],e);return e}function G0(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function V0(n,t){let e=W0(n,t);if(!e)return t;let i=gp(e,n);return vs(i,i.next),vs(e,e.next)}function W0(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(gr(n,e))return e;do{if(gr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&pp(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);ya(e,n)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&q0(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function q0(n,t){return De(n.prev,n,t.prev)<0&&De(t.next,n,n.next)<0}function X0(n,t,e,i){let s=n;do s.z===0&&(s.z=Xh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,$0(s)}function $0(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function Xh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Y0(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function pp(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function jr(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&pp(n,t,e,i,s,r,a,o)}function Z0(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!J0(n,t)&&(ya(n,t)&&ya(t,n)&&K0(n,t)&&(De(n.prev,n,t.prev)||De(n,t.prev,t))||gr(n,t)&&De(n.prev,n,n.next)>0&&De(t.prev,t,t.next)>0)}function De(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function gr(n,t){return n.x===t.x&&n.y===t.y}function mp(n,t,e,i){let s=ko(De(n,t,e)),r=ko(De(n,t,i)),a=ko(De(e,i,n)),o=ko(De(e,i,t));return!!(s!==r&&a!==o||s===0&&zo(n,e,t)||r===0&&zo(n,i,t)||a===0&&zo(e,n,i)||o===0&&zo(e,t,i))}function zo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ko(n){return n>0?1:n<0?-1:0}function J0(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&mp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ya(n,t){return De(n.prev,n,n.next)<0?De(n,t,n.next)>=0&&De(n,n.prev,t)>=0:De(n,t,n.prev)<0||De(n,n.next,t)<0}function K0(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function gp(n,t){let e=$h(n.i,n.x,n.y),i=$h(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function _d(n,t,e,i){let s=$h(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ba(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function $h(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function j0(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Yh=class{static triangulate(t,e,i=2){return F0(t,e,i)}},ms=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];vd(t),yd(i,t);let a=t.length;e.forEach(vd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,yd(i,e[l]);let o=Yh.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function vd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function yd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ma=class n extends he{constructor(t=new mr([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Bt(s,3)),this.setAttribute("uv",new Bt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,d=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Q0,v,y=!1,w,S,x,M;if(g){v=g.getSpacedPoints(h),y=!0,u=!1;let Q=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,Q),S=new F,x=new F,M=new F}u||(d=0,p=0,m=0,_=0);let A=o.extractPoints(c),E=A.shape,C=A.holes;!ms.isClockWise(E)&&(E=E.reverse());for(let Q=0,ct=C.length;Q<ct;Q++){let at=C[Q];ms.isClockWise(at)&&(C[Q]=at.reverse())}function L(Q){let at=10000000000000001e-36,Et=Q[0];for(let pt=1;pt<=Q.length;pt++){let $t=pt%Q.length,Lt=Q[$t],te=Lt.x-Et.x,se=Lt.y-Et.y,de=te*te+se*se,z=Math.max(Math.abs(Lt.x),Math.abs(Lt.y),Math.abs(Et.x),Math.abs(Et.y)),ke=at*z*z;if(de<=ke){Q.splice($t,1),pt--;continue}Et=Lt}}L(E),C.forEach(L);let B=C.length,H=E;for(let Q=0;Q<B;Q++){let ct=C[Q];E=E.concat(ct)}function N(Q,ct,at){return ct||Ht("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ct,at)}let P=E.length;function k(Q,ct,at){let Et,pt,$t,Lt=Q.x-ct.x,te=Q.y-ct.y,se=at.x-Q.x,de=at.y-Q.y,z=Lt*Lt+te*te,ke=Lt*de-te*se;if(Math.abs(ke)>Number.EPSILON){let ee=Math.sqrt(z),xe=Math.sqrt(se*se+de*de),ot=ct.x-te/ee,Fe=ct.y+Lt/ee,kt=at.x-de/xe,qt=at.y+se/xe,I=((kt-ot)*de-(qt-Fe)*se)/(Lt*de-te*se);Et=ot+Lt*I-Q.x,pt=Fe+te*I-Q.y;let T=Et*Et+pt*pt;if(T<=2)return new st(Et,pt);$t=Math.sqrt(T/2)}else{let ee=!1;Lt>Number.EPSILON?se>Number.EPSILON&&(ee=!0):Lt<-Number.EPSILON?se<-Number.EPSILON&&(ee=!0):Math.sign(te)===Math.sign(de)&&(ee=!0),ee?(Et=-te,pt=Lt,$t=Math.sqrt(z)):(Et=Lt,pt=te,$t=Math.sqrt(z/2))}return new st(Et/$t,pt/$t)}let G=[];for(let Q=0,ct=H.length,at=ct-1,Et=Q+1;Q<ct;Q++,at++,Et++)at===ct&&(at=0),Et===ct&&(Et=0),G[Q]=k(H[Q],H[at],H[Et]);let X=[],tt,gt=G.concat();for(let Q=0,ct=B;Q<ct;Q++){let at=C[Q];tt=[];for(let Et=0,pt=at.length,$t=pt-1,Lt=Et+1;Et<pt;Et++,$t++,Lt++)$t===pt&&($t=0),Lt===pt&&(Lt=0),tt[Et]=k(at[Et],at[$t],at[Lt]);X.push(tt),gt=gt.concat(tt)}let wt;if(d===0)wt=ms.triangulateShape(H,C);else{let Q=[],ct=[];for(let at=0;at<d;at++){let Et=at/d,pt=p*Math.cos(Et*Math.PI/2),$t=m*Math.sin(Et*Math.PI/2)+_;for(let Lt=0,te=H.length;Lt<te;Lt++){let se=N(H[Lt],G[Lt],$t);Ut(se.x,se.y,-pt),Et===0&&Q.push(se)}for(let Lt=0,te=B;Lt<te;Lt++){let se=C[Lt];tt=X[Lt];let de=[];for(let z=0,ke=se.length;z<ke;z++){let ee=N(se[z],tt[z],$t);Ut(ee.x,ee.y,-pt),Et===0&&de.push(ee)}Et===0&&ct.push(de)}}wt=ms.triangulateShape(Q,ct)}let Y=wt.length,xt=m+_;for(let Q=0;Q<P;Q++){let ct=u?N(E[Q],gt[Q],xt):E[Q];y?(x.copy(w.normals[0]).multiplyScalar(ct.x),S.copy(w.binormals[0]).multiplyScalar(ct.y),M.copy(v[0]).add(x).add(S),Ut(M.x,M.y,M.z)):Ut(ct.x,ct.y,0)}for(let Q=1;Q<=h;Q++)for(let ct=0;ct<P;ct++){let at=u?N(E[ct],gt[ct],xt):E[ct];y?(x.copy(w.normals[Q]).multiplyScalar(at.x),S.copy(w.binormals[Q]).multiplyScalar(at.y),M.copy(v[Q]).add(x).add(S),Ut(M.x,M.y,M.z)):Ut(at.x,at.y,f/h*Q)}for(let Q=d-1;Q>=0;Q--){let ct=Q/d,at=p*Math.cos(ct*Math.PI/2),Et=m*Math.sin(ct*Math.PI/2)+_;for(let pt=0,$t=H.length;pt<$t;pt++){let Lt=N(H[pt],G[pt],Et);Ut(Lt.x,Lt.y,f+at)}for(let pt=0,$t=C.length;pt<$t;pt++){let Lt=C[pt];tt=X[pt];for(let te=0,se=Lt.length;te<se;te++){let de=N(Lt[te],tt[te],Et);y?Ut(de.x,de.y+v[h-1].y,v[h-1].x+at):Ut(de.x,de.y,f+at)}}}Tt(),Nt();function Tt(){let Q=s.length/3;if(u){let ct=0,at=P*ct;for(let Et=0;Et<Y;Et++){let pt=wt[Et];Ae(pt[2]+at,pt[1]+at,pt[0]+at)}ct=h+d*2,at=P*ct;for(let Et=0;Et<Y;Et++){let pt=wt[Et];Ae(pt[0]+at,pt[1]+at,pt[2]+at)}}else{for(let ct=0;ct<Y;ct++){let at=wt[ct];Ae(at[2],at[1],at[0])}for(let ct=0;ct<Y;ct++){let at=wt[ct];Ae(at[0]+P*h,at[1]+P*h,at[2]+P*h)}}i.addGroup(Q,s.length/3-Q,0)}function Nt(){let Q=s.length/3,ct=0;_t(H,ct),ct+=H.length;for(let at=0,Et=C.length;at<Et;at++){let pt=C[at];_t(pt,ct),ct+=pt.length}i.addGroup(Q,s.length/3-Q,1)}function _t(Q,ct){let at=Q.length;for(;--at>=0;){let Et=at,pt=at-1;pt<0&&(pt=Q.length-1);for(let $t=0,Lt=h+d*2;$t<Lt;$t++){let te=P*$t,se=P*($t+1),de=ct+Et+te,z=ct+pt+te,ke=ct+pt+se,ee=ct+Et+se;zt(de,z,ke,ee)}}}function Ut(Q,ct,at){l.push(Q),l.push(ct),l.push(at)}function Ae(Q,ct,at){Kt(Q),Kt(ct),Kt(at);let Et=s.length/3,pt=b.generateTopUV(i,s,Et-3,Et-2,Et-1);le(pt[0]),le(pt[1]),le(pt[2])}function zt(Q,ct,at,Et){Kt(Q),Kt(ct),Kt(Et),Kt(ct),Kt(at),Kt(Et);let pt=s.length/3,$t=b.generateSideWallUV(i,s,pt-6,pt-3,pt-2,pt-1);le($t[0]),le($t[1]),le($t[3]),le($t[1]),le($t[2]),le($t[3])}function Kt(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function le(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return tg(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new qh[s.type]().fromJSON(s)),new n(i,t.options)}},Q0={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new st(r,a),new st(o,l),new st(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],f=t[i*3+2],u=t[s*3],p=t[s*3+1],m=t[s*3+2],_=t[r*3],d=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new st(a,1-l),new st(c,1-f),new st(u,1-m),new st(_,1-g)]:[new st(o,1-l),new st(h,1-f),new st(p,1-m),new st(d,1-g)]}};function tg(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var $n=class n extends hl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},ys=class n extends he{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=jt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new F,u=new st,p=new F,m=new F,_=new F,d=0,g=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:d=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,p.x=g*1,p.y=-d,p.z=g*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:d=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,p.x=g*1,p.y=-d,p.z=g*0,m.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(m)}for(let b=0;b<=e;b++){let v=i+b*h*s,y=Math.sin(v),w=Math.cos(v);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*y,f.y=t[S].y,f.z=t[S].x*w,a.push(f.x,f.y,f.z),u.x=b/e,u.y=S/(t.length-1),o.push(u.x,u.y);let x=l[3*S+0]*y,M=l[3*S+1],A=l[3*S+0]*w;c.push(x,M,A)}}for(let b=0;b<e;b++)for(let v=0;v<t.length-1;v++){let y=v+b*t.length,w=y,S=y+t.length,x=y+t.length+1,M=y+1;r.push(w,S,M),r.push(x,M,S)}this.setIndex(r),this.setAttribute("position",new Bt(a,3)),this.setAttribute("uv",new Bt(o,2)),this.setAttribute("normal",new Bt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Qe=class n extends he{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,p=[],m=[],_=[],d=[];for(let g=0;g<h;g++){let b=g*u-a;for(let v=0;v<c;v++){let y=v*f-r;m.push(y,-b,0),_.push(0,0,1),d.push(v/o),d.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<o;b++){let v=b+c*g,y=b+c*(g+1),w=b+1+c*(g+1),S=b+1+c*g;p.push(v,y,S),p.push(y,w,S)}this.setIndex(p),this.setAttribute("position",new Bt(m,3)),this.setAttribute("normal",new Bt(_,3)),this.setAttribute("uv",new Bt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var gi=class n extends he{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new F,u=new F,p=[],m=[],_=[],d=[];for(let g=0;g<=i;g++){let b=[],v=g/i,y=a+v*o,w=t*Math.cos(y),S=Math.sqrt(t*t-w*w),x=0;g===0&&a===0?x=.5/e:g===i&&l===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){let A=M/e,E=s+A*r;f.x=-S*Math.cos(E),f.y=w,f.z=S*Math.sin(E),m.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),d.push(A+x,1-v),b.push(c++)}h.push(b)}for(let g=0;g<i;g++)for(let b=0;b<e;b++){let v=h[g][b+1],y=h[g][b],w=h[g+1][b],S=h[g+1][b+1];(g!==0||a>0)&&p.push(v,y,S),(g!==i-1||l<Math.PI)&&p.push(y,w,S)}this.setIndex(p),this.setAttribute("position",new Bt(m,3)),this.setAttribute("normal",new Bt(_,3)),this.setAttribute("uv",new Bt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Yi=class n extends he{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new F,p=new F,m=new F;for(let _=0;_<=i;_++){let d=a+_/i*o;for(let g=0;g<=s;g++){let b=g/s*r;p.x=(t+e*Math.cos(d))*Math.cos(b),p.y=(t+e*Math.cos(d))*Math.sin(b),p.z=e*Math.sin(d),c.push(p.x,p.y,p.z),u.x=t*Math.cos(b),u.y=t*Math.sin(b),m.subVectors(p,u).normalize(),h.push(m.x,m.y,m.z),f.push(g/s),f.push(_/i)}}for(let _=1;_<=i;_++)for(let d=1;d<=s;d++){let g=(s+1)*_+d-1,b=(s+1)*(_-1)+d-1,v=(s+1)*(_-1)+d,y=(s+1)*_+d;l.push(g,b,y),l.push(b,v,y)}this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Es(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(bd(s))s.isRenderTargetTexture?(Gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(bd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function oi(n){let t={};for(let e=0;e<n.length;e++){let i=Es(n[e]);for(let s in i)t[s]=i[s]}return t}function bd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function eg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function wu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var xp={clone:Es,merge:oi},ig=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ng=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xi=class extends Ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ig,this.fragmentShader=ng,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=eg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ft().setHex(s.value);break;case"v2":this.uniforms[i].value=new st().fromArray(s.value);break;case"v3":this.uniforms[i].value=new F().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Me().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Xt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new oe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},xl=class extends xi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var di=class extends Ii{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ka,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=Nl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},_l=class extends Ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},vl=class extends Ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ei=class extends Ii{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Ft(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ka,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Qs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ho(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Yn=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yl=class extends Yn{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hh,endingEnd:Hh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Gh:r=t,o=2*e-i;break;case Vh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Gh:a=t,l=2*i-e;break;case Vh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(i-e)/(s-e),_=m*m,d=_*m,g=-u*d+2*u*_-u*m,b=(1+u)*d+(-1.5-2*u)*_+(-.5+u)*m+1,v=(-1-p)*d+(1.5+p)*_+.5*m,y=p*d-p*_;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+b*a[c+w]+v*a[l+w]+y*a[f+w];return r}},bl=class extends Yn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Ml=class extends Yn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Sl=class extends Yn{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(i-e)/(s-e),_=1-m;for(let d=0;d!==o;++d)r[d]=a[c+d]*_+a[l+d]*m;return r}let u=o*2,p=t-1;for(let m=0;m!==o;++m){let _=a[c+m],d=a[l+m],g=p*u+m*2,b=f[g],v=f[g+1],y=t*u+m*2,w=h[y],S=h[y+1],x=rg(i,e,b,w,s);r[m]=_p(x,_,v,S,d)}return r}};function _p(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function sg(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function rg(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=_p(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=sg(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ti=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qs(e,this.TimeBufferType),this.values=Qs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Qs(t.times,Array),values:Qs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Ho(t.settings)&&(i.settings={inTangents:Qs(t.settings.inTangents,Array),outTangents:Qs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Sl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ea:e=this.InterpolantFactoryMethodDiscrete;break;case el:e=this.InterpolantFactoryMethodLinear;break;case qo:e=this.InterpolantFactoryMethodSmooth;break;case kh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Gt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ea;case this.InterpolantFactoryMethodLinear:return el;case this.InterpolantFactoryMethodSmooth:return qo;case this.InterpolantFactoryMethodBezier:return kh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Ho(this.settings)&&(Md(this.settings.inTangents,t),Md(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Ho(this.settings)&&(Sd(this.settings.inTangents,t),Sd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ht("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ht("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&o0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ht("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===qo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*i,u=f-i,p=f+i;for(let m=0;m!==i;++m){let _=e[f+m];if(_!==e[u+m]||_!==e[p+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,u=a*i;for(let p=0;p!==i;++p)e[u+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ho(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Md(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Sd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Ti.prototype.ValueTypeName="";Ti.prototype.TimeBufferType=Float32Array;Ti.prototype.ValueBufferType=Float32Array;Ti.prototype.DefaultInterpolation=el;var Zn=class extends Ti{constructor(t,e,i){super(t,e,i)}};Zn.prototype.ValueTypeName="bool";Zn.prototype.ValueBufferType=Array;Zn.prototype.DefaultInterpolation=ea;Zn.prototype.InterpolantFactoryMethodLinear=void 0;Zn.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends Ti{constructor(t,e,i,s){super(t,e,i,s)}};wl.prototype.ValueTypeName="color";var El=class extends Ti{constructor(t,e,i,s){super(t,e,i,s)}};El.prototype.ValueTypeName="number";var Tl=class extends Yn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Mi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Sa=class extends Ti{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Tl(this.times,this.values,this.getValueSize(),t)}};Sa.prototype.ValueTypeName="quaternion";Sa.prototype.InterpolantFactoryMethodSmooth=void 0;var Jn=class extends Ti{constructor(t,e,i){super(t,e,i)}};Jn.prototype.ValueTypeName="string";Jn.prototype.ValueBufferType=Array;Jn.prototype.DefaultInterpolation=ea;Jn.prototype.InterpolantFactoryMethodLinear=void 0;Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Al=class extends Ti{constructor(t,e,i,s){super(t,e,i,s)}};Al.prototype.ValueTypeName="vector";var Rl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],m=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vp=new Rl,Cl=class{constructor(t){this.manager=t!==void 0?t:vp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Cl.DEFAULT_MATERIAL_NAME="__DEFAULT";var wa=class extends Be{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ea=class extends wa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},zh=new oe,wd=new F,Ed=new F,Il=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=_i,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xn,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;wd.setFromMatrixPosition(t.matrixWorld),e.position.copy(wd),Ed.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ed),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){zh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(zh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===sr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(zh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Go=new F,Vo=new Mi,rn=new F,Ta=class extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Go,Vo,rn),rn.x===1&&rn.y===1&&rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Go,Vo,rn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Go,Vo,rn),rn.x===1&&rn.y===1&&rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Go,Vo,rn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},qn=new F,Td=new st,Ad=new st,je=class extends Ta{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=il*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(uh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return il*2*Math.atan(Math.tan(uh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qn.x,qn.y).multiplyScalar(-t/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qn.x,qn.y).multiplyScalar(-t/qn.z)}getViewSize(t,e){return this.getViewBounds(t,Td,Ad),e.subVectors(Ad,Td)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(uh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Aa=class extends Ta{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zh=class extends Il{constructor(){super(new Aa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ra=class extends wa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new Zh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ca=class extends he{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var tr=-90,er=1,xr=class extends Be{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new je(tr,er,t,e);s.layers=this.layers,this.add(s);let r=new je(tr,er,t,e);r.layers=this.layers,this.add(r);let a=new je(tr,er,t,e);a.layers=this.layers,this.add(a);let o=new je(tr,er,t,e);o.layers=this.layers,this.add(o);let l=new je(tr,er,t,e);l.layers=this.layers,this.add(l);let c=new je(tr,er,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ci)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===sr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Pl=class extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Eu="\\[\\]\\.:\\/",ag=new RegExp("["+Eu+"]","g"),Tu="[^"+Eu+"]",og="[^"+Eu.replace("\\.","")+"]",lg=/((?:WC+[\/:])*)/.source.replace("WC",Tu),cg=/(WCOD+)?/.source.replace("WCOD",og),hg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tu),ug=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tu),fg=new RegExp("^"+lg+cg+hg+ug+"$"),dg=["material","materials","bones","map"],Wo=["__proto__","constructor","prototype"],Jh=class{constructor(t,e,i){let s=i||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ce=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ag,"")}static parseTrackName(t){let e=fg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);dg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Wo.includes(i)||Wo.includes(e.objectIndex)||Wo.includes(s)||Wo.includes(r)){Ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=Jh;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _b=new Float32Array(1);var Lu=class Lu{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Lu.prototype.isMatrix2=!0;var Kh=Lu;function Au(n,t,e,i){let s=pg(i);switch(e){case gu:return n*t;case zl:return n*t/s.components*s.byteLength;case kl:return n*t/s.components*s.byteLength;case Qn:return n*t*2/s.components*s.byteLength;case Hl:return n*t*2/s.components*s.byteLength;case xu:return n*t*3/s.components*s.byteLength;case Ki:return n*t*4/s.components*s.byteLength;case Gl:return n*t*4/s.components*s.byteLength;case Na:case Ua:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Fa:case Oa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wl:case Xl:return Math.max(n,16)*Math.max(t,8)/4;case Vl:case ql:return Math.max(n,8)*Math.max(t,8)/2;case $l:case Yl:case Jl:case Kl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Zl:case Ba:case jl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ql:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case tc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ec:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ic:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case nc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case sc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case rc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ac:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case oc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case lc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case cc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case hc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case uc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case fc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case dc:case pc:case mc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case gc:case xc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case za:case _c:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pg(n){switch(n){case _i:case fu:return{byteLength:1,components:1};case yr:case du:case Ji:return{byteLength:2,components:1};case Ol:case Bl:return{byteLength:2,components:4};case Zi:case Fl:case pi:return{byteLength:4,components:1};case pu:case mu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Hp(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function yg(n){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,h,f),l.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let f=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,f);else{u.sort(s);let p=0;for(let m=1;m<u.length;m++){let _=u[p],d=u[m];d.start<=_.start+_.count+1?_.count=Math.max(_.count,d.start+d.count-_.start):(++p,u[p]=d)}u.length=p+1;for(let m=0,_=u.length;m<_;m++){let d=u[m];n.bufferSubData(h,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var bg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mg=`#ifdef USE_ALPHAHASH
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
#endif`,Sg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Eg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ag=`#ifdef USE_AOMAP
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
#endif`,Rg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cg=`#ifdef USE_BATCHING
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
#endif`,Ig=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ng=`#ifdef USE_IRIDESCENCE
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
#endif`,Ug=`#ifdef USE_BUMPMAP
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
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Wg=`#define PI 3.141592653589793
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
} // validated`,qg=`vec3 transformedNormal = objectNormal;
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
#endif`,Xg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$g=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jg=`#ifdef USE_ENVMAP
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
#endif`,Qg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,tx=`#ifdef USE_ENVMAP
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
#endif`,ex=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ix=`#ifdef USE_ENVMAP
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
#endif`,nx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ax=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ox=`#ifdef USE_GRADIENTMAP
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
}`,lx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ux=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,fx=`#ifdef USE_ANISOTROPY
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
#endif`,dx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xx=`PhysicalMaterial material;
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
#endif`,_x=`uniform sampler2D dfgLUT;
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
}`,vx=`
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
#endif`,yx=`#if defined( RE_IndirectDiffuse )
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
#endif`,bx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Sx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ex=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ax=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ix=`#if defined( USE_POINTS_UV )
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
#endif`,Px=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ux=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fx=`#ifdef USE_MORPHTARGETS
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
#endif`,Ox=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vx=`#ifdef USE_NORMALMAP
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
#endif`,Wx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$x=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,t1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,e1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,r1=`float getShadowMask() {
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
}`,a1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,o1=`#ifdef USE_SKINNING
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
#endif`,l1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c1=`#ifdef USE_SKINNING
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
#endif`,h1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,u1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,f1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,d1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,p1=`#ifdef USE_TRANSMISSION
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
#endif`,m1=`#ifdef USE_TRANSMISSION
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
#endif`,g1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,y1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b1=`uniform sampler2D t2D;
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
}`,M1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S1=`uniform float backgroundBlurriness;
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
}`,w1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T1=`#include <common>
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
}`,A1=`#if DEPTH_PACKING == 3200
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
}`,R1=`#define DISTANCE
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
}`,C1=`#define DISTANCE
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
}`,I1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,P1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L1=`uniform float scale;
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
}`,D1=`uniform vec3 diffuse;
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
}`,N1=`#include <common>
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
}`,U1=`uniform vec3 diffuse;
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
}`,F1=`#define LAMBERT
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
}`,O1=`#define LAMBERT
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
}`,B1=`#define MATCAP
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
}`,z1=`#define MATCAP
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
}`,k1=`#define NORMAL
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
}`,H1=`#define NORMAL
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
}`,G1=`#define PHONG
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
}`,V1=`#define PHONG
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
}`,W1=`#define STANDARD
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
}`,q1=`#define STANDARD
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
}`,X1=`#define TOON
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
}`,$1=`#define TOON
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
}`,Y1=`uniform float size;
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
}`,Z1=`uniform vec3 diffuse;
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
}`,J1=`#include <common>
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
}`,K1=`uniform vec3 color;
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
}`,j1=`uniform float rotation;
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
}`,Q1=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:bg,alphahash_pars_fragment:Mg,alphamap_fragment:Sg,alphamap_pars_fragment:wg,alphatest_fragment:Eg,alphatest_pars_fragment:Tg,aomap_fragment:Ag,aomap_pars_fragment:Rg,batching_pars_vertex:Cg,batching_vertex:Ig,begin_vertex:Pg,beginnormal_vertex:Lg,bsdfs:Dg,iridescence_fragment:Ng,bumpmap_pars_fragment:Ug,clipping_planes_fragment:Fg,clipping_planes_pars_fragment:Og,clipping_planes_pars_vertex:Bg,clipping_planes_vertex:zg,color_fragment:kg,color_pars_fragment:Hg,color_pars_vertex:Gg,color_vertex:Vg,common:Wg,defaultnormal_vertex:qg,displacementmap_pars_vertex:Xg,displacementmap_vertex:$g,emissivemap_fragment:Yg,emissivemap_pars_fragment:Zg,colorspace_fragment:Jg,colorspace_pars_fragment:Kg,envmap_fragment:jg,envmap_common_pars_fragment:Qg,envmap_pars_fragment:tx,envmap_pars_vertex:ex,envmap_physical_pars_fragment:fx,envmap_vertex:ix,fog_vertex:nx,fog_pars_vertex:sx,fog_fragment:rx,fog_pars_fragment:ax,gradientmap_pars_fragment:ox,lightmap_pars_fragment:lx,lights_lambert_fragment:cx,lights_lambert_pars_fragment:hx,lights_pars_begin:ux,lights_toon_fragment:dx,lights_toon_pars_fragment:px,lights_phong_fragment:mx,lights_phong_pars_fragment:gx,lights_physical_fragment:xx,lights_physical_pars_fragment:_x,lights_fragment_begin:vx,lights_fragment_maps:yx,lights_fragment_end:bx,lightprobes_pars_fragment:Mx,logdepthbuf_fragment:Sx,logdepthbuf_pars_fragment:wx,logdepthbuf_pars_vertex:Ex,logdepthbuf_vertex:Tx,map_fragment:Ax,map_pars_fragment:Rx,map_particle_fragment:Cx,map_particle_pars_fragment:Ix,metalnessmap_fragment:Px,metalnessmap_pars_fragment:Lx,morphinstance_vertex:Dx,morphcolor_vertex:Nx,morphnormal_vertex:Ux,morphtarget_pars_vertex:Fx,morphtarget_vertex:Ox,normal_fragment_begin:Bx,normal_fragment_maps:zx,normal_pars_fragment:kx,normal_pars_vertex:Hx,normal_vertex:Gx,normalmap_pars_fragment:Vx,clearcoat_normal_fragment_begin:Wx,clearcoat_normal_fragment_maps:qx,clearcoat_pars_fragment:Xx,iridescence_pars_fragment:$x,opaque_fragment:Yx,packing:Zx,premultiplied_alpha_fragment:Jx,project_vertex:Kx,dithering_fragment:jx,dithering_pars_fragment:Qx,roughnessmap_fragment:t1,roughnessmap_pars_fragment:e1,shadowmap_pars_fragment:i1,shadowmap_pars_vertex:n1,shadowmap_vertex:s1,shadowmask_pars_fragment:r1,skinbase_vertex:a1,skinning_pars_vertex:o1,skinning_vertex:l1,skinnormal_vertex:c1,specularmap_fragment:h1,specularmap_pars_fragment:u1,tonemapping_fragment:f1,tonemapping_pars_fragment:d1,transmission_fragment:p1,transmission_pars_fragment:m1,uv_pars_fragment:g1,uv_pars_vertex:x1,uv_vertex:_1,worldpos_vertex:v1,background_vert:y1,background_frag:b1,backgroundCube_vert:M1,backgroundCube_frag:S1,cube_vert:w1,cube_frag:E1,depth_vert:T1,depth_frag:A1,distance_vert:R1,distance_frag:C1,equirect_vert:I1,equirect_frag:P1,linedashed_vert:L1,linedashed_frag:D1,meshbasic_vert:N1,meshbasic_frag:U1,meshlambert_vert:F1,meshlambert_frag:O1,meshmatcap_vert:B1,meshmatcap_frag:z1,meshnormal_vert:k1,meshnormal_frag:H1,meshphong_vert:G1,meshphong_frag:V1,meshphysical_vert:W1,meshphysical_frag:q1,meshtoon_vert:X1,meshtoon_frag:$1,points_vert:Y1,points_frag:Z1,shadow_vert:J1,shadow_frag:K1,sprite_vert:j1,sprite_frag:Q1},Wa=class extends Si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ua(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ai(5,5,5),r=new xi({name:"CubemapFromEquirect",uniforms:Es(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ti,blending:bs});r.uniforms.tEquirect.value=e;let a=new Ot(s,r),o=e.minFilter;return e.minFilter===Ss&&(e.minFilter=ui),new xr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Sc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new xr(1,10,null),this._boxMesh=new Ot(new ai(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Nn||t.mapping===jn?(this._cubemapMaterial===null&&(this._cubemapMaterial=bp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function wc(n,t,e){return new Wa(n,{minFilter:Ss,generateMipmaps:t,type:Ji,colorSpace:ia,depthBuffer:e})}function Sr(n,t,e){return new xi({name:n,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:ti,blending:bs,depthTest:!1,depthWrite:!1})}function yp(n){return Sr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bp(n){return Sr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var t_=256,Mp=256,e_=512,Uu=class{constructor(t){this._cubeMapGenerator=new Sc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(vc(6/r),16),t_),o=Math.min(2*a,Mp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=wc(a,!1,!1),i.texture.minFilter=ui);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=i_());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Nn||t.mapping===jn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(vc(s),Mp),e_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function i_(){return Sr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var bt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},xn={basic:{uniforms:oi([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:oi([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:oi([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:oi([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:oi([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:oi([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:oi([bt.points,bt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:oi([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:oi([bt.common,bt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:oi([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:oi([bt.sprite,bt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:oi([bt.common,bt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:oi([bt.lights,bt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};xn.physical={uniforms:oi([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var bc={r:0,b:0,g:0},n_=new oe,Gp=new Xt;Gp.set(-1,0,0,0,1,0,0,0,1);function s_(n,t,e,i,s,r){let a=new Ft(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,p=new WeakMap,m=null;function _(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let x=S.mapping;(x===Nn||x===jn||x===La||x===Da)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=d(w):S=t.get(S)}return S}function d(w){let S=w.background,x=p.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(w,x));let M=w.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==M){let A=S.image;if(!(A&&(S.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;m===null&&(m=new Uu(n)),x.renderTarget=m.fromTexture(S,M,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function g(w){let S=!1,x=_(w);x===null?v(a,o):x&&x.isColor&&(v(x,1),S=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(w,S){let x=_(S);x&&x.isCubeTexture?(c===void 0&&(c=new Ot(new ai(1,1,1),new xi({name:"BackgroundCubeMaterial",uniforms:Es(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(n_.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Gp),c.material.toneMapped=ae.getTransfer(x.colorSpace)!==me,(h!==x||f!==x.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ot(new Qe(2,2),new xi({name:"BackgroundMaterial",uniforms:Es(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ae.getTransfer(x.colorSpace)!==me,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function v(w,S){w.getRGB(bc,wu(n)),e.buffers.color.setClear(bc.r,bc.g,bc.b,S,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),o=S,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,v(a,o)},render:g,addToRenderList:b,dispose:y}}function r_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(C,D,L,B,H){let N=!1,P=f(C,B,L,D);r!==P&&(r=P,c(r.object)),N=p(C,B,L,H),N&&m(C,B,L,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,y(C,D,L,B),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function h(C){return n.deleteVertexArray(C)}function f(C,D,L,B){let H=B.wireframe===!0,N=i[D.id];N===void 0&&(N={},i[D.id]=N);let P=C.isInstancedMesh===!0?C.id:0,k=N[P];k===void 0&&(k={},N[P]=k);let G=k[L.id];G===void 0&&(G={},k[L.id]=G);let X=G[H];return X===void 0&&(X=u(l()),G[H]=X),X}function u(C){let D=[],L=[],B=[];for(let H=0;H<e;H++)D[H]=0,L[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:L,attributeDivisors:B,object:C,attributes:{},index:null}}function p(C,D,L,B){let H=r.attributes,N=D.attributes,P=0,k=L.getAttributes();for(let G in k)if(k[G].location>=0){let tt=H[G],gt=N[G];if(gt===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(gt=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(gt=C.instanceColor)),tt===void 0||tt.attribute!==gt||gt&&tt.data!==gt.data)return!0;P++}return r.attributesNum!==P||r.index!==B}function m(C,D,L,B){let H={},N=D.attributes,P=0,k=L.getAttributes();for(let G in k)if(k[G].location>=0){let tt=N[G];tt===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(tt=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(tt=C.instanceColor));let gt={};gt.attribute=tt,tt&&tt.data&&(gt.data=tt.data),H[G]=gt,P++}r.attributes=H,r.attributesNum=P,r.index=B}function _(){let C=r.newAttributes;for(let D=0,L=C.length;D<L;D++)C[D]=0}function d(C){g(C,0)}function g(C,D){let L=r.newAttributes,B=r.enabledAttributes,H=r.attributeDivisors;L[C]=1,B[C]===0&&(n.enableVertexAttribArray(C),B[C]=1),H[C]!==D&&(n.vertexAttribDivisor(C,D),H[C]=D)}function b(){let C=r.newAttributes,D=r.enabledAttributes;for(let L=0,B=D.length;L<B;L++)D[L]!==C[L]&&(n.disableVertexAttribArray(L),D[L]=0)}function v(C,D,L,B,H,N,P){P===!0?n.vertexAttribIPointer(C,D,L,H,N):n.vertexAttribPointer(C,D,L,B,H,N)}function y(C,D,L,B){_();let H=B.attributes,N=L.getAttributes(),P=D.defaultAttributeValues;for(let k in N){let G=N[k];if(G.location>=0){let X=H[k];if(X===void 0&&(k==="instanceMatrix"&&C.instanceMatrix&&(X=C.instanceMatrix),k==="instanceColor"&&C.instanceColor&&(X=C.instanceColor)),X!==void 0){let tt=X.normalized,gt=X.itemSize,wt=t.get(X);if(wt===void 0)continue;let Y=wt.buffer,xt=wt.type,Tt=wt.bytesPerElement,Nt=xt===n.INT||xt===n.UNSIGNED_INT||X.gpuType===Fl;if(X.isInterleavedBufferAttribute){let _t=X.data,Ut=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,Ae=X.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let zt=0;zt<G.locationSize;zt++)g(G.location+zt,_t.meshPerAttribute);C.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let zt=0;zt<G.locationSize;zt++)d(G.location+zt);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let zt=0;zt<G.locationSize;zt++)v(G.location+zt,gt/G.locationSize,xt,tt,Ut*Tt,(Ae+gt/G.locationSize*zt)*Tt,Nt)}else{if(X.isInstancedBufferAttribute){for(let _t=0;_t<G.locationSize;_t++)g(G.location+_t,X.meshPerAttribute);C.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let _t=0;_t<G.locationSize;_t++)d(G.location+_t);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let _t=0;_t<G.locationSize;_t++)v(G.location+_t,gt/G.locationSize,xt,tt,gt*Tt,gt/G.locationSize*_t*Tt,Nt)}}else if(P!==void 0){let tt=P[k];if(tt!==void 0)switch(tt.length){case 2:n.vertexAttrib2fv(G.location,tt);break;case 3:n.vertexAttrib3fv(G.location,tt);break;case 4:n.vertexAttrib4fv(G.location,tt);break;default:n.vertexAttrib1fv(G.location,tt)}}}}b()}function w(){A();for(let C in i){let D=i[C];for(let L in D){let B=D[L];for(let H in B){let N=B[H];for(let P in N)h(N[P].object),delete N[P];delete B[H]}}delete i[C]}}function S(C){if(i[C.id]===void 0)return;let D=i[C.id];for(let L in D){let B=D[L];for(let H in B){let N=B[H];for(let P in N)h(N[P].object),delete N[P];delete B[H]}}delete i[C.id]}function x(C){for(let D in i){let L=i[D];for(let B in L){let H=L[B];if(H[C.id]===void 0)continue;let N=H[C.id];for(let P in N)h(N[P].object),delete N[P];delete H[C.id]}}}function M(C){for(let D in i){let L=i[D],B=C.isInstancedMesh===!0?C.id:0,H=L[B];if(H!==void 0){for(let N in H){let P=H[N];for(let k in P)h(P[k].object),delete P[k];delete H[N]}delete L[B],Object.keys(L).length===0&&delete i[D]}}}function A(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:d,disableUnusedAttributes:b}}function a_(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function o_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Ki&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===Ji&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==_i&&x!==pi&&!M&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Gt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:d,maxAttributes:g,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:y,maxSamples:w,samples:S}}function l_(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Gi,o=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||i!==0||s;return s=u,i=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let m=f.clippingPlanes,_=f.clipIntersection,d=f.clipShadows,g=n.get(f);if(!s||m===null||m.length===0||r&&!d)r?h(null):c();else{let b=r?0:i,v=b*4,y=g.clippingState||null;l.value=y,y=h(m,u,v,p);for(let w=0;w!==v;++w)y[w]=e[w];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,p,m){let _=f!==null?f.length:0,d=null;if(_!==0){if(d=l.value,m!==!0||d===null){let g=p+_*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(d===null||d.length<g)&&(d=new Float32Array(g));for(let v=0,y=p;v!==_;++v,y+=4)a.copy(f[v]).applyMatrix4(b,o),a.normal.toArray(d,y),d[y+3]=a.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,d}}var Sp=256,c_=3,h_=20,Vp=256,Wp=16,u_=3,f_=new F,d_=new Ft,Ec=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Sc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=f_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(d_));let d=new xr(i,s,h);return d.position.copy(o),d.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=m,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Sp,vc(t))}_fromTexture(t,e){t.mapping===Nn||t.mapping===jn?this._setSize(t.image.length===0?Sp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=wc(t,!1,!1),i=Math.log2(t)-c_;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=wc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=p_(),this._integrationMaterial=m_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Wp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-u_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Vp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=g_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function p_(){return Sr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vp}u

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
	`)}function m_(){return Sr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wp}},`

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
	`)}function g_(){return Sr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${h_}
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
	`)}function x_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===La||p===Da)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let _=new Wa(m.height);return _.fromEquirectangularTexture(n,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,m=p===La||p===Da,_=p===Nn||p===jn;if(m||_){let d=e.get(u),g=d!==void 0?d.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Ec(n)),d=m?i.fromEquirectangular(u,d):i.fromCubemap(u,d),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),d.texture;if(d!==void 0)return d.texture;{let b=u.image;return m&&b&&b.height>0||_&&b&&l(b)?(i===null&&(i=new Ec(n)),d=m?i.fromEquirectangular(u):i.fromCubemap(u),d.texture.pmremVersion=u.pmremVersion,e.set(u,d),u.addEventListener("dispose",h),d.texture):null}}}return u}function o(u,p){return p===La?u.mapping=Nn:p===Da&&(u.mapping=jn),u}function l(u){let p=0,m=6;for(let _=0;_<m;_++)u[_]!==void 0&&p++;return p===m}function c(u){let p=u.target;p.removeEventListener("dispose",c);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function __(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&on("WebGLRenderer: "+i+" extension not supported."),s}}}function v_(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let d in m.attributes)t.remove(m.attributes[d]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(m){let _=m.attributes;for(let d in _)t.update(_[d],n.ARRAY_BUFFER)}function f(m){let _=m.index,d=m.attributes.position,g=0;if(d===void 0)return;let b=_!==null?_.count:d.count-1,v=d.count>=65535?hr:cr,y=new v(Math.ceil(b/3)*6,1),w=y.array;if(_!==null){let x=_.array;g=_.version;for(let M=0,A=0;M<b;M+=3){let E=x[M+0],C=x[M+1],D=x[M+2];w[A++]=E,w[A++]=C,w[A++]=C,w[A++]=D,w[A++]=D,w[A++]=E}}else{g=d.version;for(let x=0,M=0;x<b;x+=3){let A=x+0,E=x+1,C=x+2;w[M++]=A,w[M++]=E,w[M++]=E,w[M++]=C,w[M++]=C,w[M++]=A}}y.version=g;let S=r.get(m);S&&t.remove(S),r.set(m,y)}function u(m){let _=r.get(m);if(_){let d=m.index;d!==null&&_.version<d.version&&f(m)}else f(m);return r.get(m)}function p(){for(let m in s){let _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function y_(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*a),e.update(u,i,1)}function c(f,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,f*a,p),e.update(u,i,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,p);let _=0;for(let d=0;d<p;d++)_+=u[d];e.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function b_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Ht("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function M_(n,t,e){let i=new WeakMap,s=new Me;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let A=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],v=0;p===!0&&(v=1),m===!0&&(v=2),_===!0&&(v=3);let y=o.attributes.position.count*v,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*w*4*f),x=new aa(S,y,w,f);x.type=pi,x.needsUpdate=!0;let M=v*4;for(let E=0;E<f;E++){let C=d[E],D=g[E],L=b[E],B=y*w*4*E;for(let H=0;H<C.count;H++){let N=H*M;p===!0&&(s.fromBufferAttribute(C,H),S[B+N+0]=s.x,S[B+N+1]=s.y,S[B+N+2]=s.z,S[B+N+3]=0),m===!0&&(s.fromBufferAttribute(D,H),S[B+N+4]=s.x,S[B+N+5]=s.y,S[B+N+6]=s.z,S[B+N+7]=0),_===!0&&(s.fromBufferAttribute(L,H),S[B+N+8]=s.x,S[B+N+9]=s.y,S[B+N+10]=s.z,S[B+N+11]=L.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new st(y,w)},i.set(o,u),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function S_(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var w_={[nu]:"LINEAR_TONE_MAPPING",[su]:"REINHARD_TONE_MAPPING",[ru]:"CINEON_TONE_MAPPING",[au]:"ACES_FILMIC_TONE_MAPPING",[lu]:"AGX_TONE_MAPPING",[cu]:"NEUTRAL_TONE_MAPPING",[ou]:"CUSTOM_TONE_MAPPING"};function E_(n,t,e,i,s,r){let a=new Si(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new he;h.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Bt([0,2,0,0,2,0],2));let f=new xl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ot(h,f),p=new Aa(-1,1,1,-1,0,1),m=null,_=null,d=!1,g,b=null,v=[],y=!1,w=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),l!==null&&l.setSize(S,x);for(let M=0;M<v.length;M++){let A=v[M];A.setSize&&A.setSize(S,x)}},this.setEffects=function(S){v=S,y=v.length>0&&v[0].isRenderPass===!0;let x=a.width,M=a.height;v.length>0&&o===null&&(o=new Si(x,M,{type:Ji,depthBuffer:!1,stencilBuffer:!1}),l=new Si(x,M,{type:Ji,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&v.some(E=>E.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&c===null&&(c=new Ln(x,M),r===!0&&(c.format=mn,c.type=ws)),a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let E=0;E<v.length;E++){let C=v[E];C.setSize&&C.setSize(x,M),A&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(S,x){if(d||S.toneMapping===pn&&v.length===0)return!1;if(b=x,x!==null){let M=x.width,A=x.height;(a.width!==M||a.height!==A)&&this.setSize(M,A)}return y===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=pn,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=g,d=!0;let x=performance.now(),M=(x-w)/1e3;w=x;let A=a,E=o;for(let C=0;C<v.length;C++){let D=v[C];D.enabled!==!1&&(D.render(S,E,A,M),D.needsSwap!==!1&&(A=E,E=E===o?l:o))}if(m!==S.outputColorSpace||_!==S.toneMapping){m=S.outputColorSpace,_=S.toneMapping,f.defines={},ae.getTransfer(m)===me&&(f.defines.SRGB_TRANSFER="");let C=w_[_];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=A.texture,S.setRenderTarget(b),S.render(u,p),b=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var qp=new fi,Xp=new Ln(1,1),$p=new fa(1),Yp=new aa,Zp=new rl,Jp=new ua,wp=[],Ep=[],Tp=new Float32Array(16),Ap=new Float32Array(9),Rp=new Float32Array(4);function wr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=wp[s];if(r===void 0&&(r=new Float32Array(s),wp[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function $e(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ye(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Tc(n,t){let e=Ep[t];e===void 0&&(e=new Int32Array(t),Ep[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function T_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function A_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2fv(this.addr,t),Ye(e,t)}}function R_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;n.uniform3fv(this.addr,t),Ye(e,t)}}function C_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4fv(this.addr,t),Ye(e,t)}}function I_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if($e(e,i))return;Rp.set(i),n.uniformMatrix2fv(this.addr,!1,Rp),Ye(e,i)}}function P_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if($e(e,i))return;Ap.set(i),n.uniformMatrix3fv(this.addr,!1,Ap),Ye(e,i)}}function L_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if($e(e,i))return;Tp.set(i),n.uniformMatrix4fv(this.addr,!1,Tp),Ye(e,i)}}function D_(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function N_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2iv(this.addr,t),Ye(e,t)}}function U_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;n.uniform3iv(this.addr,t),Ye(e,t)}}function F_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4iv(this.addr,t),Ye(e,t)}}function O_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function B_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2uiv(this.addr,t),Ye(e,t)}}function z_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;n.uniform3uiv(this.addr,t),Ye(e,t)}}function k_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4uiv(this.addr,t),Ye(e,t)}}function Ac(n){return n.version===0&&(n.compareFunction=yu,n.needsUpdate=!0),n}function H_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ac(Xp):r=qp,e.setTexture2D(t||r,s)}function G_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Zp,s)}function V_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ac($p):r=Jp,e.setTextureCube(t||r,s)}function W_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Yp,s)}function q_(n){switch(n){case 5126:return T_;case 35664:return A_;case 35665:return R_;case 35666:return C_;case 35674:return I_;case 35675:return P_;case 35676:return L_;case 5124:case 35670:return D_;case 35667:case 35671:return N_;case 35668:case 35672:return U_;case 35669:case 35673:return F_;case 5125:return O_;case 36294:return B_;case 36295:return z_;case 36296:return k_;case 35678:case 36198:case 36298:case 36306:case 35682:return H_;case 35679:case 36299:case 36307:return G_;case 35680:case 36300:case 36308:case 36293:return V_;case 36289:case 36303:case 36311:case 36292:return W_}}function X_(n,t){n.uniform1fv(this.addr,t)}function $_(n,t){let e=wr(t,this.size,2);n.uniform2fv(this.addr,e)}function Y_(n,t){let e=wr(t,this.size,3);n.uniform3fv(this.addr,e)}function Z_(n,t){let e=wr(t,this.size,4);n.uniform4fv(this.addr,e)}function J_(n,t){let e=wr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function K_(n,t){let e=wr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function j_(n,t){let e=wr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Q_(n,t){n.uniform1iv(this.addr,t)}function tv(n,t){n.uniform2iv(this.addr,t)}function ev(n,t){n.uniform3iv(this.addr,t)}function iv(n,t){n.uniform4iv(this.addr,t)}function nv(n,t){n.uniform1uiv(this.addr,t)}function sv(n,t){n.uniform2uiv(this.addr,t)}function rv(n,t){n.uniform3uiv(this.addr,t)}function av(n,t){n.uniform4uiv(this.addr,t)}function ov(n,t,e){let i=this.cache,s=t.length,r=Tc(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Ac(Xp):a=qp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function lv(n,t,e){let i=this.cache,s=t.length,r=Tc(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Zp,r[a])}function cv(n,t,e){let i=this.cache,s=t.length,r=Tc(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Ac($p):a=Jp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function hv(n,t,e){let i=this.cache,s=t.length,r=Tc(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Yp,r[a])}function uv(n){switch(n){case 5126:return X_;case 35664:return $_;case 35665:return Y_;case 35666:return Z_;case 35674:return J_;case 35675:return K_;case 35676:return j_;case 5124:case 35670:return Q_;case 35667:case 35671:return tv;case 35668:case 35672:return ev;case 35669:case 35673:return iv;case 5125:return nv;case 36294:return sv;case 36295:return rv;case 36296:return av;case 35678:case 36198:case 36298:case 36306:case 35682:return ov;case 35679:case 36299:case 36307:return lv;case 35680:case 36300:case 36308:case 36293:return cv;case 36289:case 36303:case 36311:case 36292:return hv}}var Fu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=q_(e.type)}},Ou=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=uv(e.type)}},Bu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Du=/(\w+)(\])?(\[|\.)?/g;function Cp(n,t){n.seq.push(t),n.map[t.id]=t}function fv(n,t,e){let i=n.name,s=i.length;for(Du.lastIndex=0;;){let r=Du.exec(i),a=Du.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Cp(e,c===void 0?new Fu(o,n,t):new Ou(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new Bu(o),Cp(e,f)),e=f}}}var br=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);fv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Ip(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var dv=37297,pv=0;function mv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Pp=new Xt;function gv(n){ae._getMatrix(Pp,ae.workingColorSpace,n);let t=`mat3( ${Pp.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(n)){case na:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return Gt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Lp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+mv(n.getShaderSource(t),o)}else return r}function xv(n,t){let e=gv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _v={[nu]:"Linear",[su]:"Reinhard",[ru]:"Cineon",[au]:"ACESFilmic",[lu]:"AgX",[cu]:"Neutral",[ou]:"Custom"};function vv(n,t){let e=_v[t];return e===void 0?(Gt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Mc=new F;function yv(){ae.getLuminanceCoefficients(Mc);let n=Mc.x.toFixed(4),t=Mc.y.toFixed(4),e=Mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Va).join(`
`)}function Mv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Sv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Va(n){return n!==""}function Dp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Np(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var wv=/^[ \t]*#include +<([\w\d./]+)>/gm;function zu(n){return n.replace(wv,Ev)}function Ev(n,t){let e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return zu(e)}var Tv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Up(n){return n.replace(Tv,Av)}function Av(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var Rv={[Ia]:"SHADOWMAP_TYPE_PCF",[_r]:"SHADOWMAP_TYPE_VSM"};function Cv(n){return Rv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Iv={[jn]:"ENVMAP_MODE_REFRACTION"};function Pv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Iv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Lv={[Nl]:"ENVMAP_BLENDING_MULTIPLY",[Yd]:"ENVMAP_BLENDING_MIX",[Zd]:"ENVMAP_BLENDING_ADD"};function Dv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Lv[n.combine]||"ENVMAP_BLENDING_NONE"}function Nv(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Cv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Pv(e),f=Dv(e),u=bv(e),p=Mv(r),m=s.createProgram(),_,d,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Va).join(`
`),_.length>0&&(_+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Va).join(`
`),d.length>0&&(d+=`
`)):(_=[Fp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Va).join(`
`),d=[Fp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pn?"#define TONE_MAPPING":"",e.toneMapping!==pn?Jt.tonemapping_pars_fragment:"",e.toneMapping!==pn?vv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,xv("linearToOutputTexel",e.outputColorSpace),yv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Va).join(`
`)),a=zu(a),a=Dp(a,e),a=Np(a,e),o=zu(o),o=Dp(o,e),o=Np(o,e),a=Up(a),o=Up(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,d=["#define varying in",e.glslVersion===Mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let b=g+_+a,v=g+d+o,y=Ip(s,s.VERTEX_SHADER,b),w=Ip(s,s.FRAGMENT_SHADER,v);s.attachShader(m,y),s.attachShader(m,w),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(E){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(m)||"",D=s.getShaderInfoLog(y)||"",L=s.getShaderInfoLog(w)||"",B=C.trim(),H=D.trim(),N=L.trim(),P=!0,k=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(P=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,y,w);else{let G=Lp(s,y,"vertex"),X=Lp(s,w,"fragment");Ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+B+`
`+G+`
`+X)}else B!==""?Gt("WebGLProgram: Program Info Log:",B):(H===""||N==="")&&(k=!1);k&&(E.diagnostics={runnable:P,programLog:B,vertexShader:{log:H,prefix:_},fragmentShader:{log:N,prefix:d}})}s.deleteShader(y),s.deleteShader(w),x=new br(s,m),M=Sv(s,m)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(m,dv)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=pv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=w,this}var Uv=0,ku=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Hu(t),e.set(t,i)),i}},Hu=class{constructor(t){this.id=Uv++,this.code=t,this.usedTimes=0}};function Fv(n){return n===Qn||n===Ba||n===za}function Ov(n,t,e,i,s,r){let a=new oa,o=new ku,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,M,A,E,C,D){let L=E.fog,B=C.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,N=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,P=t.get(x.envMap||H,N),k=u[x.type],G=i.precision;x.precision!==null&&(G=i.getMaxPrecision(x.precision),G!==x.precision&&Gt("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let X=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,tt=X!==void 0?X.length:0,gt=0;B.morphAttributes.position!==void 0&&(gt=1),B.morphAttributes.normal!==void 0&&(gt=2),B.morphAttributes.color!==void 0&&(gt=3);let wt,Y,xt,Tt;if(k){let yt=xn[k];wt=yt.vertexShader,Y=yt.fragmentShader}else{wt=x.vertexShader,Y=x.fragmentShader;let yt=o.getVertexShaderStage(x),Zt=o.getFragmentShaderStage(x);o.update(x,yt,Zt),xt=yt.id,Tt=Zt.id}let Nt=n.getRenderTarget(),_t=n.state.buffers.depth.getReversed(),Ut=C.isInstancedMesh===!0,Ae=C.isBatchedMesh===!0,zt=!!x.map,Kt=!!x.matcap,le=!!P,Q=le&&P.isPMREMTexture===!0,ct=!!x.aoMap,at=!!x.lightMap,Et=!!x.bumpMap&&x.wireframe===!1,pt=!!x.normalMap,$t=!!x.displacementMap,Lt=!!x.emissiveMap,te=!!x.metalnessMap,se=!!x.roughnessMap,de=x.anisotropy>0,z=x.clearcoat>0,ke=x.diffuseRoughness>0,ee=x.dispersion>0,xe=x.retroreflectivity>0,ot=x.iridescence>0,Fe=x.sheen>0,kt=x.transmission>0,qt=de&&!!x.anisotropyMap,I=z&&!!x.clearcoatMap,T=z&&!!x.clearcoatNormalMap,V=z&&!!x.clearcoatRoughnessMap,et=ke&&!!x.diffuseRoughnessMap,j=ot&&!!x.iridescenceMap,lt=ot&&!!x.iridescenceThicknessMap,ut=Fe&&!!x.sheenColorMap,J=Fe&&!!x.sheenRoughnessMap,K=!!x.specularMap,ht=!!x.specularColorMap,At=!!x.specularIntensityMap,U=kt&&!!x.transmissionMap,Z=kt&&!!x.thicknessMap,it=!!x.gradientMap,rt=!!x.alphaMap,mt=x.alphaTest>0,vt=!!x.alphaHash,Vt=!!x.extensions,nt=pn;x.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(nt=n.toneMapping);let Yt=Q?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,Pt={shaderID:k,shaderType:x.type,shaderName:x.name,vertexShader:wt,fragmentShader:Y,defines:x.defines,customVertexShaderID:xt,customFragmentShaderID:Tt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:Ae,batchingColor:Ae&&C._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&C.instanceColor!==null,instancingMorph:Ut&&C.morphTexture!==null,outputColorSpace:Nt===null?n.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:zt,matcap:Kt,envMap:le,envMapMode:le&&P.mapping,envMapPMREM:Q,envMapMaxLod:Q?Yt.length-1:null,envMapSize:Q?Yt[0].width:null,aoMap:ct,lightMap:at,bumpMap:Et,normalMap:pt,displacementMap:$t,emissiveMap:Lt,normalMapObjectSpace:pt&&x.normalMapType===jd,normalMapTangentSpace:pt&&x.normalMapType===ka,packedNormalMap:pt&&x.normalMapType===ka&&Fv(x.normalMap.format),metalnessMap:te,roughnessMap:se,anisotropy:de,anisotropyMap:qt,clearcoat:z,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:V,diffuseRoughness:ke,diffuseRoughnessMap:et,dispersion:ee,retroreflection:xe,iridescence:ot,iridescenceMap:j,iridescenceThicknessMap:lt,sheen:Fe,sheenColorMap:ut,sheenRoughnessMap:J,specularMap:K,specularColorMap:ht,specularIntensityMap:At,transmission:kt,transmissionMap:U,thicknessMap:Z,gradientMap:it,opaque:x.transparent===!1&&x.blending===vr&&x.alphaToCoverage===!1,alphaMap:rt,alphaTest:mt,alphaHash:vt,combine:x.combine,mapUv:zt&&p(x.map.channel),aoMapUv:ct&&p(x.aoMap.channel),lightMapUv:at&&p(x.lightMap.channel),bumpMapUv:Et&&p(x.bumpMap.channel),normalMapUv:pt&&p(x.normalMap.channel),displacementMapUv:$t&&p(x.displacementMap.channel),emissiveMapUv:Lt&&p(x.emissiveMap.channel),metalnessMapUv:te&&p(x.metalnessMap.channel),roughnessMapUv:se&&p(x.roughnessMap.channel),anisotropyMapUv:qt&&p(x.anisotropyMap.channel),clearcoatMapUv:I&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(x.sheenRoughnessMap.channel),specularMapUv:K&&p(x.specularMap.channel),specularColorMapUv:ht&&p(x.specularColorMap.channel),specularIntensityMapUv:At&&p(x.specularIntensityMap.channel),transmissionMapUv:U&&p(x.transmissionMap.channel),thicknessMapUv:Z&&p(x.thicknessMap.channel),alphaMapUv:rt&&p(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(pt||de),vertexNormals:!!B.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!B.attributes.uv&&(zt||rt),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||B.attributes.normal===void 0&&pt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:_t,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:gt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(yt=>yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:nt,decodeVideoTexture:zt&&x.map.isVideoTexture===!0&&ae.getTransfer(x.map.colorSpace)===me,decodeVideoTextureEmissive:Lt&&x.emissiveMap.isVideoTexture===!0&&ae.getTransfer(x.emissiveMap.colorSpace)===me,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ze,flipSided:x.side===ti,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Vt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&x.extensions.multiDraw===!0||Ae)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Pt.vertexUv1s=l.has(1),Pt.vertexUv2s=l.has(2),Pt.vertexUv3s=l.has(3),l.clear(),Pt}function _(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let A in x.defines)M.push(A),M.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(d(M,x),g(M,x)),M.push(x.customProgramCacheKey),M.join()}function d(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function g(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function b(x){let M=u[x.type],A;if(M){let E=xn[M];A=xp.clone(E.uniforms)}else A=x.uniforms;return A}function v(x,M){let A=h.get(M);return A!==void 0?++A.usedTimes:(A=new Nv(n,M,x,s),c.push(A),h.set(M,A)),A}function y(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:b,acquireProgram:v,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:S}}function Bv(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function zv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Op(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Bp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,m,_,d,g){let b=n[t];return b===void 0?(b={id:u.id,object:u,geometry:p,material:m,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:d,group:g},n[t]=b):(b.id=u.id,b.object=u,b.geometry=p,b.material=m,b.materialVariant=a(u),b.groupOrder=_,b.renderOrder=u.renderOrder,b.z=d,b.group=g),t++,b}function l(u,p,m,_,d,g,b){b.reversedDepth===!0&&(d=-d);let v=o(u,p,m,_,d,g);m.transmission>0?i.push(v):m.transparent===!0?s.push(v):e.push(v)}function c(u,p,m,_,d,g){let b=o(u,p,m,_,d,g);m.transmission>0?i.unshift(b):m.transparent===!0?s.unshift(b):e.unshift(b)}function h(u,p){e.length>1&&e.sort(u||zv),i.length>1&&i.sort(p||Op),s.length>1&&s.sort(p||Op)}function f(){for(let u=t,p=n.length;u<p;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function kv(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Bp,n.set(i,[a])):s>=r.length?(a=new Bp,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Hv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Ft};break;case"SpotLight":e={position:new F,direction:new F,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function Gv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Vv=0;function Wv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function qv(n){let t=new Hv,e=Gv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new oe,a=new oe;function o(c){let h=0,f=0,u=0,p=0,m=0,_=0,d=0,g=0,b=0,v=0,y=0,w=0,S=0,x=0,M=0,A=0;c.sort(Wv);for(let C=0,D=c.length;C<D;C++){let L=c[C],B=L.color,H=L.intensity,N=L.distance,P=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Qn?P=L.shadow.map.texture:P=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=B.r*H,f+=B.g*H,u+=B.b*H;else if(L.isSunLight){let k=t.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let G=L.shadow,X=e.get(L);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[m]=X,i.sunShadowMap[m]=P;let tt=G.getViewportCount();for(let gt=0;gt<tt;gt++)i.sunShadowMatrix[_+gt]=G.getMatrix(gt),i.sunShadowCascade[_+gt]=G._cascadeData[gt];_+=tt,m++}i.sun[p]=k,p++}else if(L.isDirectionalLight){let k=t.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let G=L.shadow,X=e.get(L);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,i.directionalShadow[d]=X,i.directionalShadowMap[d]=P,i.directionalShadowMatrix[d]=L.shadow.matrix,w++}i.directional[d]=k,d++}else if(L.isSpotLight){let k=t.get(L);k.position.setFromMatrixPosition(L.matrixWorld),k.color.copy(B).multiplyScalar(H),k.distance=N,k.coneCos=Math.cos(L.angle),k.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),k.decay=L.decay,i.spot[b]=k;let G=L.shadow;if(L.map&&(i.spotLightMap[M]=L.map,M++,G.updateMatrices(L),L.castShadow&&A++),i.spotLightMatrix[b]=G.matrix,L.castShadow){let X=e.get(L);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,i.spotShadow[b]=X,i.spotShadowMap[b]=P,x++}b++}else if(L.isRectAreaLight){let k=t.get(L);k.color.copy(B).multiplyScalar(H),k.halfWidth.set(L.width*.5,0,0),k.halfHeight.set(0,L.height*.5,0),i.rectArea[v]=k,v++}else if(L.isPointLight){let k=t.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),k.distance=L.distance,k.decay=L.decay,L.castShadow){let G=L.shadow,X=e.get(L);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,X.shadowCameraNear=G.camera.near,X.shadowCameraFar=G.camera.far,i.pointShadow[g]=X,i.pointShadowMap[g]=P,i.pointShadowMatrix[g]=L.shadow.matrix,S++}i.point[g]=k,g++}else if(L.isHemisphereLight){let k=t.get(L);k.skyColor.copy(L.color).multiplyScalar(H),k.groundColor.copy(L.groundColor).multiplyScalar(H),i.hemi[y]=k,y++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let E=i.hash;(E.sunLength!==p||E.directionalLength!==d||E.pointLength!==g||E.spotLength!==b||E.rectAreaLength!==v||E.hemiLength!==y||E.numSunShadows!==m||E.numDirectionalShadows!==w||E.numPointShadows!==S||E.numSpotShadows!==x||E.numSpotMaps!==M)&&(i.sun.length=p,i.directional.length=d,i.spot.length=b,i.rectArea.length=v,i.point.length=g,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+M-A,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=A,E.sunLength=p,E.directionalLength=d,E.pointLength=g,E.spotLength=b,E.rectAreaLength=v,E.hemiLength=y,E.numSunShadows=m,E.numDirectionalShadows=w,E.numPointShadows=S,E.numSpotShadows=x,E.numSpotMaps=M,i.version=Vv++)}function l(c,h){let f=0,u=0,p=0,m=0,_=0,d=0,g=h.matrixWorldInverse;for(let b=0,v=c.length;b<v;b++){let y=c[b];if(y.isSunLight){let w=i.sun[f];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),f++}else if(y.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),u++}else if(y.isSpotLight){let w=i.spot[m];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),m++}else if(y.isRectAreaLight){let w=i.rectArea[_];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let w=i.point[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),p++}else if(y.isHemisphereLight){let w=i.hemi[d];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),d++}}}return{setup:o,setupView:l,state:i}}function zp(n){let t=new qv(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){i.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Xv(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new zp(n),t.set(s,[o])):r>=a.length?(o=new zp(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var $v=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yv=`uniform sampler2D shadow_pass;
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
}`,Zv=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Jv=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],kp=new oe,Ga=new F,Nu=new F;function Kv(n,t,e){let i=new Xn,s=new st,r=new st,a=new Me,o=new _l,l=new vl,c={},h=e.maxTextureSize,f={[Kn]:ti,[ti]:Kn,[ze]:ze},u=new xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:$v,fragmentShader:Yv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new he;m.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ot(m,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ia;let g=this.type;this.render=function(S,x,M){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||S.length===0)return;this.type===Dl&&(Gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ia);let A=n.getRenderTarget(),E=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),D=n.state;D.setBlending(bs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let L=g!==this.type;L&&x.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(H=>H.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,H=S.length;B<H;B++){let N=S[B],P=N.shadow;if(P===void 0){Gt("WebGLShadowMap:",N,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let k=P.getFrameExtents();s.multiply(k),r.copy(P.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,P.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,P.mapSize.y=r.y));let G=n.state.buffers.depth.getReversed();if(P.camera._reversedDepth=G,P.map===null||L===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===_r){if(N.isPointLight){Gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new Si(s.x,s.y,{format:Qn,type:Ji,minFilter:ui,magFilter:ui,generateMipmaps:!1}),P.map.texture.name=N.name+".shadowMap",P.map.depthTexture=new Ln(s.x,s.y,pi),P.map.depthTexture.name=N.name+".shadowMapDepth",P.map.depthTexture.format=ln,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Ne,P.map.depthTexture.magFilter=Ne}else N.isPointLight?(P.map=new Wa(s.x),P.map.depthTexture=new fa(s.x,Zi)):(P.map=new Si(s.x,s.y),P.map.depthTexture=new Ln(s.x,s.y,Zi)),P.map.depthTexture.name=N.name+".shadowMap",P.map.depthTexture.format=ln,this.type===Ia?(P.map.depthTexture.compareFunction=G?vu:_u,P.map.depthTexture.minFilter=ui,P.map.depthTexture.magFilter=ui):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Ne,P.map.depthTexture.magFilter=Ne);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);let X=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();N.isPointLight!==!0&&P.updateMatrices(N,M);let tt=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:M.layers;for(let gt=0;gt<X;gt++){let wt=P.getCamera(gt);if(N.isPointLight){let Y=P.camera,xt=P.matrix,Tt=N.distance||Y.far;Tt!==Y.far&&(Y.far=Tt,Y.updateProjectionMatrix()),Ga.setFromMatrixPosition(N.matrixWorld),Y.position.copy(Ga),Nu.copy(Y.position),Nu.add(Zv[gt]),Y.up.copy(Jv[gt]),Y.lookAt(Nu),Y.updateMatrixWorld(),xt.makeTranslation(-Ga.x,-Ga.y,-Ga.z),kp.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),P._frustum.setFromProjectionMatrix(kp,Y.coordinateSystem,Y.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)n.setRenderTarget(P.map,gt),n.clear();else{gt===0&&(n.setRenderTarget(P.map),n.clear());let Y=P.getViewport(gt);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),D.viewport(a)}i=P.getFrustum(gt),y(x,M,wt,N,tt,this.type)}P.isPointLightShadow!==!0&&this.type===_r&&b(P,M),P.needsUpdate=!1}g=this.type,d.needsUpdate=!1,n.setRenderTarget(A,E,C)};function b(S,x){let M=t.update(_);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new Si(s.x,s.y,{format:Qn,type:Ji}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(x,null,M,u,_,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(x,null,M,p,_,null)}function v(S,x,M,A){let E=null,C=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)E=C;else if(E=M.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=E.uuid,L=x.uuid,B=c[D];B===void 0&&(B={},c[D]=B);let H=B[L];H===void 0&&(H=E.clone(),B[L]=H,x.addEventListener("dispose",w)),E=H}if(E.visible=x.visible,E.wireframe=x.wireframe,A===_r?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:f[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,M.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let D=n.properties.get(E);D.light=M}return E}function y(S,x,M,A,E,C){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===_r)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let B=t.update(S),H=S.material;if(Array.isArray(H)){let N=B.groups;for(let P=0,k=N.length;P<k;P++){let G=N[P],X=H[G.materialIndex];if(X&&X.visible){let tt=v(S,X,A,C);S.onBeforeShadow(n,S,x,M,B,tt,G),n.renderBufferDirect(M,null,B,tt,S,G),S.onAfterShadow(n,S,x,M,B,tt,G)}}}else if(H.visible){let N=v(S,H,A,C);S.onBeforeShadow(n,S,x,M,B,N,null),n.renderBufferDirect(M,null,B,N,S,null),S.onAfterShadow(n,S,x,M,B,N,null)}}let L=S.children;for(let B=0,H=L.length;B<H;B++)y(L[B],x,M,A,E,C)}function w(S){S.target.removeEventListener("dispose",w);for(let M in c){let A=c[M],E=S.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}function jv(n,t){function e(){let U=!1,Z=new Me,it=null,rt=new Me(0,0,0,0);return{setMask:function(mt){it!==mt&&!U&&(n.colorMask(mt,mt,mt,mt),it=mt)},setLocked:function(mt){U=mt},setClear:function(mt,vt,Vt,nt,Yt){Yt===!0&&(mt*=nt,vt*=nt,Vt*=nt),Z.set(mt,vt,Vt,nt),rt.equals(Z)===!1&&(n.clearColor(mt,vt,Vt,nt),rt.copy(Z))},reset:function(){U=!1,it=null,rt.set(-1,0,0,0)}}}function i(){let U=!1,Z=!1,it=null,rt=null,mt=null;return{setReversed:function(vt){if(Z!==vt){let Vt=t.get("EXT_clip_control");vt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),Z=vt;let nt=mt;mt=null,this.setClear(nt)}},getReversed:function(){return Z},setTest:function(vt){vt?_t(n.DEPTH_TEST):Ut(n.DEPTH_TEST)},setMask:function(vt){it!==vt&&!U&&(n.depthMask(vt),it=vt)},setFunc:function(vt){if(Z&&(vt=lp[vt]),rt!==vt){switch(vt){case $o:n.depthFunc(n.NEVER);break;case Yo:n.depthFunc(n.ALWAYS);break;case Zo:n.depthFunc(n.LESS);break;case nr:n.depthFunc(n.LEQUAL);break;case Jo:n.depthFunc(n.EQUAL);break;case Ko:n.depthFunc(n.GEQUAL);break;case jo:n.depthFunc(n.GREATER);break;case Qo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}rt=vt}},setLocked:function(vt){U=vt},setClear:function(vt){mt!==vt&&(mt=vt,Z&&(vt=1-vt),n.clearDepth(vt))},reset:function(){U=!1,it=null,rt=null,mt=null,Z=!1}}}function s(){let U=!1,Z=null,it=null,rt=null,mt=null,vt=null,Vt=null,nt=null,Yt=null;return{setTest:function(Pt){U||(Pt?_t(n.STENCIL_TEST):Ut(n.STENCIL_TEST))},setMask:function(Pt){Z!==Pt&&!U&&(n.stencilMask(Pt),Z=Pt)},setFunc:function(Pt,yt,Zt){(it!==Pt||rt!==yt||mt!==Zt)&&(n.stencilFunc(Pt,yt,Zt),it=Pt,rt=yt,mt=Zt)},setOp:function(Pt,yt,Zt){(vt!==Pt||Vt!==yt||nt!==Zt)&&(n.stencilOp(Pt,yt,Zt),vt=Pt,Vt=yt,nt=Zt)},setLocked:function(Pt){U=Pt},setClear:function(Pt){Yt!==Pt&&(n.clearStencil(Pt),Yt=Pt)},reset:function(){U=!1,Z=null,it=null,rt=null,mt=null,vt=null,Vt=null,nt=null,Yt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,m=[],_=null,d=!1,g=null,b=null,v=null,y=null,w=null,S=null,x=null,M=new Ft(0,0,0),A=0,E=!1,C=null,D=null,L=null,B=null,H=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,k=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(G)[1]),P=k>=1):G.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),P=k>=2);let X=null,tt={},gt=n.getParameter(n.SCISSOR_BOX),wt=n.getParameter(n.VIEWPORT),Y=new Me().fromArray(gt),xt=new Me().fromArray(wt);function Tt(U,Z,it,rt){let mt=new Uint8Array(4),vt=n.createTexture();n.bindTexture(U,vt),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Vt=0;Vt<it;Vt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(Z,0,n.RGBA,1,1,rt,0,n.RGBA,n.UNSIGNED_BYTE,mt):n.texImage2D(Z+Vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,mt);return vt}let Nt={};Nt[n.TEXTURE_2D]=Tt(n.TEXTURE_2D,n.TEXTURE_2D,1),Nt[n.TEXTURE_CUBE_MAP]=Tt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[n.TEXTURE_2D_ARRAY]=Tt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Nt[n.TEXTURE_3D]=Tt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(n.DEPTH_TEST),a.setFunc(nr),pt(!1),$t(jh),_t(n.CULL_FACE),at(bs);function _t(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function Ut(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Ae(U,Z){return U===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===Z&&u[n.READ_FRAMEBUFFER]===Z?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Z),u[n.DRAW_FRAMEBUFFER]=Z,u[n.READ_FRAMEBUFFER]=Z,!0):u[U]===Z?!1:(n.bindFramebuffer(U,Z),u[U]=Z,!0)}function zt(U){return U===n.FRAMEBUFFER&&(U=n.DRAW_FRAMEBUFFER),u[U]||null}function Kt(U,Z){let it=m,rt=!1;if(U){it=p.get(Z),it===void 0&&(it=[],p.set(Z,it));let mt=U.textures;if(it.length!==mt.length||it[0]!==n.COLOR_ATTACHMENT0){for(let vt=0,Vt=mt.length;vt<Vt;vt++)it[vt]=n.COLOR_ATTACHMENT0+vt;it.length=mt.length,rt=!0}}else it[0]!==n.BACK&&(it[0]=n.BACK,rt=!0);rt&&n.drawBuffers(it)}function le(U){return _!==U?(n.useProgram(U),_=U,!0):!1}let Q={[Ms]:n.FUNC_ADD,[Pd]:n.FUNC_SUBTRACT,[Ld]:n.FUNC_REVERSE_SUBTRACT};Q[Dd]=n.MIN,Q[Nd]=n.MAX;let ct={[Ud]:n.ZERO,[Fd]:n.ONE,[Od]:n.SRC_COLOR,[eu]:n.SRC_ALPHA,[Vd]:n.SRC_ALPHA_SATURATE,[Hd]:n.DST_COLOR,[zd]:n.DST_ALPHA,[Bd]:n.ONE_MINUS_SRC_COLOR,[iu]:n.ONE_MINUS_SRC_ALPHA,[Gd]:n.ONE_MINUS_DST_COLOR,[kd]:n.ONE_MINUS_DST_ALPHA,[Wd]:n.CONSTANT_COLOR,[qd]:n.ONE_MINUS_CONSTANT_COLOR,[Xd]:n.CONSTANT_ALPHA,[$d]:n.ONE_MINUS_CONSTANT_ALPHA};function at(U,Z,it,rt,mt,vt,Vt,nt,Yt,Pt){if(U===bs){d===!0&&(Ut(n.BLEND),d=!1);return}if(d===!1&&(_t(n.BLEND),d=!0),U!==Id){if(U!==g||Pt!==E){if((b!==Ms||w!==Ms)&&(n.blendEquation(n.FUNC_ADD),b=Ms,w=Ms),Pt)switch(U){case vr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pa:n.blendFunc(n.ONE,n.ONE);break;case Qh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case tu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ht("WebGLState: Invalid blending: ",U);break}else switch(U){case vr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Qh:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tu:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",U);break}v=null,y=null,S=null,x=null,M.set(0,0,0),A=0,g=U,E=Pt}return}mt=mt||Z,vt=vt||it,Vt=Vt||rt,(Z!==b||mt!==w)&&(n.blendEquationSeparate(Q[Z],Q[mt]),b=Z,w=mt),(it!==v||rt!==y||vt!==S||Vt!==x)&&(n.blendFuncSeparate(ct[it],ct[rt],ct[vt],ct[Vt]),v=it,y=rt,S=vt,x=Vt),(nt.equals(M)===!1||Yt!==A)&&(n.blendColor(nt.r,nt.g,nt.b,Yt),M.copy(nt),A=Yt),g=U,E=!1}function Et(U,Z){U.side===ze?Ut(n.CULL_FACE):_t(n.CULL_FACE);let it=U.side===ti;Z&&(it=!it),pt(it),U.blending===vr&&U.transparent===!1?at(bs):at(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let rt=U.stencilWrite;o.setTest(rt),rt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),te(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?_t(n.SAMPLE_ALPHA_TO_COVERAGE):Ut(n.SAMPLE_ALPHA_TO_COVERAGE)}function pt(U){C!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),C=U)}function $t(U){U!==Rd?(_t(n.CULL_FACE),U!==D&&(U===jh?n.cullFace(n.BACK):U===Cd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ut(n.CULL_FACE),D=U}function Lt(U){U!==L&&(P&&n.lineWidth(U),L=U)}function te(U,Z,it){U?(_t(n.POLYGON_OFFSET_FILL),(B!==Z||H!==it)&&(B=Z,H=it,a.getReversed()&&(Z=-Z,it=-it),n.polygonOffset(Z,it))):Ut(n.POLYGON_OFFSET_FILL)}function se(U){U?_t(n.SCISSOR_TEST):Ut(n.SCISSOR_TEST)}function de(U){U===void 0&&(U=n.TEXTURE0+N-1),X!==U&&(n.activeTexture(U),X=U)}function z(U,Z,it){it===void 0&&(X===null?it=n.TEXTURE0+N-1:it=X);let rt=tt[it];rt===void 0&&(rt={type:void 0,texture:void 0},tt[it]=rt),(rt.type!==U||rt.texture!==Z)&&(X!==it&&(n.activeTexture(it),X=it),n.bindTexture(U,Z||Nt[U]),rt.type=U,rt.texture=Z)}function ke(){let U=tt[X];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ee(){try{n.compressedTexImage2D(...arguments)}catch(U){Ht("WebGLState:",U)}}function xe(){try{n.compressedTexImage3D(...arguments)}catch(U){Ht("WebGLState:",U)}}function ot(){try{n.texSubImage2D(...arguments)}catch(U){Ht("WebGLState:",U)}}function Fe(){try{n.texSubImage3D(...arguments)}catch(U){Ht("WebGLState:",U)}}function kt(){try{n.compressedTexSubImage2D(...arguments)}catch(U){Ht("WebGLState:",U)}}function qt(){try{n.compressedTexSubImage3D(...arguments)}catch(U){Ht("WebGLState:",U)}}function I(){try{n.texStorage2D(...arguments)}catch(U){Ht("WebGLState:",U)}}function T(){try{n.texStorage3D(...arguments)}catch(U){Ht("WebGLState:",U)}}function V(){try{n.texImage2D(...arguments)}catch(U){Ht("WebGLState:",U)}}function et(){try{n.texImage3D(...arguments)}catch(U){Ht("WebGLState:",U)}}function j(U){return f[U]!==void 0?f[U]:n.getParameter(U)}function lt(U,Z){f[U]!==Z&&(n.pixelStorei(U,Z),f[U]=Z)}function ut(U){Y.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Y.copy(U))}function J(U){xt.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),xt.copy(U))}function K(U,Z){let it=c.get(Z);it===void 0&&(it=new WeakMap,c.set(Z,it));let rt=it.get(U);rt===void 0&&(rt=n.getUniformBlockIndex(Z,U.name),n.uniformBlockBinding(Z,rt,rt),it.set(U,rt))}function ht(U,Z,it){let mt=c.get(Z).get(U);l[mt]!==it&&(n.bindBufferBase(n.UNIFORM_BUFFER,mt,it),l[mt]=it)}function At(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},X=null,tt={},u={},l={},p=new WeakMap,m=[],_=null,d=!1,g=null,b=null,v=null,y=null,w=null,S=null,x=null,M=new Ft(0,0,0),A=0,E=!1,C=null,D=null,L=null,B=null,H=null,Y.set(0,0,n.canvas.width,n.canvas.height),xt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_t,disable:Ut,bindFramebuffer:Ae,getBoundFramebuffer:zt,drawBuffers:Kt,useProgram:le,setBlending:at,setMaterial:Et,setFlipSided:pt,setCullFace:$t,setLineWidth:Lt,setPolygonOffset:te,setScissorTest:se,activeTexture:de,bindTexture:z,unbindTexture:ke,compressedTexImage2D:ee,compressedTexImage3D:xe,texImage2D:V,texImage3D:et,pixelStorei:lt,getParameter:j,updateUBOMapping:K,uniformBlockBinding:ht,texStorage2D:I,texStorage3D:T,texSubImage2D:ot,texSubImage3D:Fe,compressedTexSubImage2D:kt,compressedTexSubImage3D:qt,scissor:ut,viewport:J,reset:At}}function Qv(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,h=new WeakMap,f=new Set,u,p=new WeakMap,m=new Set,_=new FinalizationRegistry(I=>m.delete(I)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return d?new OffscreenCanvas(I,T):sa("canvas")}function b(I,T,V){let et=1,j=qt(I);if((j.width>V||j.height>V)&&(et=V/Math.max(j.width,j.height)),et<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let lt=Math.floor(et*j.width),ut=Math.floor(et*j.height);u===void 0&&(u=g(lt,ut));let J=T?g(lt,ut):u;return J.width=lt,J.height=ut,J.getContext("2d").drawImage(I,0,0,lt,ut),Gt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+lt+"x"+ut+")."),J}else return"data"in I&&Gt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),I;return I}function v(I){return I.type===pi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function y(I){n.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(I,T,V,et,j,lt=!1){if(I!==null){if(n[I]!==void 0)return n[I];Gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ut;et&&(ut=t.get("EXT_texture_norm16"),ut||Gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=T;if(T===n.RED&&(V===n.FLOAT&&(J=n.R32F),V===n.HALF_FLOAT&&(J=n.R16F),V===n.UNSIGNED_BYTE&&(J=n.R8),V===n.UNSIGNED_SHORT&&ut&&(J=ut.R16_EXT),V===n.SHORT&&ut&&(J=ut.R16_SNORM_EXT)),T===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(J=n.R8UI),V===n.UNSIGNED_SHORT&&(J=n.R16UI),V===n.UNSIGNED_INT&&(J=n.R32UI),V===n.BYTE&&(J=n.R8I),V===n.SHORT&&(J=n.R16I),V===n.INT&&(J=n.R32I)),T===n.RG&&(V===n.FLOAT&&(J=n.RG32F),V===n.HALF_FLOAT&&(J=n.RG16F),V===n.UNSIGNED_BYTE&&(J=n.RG8),V===n.UNSIGNED_SHORT&&ut&&(J=ut.RG16_EXT),V===n.SHORT&&ut&&(J=ut.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(J=n.RG8UI),V===n.UNSIGNED_SHORT&&(J=n.RG16UI),V===n.UNSIGNED_INT&&(J=n.RG32UI),V===n.BYTE&&(J=n.RG8I),V===n.SHORT&&(J=n.RG16I),V===n.INT&&(J=n.RG32I)),T===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(J=n.RGB8UI),V===n.UNSIGNED_SHORT&&(J=n.RGB16UI),V===n.UNSIGNED_INT&&(J=n.RGB32UI),V===n.BYTE&&(J=n.RGB8I),V===n.SHORT&&(J=n.RGB16I),V===n.INT&&(J=n.RGB32I)),T===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),V===n.UNSIGNED_INT&&(J=n.RGBA32UI),V===n.BYTE&&(J=n.RGBA8I),V===n.SHORT&&(J=n.RGBA16I),V===n.INT&&(J=n.RGBA32I)),T===n.RGB&&(V===n.UNSIGNED_SHORT&&ut&&(J=ut.RGB16_EXT),V===n.SHORT&&ut&&(J=ut.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),T===n.RGBA){let K=lt?na:ae.getTransfer(j);V===n.FLOAT&&(J=n.RGBA32F),V===n.HALF_FLOAT&&(J=n.RGBA16F),V===n.UNSIGNED_BYTE&&(J=K===me?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&ut&&(J=ut.RGBA16_EXT),V===n.SHORT&&ut&&(J=ut.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(I,T){let V;return I?T===null||T===Zi||T===ws?V=n.DEPTH24_STENCIL8:T===pi?V=n.DEPTH32F_STENCIL8:T===yr&&(V=n.DEPTH24_STENCIL8,Gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Zi||T===ws?V=n.DEPTH_COMPONENT24:T===pi?V=n.DEPTH_COMPONENT32F:T===yr&&(V=n.DEPTH_COMPONENT16),V}function M(I,T){return v(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ne&&I.minFilter!==ui?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function A(I){let T=new WeakRef(I);i.get(I).__ref=T,m.add(T),_.register(I,T,T)}function E(I){let T=i.get(I).__ref;T!==void 0&&(m.delete(T),_.unregister(T))}function C(I){L(I.target)}function D(I){B(I.target)}function L(I){I.removeEventListener("dispose",C),E(I),N(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&f.delete(I)}function B(I){I.removeEventListener("dispose",D),E(I),k(I)}function H(){for(let I of m){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?B(T):L(T))}m.clear(),f.clear()}function N(I){let T=i.get(I);if(T.__webglInit===void 0)return;let V=I.source,et=p.get(V);if(et){let j=et[T.__cacheKey];j.usedTimes--,j.usedTimes===0&&P(I),Object.keys(et).length===0&&p.delete(V)}i.remove(I)}function P(I){let T=i.get(I);n.deleteTexture(T.__webglTexture);let V=I.source,et=p.get(V);delete et[T.__cacheKey],a.memory.textures--}function k(I){let T=i.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let V=I.depthTexture;if(V&&V.renderTarget===I&&L(V),I.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(T.__webglFramebuffer[j]))for(let lt=0;lt<T.__webglFramebuffer[j].length;lt++)n.deleteFramebuffer(T.__webglFramebuffer[j][lt]);else n.deleteFramebuffer(T.__webglFramebuffer[j]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[j])}else{if(Array.isArray(T.__webglFramebuffer))for(let j=0;j<T.__webglFramebuffer.length;j++)n.deleteFramebuffer(T.__webglFramebuffer[j]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let j=0;j<T.__webglColorRenderbuffer.length;j++)T.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[j]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let et=I.textures;for(let j=0,lt=et.length;j<lt;j++){let ut=i.get(et[j]);ut.__webglTexture&&(n.deleteTexture(ut.__webglTexture),a.memory.textures--),i.remove(et[j])}i.remove(I)}let G=0;function X(){G=0}function tt(){return G}function gt(I){G=I}function wt(){let I=G;return I>=s.maxTextures&&Gt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,I}function Y(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function xt(I,T){let V=i.get(I);if(I.isVideoTexture&&Fe(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&V.__version!==I.version){let et=I.image;if(et===null)Gt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Gt("WebGLRenderer: Texture marked for update but image is incomplete");else{at(V,I,T);return}}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+T)}function Tt(I,T){let V=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){at(V,I,T);return}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+T)}function Nt(I,T){let V=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){at(V,I,T);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+T)}function _t(I,T){let V=i.get(I);if(I.version>0&&V.__version!==I.version){Et(V,I,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+T)}let Ut={[Vi]:n.REPEAT,[an]:n.CLAMP_TO_EDGE,[tl]:n.MIRRORED_REPEAT},Ae={[Ne]:n.NEAREST,[Ul]:n.NEAREST_MIPMAP_NEAREST,[uu]:n.NEAREST_MIPMAP_LINEAR,[ui]:n.LINEAR,[Jd]:n.LINEAR_MIPMAP_NEAREST,[Ss]:n.LINEAR_MIPMAP_LINEAR},zt={[tp]:n.NEVER,[yu]:n.ALWAYS,[ep]:n.LESS,[_u]:n.LEQUAL,[ip]:n.EQUAL,[vu]:n.GEQUAL,[np]:n.GREATER,[sp]:n.NOTEQUAL};function Kt(I,T){let V=T.magFilter,et=T.minFilter;if(T.type===pi&&T.format!==ln&&T.format!==mn&&t.has("OES_texture_float_linear")===!1&&((V!==Ne||et!==Ne&&et!==Ul)&&on("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Ne,et=et!==Ne&&et!==ui&&T.mipmaps.length>0?Ul:Ne),n.texParameteri(I,n.TEXTURE_WRAP_S,Ut[T.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Ut[T.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Ut[T.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Ae[V]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Ae[et]),T.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,zt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ne||T.minFilter!==uu&&T.minFilter!==Ss||T.type===pi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function le(I,T){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",C),A(T));let et=T.source,j=p.get(et);j===void 0&&(j={},p.set(et,j));let lt=Y(T);if(lt!==I.__cacheKey){j[lt]===void 0&&(j[lt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),j[lt].usedTimes++;let ut=j[I.__cacheKey];ut!==void 0&&(j[I.__cacheKey].usedTimes--,ut.usedTimes===0&&P(T)),I.__cacheKey=lt,I.__webglTexture=j[lt].texture}return V}function Q(I,T,V){return Math.floor(Math.floor(I/V)/T)}function ct(I,T,V,et){let lt=I.updateRanges;if(lt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,V,et,T.data);else{lt.sort((At,U)=>At.start-U.start);let ut=0;for(let At=1;At<lt.length;At++){let U=lt[ut],Z=lt[At],it=U.start+U.count,rt=Q(Z.start,T.width,4),mt=Q(U.start,T.width,4);Z.start<=it+1&&rt===mt&&Q(Z.start+Z.count-1,T.width,4)===rt?U.count=Math.max(U.count,Z.start+Z.count-U.start):(++ut,lt[ut]=Z)}lt.length=ut+1;let J=e.getParameter(n.UNPACK_ROW_LENGTH),K=e.getParameter(n.UNPACK_SKIP_PIXELS),ht=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let At=0,U=lt.length;At<U;At++){let Z=lt[At],it=Math.floor(Z.start/4),rt=Math.ceil(Z.count/4),mt=it%T.width,vt=Math.floor(it/T.width),Vt=rt,nt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(n.TEXTURE_2D,0,mt,vt,Vt,nt,V,et,T.data)}I.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,J),e.pixelStorei(n.UNPACK_SKIP_PIXELS,K),e.pixelStorei(n.UNPACK_SKIP_ROWS,ht)}}function at(I,T,V){let et=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(et=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(et=n.TEXTURE_3D);let j=le(I,T),lt=T.source;e.bindTexture(et,I.__webglTexture,n.TEXTURE0+V);let ut=i.get(lt);if(lt.version!==ut.__version||j===!0){if(e.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let nt=ae.getPrimaries(ae.workingColorSpace),Yt=T.colorSpace===ji?null:ae.getPrimaries(T.colorSpace),Pt=T.colorSpace===ji||nt===Yt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let K=b(T.image,!1,s.maxTextureSize);K=kt(T,K);let ht=r.convert(T.format,T.colorSpace),At=r.convert(T.type),U=S(T.internalFormat,ht,At,T.normalized,T.colorSpace,T.isVideoTexture);Kt(et,T);let Z,it=T.mipmaps,rt=T.isVideoTexture!==!0,mt=ut.__version===void 0||j===!0,vt=lt.dataReady,Vt=M(T,K);if(T.isDepthTexture)U=x(T.format===mn,T.type),mt&&(rt?e.texStorage2D(n.TEXTURE_2D,1,U,K.width,K.height):e.texImage2D(n.TEXTURE_2D,0,U,K.width,K.height,0,ht,At,null));else if(T.isDataTexture)if(it.length>0){rt&&mt&&e.texStorage2D(n.TEXTURE_2D,Vt,U,it[0].width,it[0].height);for(let nt=0,Yt=it.length;nt<Yt;nt++)Z=it[nt],rt?vt&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,Z.width,Z.height,ht,At,Z.data):e.texImage2D(n.TEXTURE_2D,nt,U,Z.width,Z.height,0,ht,At,Z.data);T.generateMipmaps=!1}else rt?(mt&&e.texStorage2D(n.TEXTURE_2D,Vt,U,K.width,K.height),vt&&ct(T,K,ht,At)):e.texImage2D(n.TEXTURE_2D,0,U,K.width,K.height,0,ht,At,K.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){rt&&mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Vt,U,it[0].width,it[0].height,K.depth);for(let nt=0,Yt=it.length;nt<Yt;nt++)if(Z=it[nt],T.format!==Ki)if(ht!==null)if(rt){if(vt)if(T.layerUpdates.size>0){let Pt=Au(Z.width,Z.height,T.format,T.type);for(let yt of T.layerUpdates){let Zt=Z.data.subarray(yt*Pt/Z.data.BYTES_PER_ELEMENT,(yt+1)*Pt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,yt,Z.width,Z.height,1,ht,Zt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,Z.width,Z.height,K.depth,ht,Z.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,nt,U,Z.width,Z.height,K.depth,0,Z.data,0,0);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?vt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,Z.width,Z.height,K.depth,ht,At,Z.data):e.texImage3D(n.TEXTURE_2D_ARRAY,nt,U,Z.width,Z.height,K.depth,0,ht,At,Z.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{rt&&mt&&e.texStorage2D(n.TEXTURE_2D,Vt,U,it[0].width,it[0].height);for(let nt=0,Yt=it.length;nt<Yt;nt++)Z=it[nt],T.format!==Ki?ht!==null?rt?vt&&e.compressedTexSubImage2D(n.TEXTURE_2D,nt,0,0,Z.width,Z.height,ht,Z.data):e.compressedTexImage2D(n.TEXTURE_2D,nt,U,Z.width,Z.height,0,Z.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?vt&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,Z.width,Z.height,ht,At,Z.data):e.texImage2D(n.TEXTURE_2D,nt,U,Z.width,Z.height,0,ht,At,Z.data)}else if(T.isDataArrayTexture)if(rt){if(mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Vt,U,K.width,K.height,K.depth),vt)if(T.layerUpdates.size>0){let nt=Au(K.width,K.height,T.format,T.type);for(let Yt of T.layerUpdates){let Pt=K.data.subarray(Yt*nt/K.data.BYTES_PER_ELEMENT,(Yt+1)*nt/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Yt,K.width,K.height,1,ht,At,Pt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ht,At,K.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,U,K.width,K.height,K.depth,0,ht,At,K.data);else if(T.isData3DTexture)rt?(mt&&e.texStorage3D(n.TEXTURE_3D,Vt,U,K.width,K.height,K.depth),vt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ht,At,K.data)):e.texImage3D(n.TEXTURE_3D,0,U,K.width,K.height,K.depth,0,ht,At,K.data);else if(T.isFramebufferTexture){if(mt)if(rt)e.texStorage2D(n.TEXTURE_2D,Vt,U,K.width,K.height);else{let nt=K.width,Yt=K.height;for(let Pt=0;Pt<Vt;Pt++)e.texImage2D(n.TEXTURE_2D,Pt,U,nt,Yt,0,ht,At,null),nt>>=1,Yt>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let nt=n.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==nt){nt.appendChild(K),f.add(T),nt.onpaint=Zt=>{let He=Zt.changedElements;for(let Fi of f)He.includes(Fi.image)&&(Fi.needsUpdate=!0)},nt.requestPaint();return}let Yt;try{Yt=nt.getElementImageDefaultSize(K)}catch(Zt){if(Zt.name!=="InvalidStateError")throw Zt;nt.requestPaint();return}let Pt=Math.ceil(Yt.width),yt=Math.ceil(Yt.height);if(Pt===0||yt===0)return;(mt||I.__width!==Pt||I.__height!==yt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Pt,yt,0,n.RGBA,n.UNSIGNED_BYTE,null),I.__width=Pt,I.__height=yt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,K,{width:Pt,height:yt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(it.length>0){if(rt&&mt){let nt=qt(it[0]);e.texStorage2D(n.TEXTURE_2D,Vt,U,nt.width,nt.height)}for(let nt=0,Yt=it.length;nt<Yt;nt++)Z=it[nt],rt?vt&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,ht,At,Z):e.texImage2D(n.TEXTURE_2D,nt,U,ht,At,Z);T.generateMipmaps=!1}else if(rt){if(mt){let nt=qt(K);e.texStorage2D(n.TEXTURE_2D,Vt,U,nt.width,nt.height)}vt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ht,At,K)}else e.texImage2D(n.TEXTURE_2D,0,U,ht,At,K);v(T)&&T.mipmapsAutoUpdate===!0&&y(et),ut.__version=lt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Et(I,T,V){if(T.image.length!==6)return;let et=le(I,T),j=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+V);let lt=i.get(j);if(j.version!==lt.__version||et===!0){e.activeTexture(n.TEXTURE0+V);let ut=ae.getPrimaries(ae.workingColorSpace),J=T.colorSpace===ji?null:ae.getPrimaries(T.colorSpace),K=T.colorSpace===ji||ut===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ht=T.isCompressedTexture||T.image[0].isCompressedTexture,At=T.image[0]&&T.image[0].isDataTexture,U=[];for(let yt=0;yt<6;yt++)!ht&&!At?U[yt]=b(T.image[yt],!0,s.maxCubemapSize):U[yt]=At?T.image[yt].image:T.image[yt],U[yt]=kt(T,U[yt]);let Z=U[0],it=r.convert(T.format,T.colorSpace),rt=r.convert(T.type),mt=S(T.internalFormat,it,rt,T.normalized,T.colorSpace),vt=T.isVideoTexture!==!0,Vt=lt.__version===void 0||et===!0,nt=j.dataReady,Yt=M(T,Z);Kt(n.TEXTURE_CUBE_MAP,T);let Pt;if(T.isDepthTexture){if(mt=x(T.format===mn,T.type),Vt)if(vt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,mt,Z.width,Z.height);else for(let yt=0;yt<6;yt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,mt,Z.width,Z.height,0,it,rt,null)}else if(ht){vt&&Vt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Yt,mt,Z.width,Z.height);for(let yt=0;yt<6;yt++){Pt=U[yt].mipmaps;for(let Zt=0;Zt<Pt.length;Zt++){let He=Pt[Zt];T.format!==Ki?it!==null?vt?nt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt,0,0,He.width,He.height,it,He.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt,mt,He.width,He.height,0,He.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt,0,0,He.width,He.height,it,rt,He.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt,mt,He.width,He.height,0,it,rt,He.data)}}}else{if(Pt=T.mipmaps,vt&&Vt){Pt.length>0&&Yt++;let yt=qt(U[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Yt,mt,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(At){vt?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,U[yt].width,U[yt].height,it,rt,U[yt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,mt,U[yt].width,U[yt].height,0,it,rt,U[yt].data);for(let Zt=0;Zt<Pt.length;Zt++){let Fi=Pt[Zt].image[yt].image;vt?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt+1,0,0,Fi.width,Fi.height,it,rt,Fi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt+1,mt,Fi.width,Fi.height,0,it,rt,Fi.data)}}else{vt?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,it,rt,U[yt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,mt,it,rt,U[yt]);for(let Zt=0;Zt<Pt.length;Zt++){let He=Pt[Zt];vt?nt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt+1,0,0,it,rt,He.image[yt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt+1,mt,it,rt,He.image[yt])}}}v(T)&&T.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),lt.__version=j.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function pt(I,T,V,et,j,lt){let ut=r.convert(V.format,V.colorSpace),J=r.convert(V.type),K=S(V.internalFormat,ut,J,V.normalized,V.colorSpace),ht=i.get(T),At=i.get(V);if(At.__renderTarget=T,!ht.__hasExternalTextures){let U=Math.max(1,T.width>>lt),Z=Math.max(1,T.height>>lt);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?e.texImage3D(j,lt,K,U,Z,T.depth,0,ut,J,null):e.texImage2D(j,lt,K,U,Z,0,ut,J,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),ot(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,j,At.__webglTexture,0,xe(T)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,et,j,At.__webglTexture,lt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function $t(I,T,V){if(n.bindRenderbuffer(n.RENDERBUFFER,I),T.depthBuffer){let et=T.depthTexture,j=et&&et.isDepthTexture?et.type:null,lt=x(T.stencilBuffer,j),ut=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ot(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xe(T),lt,T.width,T.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,xe(T),lt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,lt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,I)}else{let et=T.textures;for(let j=0;j<et.length;j++){let lt=et[j],ut=r.convert(lt.format,lt.colorSpace),J=r.convert(lt.type),K=S(lt.internalFormat,ut,J,lt.normalized,lt.colorSpace);ot(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xe(T),K,T.width,T.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,xe(T),K,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,K,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Lt(I,T,V){let et=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(T.depthTexture);j.__renderTarget=T;let lt=et?T.depthTexture.image[0]:T.depthTexture.image;(!j.__webglTexture||lt.width!==T.width||lt.height!==T.height)&&(lt.width=T.width,lt.height=T.height,T.depthTexture.needsUpdate=!0),et?_t(T.depthTexture,0):xt(T.depthTexture,0);let ut=j.__webglTexture,J=xe(T),K=et?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,ht=T.depthTexture.format===mn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===ln)ot(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,K,ut,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ht,K,ut,0);else if(T.depthTexture.format===mn)ot(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ht,K,ut,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ht,K,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function te(I){let T=i.get(I),V=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let et=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),et){let j=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,et.removeEventListener("dispose",j)};et.addEventListener("dispose",j),T.__depthDisposeCallback=j}T.__boundDepthTexture=et}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(V)for(let et=0;et<6;et++)Lt(T.__webglFramebuffer[et],I,et);else I.texture.mipmaps.length>0?Lt(T.__webglFramebuffer[0],I,0):Lt(T.__webglFramebuffer,I,0);else if(V){T.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[et]),T.__webglDepthbuffer[et]===void 0)T.__webglDepthbuffer[et]=n.createRenderbuffer(),$t(T.__webglDepthbuffer[et],I,!1);else{let j=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=T.__webglDepthbuffer[et];n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,lt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),$t(T.__webglDepthbuffer,I,!1);else{let j=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,lt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function se(I,T,V){let et=i.get(I);T!==void 0&&pt(et.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&te(I)}function de(I){let T=I.texture,V=i.get(I),et=i.get(T);I.addEventListener("dispose",D),A(I);let j=I.textures,lt=I.isWebGLCubeRenderTarget===!0,ut=j.length>1;if(ut||(et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture()),et.__version=T.version,a.memory.textures++),lt){V.__webglFramebuffer=[];for(let J=0;J<6;J++)if(T.mipmaps.length>0){V.__webglFramebuffer[J]=[];for(let K=0;K<T.mipmaps.length;K++)V.__webglFramebuffer[J][K]=n.createFramebuffer()}else V.__webglFramebuffer[J]=n.createFramebuffer()}else{if(T.mipmaps.length>0){V.__webglFramebuffer=[];for(let J=0;J<T.mipmaps.length;J++)V.__webglFramebuffer[J]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(ut)for(let J=0,K=j.length;J<K;J++){let ht=i.get(j[J]);ht.__webglTexture===void 0&&(ht.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&ot(I)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let J=0;J<j.length;J++){let K=j[J];V.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[J]);let ht=r.convert(K.format,K.colorSpace),At=r.convert(K.type),U=S(K.internalFormat,ht,At,K.normalized,K.colorSpace,I.isXRRenderTarget===!0),Z=xe(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,U,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,V.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),$t(V.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(lt){e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture),Kt(n.TEXTURE_CUBE_MAP,T);for(let J=0;J<6;J++)if(T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)pt(V.__webglFramebuffer[J][K],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else pt(V.__webglFramebuffer[J],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);v(T)?y(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let J=0,K=j.length;J<K;J++){let ht=j[J],At=i.get(ht),U=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(U=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(U,At.__webglTexture),Kt(U,ht),pt(V.__webglFramebuffer,I,ht,n.COLOR_ATTACHMENT0+J,U,0),v(ht)&&y(U)}e.unbindTexture()}else{let J=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(J=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(J,et.__webglTexture),Kt(J,T),T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)pt(V.__webglFramebuffer[K],I,T,n.COLOR_ATTACHMENT0,J,K);else pt(V.__webglFramebuffer,I,T,n.COLOR_ATTACHMENT0,J,0);v(T)?y(J):T.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&te(I)}function z(I){let T=I.textures;for(let V=0,et=T.length;V<et;V++){let j=T[V];if(v(j)&&j.mipmapsAutoUpdate===!0){let lt=w(I),ut=i.get(j).__webglTexture;e.bindTexture(lt,ut),y(lt),e.unbindTexture()}}}let ke=[];function ee(I){if(I.samples>0){if(ot(I)===!1){let T=I.textures,V=I.width,et=I.height,j=n.COLOR_BUFFER_BIT,lt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=i.get(I),J=T.length>1;if(J)for(let ht=0;ht<T.length;ht++)e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let ht=0;ht<T.length;ht++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ut.__webglColorRenderbuffer[ht]);let At=i.get(T[ht]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,At,0)}n.blitFramebuffer(0,0,V,et,0,0,V,et,j,n.NEAREST),l===!0&&(ke.length=0,ke.push(n.COLOR_ATTACHMENT0+ht),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&ke.push(lt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ke))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let ht=0;ht<T.length;ht++){e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,ut.__webglColorRenderbuffer[ht]);let At=i.get(T[ht]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,At,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let T=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function xe(I){return Math.min(s.maxSamples,I.samples)}function ot(I){let T=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Fe(I){let T=a.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function kt(I,T){let V=I.colorSpace,et=I.format,j=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==ia&&V!==ji&&(ae.getTransfer(V)===me?(et!==Ki||j!==_i)&&Gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",V)),T}function qt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=wt,this.resetTextureUnits=X,this.getTextureUnits=tt,this.setTextureUnits=gt,this.setTexture2D=xt,this.setTexture2DArray=Tt,this.setTexture3D=Nt,this.setTextureCube=_t,this.rebindTextures=se,this.setupRenderTarget=de,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=ot,this.dispose=H}function ty(n,t){function e(i,s=ji){let r,a=ae.getTransfer(s);if(i===_i)return n.UNSIGNED_BYTE;if(i===Ol)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Bl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===pu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===mu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===fu)return n.BYTE;if(i===du)return n.SHORT;if(i===yr)return n.UNSIGNED_SHORT;if(i===Fl)return n.INT;if(i===Zi)return n.UNSIGNED_INT;if(i===pi)return n.FLOAT;if(i===Ji)return n.HALF_FLOAT;if(i===gu)return n.ALPHA;if(i===xu)return n.RGB;if(i===Ki)return n.RGBA;if(i===ln)return n.DEPTH_COMPONENT;if(i===mn)return n.DEPTH_STENCIL;if(i===zl)return n.RED;if(i===kl)return n.RED_INTEGER;if(i===Qn)return n.RG;if(i===Hl)return n.RG_INTEGER;if(i===Gl)return n.RGBA_INTEGER;if(i===Na||i===Ua||i===Fa||i===Oa)if(a===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Vl||i===Wl||i===ql||i===Xl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$l||i===Yl||i===Zl||i===Jl||i===Kl||i===Ba||i===jl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===$l||i===Yl)return a===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Zl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Jl)return r.COMPRESSED_R11_EAC;if(i===Kl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ba)return r.COMPRESSED_RG11_EAC;if(i===jl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ql||i===tc||i===ec||i===ic||i===nc||i===sc||i===rc||i===ac||i===oc||i===lc||i===cc||i===hc||i===uc||i===fc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ql)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===tc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ec)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ic)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===nc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===sc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===rc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ac)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===oc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===lc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===cc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===hc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===uc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===dc||i===pc||i===mc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===dc)return a===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===gc||i===xc||i===za||i===_c)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===gc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ws?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var ey=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iy=`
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

}`,Gu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new da(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new xi({vertexShader:ey,fragmentShader:iy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ot(new Qe(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vu=class extends cn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,m=null,_=typeof XRWebGLBinding<"u",d=new Gu,g={},b=e.getContextAttributes(),v=null,y=null,w=[],S=[],x=new st,M=null,A=null,E=new je;E.viewport=new Me;let C=new je;C.viewport=new Me;let D=[E,C],L=new Pl,B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let xt=w[Y];return xt===void 0&&(xt=new or,w[Y]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(Y){let xt=w[Y];return xt===void 0&&(xt=new or,w[Y]=xt),xt.getGripSpace()},this.getHand=function(Y){let xt=w[Y];return xt===void 0&&(xt=new or,w[Y]=xt),xt.getHandSpace()};function N(Y){let xt=S.indexOf(Y.inputSource);if(xt===-1)return;let Tt=w[xt];Tt!==void 0&&(Tt.update(Y.inputSource,Y.frame,c||a),Tt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function P(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",k);for(let Y=0;Y<w.length;Y++){let xt=S[Y];xt!==null&&(S[Y]=null,w[Y].disconnect(xt))}B=null,H=null,d.reset();for(let Y in g)delete g[Y];if(t.setRenderTarget(v),p=null,u=null,f=null,s=null,y=null,wt.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),A!==null){let Y=A.camera;Y.fov=A.fov,Y.zoom=A.zoom,Y.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&Gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&Gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",P),s.addEventListener("inputsourceschange",k),b.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,Nt=null,_t=null;b.depth&&(_t=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=b.stencil?mn:ln,Nt=b.stencil?ws:Zi);let Ut={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ut),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Si(u.textureWidth,u.textureHeight,{format:Ki,type:_i,depthTexture:new Ln(u.textureWidth,u.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Tt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Tt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Si(p.framebufferWidth,p.framebufferHeight,{format:Ki,type:_i,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),wt.setContext(s),wt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function k(Y){for(let xt=0;xt<Y.removed.length;xt++){let Tt=Y.removed[xt],Nt=S.indexOf(Tt);Nt>=0&&(S[Nt]=null,w[Nt].disconnect(Tt))}for(let xt=0;xt<Y.added.length;xt++){let Tt=Y.added[xt],Nt=S.indexOf(Tt);if(Nt===-1){for(let Ut=0;Ut<w.length;Ut++)if(Ut>=S.length){S.push(Tt),Nt=Ut;break}else if(S[Ut]===null){S[Ut]=Tt,Nt=Ut;break}if(Nt===-1)break}let _t=w[Nt];_t&&_t.connect(Tt)}}function G(Y,xt){xt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(xt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let xt=Y.near,Tt=Y.far;d.texture!==null&&(d.depthNear>0&&(xt=d.depthNear),d.depthFar>0&&(Tt=d.depthFar)),L.near=C.near=E.near=xt,L.far=C.far=E.far=Tt,(B!==L.near||H!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,H=L.far),L.layers.mask=Y.layers.mask|6,E.layers.mask=L.layers.mask&-5,C.layers.mask=L.layers.mask&-3;let Nt=Y.parent,_t=L.cameras;G(L,Nt);for(let Ut=0;Ut<_t.length;Ut++)G(_t[Ut],Nt);L.projectionMatrix.copy(E.projectionMatrix),L.projectionMatrixInverse.copy(E.projectionMatrixInverse),A===null&&Y.isPerspectiveCamera&&(A={camera:Y,fov:Y.fov,zoom:Y.zoom}),X(Y,L,Nt)};function X(Y,xt,Tt){Tt===null?Y.matrix.copy(xt.matrixWorld):(Y.matrix.copy(Tt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(xt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(xt.projectionMatrix),Y.projectionMatrixInverse.copy(xt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=il*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(L)},this.getCameraTexture=function(Y){return g[Y]};let tt=null;function gt(Y,xt){if(h=xt.getViewerPose(c||a),m=xt,h!==null){let Tt=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let Nt=!1;Tt.length!==L.cameras.length&&(L.cameras.length=0,Nt=!0);for(let zt=0;zt<Tt.length;zt++){let Kt=Tt[zt],le=null;if(p!==null)le=p.getViewport(Kt);else{let ct=f.getViewSubImage(u,Kt);le=ct.viewport,zt===0&&(t.setRenderTargetTextures(y,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(y))}let Q=D[zt];Q===void 0&&(Q=new je,Q.layers.enable(zt),Q.viewport=new Me,D[zt]=Q),Q.matrix.fromArray(Kt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Kt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(le.x,le.y,le.width,le.height),zt===0&&(L.matrix.copy(Q.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Nt===!0&&L.cameras.push(Q)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=i.getBinding();let zt=f.getDepthInformation(Tt[0]);zt&&zt.isValid&&zt.texture&&d.init(zt,s.renderState)}if(_t&&_t.includes("camera-access")&&_){t.state.unbindTexture(),f=i.getBinding();for(let zt=0;zt<Tt.length;zt++){let Kt=Tt[zt].camera;if(Kt){let le=g[Kt];le||(le=new da,g[Kt]=le);let Q=f.getCameraImage(Kt);le.sourceTexture=Q}}}}for(let Tt=0;Tt<w.length;Tt++){let Nt=S[Tt],_t=w[Tt];Nt!==null&&_t!==void 0&&_t.update(Nt,xt,c||a)}tt&&tt(Y,xt),xt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xt}),m=null}let wt=new Hp;wt.setAnimationLoop(gt),this.setAnimationLoop=function(Y){tt=Y},this.dispose=function(){}}},ny=new oe,Kp=new Xt;Kp.set(-1,0,0,0,1,0,0,0,1);function sy(n,t){function e(d,g){d.matrixAutoUpdate===!0&&d.updateMatrix(),g.value.copy(d.matrix)}function i(d,g){g.color.getRGB(d.fogColor.value,wu(n)),g.isFog?(d.fogNear.value=g.near,d.fogFar.value=g.far):g.isFogExp2&&(d.fogDensity.value=g.density)}function s(d,g,b,v,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(d,g):g.isMeshLambertMaterial?(r(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(d,g),f(d,g)):g.isMeshPhongMaterial?(r(d,g),h(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(d,g),u(d,g),g.isMeshPhysicalMaterial&&p(d,g,y)):g.isMeshMatcapMaterial?(r(d,g),m(d,g)):g.isMeshDepthMaterial?r(d,g):g.isMeshDistanceMaterial?(r(d,g),_(d,g)):g.isMeshNormalMaterial?r(d,g):g.isLineBasicMaterial?(a(d,g),g.isLineDashedMaterial&&o(d,g)):g.isPointsMaterial?l(d,g,b,v):g.isSpriteMaterial?c(d,g):g.isShadowMaterial?(d.color.value.copy(g.color),d.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(d,g){d.opacity.value=g.opacity,g.color&&d.diffuse.value.copy(g.color),g.emissive&&d.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.bumpMap&&(d.bumpMap.value=g.bumpMap,e(g.bumpMap,d.bumpMapTransform),d.bumpScale.value=g.bumpScale,g.side===ti&&(d.bumpScale.value*=-1)),g.normalMap&&(d.normalMap.value=g.normalMap,e(g.normalMap,d.normalMapTransform),d.normalScale.value.copy(g.normalScale),g.side===ti&&d.normalScale.value.negate()),g.displacementMap&&(d.displacementMap.value=g.displacementMap,e(g.displacementMap,d.displacementMapTransform),d.displacementScale.value=g.displacementScale,d.displacementBias.value=g.displacementBias),g.emissiveMap&&(d.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,d.emissiveMapTransform)),g.specularMap&&(d.specularMap.value=g.specularMap,e(g.specularMap,d.specularMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest);let b=t.get(g),v=b.envMap,y=b.envMapRotation;v&&(d.envMap.value=v,d.envMapRotation.value.setFromMatrix4(ny.makeRotationFromEuler(y)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Kp),d.reflectivity.value=g.reflectivity,d.ior.value=g.ior,d.refractionRatio.value=g.refractionRatio),g.lightMap&&(d.lightMap.value=g.lightMap,d.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,d.lightMapTransform)),g.aoMap&&(d.aoMap.value=g.aoMap,d.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,d.aoMapTransform))}function a(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform))}function o(d,g){d.dashSize.value=g.dashSize,d.totalSize.value=g.dashSize+g.gapSize,d.scale.value=g.scale}function l(d,g,b,v){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.size.value=g.size*b,d.scale.value=v*.5,g.map&&(d.map.value=g.map,e(g.map,d.uvTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function c(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.rotation.value=g.rotation,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function h(d,g){d.specular.value.copy(g.specular),d.shininess.value=Math.max(g.shininess,1e-4)}function f(d,g){g.gradientMap&&(d.gradientMap.value=g.gradientMap)}function u(d,g){d.metalness.value=g.metalness,g.metalnessMap&&(d.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,d.metalnessMapTransform)),d.roughness.value=g.roughness,g.roughnessMap&&(d.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,d.roughnessMapTransform)),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)}function p(d,g,b){d.ior.value=g.ior,g.diffuseRoughness>0&&(d.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),g.sheen>0&&(d.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),d.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(d.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,d.sheenColorMapTransform)),g.sheenRoughnessMap&&(d.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,d.sheenRoughnessMapTransform))),g.clearcoat>0&&(d.clearcoat.value=g.clearcoat,d.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(d.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,d.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(d.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ti&&d.clearcoatNormalScale.value.negate())),g.dispersion>0&&(d.dispersion.value=g.dispersion),g.retroreflectivity>0&&(d.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(d.iridescence.value=g.iridescence,d.iridescenceIOR.value=g.iridescenceIOR,d.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(d.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,d.iridescenceMapTransform)),g.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),g.transmission>0&&(d.transmission.value=g.transmission,d.transmissionSamplerMap.value=b.texture,d.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(d.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,d.transmissionMapTransform)),d.thickness.value=g.thickness,g.thicknessMap&&(d.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=g.attenuationDistance,d.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(d.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(d.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=g.specularIntensity,d.specularColor.value.copy(g.specularColor),g.specularColorMap&&(d.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,d.specularColorMapTransform)),g.specularIntensityMap&&(d.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,d.specularIntensityMapTransform))}function m(d,g){g.matcap&&(d.matcap.value=g.matcap)}function _(d,g){let b=t.get(g).light;d.referencePosition.value.setFromMatrixPosition(b.matrixWorld),d.nearDistance.value=b.shadow.camera.near,d.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ry(n,t,e,i){let s={},r={};function a(b,v){let y=v.program;i.uniformBlockBinding(b,y,s[b.id])}function o(b,v){let y=s[b.id];y===void 0&&(m(b),y=l(b),s[b.id]=y,b.addEventListener("dispose",d));let w=v.program;i.updateUBOMapping(b,w);let S=t.render.frame;r[b.id]!==S&&(c(b),r[b.id]=S)}function l(b){let v=n.createBuffer(),y=b.__size,w=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,y,w),n.bindBuffer(n.UNIFORM_BUFFER,null),v}function c(b){let v=s[b.id],y=b.uniforms,w=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let S=0,x=y.length;S<x;S++){let M=y[S];if(Array.isArray(M))for(let A=0,E=M.length;A<E;A++)h(M[A],S,A,w);else h(M,S,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(b,v,y,w){if(u(b,v,y,w)===!0){let S=b.__offset,x=b.value;if(Array.isArray(x)){let M=0;for(let A=0;A<x.length;A++){let E=x[A],C=_(E,!0);f(E,b.__data,M),M+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,b.__data)}}function f(b,v,y){typeof b=="number"||typeof b=="boolean"?v[y]=b:b.isMatrix3?(v[y]=b.elements[0],v[y+1]=b.elements[1],v[y+2]=b.elements[2],v[y+3]=0,v[y+4]=b.elements[3],v[y+5]=b.elements[4],v[y+6]=b.elements[5],v[y+7]=0,v[y+8]=b.elements[6],v[y+9]=b.elements[7],v[y+10]=b.elements[8],v[y+11]=0):ArrayBuffer.isView(b)?v.set(b.subarray(0,v.length-y),y):b.toArray(v,y)}function u(b,v,y,w){let S=b.value,x=v+"_"+y;if(Array.isArray(S)){w[x]===void 0&&(w[x]=[]);let M=w[x],A=!1;for(let E=0;E<S.length;E++)p(S[E],M,E)===!0&&(A=!0);return A}return p(S,w,x)}function p(b,v,y){if(v[y]===void 0)return typeof b=="number"||typeof b=="boolean"?v[y]=b:ArrayBuffer.isView(b)?v[y]=b.slice():v[y]=b.clone(),!0;{let w=v[y];if(typeof b=="number"||typeof b=="boolean"){if(w!==b)return v[y]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(w.equals(b)===!1)return w.copy(b),!0}}return!1}function m(b){let v=b.uniforms,y=0,w=16;for(let x=0,M=v.length;x<M;x++){let A=Array.isArray(v[x])?v[x]:[v[x]];for(let E=0,C=A.length;E<C;E++){let D=A[E],L=Array.isArray(D.value)?D.value:[D.value],B=Array.isArray(v[x])||Array.isArray(D.value),H=y;for(let P=0,k=L.length;P<k;P++){let G=L[P],X=_(G,B),tt=y%w,gt=tt%X.boundary,wt=tt+gt;y+=gt,wt!==0&&w-wt<X.storage&&(y+=w-wt),P===0&&(H=y),y+=X.storage}let N=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new N((y-H)/Float32Array.BYTES_PER_ELEMENT),D.__offset=H}}let S=y%w;return S>0&&(y+=w-S),b.__size=y,b.__cache={},this}function _(b,v){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=16,y.storage=48):b.isMatrix4?(y.boundary=16,y.storage=64):b.isTexture?Gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(y.boundary=16,y.storage=b.byteLength):Gt("WebGLRenderer: Unsupported uniform value type.",b),v===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function d(b){let v=b.target;v.removeEventListener("dispose",d),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(let b in s)n.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:g}}var ay=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gn=null;function oy(){return gn===null&&(gn=new ca(ay,16,16,Qn,Ji),gn.name="DFG_LUT",gn.minFilter=ui,gn.magFilter=ui,gn.wrapS=an,gn.wrapT=an,gn.generateMipmaps=!1,gn.needsUpdate=!0),gn}var Mr=class{constructor(t={}){let{canvas:e=rp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=_i}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let _=p,d=new Set([Gl,Hl,kl]),g=new Set([_i,Zi,yr,ws,Ol,Bl]),b=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,x=[],M=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,C=!1,D=null,L=null,B=null,H=null;this._outputColorSpace=Ve;let N=0,P=0,k=null,G=-1,X=null,tt=new Me,gt=new Me,wt=null,Y=new Ft(0),xt=0,Tt=e.width,Nt=e.height,_t=1,Ut=null,Ae=null,zt=new Me(0,0,Tt,Nt),Kt=new Me(0,0,Tt,Nt),le=!1,Q=new Xn,ct=new al,at=!1,Et=!1,pt=new oe,$t=new F,Lt=new Me,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function de(){return k===null?_t:1}let z=i;function ke(R,O){return e.getContext(R,O)}let ee,xe,ot,Fe,kt,qt,I,T,V,et,j,lt,ut,J,K,ht,At,U,Z,it,rt,mt,vt;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),z===null){let O="webgl2";if(z=ke(O,R),z===null)throw ke(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(R){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Ht("WebGLRenderer: "+R.message),R}function Vt(){ee=new __(z),ee.init(),rt=new ty(z,ee),xe=new o_(z,ee,t,rt),ot=new jv(z,ee),xe.reversedDepthBuffer&&u&&ot.buffers.depth.setReversed(!0),L=z.createFramebuffer(),B=z.createFramebuffer(),H=z.createFramebuffer(),Fe=new b_(z),kt=new Bv,qt=new Qv(z,ee,ot,kt,xe,rt,Fe),I=new x_(E),T=new yg(z),mt=new r_(z,T),V=new v_(z,T,Fe,mt),et=new S_(z,V,T,mt,Fe),U=new M_(z,xe,qt),K=new l_(kt),j=new Ov(E,I,ee,xe,mt,K),lt=new sy(E,kt),ut=new kv,J=new Xv(ee),At=new s_(E,I,ot,et,m,l),ht=new Kv(E,et,xe),vt=new ry(z,Fe,xe,ot),Z=new a_(z,ee,Fe),it=new y_(z,ee,Fe),Fe.programs=j.programs,E.capabilities=xe,E.extensions=ee,E.properties=kt,E.renderLists=ut,E.shadowMap=ht,E.state=ot,E.info=Fe}_!==_i&&(A=new E_(_,e.width,e.height,o,s,r));let nt=new Vu(E,z);this.xr=nt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let R=ee.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ee.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(R){R===void 0||R===_t||(_t=R,this.setSize(Tt,Nt,!1))},this.getSize=function(R){return R.set(Tt,Nt)},this.setSize=function(R,O,$=!0){if(nt.isPresenting){Gt("WebGLRenderer: Can't change size while VR device is presenting.");return}Tt=R,Nt=O,e.width=Math.floor(R*_t),e.height=Math.floor(O*_t),$===!0&&(e.style.width=R+"px",e.style.height=O+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,R,O)},this.getDrawingBufferSize=function(R){return R.set(Tt*_t,Nt*_t).floor()},this.setDrawingBufferSize=function(R,O,$){Tt=R,Nt=O,_t=$,e.width=Math.floor(R*$),e.height=Math.floor(O*$),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,R,O)},this.setEffects=function(R){if(_===_i){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let O=0;O<R.length;O++)if(R[O].isOutputPass===!0){Gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(tt)},this.getViewport=function(R){return R.copy(zt)},this.setViewport=function(R,O,$,W){R.isVector4?zt.set(R.x,R.y,R.z,R.w):zt.set(R,O,$,W),ot.viewport(tt.copy(zt).multiplyScalar(de()).round())},this.getScissor=function(R){return R.copy(Kt)},this.setScissor=function(R,O,$,W){R.isVector4?Kt.set(R.x,R.y,R.z,R.w):Kt.set(R,O,$,W),ot.scissor(gt.copy(Kt).multiplyScalar(de()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(R){ot.setScissorTest(le=R)},this.setOpaqueSort=function(R){Ut=R},this.setTransparentSort=function(R){Ae=R},this.getClearColor=function(R){return R.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(R=!0,O=!0,$=!0){let W=0;if(R){let q=!1;if(k!==null){let ft=k.texture.format;q=d.has(ft)}if(q){let ft=k.texture.type,Rt=g.has(ft),dt=At.getClearColor(),Mt=At.getClearAlpha(),Dt=dt.r,Wt=dt.g,re=dt.b;Rt?(b[0]=Dt,b[1]=Wt,b[2]=re,b[3]=Mt,z.clearBufferuiv(z.COLOR,0,b)):(v[0]=Dt,v[1]=Wt,v[2]=re,v[3]=Mt,z.clearBufferiv(z.COLOR,0,v))}else W|=z.COLOR_BUFFER_BIT}O&&(W|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),D=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),A!==null&&A.dispose(),At.dispose(),ut.dispose(),J.dispose(),qt.dispose(),kt.dispose(),I.dispose(),et.dispose(),V.dispose(),mt.dispose(),vt.dispose(),j.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",xf),nt.removeEventListener("sessionend",_f),as.stop()};function Yt(R){R.preventDefault(),ra("WebGLRenderer: Context Lost."),C=!0}function Pt(){ra("WebGLRenderer: Context Restored."),C=!1;let R=Fe.autoReset,O=ht.enabled,$=ht.autoUpdate,W=ht.needsUpdate,q=ht.type;Vt(),Fe.autoReset=R,ht.enabled=O,ht.autoUpdate=$,ht.needsUpdate=W,ht.type=q}function yt(R){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Zt(R){let O=R.target;O.removeEventListener("dispose",Zt),He(O)}function He(R){Fi(R),kt.remove(R)}function Fi(R){let O=kt.get(R).programs;O!==void 0&&(O.forEach(function($){j.releaseProgram($)}),(R.isShaderMaterial||R.isNodeMaterial)&&j.releaseShaderCache(R))}this.renderBufferDirect=function(R,O,$,W,q,ft){O===null&&(O=te);let Rt=q.isMesh&&q.matrixWorld.determinantAffine()<0,dt=Xm(R,O,$,W,q);ot.setMaterial(W,Rt);let Mt=$.index,Dt=1;if(W.wireframe===!0){if(Mt=V.getWireframeAttribute($),Mt===void 0)return;Dt=2}let Wt=$.drawRange,re=$.attributes.position,It=Wt.start*Dt,ie=(Wt.start+Wt.count)*Dt;ft!==null&&(It=Math.max(It,ft.start*Dt),ie=Math.min(ie,(ft.start+ft.count)*Dt)),Mt!==null?(It=Math.max(It,0),ie=Math.min(ie,Mt.count)):re!=null&&(It=Math.max(It,0),ie=Math.min(ie,re.count));let Oe=ie-It;if(Oe<0||Oe===1/0)return;mt.setup(q,W,dt,$,Mt);let Ee,_e=Z;if(Mt!==null&&(Ee=T.get(Mt),_e=it,_e.setIndex(Ee)),q.isMesh)W.wireframe===!0?(ot.setLineWidth(W.wireframeLinewidth*de()),_e.setMode(z.LINES)):_e.setMode(z.TRIANGLES);else if(q.isLine){let ei=W.linewidth;ei===void 0&&(ei=1),ot.setLineWidth(ei*de()),q.isLineSegments?_e.setMode(z.LINES):q.isLineLoop?_e.setMode(z.LINE_LOOP):_e.setMode(z.LINE_STRIP)}else q.isPoints?_e.setMode(z.POINTS):q.isSprite&&_e.setMode(z.TRIANGLES);if(q.isBatchedMesh)if(ee.get("WEBGL_multi_draw"))_e.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let ei=q._multiDrawStarts,Ct=q._multiDrawCounts,ci=q._multiDrawCount,pe=Mt?T.get(Mt).bytesPerElement:1,os=kt.get(W).currentProgram.getUniforms();for(let ii=0;ii<ci;ii++)os.setValue(z,"_gl_DrawID",ii),_e.render(ei[ii]/pe,Ct[ii])}else if(q.isInstancedMesh)_e.renderInstances(It,Oe,q.count);else if($.isInstancedBufferGeometry){let ei=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ct=Math.min($.instanceCount,ei);_e.renderInstances(It,Oe,Ct)}else _e.render(It,Oe)};function gf(R,O,$,W){D!==null&&R.isNodeMaterial&&D.setObject(W,R),at===!0&&K.setState(R,$,!1),R.transparent===!0&&R.side===ze&&R.forceSinglePass===!1?(R.side=ti,R.needsUpdate=!0,Or(R,O,W),R.side=Kn,R.needsUpdate=!0,Or(R,O,W),R.side=ze):Or(R,O,W)}this.compile=function(R,O,$=null){$===null&&($=R),D!==null&&D.renderStart(R,O,$),S=J.get($),S.init(O),M.push(S),$.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),R!==$&&R.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),S.setupLights(),D!==null&&D.updateLights(S.state.lightsArray),Et=this.localClippingEnabled,at=K.init(this.clippingPlanes,Et),at===!0&&K.setGlobalState(this.clippingPlanes,O),D!==null&&ht.render(S.state.shadowsArray,$,O);let W=new Set;return R.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ft=q.material;if(ft)if(Array.isArray(ft))for(let Rt=0;Rt<ft.length;Rt++){let dt=ft[Rt];gf(dt,$,O,q),W.add(dt)}else gf(ft,$,O,q),W.add(ft)}),S=M.pop(),D!==null&&D.renderEnd(),W},this.compileAsync=function(R,O,$=null){let W=this.compile(R,O,$);return new Promise(q=>{function ft(){if(W.forEach(function(Rt){let Mt=kt.get(Rt).currentProgram;(Mt===void 0||Mt.isReady())&&W.delete(Rt)}),W.size===0){q(R);return}setTimeout(ft,10)}ee.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let eh=null;function Wm(R){eh&&eh(R)}function xf(){as.stop()}function _f(){as.start()}let as=new Hp;as.setAnimationLoop(Wm),typeof self<"u"&&as.setContext(self),this.setAnimationLoop=function(R){eh=R,nt.setAnimationLoop(R),R===null?as.stop():as.start()},nt.addEventListener("sessionstart",xf),nt.addEventListener("sessionend",_f),this.render=function(R,O){if(O!==void 0&&O.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(R,O);let $=nt.enabled===!0&&nt.isPresenting===!0,W=A!==null&&(k===null||$)&&A.begin(E,k);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(O),O=nt.getCamera()),R.isScene===!0&&R.onBeforeRender(E,R,O,k),S=J.get(R,M.length),S.init(O),S.state.textureUnits=qt.getTextureUnits(),M.push(S),pt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ct.setFromArrayCamera(O):Q.setFromProjectionMatrix(pt,Ci,O.reversedDepth),Et=this.localClippingEnabled,at=K.init(this.clippingPlanes,Et),w=ut.get(R,x.length),w.init(),x.push(w),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let Rt=E.xr.getDepthSensingMesh();Rt!==null&&ih(Rt,O,-1/0,E.sortObjects)}ih(R,O,0,E.sortObjects),w.finish(),D!==null&&D.updateLights(S.state.lightsArray),E.sortObjects===!0&&w.sort(Ut,Ae),se=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,se&&At.addToRenderList(w,R),this.info.autoReset===!0&&this.info.reset(),at===!0&&K.beginShadows();let q=S.state.shadowsArray;if(ht.render(q,R,O),at===!0&&K.endShadows(),(W&&A.hasRenderPass())===!1){let Rt=w.opaque,dt=w.transmissive;if(S.setupLights(),O.isArrayCamera){let Mt=O.cameras;if(dt.length>0)for(let Dt=0,Wt=Mt.length;Dt<Wt;Dt++){let re=Mt[Dt];yf(Rt,dt,R,re)}se&&At.render(R);for(let Dt=0,Wt=Mt.length;Dt<Wt;Dt++){let re=Mt[Dt];vf(w,R,re,re.viewport)}}else dt.length>0&&yf(Rt,dt,R,O),se&&At.render(R),vf(w,R,O)}k!==null&&P===0&&(qt.updateMultisampleRenderTarget(k),qt.updateRenderTargetMipmap(k)),W&&A.end(E),R.isScene===!0&&R.onAfterRender(E,R,O),mt.resetDefaultState(),G=-1,X=null,M.pop(),M.length>0?(S=M[M.length-1],qt.setTextureUnits(S.state.textureUnits),at===!0&&K.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,D!==null&&D.renderEnd()};function ih(R,O,$,W){if(R.visible===!1)return;if(R.layers.test(O.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(O);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){let Rt=O.isArrayCamera?ct:Q;if(!R.frustumCulled||R.intersectsFrustum(Rt)){W&&Lt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(pt);let dt=et.update(R),Mt=R.material;Mt.visible&&w.push(R,dt,Mt,$,Lt.z,null,O)}}else if(R.isMesh||R.isLine||R.isPoints){let Rt=O.isArrayCamera?ct:Q;if(!R.frustumCulled||R.intersectsFrustum(Rt)){let dt=et.update(R),Mt=R.material;if(W&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Lt.copy(R.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Lt.copy(dt.boundingSphere.center)),Lt.applyMatrix4(R.matrixWorld).applyMatrix4(pt)),Array.isArray(Mt)){let Dt=dt.groups;for(let Wt=0,re=Dt.length;Wt<re;Wt++){let It=Dt[Wt],ie=Mt[It.materialIndex];ie&&ie.visible&&w.push(R,dt,ie,$,Lt.z,It,O)}}else Mt.visible&&w.push(R,dt,Mt,$,Lt.z,null,O)}}}let ft=R.children;for(let Rt=0,dt=ft.length;Rt<dt;Rt++)ih(ft[Rt],O,$,W)}function vf(R,O,$,W){let{opaque:q,transmissive:ft,transparent:Rt}=R;S.setupLightsView($),at===!0&&K.setGlobalState(E.clippingPlanes,$),W&&ot.viewport(tt.copy(W)),q.length>0&&no(q,O,$),ft.length>0&&no(ft,O,$),Rt.length>0&&no(Rt,O,$),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function yf(R,O,$,W){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let It=ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new Si(1,1,{generateMipmaps:!0,type:It?Ji:_i,minFilter:Ss,samples:Math.max(4,xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ae.workingColorSpace})}let ft=S.state.transmissionRenderTarget[W.id],Rt=W.viewport||tt;ft.setSize(Rt.z*E.transmissionResolutionScale,Rt.w*E.transmissionResolutionScale);let dt=E.getRenderTarget(),Mt=E.getActiveCubeFace(),Dt=E.getActiveMipmapLevel();E.setRenderTarget(ft),E.getClearColor(Y),xt=E.getClearAlpha(),xt<1&&E.setClearColor(16777215,.5),E.clear(),se&&At.render($);let Wt=E.toneMapping;E.toneMapping=pn;let re=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),at===!0&&K.setGlobalState(E.clippingPlanes,W),no(R,$,W),qt.updateMultisampleRenderTarget(ft),qt.updateRenderTargetMipmap(ft),ee.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let ie=0,Oe=O.length;ie<Oe;ie++){let Ee=O[ie],{object:_e,geometry:ei,material:Ct,group:ci}=Ee;if(Ct.side===ze&&_e.layers.test(W.layers)){let pe=Ct.side;Ct.side=ti,Ct.needsUpdate=!0,bf(_e,$,W,ei,Ct,ci),Ct.side=pe,Ct.needsUpdate=!0,It=!0}}It===!0&&(qt.updateMultisampleRenderTarget(ft),qt.updateRenderTargetMipmap(ft))}E.setRenderTarget(dt,Mt,Dt),E.setClearColor(Y,xt),re!==void 0&&(W.viewport=re),E.toneMapping=Wt}function no(R,O,$){let W=O.isScene===!0?O.overrideMaterial:null;for(let q=0,ft=R.length;q<ft;q++){let Rt=R[q],{object:dt,geometry:Mt,group:Dt}=Rt,Wt=Rt.material;Wt.allowOverride===!0&&W!==null&&(Wt=W),dt.layers.test($.layers)&&bf(dt,O,$,Mt,Wt,Dt)}}function bf(R,O,$,W,q,ft){D!==null&&q.isNodeMaterial&&D.setObject(R,q),R.onBeforeRender(E,O,$,W,q,ft),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),q.onBeforeRender(E,O,$,W,R,ft),q.transparent===!0&&q.side===ze&&q.forceSinglePass===!1?(q.side=ti,q.needsUpdate=!0,E.renderBufferDirect($,O,W,q,R,ft),q.side=Kn,q.needsUpdate=!0,E.renderBufferDirect($,O,W,q,R,ft),q.side=ze):E.renderBufferDirect($,O,W,q,R,ft),R.onAfterRender(E,O,$,W,q,ft)}function Mf(R){let O=0;for(let $ of R)$.texture!==null&&O++;return O}function Or(R,O,$){O.isScene!==!0&&(O=te);let W=kt.get(R),q=S.state.lights,ft=S.state.shadowsArray,Rt=q.state.version,dt=j.getParameters(R,q.state,ft,O,$,S.state.lightProbeGridArray),Mt=j.getProgramCacheKey(dt),Dt=W.programs;W.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let Wt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;W.envMap=I.get(R.envMap||W.environment,Wt),W.envMapRotation=W.environment!==null&&R.envMap===null?O.environmentRotation:R.envMapRotation,Dt===void 0&&(R.addEventListener("dispose",Zt),Dt=new Map,W.programs=Dt,W.programVariants=new Map);let re=Dt.get(Mt);if(re!==void 0){if(W.currentProgram===re&&W.lightsStateVersion===Rt)return wf(R,dt),re}else dt.uniforms=j.getUniforms(R),D!==null&&R.isNodeMaterial&&D.build(R,$,dt),R.onBeforeCompile(dt,E),re=j.acquireProgram(dt,Mt),Dt.set(Mt,re),W.uniforms=dt.uniforms;let It=W.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(It.clippingPlanes=K.uniform),wf(R,dt),W.needsLights=Ym(R),W.lightsStateVersion=Rt,W.needsLights&&(It.ambientLightColor.value=q.state.ambient,It.sunLights.value=q.state.sun,It.sunLightShadows.value=q.state.sunShadow,It.directionalLights.value=q.state.directional,It.directionalLightShadows.value=q.state.directionalShadow,It.spotLights.value=q.state.spot,It.spotLightShadows.value=q.state.spotShadow,It.rectAreaLights.value=q.state.rectArea,It.ltc_1.value=q.state.rectAreaLTC1,It.ltc_2.value=q.state.rectAreaLTC2,It.pointLights.value=q.state.point,It.pointLightShadows.value=q.state.pointShadow,It.hemisphereLights.value=q.state.hemi,It.sunShadowMatrix.value=q.state.sunShadowMatrix,It.sunShadowCascade.value=q.state.sunShadowCascade,It.directionalShadowMatrix.value=q.state.directionalShadowMatrix,It.spotLightMatrix.value=q.state.spotLightMatrix,It.spotLightMap.value=q.state.spotLightMap,It.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=Mf(S.state.lightProbeGridArray),W.currentProgram=re,W.uniformsList=null,re}function qm(R,O,$,W,q){let ft=kt.get(R),Rt=ft.currentProgram.id+","+W+","+q,dt=ft.programVariants.get(Rt);return dt===void 0?(dt=Or(R,O,$),ft.programVariants.set(Rt,dt)):(ft.currentProgram=dt,ft.uniformsList=null,ft.outputColorSpace=W,ft.toneMapping=q),dt}function Sf(R){if(R.uniformsList===null){let O=R.currentProgram.getUniforms();R.uniformsList=br.seqWithValue(O.seq,R.uniforms)}return R.uniformsList}function wf(R,O){let $=kt.get(R);$.outputColorSpace=O.outputColorSpace,$.batching=O.batching,$.batchingColor=O.batchingColor,$.instancing=O.instancing,$.instancingColor=O.instancingColor,$.instancingMorph=O.instancingMorph,$.skinning=O.skinning,$.morphTargets=O.morphTargets,$.morphNormals=O.morphNormals,$.morphColors=O.morphColors,$.morphTargetsCount=O.morphTargetsCount,$.numClippingPlanes=O.numClippingPlanes,$.numIntersection=O.numClipIntersection,$.vertexAlphas=O.vertexAlphas,$.vertexTangents=O.vertexTangents,$.toneMapping=O.toneMapping}function Xm(R,O,$,W,q){O.isScene!==!0&&(O=te),qt.resetTextureUnits();let ft=O.fog,Rt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,dt=k===null?E.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:ae.workingColorSpace,Mt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Dt=I.get(W.envMap||Rt,Mt),Wt=W.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,re=!!$.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),It=!!$.morphAttributes.position,ie=!!$.morphAttributes.normal,Oe=!!$.morphAttributes.color,Ee=pn;W.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Ee=E.toneMapping);let _e=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ei=_e!==void 0?_e.length:0,Ct=kt.get(W),ci=S.state.lights;if(at===!0&&(Et===!0||R!==X)){let Re=R===X&&W.id===G;K.setState(W,R,Re)}let pe=!1,os=!1;W.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==ci.state.version||q.isBatchedMesh&&Ct.batching===!1||!q.isBatchedMesh&&Ct.batching===!0||q.isBatchedMesh&&Ct.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ct.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ct.instancing===!1||!q.isInstancedMesh&&Ct.instancing===!0||q.isSkinnedMesh&&Ct.skinning===!1||!q.isSkinnedMesh&&Ct.skinning===!0||q.isInstancedMesh&&Ct.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ct.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ct.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ct.instancingMorph===!1&&q.morphTexture!==null||Ct.envMap!==Dt||W.fog===!0&&Ct.fog!==ft||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==K.numPlanes||Ct.numIntersection!==K.numIntersection)||Ct.vertexAlphas!==Wt||Ct.vertexTangents!==re||Ct.morphTargets!==It||Ct.morphNormals!==ie||Ct.morphColors!==Oe||Ct.morphTargetsCount!==ei||Ct.numLightProbeGrids!==Mf(S.state.lightProbeGridArray)?pe=!0:(Ct.outputColorSpace!==dt||Ct.toneMapping!==Ee)&&(os=!0):(pe=!0,Ct.__version=W.version);let ii=Ct.currentProgram;(pe===!0||os===!0)&&(ii=os===!0?qm(W,O,q,dt,Ee):Or(W,O,q),D&&W.isNodeMaterial&&D.onUpdateProgram(W,ii,Ct));let so=!1,Bn=!1,ls=!1,ce=ii.getUniforms(),Je=Ct.uniforms;if(ot.useProgram(ii.program)&&(so=!0,Bn=!0,ls=!0),W.id!==G&&(G=W.id,Bn=!0),so||X!==R){ot.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ce.setValue(z,"projectionMatrix",R.projectionMatrix),ce.setValue(z,"viewMatrix",R.matrixWorldInverse);let qe=ce.map.cameraPosition;qe!==void 0&&qe.setValue(z,$t.setFromMatrixPosition(R.matrixWorld)),xe.logarithmicDepthBuffer&&ce.setValue(z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ce.setValue(z,"isOrthographic",R.isOrthographicCamera===!0),X!==R&&(X=R,Bn=!0,ls=!0)}if(Ct.needsLights&&(ci.state.sunShadowMap.length>0&&ce.setValue(z,"sunShadowMap",ci.state.sunShadowMap,qt),ci.state.directionalShadowMap.length>0&&ce.setValue(z,"directionalShadowMap",ci.state.directionalShadowMap,qt),ci.state.spotShadowMap.length>0&&ce.setValue(z,"spotShadowMap",ci.state.spotShadowMap,qt),ci.state.pointShadowMap.length>0&&ce.setValue(z,"pointShadowMap",ci.state.pointShadowMap,qt)),q.isSkinnedMesh){ce.setOptional(z,q,"bindMatrix"),ce.setOptional(z,q,"bindMatrixInverse");let Re=q.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),ce.setValue(z,"boneTexture",Re.boneTexture,qt))}q.isBatchedMesh&&(ce.setOptional(z,q,"batchingTexture"),ce.setValue(z,"batchingTexture",q._matricesTexture,qt),ce.setOptional(z,q,"batchingIdTexture"),ce.setValue(z,"batchingIdTexture",q._indirectTexture,qt),ce.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&ce.setValue(z,"batchingColorTexture",q._colorsTexture,qt));let Oi=$.morphAttributes;if((Oi.position!==void 0||Oi.normal!==void 0||Oi.color!==void 0)&&U.update(q,$,ii),(Bn||Ct.receiveShadow!==q.receiveShadow)&&(Ct.receiveShadow=q.receiveShadow,ce.setValue(z,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(Je.envMapIntensity.value=O.environmentIntensity),Je.dfgLUT!==void 0&&(Je.dfgLUT.value=oy()),Bn){if(ce.setValue(z,"toneMappingExposure",E.toneMappingExposure),Ct.needsLights&&$m(Je,ls),ft&&W.fog===!0&&lt.refreshFogUniforms(Je,ft),lt.refreshMaterialUniforms(Je,W,_t,Nt,S.state.transmissionRenderTarget[R.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let Re=y,qe=0;for(let en of S.state.lightProbeGridArray)en.texture!==null&&(Re.textures[qe]=en.texture,Re.min[qe]=en.boundingBox.min,Re.max[qe]=en.boundingBox.max,Re.resolution[qe]=en.resolution,Re.intensity[qe]=en.intensity,qe++);for(let en in Re)Re[en].length=qe;Je.probesSH.value=Re.textures,Je.probesMin.value=Re.min,Je.probesMax.value=Re.max,Je.probesResolution.value=Re.resolution,Je.probesIntensity.value=Re.intensity}br.upload(z,Sf(Ct),Je,qt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(br.upload(z,Sf(Ct),Je,qt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ce.setValue(z,"center",q.center),ce.setValue(z,"modelViewMatrix",q.modelViewMatrix),ce.setValue(z,"normalMatrix",q.normalMatrix),ce.setValue(z,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let Re=W.uniformsGroups;for(let qe=0,en=Re.length;qe<en;qe++){let Tf=Re[qe];vt.update(Tf,ii),vt.bind(Tf,ii)}}return ii}function $m(R,O){R.ambientLightColor.needsUpdate=O,R.sunLights.needsUpdate=O,R.sunLightShadows.needsUpdate=O,R.directionalLights.needsUpdate=O,R.directionalLightShadows.needsUpdate=O,R.pointLights.needsUpdate=O,R.pointLightShadows.needsUpdate=O,R.spotLights.needsUpdate=O,R.spotLightShadows.needsUpdate=O,R.rectAreaLights.needsUpdate=O,R.hemisphereLights.needsUpdate=O}function Ym(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(R,O,$){let W=kt.get(R);W.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),kt.get(R.texture).__webglTexture=O,kt.get(R.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:$,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,O){let $=kt.get(R);$.__webglFramebuffer=O,$.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(R,O=0,$=0){k=R,N=O,P=$;let W=null,q=!1,ft=!1;if(R){let dt=kt.get(R);if(dt.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(z.FRAMEBUFFER,dt.__webglFramebuffer),tt.copy(R.viewport),gt.copy(R.scissor),wt=R.scissorTest,ot.viewport(tt),ot.scissor(gt),ot.setScissorTest(wt),G=-1;return}else if(dt.__webglFramebuffer===void 0)qt.setupRenderTarget(R);else if(dt.__hasExternalTextures)qt.rebindTextures(R,kt.get(R.texture).__webglTexture,kt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Wt=R.depthTexture;if(dt.__boundDepthTexture!==Wt){if(Wt!==null&&kt.has(Wt)&&(R.width!==Wt.image.width||R.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(R)}}let Mt=R.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(ft=!0);let Dt=kt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Dt[O])?W=Dt[O][$]:W=Dt[O],q=!0):R.samples>0&&qt.useMultisampledRTT(R)===!1?W=kt.get(R).__webglMultisampledFramebuffer:Array.isArray(Dt)?W=Dt[$]:W=Dt,tt.copy(R.viewport),gt.copy(R.scissor),wt=R.scissorTest}else tt.copy(zt).multiplyScalar(_t).round(),gt.copy(Kt).multiplyScalar(_t).round(),wt=le;if($!==0&&(W=L),ot.bindFramebuffer(z.FRAMEBUFFER,W)&&ot.drawBuffers(R,W),ot.viewport(tt),ot.scissor(gt),ot.setScissorTest(wt),q){let dt=kt.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,dt.__webglTexture,$)}else if(ft){let dt=O;for(let Mt=0;Mt<R.textures.length;Mt++){let Dt=kt.get(R.textures[Mt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Mt,Dt.__webglTexture,$,dt)}}else if(R!==null&&$!==0){let dt=kt.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,dt.__webglTexture,$)}G=-1};function Ef(R){let O=kt.get(R);return(O.__readFormat!==R.format||O.__readType!==R.type)&&(O.__readFormat=R.format,O.__readType=R.type,O.__formatReadable=xe.textureFormatReadable(R.format),O.__typeReadable=xe.textureTypeReadable(R.type)),O}this.readRenderTargetPixels=function(R,O,$,W,q,ft,Rt,dt=0){if(!(R&&R.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=kt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Rt!==void 0&&(Mt=Mt[Rt]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){let Dt=ot.getBoundFramebuffer(z.READ_FRAMEBUFFER);ot.bindFramebuffer(z.READ_FRAMEBUFFER,Mt);try{let Wt=R.textures[dt],re=Wt.format,It=Wt.type;R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+dt);let ie=Ef(Wt);if(ie.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ie.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=R.width-W&&$>=0&&$<=R.height-q&&z.readPixels(O,$,W,q,rt.convert(re),rt.convert(It),ft)}finally{ot.bindFramebuffer(z.READ_FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(R,O,$,W,q,ft,Rt,dt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=kt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Rt!==void 0&&(Mt=Mt[Rt]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(O>=0&&O<=R.width-W&&$>=0&&$<=R.height-q){let Dt=ot.getBoundFramebuffer(z.READ_FRAMEBUFFER);ot.bindFramebuffer(z.READ_FRAMEBUFFER,Mt);let Wt=R.textures[dt],re=Wt.format,It=Wt.type;R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+dt);let ie=Ef(Wt);if(ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Oe=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Oe),z.bufferData(z.PIXEL_PACK_BUFFER,ft.byteLength,z.STREAM_READ),z.readPixels(O,$,W,q,rt.convert(re),rt.convert(It),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(z.READ_FRAMEBUFFER,Dt);let Ee=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await op(z,Ee,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Oe),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ft),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Oe),z.deleteSync(Ee),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,O=null,$=0){let W=Math.pow(2,-$),q=Math.floor(R.image.width*W),ft=Math.floor(R.image.height*W),Rt=O!==null?O.x:0,dt=O!==null?O.y:0;qt.setTexture2D(R,0),ot.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,$,0,0,Rt,dt,q,ft),ot.unbindTexture()},this.copyTextureToTexture=function(R,O,$=null,W=null,q=0,ft=0){let Rt,dt,Mt,Dt,Wt,re,It,ie,Oe,Ee=R.isCompressedTexture?R.mipmaps[ft]:R.image;if($!==null)Rt=$.max.x-$.min.x,dt=$.max.y-$.min.y,Mt=$.isBox3?$.max.z-$.min.z:1,Dt=$.min.x,Wt=$.min.y,re=$.isBox3?$.min.z:0;else{let ce=Math.pow(2,-q);Rt=Math.floor(R.width*ce),dt=Math.floor(R.height*ce),R.isDataArrayTexture?Mt=Ee.depth:R.isData3DTexture?Mt=Math.floor(Ee.depth*ce):Mt=1,Dt=0,Wt=0,re=0}W!==null?(It=W.x,ie=W.y,Oe=W.z):(It=0,ie=0,Oe=0);let _e=rt.convert(O.format),ei=rt.convert(O.type),Ct;O.isData3DTexture?(qt.setTexture3D(O,0),Ct=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(qt.setTexture2DArray(O,0),Ct=z.TEXTURE_2D_ARRAY):(qt.setTexture2D(O,0),Ct=z.TEXTURE_2D),ot.activeTexture(z.TEXTURE0),ot.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),ot.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ot.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let ci=ot.getParameter(z.UNPACK_ROW_LENGTH),pe=ot.getParameter(z.UNPACK_IMAGE_HEIGHT),os=ot.getParameter(z.UNPACK_SKIP_PIXELS),ii=ot.getParameter(z.UNPACK_SKIP_ROWS),so=ot.getParameter(z.UNPACK_SKIP_IMAGES);ot.pixelStorei(z.UNPACK_ROW_LENGTH,Ee.width),ot.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ee.height),ot.pixelStorei(z.UNPACK_SKIP_PIXELS,Dt),ot.pixelStorei(z.UNPACK_SKIP_ROWS,Wt),ot.pixelStorei(z.UNPACK_SKIP_IMAGES,re);let Bn=R.isDataArrayTexture||R.isData3DTexture,ls=O.isDataArrayTexture||O.isData3DTexture;if(R.isDepthTexture){let ce=kt.get(R),Je=kt.get(O),Oi=kt.get(ce.__renderTarget),Re=kt.get(Je.__renderTarget);ot.bindFramebuffer(z.READ_FRAMEBUFFER,Oi.__webglFramebuffer),ot.bindFramebuffer(z.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let qe=0;qe<Mt;qe++)Bn&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,kt.get(R).__webglTexture,q,re+qe),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,kt.get(O).__webglTexture,ft,Oe+qe)),z.blitFramebuffer(Dt,Wt,Dt+Rt,Wt+dt,It,ie,It+Rt,ie+dt,z.DEPTH_BUFFER_BIT,z.NEAREST);ot.bindFramebuffer(z.READ_FRAMEBUFFER,null),ot.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(q!==0||R.isRenderTargetTexture||kt.has(R)){let ce=kt.get(R),Je=kt.get(O);ot.bindFramebuffer(z.READ_FRAMEBUFFER,B),ot.bindFramebuffer(z.DRAW_FRAMEBUFFER,H);for(let Oi=0;Oi<Mt;Oi++)Bn?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ce.__webglTexture,q,re+Oi):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ce.__webglTexture,q),ls?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Je.__webglTexture,ft,Oe+Oi):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Je.__webglTexture,ft),q!==0?z.blitFramebuffer(Dt,Wt,Dt+Rt,Wt+dt,It,ie,It+Rt,ie+dt,z.COLOR_BUFFER_BIT,z.NEAREST):ls?z.copyTexSubImage3D(Ct,ft,It,ie,Oe+Oi,Dt,Wt,Rt,dt):z.copyTexSubImage2D(Ct,ft,It,ie,Dt,Wt,Rt,dt);ot.bindFramebuffer(z.READ_FRAMEBUFFER,null),ot.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ls?R.isDataTexture||R.isData3DTexture?z.texSubImage3D(Ct,ft,It,ie,Oe,Rt,dt,Mt,_e,ei,Ee.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(Ct,ft,It,ie,Oe,Ee.width,Ee.height,Mt,_e,Ee.data):z.texSubImage3D(Ct,ft,It,ie,Oe,Rt,dt,Mt,_e,ei,Ee):R.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ft,It,ie,Rt,dt,_e,ei,Ee.data):R.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ft,It,ie,Ee.width,Ee.height,_e,Ee.data):z.texSubImage2D(z.TEXTURE_2D,ft,It,ie,Rt,dt,_e,ei,Ee);ot.pixelStorei(z.UNPACK_ROW_LENGTH,ci),ot.pixelStorei(z.UNPACK_IMAGE_HEIGHT,pe),ot.pixelStorei(z.UNPACK_SKIP_PIXELS,os),ot.pixelStorei(z.UNPACK_SKIP_ROWS,ii),ot.pixelStorei(z.UNPACK_SKIP_IMAGES,so),ft===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&z.generateMipmap(Ct),ot.unbindTexture()},this.initRenderTarget=function(R){kt.get(R).__webglFramebuffer===void 0&&qt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?qt.setTextureCube(R,0):R.isData3DTexture?qt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?qt.setTexture2DArray(R,0):qt.setTexture2D(R,0),ot.unbindTexture()},this.resetState=function(){N=0,P=0,k=null,ot.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};function ue(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new he;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let f=n[h],u=0,p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,f=[];for(let u=0;u<n.length;++u){let p=n[u].index;for(let m=0;m<p.count;++m)f.push(p.getX(m)+h);h+=n[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=jp(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let p=[];for(let _=0;_<a[h].length;++_)p.push(a[h][_][u]);let m=jp(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function jp(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?pi:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new be(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,p=h.count;u<p;u++)for(let m=0;m<e;m++){let _=h.getComponent(u,m);o.setComponent(u+f,m,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var ly=new Float64Array(1),d2=new Int32Array(ly.buffer);var Xa=(n,t,e=7,i=2)=>`<circle cx="${n}" cy="${t}" r="${e}" fill="#fff"/><circle cx="${n+i}" cy="${t+1}" r="${e*.55}" fill="#1b1512"/>`,_n=(n=50,t=13,e,i)=>Xa(50-t,n,e,i)+Xa(50+t,n,e,i),qa=(n=66,t=12,e="#1b1512")=>`<path d="M${50-t} ${n}q${t} ${t*1.1} ${t*2} 0" fill="none" stroke="${e}" stroke-width="4" stroke-linecap="round"/>`,Rc=(n=63,t=13)=>`<path d="M${50-t} ${n}h${t*2}q-2 ${t*1.2} -${t} ${t*1.2}t-${t} -${t*1.2}z" fill="#5a1420"/><path d="M${50-t+2} ${n}h${t*2-4}v4h-${t*2-4}z" fill="#fff"/>`,Qp=(n=62,t="#ff6b5e")=>`<circle cx="26" cy="${n}" r="5" fill="${t}" opacity=".5"/><circle cx="74" cy="${n}" r="5" fill="${t}" opacity=".5"/>`,tm=[{name:"Uva",bg:"#2f6b3c",art:`<path d="M50 22q-2-10 6-16" stroke="#7a4a22" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M52 18q14-14 28-4q-12 12-28 4z" fill="#6fae3a"/><circle cx="50" cy="56" r="35" fill="#c4e05a"/><ellipse cx="36" cy="37" rx="9" ry="5" fill="#eef9b0" transform="rotate(-32 36 37)"/>${_n(54)}${Rc(66)}`},{name:"Gamba",bg:"#0f6c7a",art:`<path d="M36 26Q22 2 8 12M62 26Q78 0 92 14" stroke="#d8452e" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M50 18c26 0 34 20 32 42S64 92 44 90c10-6 10-10 6-14C28 76 18 62 18 48S30 18 50 18z" fill="#ff7a59"/><path d="M80 48q-10 6-24 4M80 62q-10 4-22 0M74 76q-8 0-16-6" stroke="#d8452e" stroke-width="4" fill="none" stroke-linecap="round"/>${Xa(34,42,8,-2)}${Xa(54,38,8,-2)}<path d="M28 58q10 8 20 0" stroke="#5a1420" stroke-width="4" fill="none" stroke-linecap="round"/>`},{name:"Corcho",bg:"#7b2436",art:`<path d="M24 34q0-20 26-20t26 20l-8 12H32z" fill="#e2b47c"/><path d="M32 46h36l6 40q-24 10-48 0z" fill="#d19a5b"/><path d="M30 44h40" stroke="#a9743a" stroke-width="4"/><g fill="#a9743a"><circle cx="40" cy="26" r="2.5"/><circle cx="60" cy="24" r="2"/><circle cx="34" cy="78" r="2.5"/><circle cx="66" cy="74" r="2.5"/></g>${_n(56,11,7,0)}${qa(70,9)}`},{name:"Polvor\xF3n",bg:"#a63d6f",art:`<path d="M10 44l14 6-14 14zM90 44l-14 6 14 14z" fill="#fff3d6"/><rect x="18" y="26" width="64" height="56" rx="26" fill="#f7dfb0"/><path d="M24 38q26-16 52 0" stroke="#fff8e6" stroke-width="7" fill="none" stroke-linecap="round"/><g fill="#c98d4b"><circle cx="34" cy="74" r="2"/><circle cx="66" cy="72" r="2.4"/><circle cx="52" cy="78" r="2"/></g>${_n(52,12)}${Qp(62)}${qa(63,8)}`},{name:"Aceituna",bg:"#c94f2c",art:`<ellipse cx="50" cy="54" rx="31" ry="37" fill="#7d9a34"/><ellipse cx="50" cy="20" rx="10" ry="7" fill="#e2422f"/><ellipse cx="36" cy="34" rx="7" ry="4" fill="#b8cf70" transform="rotate(-35 36 34)"/>${_n(50,12)}<path d="M31 40l12 4M69 40l-12 4" stroke="#35430f" stroke-width="4" stroke-linecap="round"/>${qa(68,9)}`},{name:"Turr\xF3n",bg:"#e0a92e",art:`<rect x="17" y="20" width="66" height="66" rx="9" fill="#8a4a24"/><rect x="17" y="20" width="66" height="14" rx="7" fill="#fff0d0"/><g fill="#f1cf94"><ellipse cx="29" cy="74" rx="6" ry="4"/><ellipse cx="73" cy="78" rx="6" ry="4" transform="rotate(-30 73 78)"/><ellipse cx="72" cy="42" rx="5" ry="3"/></g>${_n(53,13)}${Rc(66,11)}`},{name:"Rosc\xF3n",bg:"#3d4fa3",art:`<circle cx="50" cy="52" r="36" fill="#dd9a4c"/><path d="M20 38a36 36 0 0 1 60 0l-8 4a26 26 0 0 0-44 0z" fill="#fff4dc"/><g><circle cx="30" cy="28" r="5" fill="#e2422f"/><circle cx="50" cy="20" r="5" fill="#5fae48"/><circle cx="70" cy="28" r="5" fill="#f28a1e"/></g>${_n(54,13)}<circle cx="50" cy="72" r="7" fill="#5a1420"/>`},{name:"Burbuja",bg:"#174f73",art:`<circle cx="50" cy="52" r="36" fill="#9fdcee"/><path d="M24 44a28 28 0 0 1 18-20" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="83" cy="20" r="7" fill="#9fdcee"/><circle cx="93" cy="36" r="4" fill="#9fdcee"/>${_n(52,13,8)}${qa(68,8)}${Qp(66,"#ff9ec0")}`},{name:"Croqueta",bg:"#2d7d6b",art:`<rect x="22" y="14" width="56" height="76" rx="28" fill="#c97a26"/><g fill="#eaa94c"><circle cx="34" cy="30" r="3"/><circle cx="52" cy="22" r="3"/><circle cx="68" cy="34" r="3"/><circle cx="30" cy="66" r="3"/><circle cx="70" cy="70" r="3"/><circle cx="50" cy="82" r="3"/><circle cx="60" cy="40" r="2"/></g>${_n(48,11)}${Rc(62,10)}`},{name:"Carb\xF3n",bg:"#d9d2c3",art:`<path d="M28 22l26-10 26 18 8 32-18 24-36 4-22-22 2-28z" fill="#2c2a33"/><path d="M28 22l14 14 38-6M42 36l-8 20" stroke="#4d4a58" stroke-width="4" fill="none"/>${_n(54,13,8)}<path d="M38 74q12-9 24 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`},{name:"Mandarina",bg:"#5b3a8c",art:`<circle cx="50" cy="56" r="34" fill="#ff9326"/><path d="M50 24q-10-16-26-10q6 14 26 10z" fill="#4c9a3c"/><g fill="#d96f0c"><circle cx="28" cy="70" r="2"/><circle cx="72" cy="72" r="2"/><circle cx="64" cy="34" r="2"/></g>${Xa(37,52)}<path d="M57 53q7-7 14 0" stroke="#1b1512" stroke-width="4" fill="none" stroke-linecap="round"/>${qa(66,12)}`},{name:"Campana",bg:"#1f7f8e",art:`<circle cx="50" cy="84" r="8" fill="#b57a10"/><path d="M50 12c22 0 26 20 27 38l10 24q-37 12-74 0l10-24c1-18 5-38 27-38z" fill="#f4c23c"/><path d="M34 26q-6 8-6 20" stroke="#fff0b8" stroke-width="6" fill="none" stroke-linecap="round"/>${_n(48,12)}${Rc(60,10)}`}],Ts=n=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="256" height="256"><circle cx="50" cy="50" r="50" fill="${tm[n].bg}"/><g transform="translate(9 9) scale(.82)">${tm[n].art}</g></svg>`,As=n=>"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(n),em=["#e4412f","#f2b632","#3fa7d6","#7fc241","#f277a8","#ff8330","#8f6be0","#20b39a","#f5efe0","#c23b78","#4c66d9","#a3642f"],Ic=[{name:"Rojos",c:"#e4412f"},{name:"Dorados",c:"#f2b632"},{name:"Azules",c:"#3fa7d6"},{name:"Verdes",c:"#7fc241"}],We=n=>n.team>=0?Ic[n.team].c:em[n.n%em.length],Un=(n,t)=>`<path d="${n}" fill="${t}" stroke="#fff" stroke-width="4" stroke-linejoin="round" paint-order="stroke"/>`,cy={cava:`${Un("M32 5l22 22v13L32 19 10 40V27z","#ffd23f")}${Un("M32 25l22 22v13L32 39 10 60V47z","#ff7a2f")}`,uva:'<circle cx="32" cy="34" r="23" fill="none" stroke="#fff" stroke-width="9"/><circle cx="32" cy="34" r="23" fill="none" stroke="#1b1512" stroke-width="4"/><path d="M32 2v16M32 50v14M0 34h16M48 34h16" stroke="#fff" stroke-width="9"/><path d="M32 4v13M32 51v11M2 34h13M49 34h13" stroke="#1b1512" stroke-width="4"/><circle cx="32" cy="35" r="12.5" fill="#b6dc3c"/><ellipse cx="27.5" cy="30" rx="4" ry="2.4" fill="#f3fbc4" transform="rotate(-35 27.500 30)"/><path d="M32 23q0-6 6-7" stroke="#6a3f1c" stroke-width="3.5" fill="none" stroke-linecap="round"/>',turron:`${Un("M8 47q-6-9 5-11 2-9 12-6 7-7 15-1 11-3 12 7 11 3 5 12-3 8-12 6-7 7-15 2-9 5-13-2-7 1-9-7z","#8a4a24")}<path d="M16 26l17-9 16 8-17 9z" fill="#fff0d0"/><path d="M16 26l16 8v13l-16-8z" fill="#c9884c"/><path d="M32 34l17-9v13l-17 9z" fill="#a9693d"/><g fill="#fff0d0"><circle cx="22" cy="35" r="2.4"/><circle cx="28" cy="41" r="2"/><circle cx="41" cy="36" r="2.4"/></g><path d="M9 14l5 6M32 5v7M55 14l-5 6" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>`,confeti:`${Un("M3 33q13-18 29-18t29 18q-13 18-29 18T3 33z","#fff")}<circle cx="32" cy="33" r="12" fill="#2b2a33"/><circle cx="36" cy="29" r="3.5" fill="#fff"/><path d="M9 58L55 8" stroke="#fff" stroke-width="13" stroke-linecap="round"/><path d="M9 58L55 8" stroke="#e4412f" stroke-width="7" stroke-linecap="round"/><g><rect x="8" y="9" width="8" height="8" fill="#ffd23f" transform="rotate(20 12 13)"/><rect x="50" y="48" width="8" height="8" fill="#5ec8ff" transform="rotate(35 54 52)"/><circle cx="26" cy="7" r="4" fill="#ff8ac0"/><circle cx="38" cy="58" r="4" fill="#8fe04a"/></g>`,burbuja:`${Un("M32 4l23 8v18q0 20-23 31Q9 50 9 30V12z","#38b6ff")}<path d="M32 10l17 6v14q0 15-17 24z" fill="#1d8fe0"/><path d="M17 19v10q0 7 5 13" stroke="#d9f5ff" stroke-width="5" fill="none" stroke-linecap="round"/>`,campana:`${Un("M5 55q0-7 7-7h30q9 0 9-9V24q0-7 6-7t6 7q0 7-1 12-3 21-20 21H8q-3 0-3-2z","#f4c26a")}<circle cx="25" cy="32" r="20" fill="#e4572f" stroke="#fff" stroke-width="4"/><path d="M25 33q0-5 5-4 6 2 3 9-5 7-13 3-9-7-3-17 8-9 18-3" fill="none" stroke="#ffd9a8" stroke-width="4" stroke-linecap="round"/><path d="M54 19l-3-11M60 19l3-11" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M54 19l-3-11M60 19l3-11" stroke="#c98d3a" stroke-width="2.5" stroke-linecap="round"/><circle cx="57" cy="25" r="2.4" fill="#1b1512"/>`,cohete:`<g transform="rotate(45 32 32)">${Un("M25 48q7 22 14 0z","#ffd23f")}${Un("M20 32L8 47v8l14-6zM44 32l12 15v8l-14-6z","#c92f20")}${Un("M32-3q15 12 13 33 0 12-4 20H23q-4-8-4-20Q17 9 32-3z","#ff5140")}<path d="M32-3q9 7 12 18H20q3-11 12-18z" fill="#fff"/><circle cx="32" cy="27" r="7" fill="#7fd0ff" stroke="#fff" stroke-width="3"/></g>`},$a=n=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-3 -3 70 70">${cy[n]||""}</svg>`,Pc=(()=>{let n="",t=0;return[3,4,3,2].forEach((e,i)=>{for(let s=0;s<e;s++){let r=50+(s-(e-1)/2)*19.5,a=36+i*16.3;n+=`<g class="g" style="--i:${t++}"><circle cx="${r}" cy="${a}" r="10.6" fill="#c4e05a"/><ellipse cx="${r-3.6}" cy="${a-4}" rx="3.4" ry="1.9" fill="#f3fbc4" transform="rotate(-35 ${r-3.6} ${a-4})"/></g>`}}),`<svg xmlns="http://www.w3.org/2000/svg" viewBox="8 0 86 98"><path d="M50 30Q48 14 58 6" stroke="#a9743a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M54 20q18-20 36-6q-14 18-36 6z" fill="#6fae3a"/>${n}</svg>`})(),es=(n,t)=>n.ph&&n.ph!==!0&&t?`/api/r/${t}/photo?id=${n.id}&v=${n.ph}`:n.photo||As(Ts(n.av||0)),Cc=new Map;function Er(n){return Cc.has(n)||Cc.set(n,new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>{Cc.delete(n),e()},i.src=n})),Cc.get(n)}var Li=n=>{let t=document.createElement("template");return t.innerHTML=n.trim(),t.content.firstElementChild},Pe=n=>String(n).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Lc=n=>{let t=Math.floor(n/6e4),e=n%6e4/1e3;return(t?t+":"+e.toFixed(2).padStart(5,"0"):e.toFixed(2)).replace(".",",")};var Ya=new F;function Di(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Ya.copy(t),Ya[i]=0,Ya.normalize();let c=.5*a/(a+o),h=1-Ya.angleTo(n)/l;return Math.sign(Ya[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Dc=class n extends ai{constructor(t=1,e=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new F,c=new F,h=new F(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,m=f.length/6,_=new F,d=.5/a;for(let g=0,b=0;g<f.length;g+=3,b+=2)switch(l.fromArray(f,g),c.copy(l),c.x-=Math.sign(c.x)*d,c.y-=Math.sign(c.y)*d,c.z-=Math.sign(c.z)*d,c.normalize(),f[g+0]=h.x*Math.sign(l.x)+c.x*r,f[g+1]=h.y*Math.sign(l.y)+c.y*r,f[g+2]=h.z*Math.sign(l.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/m)){case 0:_.set(1,0,0),p[b+0]=Di(_,c,"z","y",r,i),p[b+1]=1-Di(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),p[b+0]=1-Di(_,c,"z","y",r,i),p[b+1]=1-Di(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),p[b+0]=1-Di(_,c,"x","z",r,t),p[b+1]=Di(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),p[b+0]=1-Di(_,c,"x","z",r,t),p[b+1]=1-Di(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),p[b+0]=1-Di(_,c,"x","y",r,t),p[b+1]=1-Di(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),p[b+0]=Di(_,c,"x","y",r,t),p[b+1]=1-Di(_,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var im=new F,nm=new Mi,sm=new Wi(0,0,0,"YXZ"),qu=new F(1,1,1),Xu=new oe,Nc=new oe,Uc=new oe().makeScale(0,0,0),Qt=(n,t,e=0)=>{n=n.index?n.toNonIndexed():n;let i=n.attributes.position.count,s=new Float32Array(i*3),r=new Ft(t),a=new Float32Array(i).fill(e);for(let o=0;o<i;o++)r.toArray(s,o*3);return n.setAttribute("color",new be(s,3)),n.setAttribute("tint",new be(a,1)),n.deleteAttribute("uv"),n},rm=(n,t,e,i,s,r,a,o=2)=>new Dc(n,t,e,o,i).translate(s,r,a),am=(n,t,e,i,s,r=1,a=1,o=0)=>{let l=n.attributes.position;for(let c=0;c<l.count;c++){let h=Math.max(0,Math.min(1,(l.getZ(c)-t)/(e-t)));l.setX(c,l.getX(c)*(i+(s-i)*h)),l.setY(c,o+(l.getY(c)-o)*(r+(a-r)*h))}return n.computeVertexNormals(),n},hy=(n,t,e,i=8)=>{let s=new F().subVectors(t,n),r=new Ue(e,e,s.length(),i);return r.applyQuaternion(new Mi().setFromUnitVectors(new F(0,1,0),s.clone().normalize())),r.translate((n.x+t.x)/2,(n.y+t.y)/2,(n.z+t.z)/2)},om=(n,t,e)=>new F(n,t,e),Tr="#25242d",Yu="#d5dbe2",Rs="#fff4dc",cm="#ffc93c";function Zu(n,t,e){if(e>1)return ue([Qt(new Ue(n,n,t,12).rotateZ(Math.PI/2),Tr),Qt(new Ue(n*.55,n*.55,t*1.03,8).rotateZ(Math.PI/2),Yu)]);let i=t/2,s=e?14:26,r=[[.55,-i],[.86,-i],[.97,-i*.72],[1,-i*.3],[1,i*.3],[.97,i*.72],[.86,i],[.55,i]].map(([o,l])=>new st(o*n,l)),a=[Qt(new ys(r,s).rotateZ(Math.PI/2),Tr),Qt(new Ue(n*.56,n*.56,t*.82,s).rotateZ(Math.PI/2),Yu),Qt(new Ue(n*.2,n*.2,t*1.06,8).rotateZ(Math.PI/2),cm)];for(let o=0;o<5;o++)a.push(Qt(new ai(t*.94,n*.5,n*.13).translate(0,n*.32,0).rotateX(o/5*6.283),"#8d949e"));return ue(a)}var hm=[[-1.03,.43,-1.2,.43,.44],[1.03,.43,-1.2,.43,.44],[-1.12,.54,1.12,.54,.62],[1.12,.54,1.12,.54,.62]];function um(n){let t=n?1:3,e=[],i=n>1?(s,r,a,o,l,c,h)=>Math.min(s,r,a)<.33?new ai(s,r,a).translate(l,c,h):rm(s,r,a,o,l,c,h,1):rm;e.push(Qt(i(1.75,.16,3.5,.07,0,.3,0,t),Tr)),e.push(Qt(am(i(1.28,.5,1.75,.2,0,.58,-1.12,t),-2,-.25,.62,1.05,.62,1.12,.34),"#fff",1)),e.push(Qt(am(i(.36,.06,1.7,.03,0,.86,-1.1,t),-2,-.25,.7,1.1,1,1).rotateX(.115).translate(0,-.075,0),Rs)),e.push(Qt(i(2,.2,.3,.1,0,.34,-2.02,t),Rs),Qt(i(1.2,.12,.34,.06,0,.5,-2.02,t),"#fff",1));for(let s of[-1,1])e.push(Qt(i(.5,.42,1.35,.19,s*.86,.5,0,t),"#fff",1),Qt(i(.1,.1,1.05,.05,s*1.1,.58,0,t),Rs)),e.push(Qt(new Ue(.15,.19,.95,n?8:14).rotateX(1.25).translate(s*.36,.82,1.72),Yu),Qt(new Ue(.11,.11,.04,8).rotateX(1.25).translate(s*.36,.975,2.17),"#3a3036")),e.push(Qt(new gi(.13,n?6:12,n?5:8).translate(s*.4,.66,-1.83),cm)),e.push(Qt(i(.09,.55,.3,.04,s*.55,1.12,1.55,t),Tr)),e.push(Qt(hy(om(s*.42,1.36,.32),om(s*.3,1.12,-.34),.1,n?6:10),"#fff",1),Qt(new gi(.15,n?6:12,n?5:8).translate(s*.27,1.12,-.38),Rs));return e.push(Qt(i(1.1,.95,.3,.14,0,.98,.92,t).rotateX(-.1),Tr),Qt(i(.9,.5,.75,.14,0,.66,1.38,t),"#4b4a57")),e.push(Qt(i(1.95,.1,.48,.05,0,1.42,1.62,t),"#fff",1),Qt(i(.09,.32,.56,.04,-.98,1.45,1.62,t),Rs),Qt(i(.09,.32,.56,.04,.98,1.45,1.62,t),Rs)),e.push(Qt(new Yi(.27,.05,n?5:8,n?10:20).rotateX(-.45).translate(0,1.08,-.44),Tr)),e.push(Qt(new Dn(.36,.42,n?4-n:6,n?8:16).translate(0,1.18,.4),"#fff",1),Qt(new Ue(.24,.28,.14,12).translate(0,1.66,.38),Rs)),e}var lm=n=>ue([...um(n),...hm.map(([t,e,i,s,r])=>Zu(s,r,n).translate(t,e,i))]),uy,fm=()=>uy||={fleet:lm(1),far:lm(2),hero:ue(um(!1)),wf:Zu(.43,.44),wr:Zu(.54,.62),flame:ue([-1,1].flatMap(n=>[Qt(new $i(.24,1.5,8).rotateX(Math.PI/2).translate(n*.36,1,2.9),"#ff8a1e"),Qt(new $i(.13,1,8).rotateX(Math.PI/2).translate(n*.36,1,2.68),"#fff2b0")])),bub:new gi(2.5,20,14).translate(0,1.4,0),sh:new Qe(4.6,5.8).rotateX(-Math.PI/2)},Fc;function fy(){if(Fc)return Fc;let n=document.createElement("canvas");n.width=n.height=256;let t=n.getContext("2d"),e=t.createLinearGradient(0,0,0,256);return e.addColorStop(0,"#ffffff"),e.addColorStop(.45,"#d2d2d8"),e.addColorStop(.62,"#8f8c9c"),e.addColorStop(1,"#4e4a60"),t.fillStyle=e,t.fillRect(0,0,256,256),e=t.createRadialGradient(92,66,2,92,66,70),e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.28,"rgba(255,255,255,.75)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,256,256),e=t.createRadialGradient(128,128,96,128,128,128),e.addColorStop(0,"rgba(255,220,190,0)"),e.addColorStop(1,"rgba(255,220,190,.5)"),t.fillStyle=e,t.fillRect(0,0,256,256),Fc=new Pi(n),Fc}function zc(n={},t=null){let e=new Ei({matcap:fy(),vertexColors:!0,...n});return e.onBeforeCompile=i=>{i.uniforms.uT={value:t||new Ft("#fff")},i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute float tint;
uniform vec3 uT;`).replace("#include <color_vertex>",`vColor = vec4(1.0);
#ifdef USE_INSTANCING_COLOR
 vec3 tc = instanceColor.rgb;
#else
 vec3 tc = uT;
#endif
 vColor.rgb = color * mix(vec3(1.0), tc, tint);`),i.fragmentShader=i.fragmentShader.replace("vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;","vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb * 1.35 + smoothstep(.9, 1.0, matcapColor.g) * .5;")},e.customProgramCacheKey=()=>"kart"+(n.transparent?"t":""),e}var $u,dm=()=>{if($u)return $u;let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,14,64,64,62);return e.addColorStop(0,"rgba(0,0,0,.62)"),e.addColorStop(.6,"rgba(0,0,0,.34)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),$u=new Pi(n)},is=192,ns=264;function Ar(n,t,e,i,s){n.clearRect(t,e,is,ns),n.save(),n.translate(t,e),n.scale(.75,.75),n.save(),n.beginPath(),n.arc(128,224,118,0,7),n.fillStyle="#fff",n.fill(),n.beginPath(),n.arc(128,224,112,0,7),n.fillStyle=i,n.fill(),n.beginPath(),n.arc(128,224,101,0,7),n.clip(),s&&n.drawImage(s,27,123,202,202),n.restore(),n.save(),n.translate(128,122),n.rotate(-.12),n.beginPath(),n.moveTo(0,-104),n.lineTo(54,8),n.quadraticCurveTo(0,28,-54,8),n.closePath(),n.fillStyle=i,n.fill(),n.save(),n.clip(),n.strokeStyle="rgba(255,244,220,.95)",n.lineWidth=13;for(let r=-1;r<4;r++)n.beginPath(),n.moveTo(-60,-60+r*34),n.lineTo(60,-92+r*34),n.stroke();n.restore(),n.strokeStyle="#fff",n.lineWidth=5,n.lineJoin="round",n.stroke(),n.restore(),n.beginPath(),n.arc(114,21,18,0,7),n.fillStyle="#fff4dc",n.fill(),n.restore()}var kc=(n,t)=>Er(es(n,t)).catch(()=>Er(As(Ts(n.av||0)))),dy=`attribute vec3 iPos; attribute vec4 iInfo; varying vec2 vUv; uniform vec2 uGrid; uniform float uSize;
void main(){ float c = mod(iInfo.x, uGrid.x), r = floor(iInfo.x / uGrid.x); vUv = vec2((c + uv.x) / uGrid.x, 1.0 - (r + 1.0 - uv.y) / uGrid.y);
 vec4 mv = viewMatrix * vec4(iPos, 1.0); vec2 q = position.xy * vec2(1.85 / iInfo.z, 2.55 * iInfo.z) * uSize * iInfo.w; float s = sin(iInfo.y), k = cos(iInfo.y); mv.xy += vec2(q.x * k - q.y * s, q.x * s + q.y * k); gl_Position = projectionMatrix * mv; }`,py=`uniform sampler2D map; uniform float uA; varying vec2 vUv; void main(){ vec4 c = texture2D(map, vUv); if (c.a < .4) discard; gl_FragColor = vec4(c.rgb, uA); #include <colorspace_fragment>
}`.replace("uA); #include",`uA);
#include`),Oc=class{constructor(t,e,{code:i,big:s,opacity:r=1}){let a=this.n=Math.max(1,e.length),o=fm(),l=r<1,c=s?o.fleet:o.far;this.i=new Map(e.map((v,y)=>[v.id,y])),this.m=[];let h=(v,y,w=0)=>{let S=new qi(v,y,a);S.frustumCulled=!1,S.renderOrder=w,S.instanceMatrix.setUsage(Ha);for(let x=0;x<a;x++)S.setMatrixAt(x,Uc);return t.add(S),this.m.push(S),S};this.sh=h(o.sh,new Ie({map:dm(),transparent:!0,depthWrite:!1,opacity:l?.5:1}),1),l&&(this.pre=h(c,new Ie({colorWrite:!1,transparent:!0}),2)),this.body=h(c,zc(l?{transparent:!0,opacity:r,depthWrite:!1}:{}),3),this.pre&&(this.pre.instanceMatrix=this.body.instanceMatrix);let f=new Ft;e.forEach((v,y)=>this.body.setColorAt(y,f.set(We(v)))),this.fl=h(o.flame,new Ie({vertexColors:!0,transparent:l,opacity:l?.7:1}),4),this.bub=h(o.bub,new Ie({color:"#8fe0ff",transparent:!0,opacity:l?.16:.3,depthWrite:!1}),6);let u=Math.min(a,8),p=Math.ceil(a/u),m=document.createElement("canvas");m.width=u*is,m.height=p*ns;let _=m.getContext("2d"),d=this.tex=new Pi(m);d.colorSpace=Ve,d.anisotropy=2,e.forEach((v,y)=>{let w=S=>{Ar(_,y%u*is,Math.floor(y/u)*ns,We(v),S),clearTimeout(this.up),this.up=setTimeout(()=>{d.needsUpdate=!0},60)};w(),kc(v,i).then(w).catch(()=>{})});let g=new Qe(1,1),b=new Ca;b.index=g.index,b.setAttribute("position",g.attributes.position),b.setAttribute("uv",g.attributes.uv),b.instanceCount=a,this.hp=new Pn(new Float32Array(a*3),3).setUsage(Ha),this.hi=new Pn(new Float32Array(a*4),4).setUsage(Ha),b.setAttribute("iPos",this.hp),b.setAttribute("iInfo",this.hi),this.head=new Ot(b,new xi({vertexShader:dy,fragmentShader:py,transparent:l,uniforms:{map:{value:d},uGrid:{value:new st(u,p)},uSize:{value:1},uA:{value:l?Math.min(1,r+.22):1}}})),this.head.frustumCulled=!1,this.head.renderOrder=5,t.add(this.head)}set(t,e,i,s){let r=this.i.get(t);if(r==null)return;if(e.hide){for(let l of this.m)l!==this.pre&&l.setMatrixAt(r,Uc);this.hi.setXYZW(r,r,0,1,0);return}Xu.compose(im.set(i.x,i.y+e.lift,i.z),nm.setFromEuler(sm.set(e.pitch,e.ry,e.roll)),qu.set(1,1,1)),this.body.setMatrixAt(r,Xu);let o=e.hy<-.2?0:Math.max(.45,1-e.hy*.05);Nc.compose(im.set(i.x,e.gy+.12,i.z),nm.setFromEuler(sm.set(Math.atan(i.ty),e.ry,0)),qu.set(o,1,o)),qu.set(1,1,1),this.sh.setMatrixAt(r,Nc),e.hot?this.fl.setMatrixAt(r,Nc.copy(Xu).multiply(new oe().makeScale(e.rk?1.5:1,1,1+(e.rk?.35:.05)+Math.random()*.16))):this.fl.setMatrixAt(r,Uc),e.sh?this.bub.setMatrixAt(r,Nc.makeScale(1,1,1).setPosition(i.x,i.y,i.z)):this.bub.setMatrixAt(r,Uc),this.hp.setXYZ(r,i.x+e.bx*.3,i.y+2.62+e.lift,i.z+e.bz*.3),this.hi.setXYZW(r,r,e.hr,e.sq,1)}flush(){for(let t of this.m)t!==this.pre&&(t.instanceMatrix.needsUpdate=!0);this.hp.needsUpdate=this.hi.needsUpdate=!0}},Bc=class{constructor(t,e,i){let s=fm(),r=We(e),a=zc({},new Ft(r));this.g=new Xe,this.b=new Xe,this.b.rotation.order="YXZ",this.g.add(this.b),this.b.add(new Ot(s.hero,a)),this.w=hm.map(([h,f,u],p)=>{let m=new Xe,_=new Ot(p<2?s.wf:s.wr,a);return m.position.set(h,f,u),m.add(_),this.b.add(m),{s:m,m:_}}),this.sh=new Ot(s.sh,new Ie({map:dm(),transparent:!0,depthWrite:!1})),this.sh.rotation.order="YXZ",this.sh.position.y=.11,this.sh.renderOrder=1,this.g.add(this.sh),this.fl=new Ot(s.flame,new Ie({vertexColors:!0})),this.b.add(this.fl),this.bub=new Ot(s.bub,new Ie({color:"#8fe0ff",transparent:!0,opacity:.3,depthWrite:!1})),this.bub.renderOrder=6,this.g.add(this.bub);let o=document.createElement("canvas");o.width=is,o.height=ns;let l=o.getContext("2d"),c=new Pi(o);c.colorSpace=Ve,Ar(l,0,0,r),kc(e,i).then(h=>{Ar(l,0,0,r,h),c.needsUpdate=!0}).catch(()=>{}),this.head=new In(new fn({map:c,alphaTest:.4})),this.g.add(this.head),t.add(this.g),this.spin=0}set(t,e,i,s,r){this.g.visible=!t.hide,this.g.position.set(e.x,e.y,e.z),this.b.position.y=t.lift,this.b.rotation.set(t.pitch,t.ry,t.roll),this.sh.rotation.set(Math.atan(e.ty),t.ry,0),this.sh.position.y=.12-t.hy,this.sh.visible=t.hy>-.2,this.sh.scale.setScalar(Math.max(.45,1-t.hy*.05)),this.spin=(this.spin+s*i*1.4)%6.283,this.w.forEach(({s:a,m:o},l)=>{o.rotation.x=-this.spin,l<2&&(a.rotation.y=-(r||0)*.5)}),this.fl.visible=t.hot,t.hot&&this.fl.scale.set(t.rk?1.5:1,1,1+(t.rk?.35:.05)+Math.random()*.16),this.bub.visible=t.sh,this.head.scale.set(1.6/t.sq,2.2*t.sq,1),this.head.material.rotation=t.hr,this.head.position.set(t.bx*.3,2.5+t.lift,t.bz*.3)}};function pm(n,t,e,i,s){let r=t.fl|0,a=r&ye.DRIFTL?-1:r&ye.DRIFTR?1:0,o=h=>1-Math.exp(-i*h);n.yaw+=((t.h||0)+a*.19-n.yaw)*o(9),n.rl+=((a?-a*.05:-(t.st||0)*.05)-n.rl)*o(9),r&ye.SPIN?n.spin+=i*13:n.spin&&(n.spin=n.spin%6.283+i*13,n.spin>=6.283&&(n.spin=0)),n.ry=Math.atan2(-e.tx,-e.tz)-n.yaw-n.spin;let l=t.y||0,c=i>0?(l-(n.py??l))/i:0;return n.py=l,n.tilt=(n.tilt||0)+(Math.max(-.5,Math.min(.5,c*.035))-(n.tilt||0))*o(8),r&ye.TRICK?n.flip=Math.min(1,(n.flip||0)+i*1.9):n.flip=0,n.pitch=Math.atan(e.ty)+n.tilt,n.roll=n.rl+(r&ye.OFF?Math.sin(s*38+n.bob)*.04:0),n.flip&&(n.roll+=n.flip*6.283),n.lift=(n.flip?Math.sin(n.flip*Math.PI)*.9:0)+Math.abs(Math.sin(s*15+n.bob))*.035+(r&ye.SPIN?Math.abs(Math.sin(n.spin))*.5:0),n.sq=1+Math.sin(s*9+n.bob)*.03,n.hr=-n.yaw*.22+(r&ye.SPIN?Math.sin(n.spin*2)*.5:0),n.hot=!!(r&(ye.BOOST|ye.ROCKET)),n.rk=!!(r&ye.ROCKET),n.sh=!!(r&ye.SHIELD),n.bx=-e.tx*1.25,n.bz=-e.tz*1.25,n.dr=a,n}var my={city:{sky:["#0b1a3a","#28397a","#e07a5a"],fog:"#43467a",fogD:[100,350],ground:"#1d434a",road:"#3a3d52",side:"#24564a",curb:["#e4412f","#fff4dc"],wall:"#f2c14e",wall2:"#e4412f",skirt:"#4b4f6b",sun:["#ffe2b8",2],amb:["#a4b4ff","#4a6a60",2.1],stars:!0},snow:{sky:["#3f9fd0","#9fdcf0","#fff1dc"],fog:"#d9eef2",fogD:[110,380],ground:"#eef6f7",road:"#7a6a72",side:"#fbf4ea",curb:["#c8324a","#ffffff"],wall:"#8a4a24",wall2:"#f1cf94",skirt:"#a9693d",sun:["#fff6e0",2.4],amb:["#d8f2ff","#e8dccb",1.8]},harbor:{sky:["#4a2a6e","#e8596a","#ffc46b"],fog:"#f08a6a",fogD:[120,420],ground:"#1f6f86",road:"#5b4a5e",side:"#d9a066",curb:["#fff4dc","#1f7f8e"],wall:"#fff4dc",wall2:"#e4412f",skirt:"#7a4a3a",sun:["#ffd09a",2.3],amb:["#ffc0b0","#4a5a80",1.7]}},ss=n=>new Ft(n),vn=(n,t)=>{n=n.index?n.toNonIndexed():n;let e=n.attributes.position.count,i=new Float32Array(e*3),s=ss(t);for(let r=0;r<e;r++)s.toArray(i,r*3);return n.setAttribute("color",new be(i,3)),n.deleteAttribute("uv"),n},Ze=(n,t,e,i,s,r,a,o=0)=>{let l=new ai(n,t,e);return o&&l.rotateX(o),l.translate(i,s,r),vn(l,a)},Se=(n,t,e,i,s,r,a,o=10,l)=>{let c=new Ue(n,t,e,o);return l&&c.rotateZ(Math.PI/2),c.translate(i,s,r),vn(c,a)},Te=(n,t,e,i,s,r=1)=>{let a=new $n(n,r);return a.translate(t,e,i),vn(a,s)};var Ju=n=>()=>(n=n*16807%2147483647)/2147483647,Ke=(n,t,e)=>{let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new Pi(i);return s.colorSpace=Ve,s};function Rr(n,t,e,i,s,r,a,o,l=0){let c=n.L;o&&(o=c/Math.round(c/o));let h=[],f=[],u=[],p=[],m={};for(let g=0;g<=c;g++){let b=g%c;ne(n,b,0,m);let v=typeof e=="function"?e(m.y,b):m.y+e,y=typeof s=="function"?s(m.y,b):m.y+s;if(h.push(m.x-m.tz*t,v,m.z+m.tx*t,m.x-m.tz*i,y,m.z+m.tx*i),r){let w=ss(r(b));f.push(w.r,w.g,w.b,w.r,w.g,w.b)}if(l?u.push(-l*g/o,l<0?1:0,-l*g/o,l<0?0:1):o&&u.push(0,g/o,1,g/o),g<c&&!n.inGap(g)&&!n.inGap(g+1)){let w=g*2;p.push(w,w+1,w+2,w+1,w+3,w+2)}}let _=new he;_.setAttribute("position",new Bt(h,3)),r&&_.setAttribute("color",new Bt(f,3)),o&&_.setAttribute("uv",new Bt(u,2)),_.setIndex(p),_.computeVertexNormals();let d=new Ot(_,a);return d.matrixAutoUpdate=!1,d}function gy(n,t){return Ke(512,112,e=>{e.font='800 60px "Figtree Variable", sans-serif';let i=Math.min(490,e.measureText(n).width+56);e.fillStyle="rgba(14,42,34,.9)",e.beginPath(),e.roundRect(256-i/2,12,i,86,43),e.fill(),e.fillStyle=t,e.beginPath(),e.arc(256-i/2+28,55,10,0,7),e.fill(),e.fillStyle="#fff4dc",e.textAlign="center",e.textBaseline="middle",e.fillText(n,266,58,i-50)})}var Hc=class n{constructor(t,e,{code:i="",big:s=!1,dpr:r=2}={}){this.T=e,this.code=i,this.big=s,this.karts=new Map,this.fc=0,this.th=my[e.theme];let a=this.r=new Mr({canvas:t,antialias:!0,powerPreference:"high-performance"});this.maxPR=Math.min(devicePixelRatio||1,r),this.pr=this.maxPR,a.setPixelRatio(this.pr),this.scene=new xs,this.cam=new je(70,1,.3,900),this.tmp={},this.v=new F,this.look=new F,this.stat=[],this.build(),this.sc(new Ot(ue(this.stat),this.vc)).receiveShadow=!0,this.stat=null,this.parts(),this.resize(),a.compile(this.scene,this.cam)}resize(){let t=this.r.domElement,e=t.clientWidth||innerWidth,i=t.clientHeight||innerHeight;e===this.w&&i===this.hh||(this.w=e,this.hh=i,this.r.setSize(e,i,!1),this.cam.aspect=e/i,this.cam.updateProjectionMatrix())}people(t,e){let i=t.find(s=>s.id===e);i&&(this.hero=new Bc(this.scene,i,this.code)),this.fleet=new Oc(this.scene,t.filter(s=>s!==i),{code:this.code,big:this.big,opacity:this.big?1:.38});for(let s of t){let r={p:s,c:We(s),spin:0,yaw:0,rl:0,bob:Math.random()*9};this.karts.set(s.id,r),this.big&&this.label(r)}this.big&&(this.fleet.body.castShadow=!0,this.gm.castShadow=!0,this.fleet.sh.material.opacity=.45),this.r.compile(this.scene,this.cam)}streaks(t,e){if(!this.sl){let a=new Float32Array(204),o=new he;o.setAttribute("position",new be(a,3)),this.sl=new ha(o,new dr({color:"#ffffff",transparent:!0,opacity:0,fog:!1,depthTest:!1})),this.sl.frustumCulled=!1,this.sl.renderOrder=9,this.sl.q=Array.from({length:34},()=>({a:Math.random()*6.28,r:1.5+Math.random()*1.6,z:Math.random()*14})),this.cam.add(this.sl),this.scene.add(this.cam)}let i=this.sl.material;if(i.opacity+=((t?.55:0)-i.opacity)*Math.min(1,e*8),this.sl.visible=i.opacity>.02,!this.sl.visible)return;let s=this.sl.geometry.attributes.position;this.sl.q.forEach((r,a)=>{r.z-=e*38,r.z<1&&(r.z=14,r.a=Math.random()*6.28);let o=Math.cos(r.a)*r.r,l=Math.sin(r.a)*r.r*1.5;s.setXYZ(a*2,o,l,-r.z),s.setXYZ(a*2+1,o,l,-r.z-1.7)}),s.needsUpdate=!0}near(t){let e=this.T.L;this.cm.visible=ve(t+110,e)<175||ve(t-this.ms+110,e)<150}sc(t){return t.matrixAutoUpdate=!1,t.updateMatrix(),this.scene.add(t),t}pace(t){t>.4||(this.ft=(this.ft||16)*.95+t*1e3*.05,!(++this.fc<70||this.lock)&&(this.fc=0,this.try&&(this.ft>this.try*.9&&(this.pr=this.old,this.lock=!0,this.r.setPixelRatio(this.pr)),this.try=0),this.ft>20&&this.pr>1&&!this.lock&&(this.old=this.pr,this.try=this.ft,this.pr=Math.max(1,this.pr*.78),this.r.setPixelRatio(this.pr))))}build(){let t=this.T,e=this.th,i=this.scene,s=Ju(77+t.L);i.fog=new gs(e.fog,...e.fogD);let r=new gi(700,24,14),a=r.attributes.position,o=[],[l,c,h]=e.sky.map(ss);for(let N=0;N<a.count;N++){let P=a.getY(N)/700,k=new Ft;P>.34?k.copy(c).lerp(l,Math.min(1,(P-.34)*1.8)):k.copy(h).lerp(c,Math.max(0,(P+.02)/.36)),o.push(k.r,k.g,k.b)}if(r.setAttribute("color",new Bt(o,3)),this.sky=new Ot(r,new Ie({vertexColors:!0,side:ti,fog:!1,depthWrite:!1})),this.sky.renderOrder=-1,i.add(this.sky),e.stars){let N=[];for(let k=0;k<420;k++){let G=s()*6.28,X=.18+s()*.8,tt=Math.sqrt(1-X*X);N.push(Math.cos(G)*tt*640,X*640,Math.sin(G)*tt*640)}let P=new he;P.setAttribute("position",new Bt(N,3)),this.stars=new dn(P,new Xi({color:"#fff4dc",size:2.2,sizeAttenuation:!1,fog:!1})),i.add(this.stars)}i.add(new Ea(...e.amb));let f=new Ra(...e.sun);f.position.set(-60,90,40),i.add(f),this.sun=f,this.big&&(this.r.shadowMap.enabled=!0,this.r.shadowMap.type=Dl,f.castShadow=!0,f.shadow.mapSize.set(2048,2048),Object.assign(f.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:10,far:260}),f.shadow.bias=-.0012,i.add(f.target));let u=new Ot(new _s(700,40).rotateX(-Math.PI/2),new di({map:this.floor(s)}));u.position.y=t.theme==="harbor"?-2.2:-.05,i.add(u);let p=u.position.y,m=new di({vertexColors:!0,side:ze});this.vc=m;let _=Ke(512,512,N=>{N.fillStyle=e.road,N.fillRect(0,0,512,512);for(let P=0;P<5200;P++){N.fillStyle=`rgba(${s()>.5?"255,255,255":"0,0,0"},${s()*.075})`;let k=1+s()*3;N.fillRect(s()*512,s()*512,k,k)}for(let[P,k]of[[150,44],[362,44]]){let G=N.createLinearGradient(P-k,0,P+k,0);G.addColorStop(0,"rgba(0,0,0,0)"),G.addColorStop(.5,"rgba(0,0,0,.2)"),G.addColorStop(1,"rgba(0,0,0,0)"),N.fillStyle=G,N.fillRect(P-k,0,k*2,512)}N.fillStyle="rgba(255,244,220,.92)",N.beginPath(),N.roundRect(249,20,14,210,7),N.fill(),N.fillRect(12,0,9,512),N.fillRect(491,0,9,512)});_.wrapT=Vi,_.anisotropy=8,this.sc(Rr(t,-8,0,8,0,null,new di({map:_,side:ze}),14)).receiveShadow=!0;let d=N=>e.curb[Math.floor(N/3)%2],g=N=>ss(e.side).offsetHSL(0,0,Math.floor(N/8)%2?.025:0),b=N=>Math.floor(N/6)%4?e.wall:e.wall2,v=11.8+1.1,y=Ke(1024,64,N=>{[["UVALIMPIADAS","#e4412f","#fff4dc"],["\xA1FELIZ 2027!","#fff4dc","#a92619"],["12 UVAS, 12 VUELTAS","#1f6b43","#d8f07a"],["CAVA & TURR\xD3N","#f2b632","#4a2408"]].forEach(([k,G,X],tt)=>{N.fillStyle=G,N.fillRect(tt*256,0,256,64),N.fillStyle=X,N.fillRect(tt*256,0,256,5),N.fillRect(tt*256,59,256,5),N.font='30px "Bowlby One", sans-serif',N.textAlign="center",N.textBaseline="middle",N.fillText(k,tt*256+128,34,226)})});y.wrapS=y.wrapT=Vi,y.anisotropy=8;let w=new di({map:y,side:ze});for(let N of[-1,1]){let P=(k,G,X,tt,gt)=>this.stat.push((N>0?Rr(t,k,G,X,tt,gt,m):Rr(t,-X,tt,-k,G,gt,m)).geometry.toNonIndexed());P(8-.05,.02,8+.3,.14,d),P(8+.3,.14,8+1.05,.02,d),P(8+1.05,.02,v,.02,g),N<0&&i.add(Rr(t,-v,1.05,-v,-.02,null,w,34,-1),Rr(t,v,-.02,v,1.05,null,w,34,1)),P(v,1.05,v+.35,1.05,()=>e.wall2),P(v+.35,1.05,v+.35,k=>k>4?k-1.3:p-.5,()=>e.skirt)}this.stat.push(Rr(t,v+.35,N=>N>4?N-1.3:p,-v-.35,N=>N>4?N-1.3:p,()=>e.skirt,m).geometry.toNonIndexed());let S=(N,P)=>{let k=1e9;for(let G=0;G<t.L;G+=3){let X=t.p[G];k=Math.min(k,(X[0]-N)**2+(X[2]-P)**2)}return Math.sqrt(k)},x=[];for(let N=0;N<t.L;N+=16)if(t.p[N][1]>4&&!t.inGap(N))for(let P of[-1,1]){let k=ne(t,N,P*(v-.5)),G=!0;for(let X=0;X<t.L;X+=2)Math.abs(t.p[X][1]-k.y)>4&&Math.hypot(t.p[X][0]-k.x,t.p[X][2]-k.z)<v+2&&(G=!1);G&&x.push(Se(.9,1.2,k.y-p,k.x,(k.y+p)/2-.6,k.z,e.skirt,8))}this.stat.push(...x);let M=Ke(256,64,N=>{for(let P=0;P<16;P++)for(let k=0;k<4;k++)N.fillStyle=(P+k)%2?"#1b1512":"#fff4dc",N.fillRect(P*16,k*16,16,16)}),A=(N,P,k,G=0)=>(ne(t,P,k,this.tmp),N.position.set(this.tmp.x,this.tmp.y+G,this.tmp.z),N.rotation.y=Math.atan2(-this.tmp.tx,-this.tmp.tz),N);i.add(A(new Ot(new Qe(16,3.4).rotateX(-Math.PI/2),new di({map:M})),0,0,.05));let E=(N,P,k,G)=>{let X=new Xe,tt=v+.8;X.add(new Ot(ue([Se(.55,.7,11,-tt,5,0,k),Se(.55,.7,11,tt,5,0,k),Ze(tt*2+2,3.6,.8,0,11.2,0,k),Te(1,-tt-1,13.6,0,G),Te(1,tt+1,13.6,0,G)]),m));let gt=Ke(1024,150,wt=>{wt.fillStyle=k,wt.fillRect(0,0,1024,150),wt.fillStyle=G,wt.font='104px "Bowlby One", sans-serif',wt.textAlign="center",wt.textBaseline="middle",wt.fillText(P,512,82,980)});for(let wt of[0,Math.PI]){let Y=new Ot(new Qe(tt*2,3.5),new Ie({map:gt,fog:!1}));Y.position.set(0,11.2,wt?-.42:.42),Y.rotation.y=wt,X.add(Y)}i.add(A(X,N,0))};E(0,"UVALIMPIADAS","#e4412f","#fff4dc");let C=t.L*.5|0,D=N=>t.inGap(N)||t.ramps.some(P=>ve(N-P.s+18,t.L)<60)||t.obst.some(P=>ve(N-P.s+16,t.L)<32)||t.tunnel&&ve(N-t.tunnel.a+8,t.L)<t.tunnel.b-t.tunnel.a+16||t.cannon&&ve(N-t.cannon.a+24,t.L)<t.cannon.b-t.cannon.a+48;for(;D(C);)C++;this.ms=C,this.hard=D,E(C,"\xA1FELIZ 2027!","#0e2a22","#c4e05a");let L=["#ffd45e","#ff6b5e","#8fe07a","#7fd0ff","#ff9ec0"],B=[];for(let N=30;N<t.L;N+=42){if(Math.abs(N-C)<14||D(N))continue;let P=ne(t,N,-v,{}),k=ne(t,N,v,{}),G=!1;for(let X=0;X<t.L;X+=2)t.p[X][1]-P.y>5&&Math.hypot(t.p[X][0]-(P.x+k.x)/2,t.p[X][2]-(P.z+k.z)/2)<26&&(G=!0);if(!G){for(let X of[P,k])B.push(Se(.16,.22,9.4,X.x,X.y+4.4,X.z,"#4a3a34",6));for(let X=1;X<12;X++){let tt=X/12;B.push(Te(.27,P.x+(k.x-P.x)*tt,P.y+9-Math.sin(tt*Math.PI)*1.7,P.z+(k.z-P.z)*tt,L[X%5],1))}}}this.sc(new Ot(ue(B),new Ie({vertexColors:!0}))),this.crowd(s,v),this.features(v,p,A,s),this.decor(s,S,p),t.theme==="snow"&&this.clouds(s,"#ffffff"),t.theme==="harbor"&&this.clouds(s,"#ffb38a"),this.padTex=Ke(128,128,N=>{N.fillStyle="#ff5a2c",N.fillRect(0,0,128,128),N.fillStyle="#ffe27a";for(let P of[0,64])N.beginPath(),N.moveTo(8,P+52),N.lineTo(64,P+8),N.lineTo(120,P+52),N.lineTo(120,P+28+24-24),N.lineTo(64,P-16),N.lineTo(8,P+28),N.fill()}),this.padTex.wrapT=Vi,this.padTex.repeat.set(1,1.5);for(let N of t.pads){let P=A(new Ot(new Qe(4.6,6).rotateX(-Math.PI/2),new Ie({map:this.padTex})),N.s,N.d,.08);ne(t,N.s,0,this.tmp),P.rotation.order="YXZ",P.rotation.x=Math.atan(this.tmp.ty),i.add(P)}let H=ue([Ze(1.75,1.6,1.75,0,0,0,"#ffffff"),Ze(1.95,.42,1.95,0,.78,0,"#ffffff"),Ze(.44,2.06,1.99,0,.02,0,"#fff4dc"),Ze(1.99,2.06,.44,0,.02,0,"#fff4dc"),Te(.36,-.34,1.26,0,"#ffe08a",1),Te(.36,.34,1.26,0,"#ffe08a",1)]);this.gm=new qi(H,m,t.boxes.length),this.gm.frustumCulled=!1,i.add(this.gm),this.gp=t.boxes.map((N,P)=>(ne(t,N.s,N.d,this.tmp),this.gm.setColorAt(P,ss(["#ff4a36","#ffc22e","#2fb4ff","#7ed83a"][P%4])),{x:this.tmp.x,y:this.tmp.y+1.75,z:this.tmp.z,on:1,z0:1})),this.go=new Be,this.traps=new Map,this.trapG=ue([Ze(2,.5,2,0,.25,0,"#8a4a24"),Ze(2.02,.16,2.02,0,.56,0,"#fff0d0"),Te(.24,.5,.62,.3,"#f1cf94",0),Te(.24,-.4,.62,-.5,"#f1cf94",0),Se(1.7,1.9,.08,0,.05,0,"#b0703a",12)]),this.shots=[]}inst(t,e,i=this.vc){if(!e.length)return;let s=new qi(t,i,e.length),r=new Be;return e.forEach((a,o)=>{r.position.set(a.x,a.y||0,a.z),r.rotation.y=a.r||0,r.scale.set(a.s||1,a.h||a.s||1,a.s||1),r.updateMatrix(),s.setMatrixAt(o,r.matrix),a.c&&s.setColorAt(o,ss(a.c))}),s.frustumCulled=!1,this.scene.add(s),s}decor(t,e,i){let s=this.T.gaps.map(l=>{let c=ne(this.T,(l.a+l.b)/2,0,{}),h=this.T.cannon&&l.a>this.T.cannon.a;return{m:c,l:(l.b-l.a)/2+(h?34:38),w:h?52:33}}),r=l=>!s.some(({m:c,l:h,w:f})=>{let u=l.x-c.x,p=l.z-c.z;return Math.abs(u*c.tx+p*c.tz)<h&&Math.abs(-u*c.tz+p*c.tx)<f}),a=this.T,o=(l,c,h,f=0)=>{let u=[],p=0;for(;u.length<l&&p++<l*30;){let m=t()*a.L,_=(t()>.5?1:-1)*(c+t()*(h-c)),d=ne(a,m,_,{});r(d)&&e(d.x,d.z)>c-1&&!u.some(g=>Math.hypot(g.x-d.x,g.z-d.z)<f)&&u.push({x:d.x,z:d.z,y:i,r:Math.atan2(-d.tx,-d.tz)})}return u};if(a.theme==="city"){let l=Ke(128,256,m=>{m.fillStyle="#fff",m.fillRect(0,0,128,256);for(let _=0;_<6;_++)for(let d=0;d<12;d++)m.fillStyle=t()>.45?"#ffe09a":"#2c3158",m.fillRect(8+_*20,8+d*21,12,13)}),c=o(74,25,80,13).map(m=>({...m,s:9+t()*4,h:14+t()*34,c:["#7a5a8c","#a8576a","#4c6a94","#c08a5a","#5a8a86"][t()*5|0]}));c.forEach(m=>m.y=m.h/2-1);let h=new ai(1,1,1),f=[];for(let m=0;m<24;m++){let _=h.attributes.position.getY(m)<0?.42:1.1;f.push(_*.95,_*.92,_)}h.setAttribute("color",new Bt(f,3)),this.inst(h,c,new di({map:l,vertexColors:!0,emissive:"#6a5648",emissiveMap:l})),this.inst(ue([Ze(1.12,.02,1.12,0,.505,0,"#fff4dc"),Ze(.5,.06,.4,.1,.53,.1,"#e4412f")]),c),this.inst(ue([Se(.3,.4,2.4,0,1.2,0,"#6b4530",6),Te(2,0,3.8,0,"#2f7a4a"),Te(1.4,.9,5,.3,"#3f9a55")]),o(46,15,23,6).map(m=>({...m,s:.9+t()*.5})));let u=[Se(.35,.5,3,0,13.6,0,"#7a4a22",6)],p=[[4,11],[6,9],[5,6.6],[3,4.4],[1,2.4]];for(let[m,_]of p)for(let d=0;d<m;d++){let g=d/m*6.28+_,b=m>1?.5+m*.33:0;u.push(Te(1.55,Math.cos(g)*b,_,Math.sin(g)*b,d%2?"#c4e05a":"#aacb3e"))}this.inst(ue(u),o(9,17,24,30).map(m=>({...m,s:1+t()*.5})))}else if(a.theme==="snow"){let l=ue([Se(.35,.45,1.6,0,.8,0,"#6b4530",6),Se(0,2.3,3,0,2.8,0,"#2d7d6b",8),Se(0,1.8,2.6,0,4.4,0,"#36927c",8),Se(0,1.2,2.2,0,5.9,0,"#fff",8)]);this.inst(l,o(150,15,80,5).map(u=>({...u,s:.9+t()*1.1})));let c=[Ze(9,3,6,0,1.5,0,"#a9693d"),Ze(9.1,.7,6.1,0,3.2,0,"#fff6e2")];for(let u=0;u<16;u++){let p=Te(.5,(t()-.5)*8,.5+t()*2,(t()>.5?1:-1)*3,"#f4d9a4",0);c.push(p)}this.inst(ue(c),o(16,22,50,16).map(u=>({...u,r:t()*6,s:1+t()*.9})));let h=[];for(let u=0;u<14;u++){let p=u>8?(u-8)/5*Math.PI:0;h.push(Te(.62,u>8?1.5-Math.cos(p)*1.5:0,u>8?7.4+Math.sin(p)*1.5:.4+u*.82,0,u%2?"#e4412f":"#fff"))}this.inst(ue(h),o(22,14.5,17,16));let f=[];for(let u=0;u<22;u++){let p=u/22*6.28+t()*.2,m=250+t()*80;f.push({x:Math.cos(p)*m,z:Math.sin(p)*m,y:0,s:60+t()*50,h:50+t()*70,r:t()*6})}this.inst(ue([Se(0,1,1,0,.5,0,"#a9d3df",6),Se(0,.42,.42,0,.8,0,"#fff",6)]),f)}else{let l=[Se(.25,.42,7,0,3.5,0,"#8a5a3a",6)];for(let m=0;m<7;m++){let _=new $i(.7,4.6,4);_.scale(1,1,.25),_.rotateX(Math.PI/2+.5),_.translate(0,6.6,1.9),_.rotateY(m/7*6.28),l.push(vn(_,m%2?"#2f8a5a":"#3fa76a"))}let c=o(56,15,22,7).map(m=>({...m,s:.9+t()*.5}));this.inst(ue(l),c),this.inst(Se(3.2,4,2,0,.4,0,"#e3b475",10),c.map(m=>({...m,s:1})));let h=ue([Se(2.4,2.4,9,0,4.5,0,"#1f5a3c",14),Se(1,2.4,3.4,0,10.7,0,"#1f5a3c",14),Se(.95,1,4.4,0,14.6,0,"#1f5a3c",12),Se(1.1,1.05,2.8,0,16,0,"#f2c14e",12),Se(2.46,2.46,4,0,5,0,"#fff4dc",14),Se(2.5,2.5,.5,0,6.4,0,"#e4412f",14)]);this.inst(h,o(16,19,34,18).map(m=>({...m,s:1+t()*.7})));let f=ue([Ze(5,5,12,0,2.5,0,"#ffffff"),Ze(5.1,.3,12.1,0,5,0,"#dddddd")]);this.inst(f,o(40,24,52,13).flatMap(m=>{let _=1+t()*3|0;return[...Array(_)].map((d,g)=>({...m,y:i+g*5.2,c:["#e4412f","#1f7f8e","#f2b632","#5b3a8c","#e8e0cc"][t()*5|0]}))}));let u=ue([Ze(4,1.6,11,0,.6,0,"#fff4dc"),Ze(4.1,.5,11.1,0,1.3,0,"#e4412f"),Ze(2.6,2,3,0,2.4,1.5,"#fff"),Se(.12,.16,11,0,7,-1,"#6b4530",6),(()=>{let m=new he;return m.setAttribute("position",new Bt([0,12,-1,0,3,-1,0,3,5],3)),m.computeVertexNormals(),vn(m,"#f2c14e")})()]);this.boats=this.inst(u,o(22,55,130,24).map(m=>({...m,s:1+t(),r:t()*6})));let p=new Ot(new _s(62,40),new Ie({color:"#fff0b0",fog:!1}));p.position.set(-420,70,-460),p.lookAt(0,20,0),this.scene.add(p)}}floor(t){let e=this.T.theme,i=Ke(256,256,s=>{if(s.fillStyle=this.th.ground,s.fillRect(0,0,256,256),e==="harbor"){s.lineCap="round";for(let r=0;r<46;r++){let a=t()*256,o=t()*256,l=12+t()*34;s.strokeStyle=`rgba(${t()>.45?"190,240,240":"8,60,80"},${.12+t()*.22})`,s.lineWidth=2+t()*3;for(let[c,h]of[[0,0],[256,0],[-256,0]])s.beginPath(),s.moveTo(a+c,o+h),s.quadraticCurveTo(a+c+l/2,o+h-7,a+c+l,o+h),s.stroke()}}else if(e==="snow")for(let r=0;r<60;r++)s.fillStyle=`rgba(150,190,215,${t()*.16})`,s.beginPath(),s.ellipse(t()*256,t()*256,8+t()*26,5+t()*12,t(),0,7),s.fill();else{s.strokeStyle="rgba(255,255,255,.07)",s.lineWidth=3;for(let r=0;r<8;r++)for(let a=0;a<8;a++)s.fillStyle=`rgba(${t()>.5?"255,255,255":"0,0,0"},${t()*.07})`,s.fillRect(r*32,a*32,32,32),s.strokeRect(r*32,a*32,32,32)}});return i.wrapS=i.wrapT=Vi,i.repeat.set(70,70),i.anisotropy=4,e==="harbor"&&(this.water=i),i}features(t,e,i,s){let r=this.T,a=this.scene,o={},l=Ke(256,128,d=>{d.fillStyle="#1b1512",d.fillRect(0,0,256,128),d.fillStyle="#ffc22e";for(let g=-1;g<5;g++)d.beginPath(),d.moveTo(g*64,128),d.lineTo(g*64+64,0),d.lineTo(g*64+96,0),d.lineTo(g*64+32,128),d.fill()}),c=Ke(256,256,d=>{d.fillStyle="#e4412f",d.fillRect(0,0,256,256),d.fillStyle="#fff4dc";for(let g of[18,100,182])d.beginPath(),d.moveTo(30,g+56),d.lineTo(128,g),d.lineTo(226,g+56),d.lineTo(226,g+26+56-26),d.lineTo(226,g+56),d.lineTo(196,g+64),d.lineTo(128,g+28),d.lineTo(60,g+64),d.fill()}),h=(d,g)=>{let b=d.big?9:6,v=d.big?t-.2:d.w,y=[],w=[],S=(E,C,D)=>(ne(r,E,C,o),[o.x,o.y+D,o.z]),x=(E,C,D,L,B)=>{y.push(...E,...C,...D,...C,...L,...D),w.push(...B||[0,0,1,0,0,1,1,0,1,1,0,1])};for(let E=0;E<b;E++){let C=E/b,D=(E+1)/b,L=d.s-d.len*(1-C),B=d.s-d.len*(1-D),H=d.d-v,N=d.d+v,P=d.big?3:1;x(S(L,H,d.h*C+.06),S(L,N,d.h*C+.06),S(B,H,d.h*D+.06),S(B,N,d.h*D+.06),[0,C,P,C,0,D,P,C,P,D,0,D]);for(let k of[H,N])x(S(L,k,0),S(B,k,0),S(L,k,d.h*C+.06),S(B,k,d.h*D+.06),Array(12).fill(.02))}x(S(d.s,d.d-v,-.1),S(d.s,d.d+v,-.1),S(d.s,d.d-v,d.h+.06),S(d.s,d.d+v,d.h+.06),Array(12).fill(.02));let M=new he;M.setAttribute("position",new Bt(y,3)),M.setAttribute("uv",new Bt(w,2)),M.computeVertexNormals(),g.wrapS=Vi;let A=this.sc(new Ot(M,new di({map:g,side:ze,emissive:"#ffffff",emissiveMap:g,emissiveIntensity:.35})));A.receiveShadow=!0};for(let d of r.ramps)h(d,c);for(let d of r.gaps)for(let[g,b]of[[Math.floor(d.a),-1],[Math.ceil(d.b)+1,1]]){ne(r,g,0,o);let v=o.y>4?1.7:o.y-e+.4,y=new Ot(new Qe(t*2+.7,v),new di({map:l.clone(),side:ze,emissive:"#7a5a10",emissiveIntensity:.5}));y.material.map.wrapS=Vi,y.material.map.repeat.set(7,1),i(y,g,0,-v/2+.03),a.add(y)}if(r.cannon){let d=new Xe,g=new di({color:"#2c8a55",transparent:!0,opacity:.5,side:ze,depthWrite:!1}),b=S=>new di({side:ze,...S}),v=(S,x,M,A,E)=>{let C=new Ot(new Ue(S,x,M,28,1,!0).rotateX(-Math.PI/2),E);return C.position.z=A,d.add(C),C};v(t,t,15,-6,g),v(6.2,t,8,-17.5,g),v(5.6,6.2,7,-25,b({color:"#f2c14e"})),v(6.6,6.6,1.6,-28.6,b({color:"#d99a24"})),v(t+.15,t+.15,1,1.5,b({color:"#f2c14e"}));let y=Ke(1024,256,S=>{S.fillStyle="#fff4dc",S.fillRect(0,0,1024,256),S.fillStyle="#a92619",S.fillRect(0,14,1024,12),S.fillRect(0,230,1024,12),S.font='120px "Bowlby One", sans-serif',S.textAlign="center",S.textBaseline="middle";for(let x of[256,768])S.fillText("\xA1DESCORCHE!",x,134,480)}),w=new Ot(new Ue(t+.12,t+.12,6.4,40,1,!0).rotateY(Math.PI/2).rotateZ(Math.PI/2).rotateY(Math.PI/2),b({map:y}));w.position.z=-6,d.add(w),i(d,r.cannon.a+2,0,1.6),d.rotateX(.13),a.add(d),this.bottle=d}if(this.ob=r.obst.map(d=>{let g=new Xe,b;d.t==="roll"?r.theme==="snow"?b=ue([Te(d.r,0,0,0,"#ffffff",2),...[...Array(12)].map(()=>{let S=new F(s()-.5,s()-.5,s()-.5).setLength(d.r*.93);return Te(.55,S.x,S.y,S.z,"#c9e3ef",0)})]):b=ue([Te(d.r,0,0,0,"#b9d940",3),Te(d.r*.32,-.9,1.6,.9,"#ecf7b0",1),Se(.24,.36,1.8,0,d.r+.6,0,"#7a4a22",7),(()=>{let S=new $n(1,1);return S.scale(1.5,.22,.7),S.rotateZ(.35),S.translate(1.4,d.r+.75,0),vn(S,"#5fae48")})(),...[-1,1].flatMap(S=>[Te(.55,S*.85,.35,d.r*.86,"#ffffff",1),Te(.27,S*.85,.3,d.r*1.06,"#1b1512",1)])]):b=ue([Te(d.r,0,0,0,"#e4412f",3),(()=>{let S=new Yi(d.r+.02,.24,6,30).rotateX(Math.PI/2);return vn(S,"#f2c14e")})(),Se(.5,.6,.8,0,d.r+.2,0,"#f2c14e",10)]);let v=new Ot(b,this.vc);v.castShadow=this.big,g.add(v);let y=null;if(d.t==="pend"){y=new Ot(new Ue(.13,.13,10,6).translate(0,5,0),new Ie({color:"#3a2a24"})),g.add(y);let S=new Ot(ue([Se(.6,.8,15.5,-t-1.2,7,0,"#e08a1e",8),Se(.6,.8,15.5,t+1.2,7,0,"#e08a1e",8),Ze(t*2+5,1.5,1.5,0,14.6,0,"#f2a93a"),Ze(3,1.2,2.2,0,13.6,0,"#4a3a34")]),this.vc);i(S,d.s,0),a.add(S)}let w=new Ot(new _s(d.r,20).rotateX(-Math.PI/2),new Ie({color:"#000",transparent:!0,opacity:.34,depthWrite:!1}));return g.add(w),a.add(g),ne(r,d.s,0,o),{o:d,g,m:v,sh:w,rope:y,ry:Math.atan2(-o.tx,-o.tz)}}),r.tunnel){this.rings=[];let d=["#ff5a7a","#ffc22e","#5ad0ff","#8fe04a"];for(let g=0,b=r.tunnel.a;b<r.tunnel.b;b+=4.6,g++){let v=new Ot(n.ring||=new Yi(t+.6,.34,6,26,Math.PI),new Ie({color:d[g%4],fog:!1}));i(v,b,0,.2),v.scale.y=.8,a.add(v),this.rings.push({m:v,i:g,c:new Ft(d[g%4])})}}let f=Ke(256,128,d=>{d.fillStyle="#e4412f",d.fillRect(0,0,256,128),d.strokeStyle="#fff4dc",d.lineWidth=26,d.lineJoin="miter";for(let g of[40,120,200])d.beginPath(),d.moveTo(g-16,14),d.lineTo(g+26,64),d.lineTo(g-16,114),d.stroke()}),u=[],p=[];for(let d=0;d<r.L;d+=6){let g=r.k[d];if(Math.abs(g)<.026||r.inGap(d)||this.hard(d))continue;let b=ne(r,d,-Math.sign(g)*(t+.9),{});(g>0?p:u).push({x:b.x,y:b.y+2.3,z:b.z,r:Math.atan2(-b.tx,-b.tz)+Math.sign(g)*.35})}let m=d=>{let g=new Qe(4.4,2.1);if(d){let b=g.attributes.uv;for(let v=0;v<b.count;v++)b.setX(v,1-b.getX(v))}return g},_=new Ie({map:f,side:ze});this.inst(m(!1),p,_),this.inst(m(!0),u,_)}animate(t,e){this.water&&this.water.offset.set(t*.012,Math.sin(t*.4)*.02);for(let i of this.ob){let s=Fs(i.o,e,this.oq||={}),r=ne(this.T,i.o.s,s.d,this.tmp);if(i.g.position.set(r.x,r.y+s.y+i.o.r,r.z),i.sh.position.y=-s.y-i.o.r+.12,i.m.rotation.set(0,i.ry,0),i.rope){let a=i.rope;a.position.y=i.o.r*.9,a.rotation.order="YXZ",a.rotation.set(0,i.ry,s.a),i.m.rotation.order="YXZ",i.m.rotation.z=s.a}else this.T.theme==="snow"?(i.m.rotation.order="YXZ",i.m.rotation.z=s.a):(i.m.position.y=Math.abs(Math.sin(t*4))*.3,i.m.rotation.set(0,i.ry,Math.sin(t*4)*.16))}if(this.rings)for(let i of this.rings){let s=.35+.9*Math.pow(Math.max(0,Math.sin(t*5-i.i*.55)),2);i.m.material.color.copy(i.c).multiplyScalar(s)}}crowd(t,e){let i=this.T,s=ue([(()=>{let l=new Dn(.42,.75,2,6);return l.translate(0,.8,0),vn(l,"#ffffff")})(),vn(new gi(.36,7,5).translate(0,1.85,0),"#f0b98c"),(()=>{let l=new $i(.24,.6,7);return l.translate(0,2.42,0),vn(l,"#fff4dc")})()]),r=[];for(let[l,c]of[[-46,44],[this.ms-20,this.ms+20]])for(let h=l;h<c;h+=1.15)for(let f of[-1,1])for(let u=0;u<(this.big?3:2);u++){if(t()<.18)continue;let p=ne(i,h+t()*.5,f*(e+1.4+u*1.35),{});p.y>4||i.inGap(h)||r.push({x:p.x,y:p.y+.1+u*.5,z:p.z,r:Math.atan2(p.tx*0-p.tz*-f,p.tx*-f),s:.92+t()*.2,c:["#e4412f","#f2b632","#3fa7d6","#7fc241","#f277a8","#8f6be0","#20b39a"][t()*7|0]})}let a=new di({vertexColors:!0});this.cu={value:0},a.onBeforeCompile=l=>{l.uniforms.uTime=this.cu,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.y += abs(sin(uTime * 5.5 + instanceMatrix[3].x * 1.7 + instanceMatrix[3].z * 2.3)) * .42;`)},this.cm=this.inst(s,r,a);let o=[];for(let[l,c]of[[-46,44],[this.ms-20,this.ms+20]])for(let h=l;h<c;h+=6)for(let f of[-1,1]){let u=ne(i,h+3,f*(e+2.9),{});if(u.y>4||i.inGap(h+3))continue;let p=Ze(4.6,1.1,6.2,0,-.55,0,"#6b4a3a");p.rotateY(Math.atan2(-u.tx,-u.tz)),p.translate(u.x,u.y,u.z),o.push(p)}o.length&&this.stat.push(...o)}clouds(t,e){let i=ue([Te(5,0,0,0,e,2),Te(3.8,5,-.6,.6,e,2),Te(3.4,-5,-.8,0,e,2),Te(2.8,8.5,-1.6,0,e,1),Te(2.4,-8,-1.6,.4,e,1)]),s=[];for(let r=0;r<16;r++){let a=t()*6.28,o=230+t()*130;s.push({x:Math.cos(a)*o,z:Math.sin(a)*o,y:75+t()*75,r:-a,s:2.2+t()*2.6,h:1.4+t()*1.2})}this.inst(i,s,new Ie({vertexColors:!0,fog:!1}))}parts(){let t=this.N=this.big?900:380;this.pp=new Float32Array(t*3).fill(-999),this.pc=new Float32Array(t*3),this.pv=Array.from({length:t},()=>({l:0})),this.pi=0;let e=new he;e.setAttribute("position",new be(this.pp,3)),e.setAttribute("color",new be(this.pc,3)),this.pts=new dn(e,new Xi({size:.5,map:Ke(32,32,s=>{s.fillStyle="#fff",s.beginPath(),s.arc(16,16,15,0,7),s.fill()}),alphaTest:.4,vertexColors:!0})),this.pts.frustumCulled=!1,this.scene.add(this.pts);let i=new he;this.fN=this.big?700:260,this.fp=new Float32Array(this.fN*3).fill(-999),this.fc2=new Float32Array(this.fN*3),this.fv=Array.from({length:this.fN},()=>({l:0})),this.fi=0,i.setAttribute("position",new be(this.fp,3)),i.setAttribute("color",new be(this.fc2,3)),this.fire=new dn(i,new Xi({size:this.big?5:4,sizeAttenuation:!1,vertexColors:!0,transparent:!0,fog:!1,depthWrite:!1,blending:Pa})),this.fire.frustumCulled=!1,this.scene.add(this.fire),this.nextFire=1}puff(t,e,i,s,r=6,a=4,o=4,l=.6){let c=ss(s);for(let h=0;h<r;h++){let f=this.pi=(this.pi+1)%this.N,u=this.pv[f];u.l=u.m=l*(.6+Math.random()*.7),u.x=(Math.random()-.5)*a,u.y=Math.random()*o,u.z=(Math.random()-.5)*a,this.pp.set([t,e,i],f*3),this.pc.set([c.r,c.g,c.b],f*3)}}burst(t,e,i){let s=ss(["#ffd45e","#ff6b5e","#8fe07a","#7fd0ff","#ff9ec0"][Math.random()*5|0]);for(let r=0;r<(this.big?64:34);r++){let a=this.fi=(this.fi+1)%this.fN,o=this.fv[a],l=Math.random()*6.28,c=Math.acos(2*Math.random()-1),h=26+Math.random()*8;o.l=o.m=1.5+Math.random()*.5,o.x=Math.sin(c)*Math.cos(l)*h,o.y=Math.cos(c)*h,o.z=Math.sin(c)*Math.sin(l)*h,o.c=s,this.fp.set([t,e,i],a*3)}}label(t){let e=t.lab=new In(new fn({map:gy(t.p.name,t.c),depthTest:!this.big,transparent:!0}));return e.scale.set(5.2,1.14,1),e.renderOrder=8,this.scene.add(e),e}setKart(t,e,i,s,r=!1){let a=this.karts.get(t);if(!a)return;let o=ne(this.T,e.s,e.d,this.tmp),l=e.fl|0,c=e.y||0;if(a.gy=o.y,a.hy=c,o.y+=c,a.x=o.x,a.y=o.y,a.z=o.z,a.s=e.s,a.hide=r,pm(a,e,o,i,s),l&ye.SLOW&&(o.x+=Math.sin(s*50)*.08),this.hero&&!this.fleet.i.has(t)?this.hero.set(a,o,i,e.v||0,e.st):this.fleet.set(t,a,o,s),a.lab&&a.lab.position.set(o.x,o.y+(a.ly||4.7),o.z),r||c>.3||c<0)return;let h=o.x-o.tx*1.5,f=o.z-o.tz*1.5;if(a.dr&&Math.random()<i*45)for(let p of[-1,1])this.puff(h-o.tz*p*1.1,o.y+.25,f+o.tx*p*1.1,e.hot===2?"#ffd23f":e.hot?"#4fd0ff":"#fff4dc",e.hot?2:1,3.4,3.4,.36);l&ye.OFF&&e.v>8&&Math.random()<i*24&&this.puff(h,o.y+.3,f,this.th.side,2,3,3.4,.5),l&ye.ROCKET&&Math.random()<i*50&&this.puff(h,o.y+.9,f,"#ff8330",3,3,2,.5)}trap(t){if(this.traps.has(t.id))return;let e=ne(this.T,t.s,t.d,this.tmp),i=new Ot(this.trapG,this.vc);i.position.set(e.x,e.y+.02,e.z),i.rotation.y=t.id,this.scene.add(i),this.traps.set(t.id,i)}untrap(t){let e=this.traps.get(t);e&&(this.puff(e.position.x,e.position.y+.5,e.position.z,"#a9693d",14,9,7),this.scene.remove(e),this.traps.delete(t))}shot(t){n.uv||=ue([Te(.75,0,0,0,"#c4e05a"),Te(.25,.3,.5,.2,"#f3fbc4",0),Se(.07,.09,.5,0,.9,0,"#7a4a22",5)]);let e=new Ot(n.uv,this.vc);this.scene.add(e),this.shots.push({...t,g:e})}boxVisible(t,e){this.gp[t].on=e?1:0}tick(t,e,i,s){this.padTex.offset.y=-e*1.6,this.gp.forEach((a,o)=>{a.z0+=(a.on-a.z0)*Math.min(1,t*14);let l=this.go;l.position.set(a.x,a.y+Math.sin(e*2.4+o*.8)*.22,a.z),l.rotation.set(.12,e*1.5+o,0),l.scale.setScalar(Math.max(.001,a.z0)),l.updateMatrix(),this.gm.setMatrixAt(o,l.matrix)}),this.gm.instanceMatrix.needsUpdate=!0,this.cu&&(this.cu.value=e),this.animate(e,i);for(let a=this.shots.length-1;a>=0;a--){let o=this.shots[a],l=(i-o.at)/(o.hit-o.at);if(l>=1){this.scene.remove(o.g),this.shots.splice(a,1),this.puff(o.g.position.x,o.g.position.y,o.g.position.z,"#c4e05a",14,9,8);continue}let c=o.to&&s(o.to),h=Math.max(0,l),f=c?c.s:o.s+60,u=c?c.d:0,p=ne(this.T,o.s+2+(f-o.s-2)*h,o.d+(u-o.d)*h*h,this.tmp);o.g.position.set(p.x,p.y+1+Math.abs(Math.sin(e*9))*1.1,p.z),o.g.rotation.x+=t*12,Math.random()<t*30&&this.puff(p.x,p.y+1,p.z,"#aacb3e",1,1,1,.4)}let r=!1;for(let a=0;a<this.N;a++){let o=this.pv[a];if(o.l<=0)continue;r=!0,o.l-=t,o.y-=14*t;let l=a*3;if(o.l<=0){this.pp[l+1]=-999;continue}this.pp[l]+=o.x*t,this.pp[l+1]+=o.y*t,this.pp[l+2]+=o.z*t}if((r||this.anyP)&&(this.pts.geometry.attributes.position.needsUpdate=!0,this.pts.geometry.attributes.color.needsUpdate=!0),this.anyP=r,this.T.theme!=="snow"){if((this.nextFire-=t)<0){this.nextFire=this.party?.35:1+Math.random()*1.6;let a=Math.random()*6.28,o=230;this.burst(Math.cos(a)*o,95+Math.random()*60,Math.sin(a)*o)}for(let a=0;a<this.fN;a++){let o=this.fv[a];if(o.l<=0)continue;o.l-=t;let l=a*3;if(o.l<=0){this.fp[l+1]=-999;continue}o.y-=9*t;let c=1-t*.9;o.x*=c,o.y*=c,o.z*=c,this.fp[l]+=o.x*t,this.fp[l+1]+=o.y*t,this.fp[l+2]+=o.z*t;let h=Math.min(1,o.l/o.m*1.5);this.fc2[l]=o.c.r*h,this.fc2[l+1]=o.c.g*h,this.fc2[l+2]=o.c.b*h}this.fire.geometry.attributes.position.needsUpdate=!0,this.fire.geometry.attributes.color.needsUpdate=!0}}camAt(t,e,i,s,r,a,o,l=0){this.cam.position.set(t,e,i),this.cam.lookAt(s,r,a),l&&this.cam.rotateZ(l),o&&Math.abs(o-this.cam.fov)>.05&&(this.cam.fov=o,this.cam.updateProjectionMatrix())}light(t,e,i){this.sun.target.position.set(t,e,i),this.sun.position.set(t-60,e+95,i+40)}render(){this.fleet?.flush(),this.sky.position.copy(this.cam.position),this.sky.position.y=0,this.stars&&this.stars.position.copy(this.sky.position),this.r.render(this.scene,this.cam)}dispose(){this.r.setAnimationLoop(null),this.scene.traverse(t=>{t.isInstancedMesh&&t.dispose();let e=t.material;e&&(e.map?.dispose?.(),e.dispose?.())}),this.r.dispose(),this.r.forceContextLoss?.()}},Za=class{constructor(){this.m=new Map}push(t){for(let[e,i,s,r,a,o,l=0]of t.k){let c=this.m.get(e);c||this.m.set(e,c={s:i,d:s,h:r,v:a,y:l,fl:o,cs:i,T:0}),Object.assign(c,{ts:i,td:s,th:r,tv:a,ty:l,fl:o,T:t.T})}}step(t,e){for(let i of this.m.values()){let s=Math.min(.45,Math.max(0,(e-i.T)/1e3)),r=i.ts+i.tv*s,a=r-i.s;Math.abs(a)>14?i.s=r:i.s+=i.tv*t+a*Math.min(1,t*6),i.d+=(i.td-i.d)*Math.min(1,t*8),i.h+=(i.th-i.h)*Math.min(1,t*10),i.v=i.tv,i.y+=((i.ty||0)-i.y)*Math.min(1,t*11),!i.ty&&Math.abs(i.y)<.05&&(i.y=0)}}get(t){return this.m.get(t)}};var we,Is,Fn,ju=!1,Gc=0,Cs=0,mm,Vc=null,Ku;function Wc(){if(!we){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;we=new n,Is=we.createGain();let t=we.createDynamicsCompressor();Is.connect(t).connect(we.destination),Fn=we.createGain(),Fn.gain.value=.32,Fn.connect(Is),Ku=we.createBuffer(1,we.sampleRate,we.sampleRate);let e=Ku.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=Math.random()*2-1}we.state!=="running"&&we.resume().catch(()=>{})}var gm=n=>{ju=n,Is&&(Is.gain.value=n?0:1)},Qu=()=>ju,Qi=n=>440*2**((n-69)/12);function fe(n,t,e,i="square",s=.12,r=null,a=Is){let o=we.createOscillator(),l=we.createGain();o.type=i,o.frequency.setValueAtTime(n,t),r&&o.frequency.exponentialRampToValueAtTime(r,t+e),l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(s,t+.008),l.gain.exponentialRampToValueAtTime(8e-4,t+e),o.connect(l).connect(a),o.start(t),o.stop(t+e+.02)}function mi(n,t,e=.2,i=3e3,s="highpass",r=Is){let a=we.createBufferSource(),o=we.createGain(),l=we.createBiquadFilter();a.buffer=Ku,l.type=s,l.frequency.value=i,o.gain.setValueAtTime(e,n),o.gain.exponentialRampToValueAtTime(8e-4,n+t),a.connect(l).connect(o).connect(r),a.start(n,Math.random()*.5),a.stop(n+t)}function ge(n){if(!we||ju||we.state!=="running")return;let t=we.currentTime+.005;({beep:()=>fe(440,t,.22,"square",.16),go:()=>{fe(880,t,.6,"square",.16),fe(1318,t,.6,"triangle",.16)},box:()=>[76,79,84].forEach((e,i)=>fe(Qi(e),t+i*.05,.12,"square",.07)),got:()=>[72,84].forEach((e,i)=>fe(Qi(e),t+i*.09,.2,"triangle",.2)),pad:()=>{fe(220,t,.4,"sawtooth",.12,900),mi(t,.35,.12,1200)},mini:()=>{fe(330,t,.25,"sawtooth",.09,990),mi(t,.2,.08,2e3)},cava:()=>{fe(160,t,.08,"sine",.5,700),mi(t+.04,.5,.18,4e3)},wall:()=>{fe(110,t,.16,"square",.18,50),mi(t,.12,.2,500,"lowpass")},hurt:()=>{[70,66,62,57].forEach((e,i)=>fe(Qi(e),t+i*.09,.14,"sawtooth",.12)),mi(t,.2,.2,800,"lowpass")},block:()=>{fe(1200,t,.25,"sine",.2,2400)},uva:()=>fe(900,t,.35,"triangle",.2,250),warn:()=>{fe(1046,t,.09,"square",.12),fe(1046,t+.14,.09,"square",.12)},trap:()=>fe(200,t,.18,"sine",.35,70),confeti:()=>{mi(t,.6,.2,2500),[84,88,91].forEach((e,i)=>fe(Qi(e),t+i*.06,.2,"triangle",.1))},campana:()=>[1,2.01,2.99,4.2].forEach((e,i)=>fe(220*e,t,2.2/(i+1),"sine",.3/(i+1))),cohete:()=>{fe(120,t,1.2,"sawtooth",.16,700),mi(t,1.2,.18,900)},lap:()=>[79,83,86].forEach((e,i)=>fe(Qi(e),t+i*.08,.2,"square",.09)),spark1:()=>fe(1400,t,.08,"square",.05),spark2:()=>fe(2e3,t,.1,"square",.06),join:()=>{fe(Qi(72+Math.floor(Math.random()*5)*2),t,.14,"triangle",.25),fe(Qi(84),t+.08,.16,"triangle",.18)},flap:()=>fe(300,t,.1,"triangle",.16,560),gate:()=>fe(988,t,.07,"square",.035),uvita:()=>{fe(1046,t,.07,"square",.07),fe(1568,t+.06,.12,"square",.07)},puff:()=>mi(t,.16,.12,900,"bandpass"),wind:()=>{mi(t,1.9,.26,700,"bandpass"),fe(260,t,1.6,"sine",.07,520)},fin:()=>[67,72,76,79,84].forEach((e,i)=>fe(Qi(e),t+i*.1,i===4?.7:.14,"square",.1)),drum:()=>{for(let e=0;e<22;e++)mi(t+e*.055,.05,.04+e*.008,900,"bandpass");mi(t+1.25,.9,.35,5e3)},boom:()=>{mi(t,.9,.35,260,"lowpass"),mi(t+.1,.7,.07,5e3)}}[n]||(()=>{}))()}var xy={lobby:{bpm:112,ch:[[60,64,67],[57,60,64],[65,69,72],[55,59,62]],mel:[0,-1,2,-1,1,-1,2,3,-1,2,-1,1,0,-1,-1,-1],bass:[1,0,0,1,0,0,1,0,1,0,0,1,0,0,1,0]},fly:{bpm:138,ch:[[62,66,69],[59,62,66],[55,59,62],[57,61,64]],mel:[2,-1,1,2,-1,3,-1,2,1,-1,2,-1,0,1,2,-1],bass:[1,0,0,1,0,0,1,0,1,0,1,0,1,0,0,1]},geo:{bpm:96,ch:[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],mel:[0,-1,-1,2,-1,-1,1,-1,-1,3,-1,-1,2,-1,-1,-1],bass:[1,0,0,0,0,0,1,0,1,0,0,0,0,0,1,0]},race:{bpm:158,ch:[[57,60,64],[53,57,60],[60,64,67],[55,59,62],[57,60,64],[53,57,60],[50,53,57],[52,56,59]],mel:[0,1,2,-1,3,-1,2,1,2,-1,1,0,1,2,1,-1],bass:[1,0,1,0,1,0,1,1,1,0,1,0,1,0,1,0]}};function On(n,t=!1){if(Vc===n){On.k=t?1.14:1;return}if(Vc=n,On.k=1,clearInterval(mm),!n||!we){we||(Vc=null);return}Gc=0,Cs=we.currentTime+.1,mm=setInterval(()=>{if(we.state!=="running"){Cs=we.currentTime+.1;return}Cs<we.currentTime-.3&&(Cs=we.currentTime+.05);let e=xy[Vc];if(e)for(;Cs<we.currentTime+.18;){let i=60/e.bpm/4/On.k,s=Gc%16,r=Math.floor(Gc/16),a=e.ch[r%e.ch.length],o=Cs;e.bass[s]&&fe(Qi(a[0]-24+(s%8===7?7:0)),o,i*1.7,"triangle",.42,null,Fn);let l=e.mel[(s+(r%4===3?3:0))%16];l>=0&&r%8!==7&&fe(Qi(a[l%3]+(l>2?12:0)+12),o,i*1.5,"square",.1,null,Fn),s%4===2&&a.forEach(c=>fe(Qi(c),o,i*1.1,"sawtooth",.035,null,Fn)),s%8===0&&fe(120,o,.13,"sine",.6,42,Fn),s%8===4&&mi(o,.12,.22,1800,"highpass",Fn),s%2===0&&mi(o,.03,.08,8e3,"highpass",Fn),Gc++,Cs+=i}},60)}var B2=Object.keys(lo);function tf(n,t,e,i){let s=n.width,r=n.getContext("2d");if(n.T!==t){n.T=t;let o=1e9,l=-1e9,c=1e9,h=-1e9;for(let _ of t.p)o=Math.min(o,_[0]),l=Math.max(l,_[0]),c=Math.min(c,_[2]),h=Math.max(h,_[2]);let f=(s-34)/Math.max(l-o,h-c);n.f=(_,d)=>[s/2+(_-(o+l)/2)*f,s/2+(d-(c+h)/2)*f];let u=n.bg=document.createElement("canvas");u.width=u.height=s;let p=u.getContext("2d");p.lineJoin="round";for(let[_,d]of[[s*.06,"rgba(10,30,24,.85)"],[s*.034,"#fff4dc"]])p.lineWidth=_,p.strokeStyle=d,p.beginPath(),t.p.forEach((g,b)=>{let v=n.f(g[0],g[2]);b?p.lineTo(...v):p.moveTo(...v)}),p.closePath(),p.stroke();let m=n.f(t.p[0][0],t.p[0][2]);p.fillStyle="#e4412f",p.save(),p.translate(...m),p.rotate(Math.atan2(t.tan[0][2],t.tan[0][0])),p.fillRect(-s*.011,-s*.045,s*.022,s*.09),p.restore()}r.clearRect(0,0,s,s),r.drawImage(n.bg,0,0);let a={};for(let[o,l,c,h]of e){ne(t,l,c,a);let f=n.f(a.x,a.z),u=s*(o===i?.05:.034);r.beginPath(),r.arc(...f,u+2,0,7),r.fillStyle=o===i?"#fff":"#10291f",r.fill(),r.beginPath(),r.arc(...f,u,0,7),r.fillStyle=h,r.fill()}}var xm=n=>n.circuit+(n.mirror?"-":"+"),yn=null;function ef(n,t,e=!1){if(yn&&yn.key===xm(n))return;nf();let i=document.createElement("canvas");i.className="gl",i.style.cssText="position:fixed;left:0;top:0;width:100%;height:100%;visibility:hidden;z-index:-2",document.body.append(i);try{yn={key:xm(n),cv:i,w:new Hc(i,Us(n.circuit,n.mirror),{code:t,big:e,dpr:e?1.75:2})}}catch{i.remove(),yn=null}}function _m(n,t,e){ef(n,t,e);let i=yn;return yn=null,i}function nf(){yn&&(yn.w.dispose(),yn.cv.remove(),yn=null)}var Ir=n=>{if(n<=0)return 0;let t=24/.6;return n<t?33*n+.3*n*n:33*t+.3*t*t+57*(n-t)},vy=n=>()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Cr=new Map;function Pr(n){if(Cr.has(n))return Cr.get(n);let t=vy(n),e=[],i=62,s=46;for(let a=0;a<160;a++){let o=Math.max(19.6,30.5-a*.45),l=a>11&&a%5===2&&!e[a-1].twin,c=!l&&a>6&&t()<Math.min(.55,.2+a*.012)?{a:4+t()*Math.min(6,2+a*.12),w:1.6+t()*1.1,p:t()*6}:null,h=(c?c.a:0)+7+o/2,f=l?8:Math.min(32,17+a*1.2),u=(t()<.5?-1:1)*f*(l?t():.35+t()*.65),p=s+u;(p<h||p>91-h)&&(p=s-u),p=Math.max(h,Math.min(91-h,p)),a&&(i+=l?25:45+Math.min(11,a*.3)),e.push({i:a,x:i,c:p,gap:c?o+1.5:o,mv:c,twin:l}),s=p}let r={g:e};return Cr.set(n,r),Cr.size>6&&Cr.delete(Cr.keys().next().value),r}var Ja=(n,t)=>n.mv?n.c+Math.sin(t*n.mv.w+n.mv.p)*n.mv.a:n.c,af={NECK:2.9,BODY:6.2,NL:15},vm=()=>({a:1,y:46,v:0,t:0,fly:!1,dead:!1,g:0,scores:[],far:0,st:{flaps:0}});function sf(n,t,e,i=()=>{}){if(n.dead){n.v+=262*t,n.y+=n.v*t;return}if(!n.fly)return;n.t+=t,n.v=Math.min(105,n.v+262*t),n.y+=n.v*t;let s=Ir(n.t),{NECK:r,BODY:a,NL:o}=af;for(n.y<3.3&&(n.y=3.3,n.v=Math.max(0,n.v));e.g[n.g].x+r<s;)n.g++,i("gate");let l=n.y>91-3.3;for(let c=Math.max(0,n.g-1);c<=n.g+1;c++){let h=e.g[c],f=Math.abs(h.x-s);if(f>a+3.3)continue;let u=Math.abs(n.y-Ja(h,n.t))-h.gap/2;(u+3.3>0&&f<r+3.3*.72||u+3.3>o&&f<a+3.3*.72)&&(l=!0)}l&&of(n,i)}function of(n,t=()=>{}){n.dead||!n.fly||(n.dead=!0,n.fly=!1,n.v=-62,n.scores.push(n.g),n.far=Math.max(n.far,Ir(n.t)),t("crash"))}function rf(n,t=()=>{}){n.dead||(n.fly=!0,n.v=-73,n.st.flaps++,t("flap"))}function ym(n){return n.a>=3?!1:(n.a++,n.y=46,n.v=0,n.t=0,n.g=0,n.dead=!1,n.fly=!1,!0)}var qc=class{constructor(t,e,{now:i,startAt:s,send:r}){this.C=Pr(t),this.now=i,this.startAt=s,this.send=r,this.b=e.map(({id:a},o)=>({id:a,k:vm(),t0:0,wait:.2+Math.random()*1.2,err:0,et:0,cd:0,skill:(o*.618+Math.random()*.35)%1}))}fx(){}step(t){let e=(this.now()-this.startAt)/1e3;if(!(e<0))for(let i of this.b){let s=i.k;if(s.end)continue;if(e>120&&s.fly&&of(s,()=>this.crash(i)),s.dead||!s.fly){if(s.dead&&sf(s,t,this.C),(i.wait-=t)>0||e>120)continue;if(s.dead&&!ym(s)){s.end=!0;continue}rf(s),i.t0=Math.round(e*1e3)}if(sf(s,t,this.C,l=>{l==="crash"&&this.crash(i)}),!s.fly)continue;(i.et-=t)<0&&(i.et=.35+Math.random()*.6,i.err=(Math.random()-.5)*(5.5+s.g*.42)*(2.1-1.35*i.skill));let r=this.C.g[s.g],a=Ir(s.t),o=Ja(r,s.t+.08)+4.6+i.err;i.cd-=t,s.y>o&&s.v>-14&&i.cd<=0&&(r.x-a<40||s.y>52)&&(rf(s),i.cd=.1)}}crash(t){t.wait=1.5+Math.random(),this.send(t.id,{t:"crash",a:t.k.a,g:t.k.scores.at(-1),d:Math.round(Ir(t.k.t)*10)/10,y:Math.round(t.k.y),st:t.k.st})}pack(){let t=Math.round(this.now());return this.b.filter(e=>!e.k.end&&!e.k.dead).map(({id:e,k:i,t0:s})=>[e,+i.y.toFixed(1),Math.round(i.v),i.a,i.fly?Math.max(1,s):0,i.g,t])}};var Xc=n=>50-n,vi=n=>new Ft(n),Lr=210,yy=2*Math.atan(50/Lr)*180/Math.PI,by=[{a:"#4a5fd0",b:"#f08fb0",c:"#ffdba6",cl:"#fff0e2",f:"#f9bda6",s:"#fff1c0",g:1,st:0,y:30},{a:"#2a2478",b:"#b4489a",c:"#ff9a72",cl:"#f6b3cc",f:"#d8739c",s:"#ffb27a",g:1,st:.25,y:2},{a:"#050a28",b:"#1c2c78",c:"#5c62c4",cl:"#96a2ea",f:"#3f4aa0",s:"#eef0ff",g:.3,st:1,y:34},{a:"#2a86cc",b:"#8fd6ea",c:"#fff2bd",cl:"#ffffff",f:"#cdebf0",s:"#fffbe0",g:1,st:0,y:24}],lf=by.map(n=>({...n,a:vi(n.a),b:vi(n.b),c:vi(n.c),cl:vi(n.cl),f:vi(n.f),s:vi(n.s)})),My,Sy,Sm=n=>{let t=Ke(256,256,n);return t.colorSpace=ji,t},Ka=()=>My||=Sm(n=>{let t=n.createLinearGradient(0,0,0,256);t.addColorStop(0,"#fff"),t.addColorStop(.3,"#f6eff6"),t.addColorStop(.56,"#cfbfe0"),t.addColorStop(1,"#7f6fb4"),n.fillStyle=t,n.fillRect(0,0,256,256),t=n.createRadialGradient(96,60,4,96,60,120),t.addColorStop(0,"rgba(255,255,255,.95)"),t.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=t,n.fillRect(0,0,256,256)}),bm=()=>Sy||=Sm(n=>{let t=n.createLinearGradient(0,0,256,0);t.addColorStop(0,"#e9fff2"),t.addColorStop(.07,"#8d9a92"),t.addColorStop(.2,"#c4cfc8"),t.addColorStop(.27,"#ffffff"),t.addColorStop(.34,"#ffffff"),t.addColorStop(.4,"#b0bcb4"),t.addColorStop(.72,"#5c6660"),t.addColorStop(.9,"#8c9a92"),t.addColorStop(1,"#f4fff9"),n.fillStyle=t,n.fillRect(0,0,256,256),t=n.createLinearGradient(0,0,0,256),t.addColorStop(0,"rgba(255,255,255,.35)"),t.addColorStop(.5,"rgba(255,255,255,0)"),t.addColorStop(1,"rgba(0,0,30,.3)"),n.fillStyle=t,n.fillRect(0,0,256,256)}),Mm=(n,t=.55)=>(n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;",`vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb * 1.3 + smoothstep(.86, 1.0, matcapColor.g) * ${t.toFixed(2)};`)},n.customProgramCacheKey=()=>"gl"+t,n);function wy(n,t){return Ke(512,384,e=>{n&&(e.translate(512,384),e.rotate(Math.PI)),e.fillStyle=t[0],e.fillRect(0,0,512,384),e.strokeStyle=t[1],e.lineWidth=7,e.strokeRect(150,20,212,344),e.lineWidth=2.5,e.strokeRect(162,32,188,320),e.fillStyle=t[1],e.textAlign="center",e.textBaseline="middle",e.font='52px "Bowlby One", sans-serif',e.fillText("CAVA",256,92,170),e.font='800 22px "Figtree Variable", sans-serif',e.fillText("GRAN RESERVA",256,134,166);let i=[[3,0],[4,1],[3,2],[2,3]];for(let[s,r]of i)for(let a=0;a<s;a++)e.beginPath(),e.arc(256+(a-(s-1)/2)*23,180+r*20,11,0,7),e.fillStyle=r%2?"#a9c93e":"#c4e05a",e.fill();e.fillStyle=t[1],e.font='50px "Bowlby One", sans-serif',e.fillText("2027",256,306,170)})}var Ey,Ty=()=>Ey||=(()=>{let{NECK:n,BODY:t,NL:e}=af,i=(a,o)=>new st(a,o),s=(a,o=34)=>new ys(a,o),r=[];for(let a=0;a<=12;a++){let o=a/12,l=o*o*(3-2*o);r.push(i(n*.92+(t-n*.92)*l,-e*.78-o*e*.72))}return{glass:s([i(n*.92,-e*.45),...r,i(t,-120)]),foil:s([i(0,.02),i(n*.8,0),i(n*1.14,-.35),i(n*1.2,-1),i(n*1.14,-1.8),i(n*.98,-2.2),i(n*.96,-e*.5),i(n*1.06,-e*.52),i(n*1.06,-e*.57),i(n*.93,-e*.6)]),label:new Ue(t+.06,t+.06,19,40,1,!0,0,Math.PI*2).rotateY(Math.PI).translate(0,-e*1.5-14,0),ring:new Ue(t+.1,t+.1,1,40,1,!0).translate(0,-e*1.5-3.4,0)}})(),Ay,Ry=()=>Ay||=(()=>{let n=[Qt(new Dn(1.75,3.4,6,18).rotateZ(Math.PI/2),"#dba56a"),Qt(new Ue(1.95,1.95,.8,20).rotateZ(Math.PI/2).translate(1.5,0,0),"#c48a4e"),Qt(new gi(1.7,18,10,0,6.3,0,1.4).rotateZ(-Math.PI/2).translate(2.25,0,0),"#ffc93c"),Qt(new Yi(1.82,.13,6,22).rotateY(Math.PI/2).translate(-.2,0,0),"#fff4dc"),Qt(new Yi(1.82,.13,6,22).rotateY(Math.PI/2).translate(-1.4,0,0),"#fff4dc")];for(let[i,s,r]of[[-.8,.9,1.45],[.5,-.8,1.55],[-2.2,-.5,1.5],[-.1,1.3,1.1]])n.push(Qt(new gi(.2,6,5).translate(i,s,r),"#a9743a"));n.push(Qt(new Ue(.62,.95,1.1,14).rotateZ(-Math.PI/2).translate(-3.9,0,0),"#d5dbe2"));let t=new mr;t.moveTo(0,0),t.quadraticCurveTo(.4,2.6,-1.6,4.9),t.quadraticCurveTo(-3.1,4.6,-2.8,3.4),t.quadraticCurveTo(-3.9,3.1,-3.3,1.9),t.quadraticCurveTo(-3.7,.9,-2.4,0),t.closePath();let e=new Ma(t,{depth:.3,bevelEnabled:!0,bevelSize:.16,bevelThickness:.14,bevelSegments:2,curveSegments:8}).translate(1.1,0,-.15);return{body:ue(n),wing:Qt(e,"#ffffff",0),tip:Qt(e.clone().scale(.74,.66,1.25).translate(-.05,.1,0),"#ffffff",1)}})(),ja=class{constructor(t,e,{code:i="",tv:s=!1}={}){this.C=Pr(e),this.tv=s,this.code=i,this.k=new Map,this.t=0,this.X=0,this.cy=0,this.sh=0,this.sg=0;let r=this.rnd=Ju(31),a=this.r=new Mr({canvas:t,antialias:!0,powerPreference:"high-performance"});this.max=Math.min(devicePixelRatio||1,s?1.75:2),this.pr=this.max,a.setPixelRatio(this.pr),this.fc=0;let o=this.scene=new xs;this.cam=new je(yy,1,40,1500),o.fog=new gs("#f9bda6",Lr+10,Lr+620),this.u={a:{value:vi("#000")},b:{value:vi("#000")},c:{value:vi("#000")},sun:{value:new st(.7,.6)},s:{value:vi("#fff")},g:{value:1},asp:{value:1}};let l=new Ot(new Qe(2,2),new xi({depthWrite:!1,depthTest:!1,uniforms:this.u,vertexShader:"varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 1., 1.); }",fragmentShader:`varying vec2 v; uniform vec3 a, b, c, s; uniform vec2 sun; uniform float g, asp; void main(){ float h = v.y; vec3 k = mix(c, b, smoothstep(.12, .52, h)); k = mix(k, a, smoothstep(.46, 1.02, h)); vec2 q = (v - sun) * vec2(asp, 1.); float d = length(q); k += s * (exp(-d * 3.2) * .42 * g + exp(-d * 11.) * .35 * g); k = mix(k, s, smoothstep(.083, .078, d)); gl_FragColor = vec4(k, 1.);
#include <colorspace_fragment>
}`}));l.frustumCulled=!1,l.renderOrder=-10,o.add(l);let c=[];for(let f=0;f<260;f++)c.push((r()-.5)*1500,r()*420-30,-900);let h=new he;h.setAttribute("position",new Bt(c,3)),this.stars=new dn(h,new Xi({color:"#fff4dc",size:s?3:2.6*Math.min(2,devicePixelRatio||1)*.6,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:0,depthWrite:!1})),o.add(this.stars),this.clouds(r),this.balloons(r),this.bottles(),this.particles(),this.resize(),this.mood(0,1)}resize(){let t=this.r.domElement,e=t.clientWidth||innerWidth,i=t.clientHeight||innerHeight;e===this.w&&i===this.h||(this.w=e,this.h=i,this.r.setSize(e,i,!1),this.cam.aspect=e/i,this.cam.updateProjectionMatrix(),this.W=100*e/i,this.u.asp.value=e/i,this.off=this.tv?this.W*.12:this.W*.235)}pace(t){t>.4||(this.ft=(this.ft||16)*.95+t*50,!(++this.fc<70||this.lock)&&(this.fc=0,this.try&&(this.ft>this.try*.9&&(this.pr=this.old,this.lock=!0,this.r.setPixelRatio(this.pr)),this.try=0),this.ft>20&&this.pr>1&&!this.lock&&(this.old=this.pr,this.try=this.ft,this.pr=Math.max(1,this.pr*.78),this.r.setPixelRatio(this.pr))))}clouds(t){let e=new $n(1,3),i=[[this.tv?92:46,-34,13,-47,6,7,12,.72],[this.tv?70:40,-150,-50,-48,12,15,26,.7],[this.tv?70:44,-420,-190,-62,24,34,64,.5]];this.cl=i.map(([r,a,o,l,c,h,f,u],p)=>{let m=new Ei({matcap:Ka()}),_=new qi(e,m,r);_.frustumCulled=!1;let d=(Lr-a)/Lr*(this.tv?100:46)+f*1.6,g=d*2,b=Array.from({length:r},(v,y)=>({x:(y+t())/r*g,y:l+(t()-.6)*c,z:a+t()*(o-a),s:h+t()*(f-h),w:1.15+t()*.9,fl:u,a:t()*6}));return this.scene.add(_),{im:_,q:b,P:g,half:d,L:p}});let s=[];for(let r=0;r<22;r++)s.push({x:r/22*1100+t()*26,h:70+t()*100,w:62+t()*60,z:-460-t()*70});this.mt={q:s,P:1100,half:420,im:new qi((()=>{let r=new $i(1,1,9,5).translate(0,.5,0),a=r.attributes.position;for(let l=0;l<a.count;l++){let c=a.getY(l),h=Math.atan2(a.getZ(l),a.getX(l)),f=1+Math.sin(h*3+c*7)*.13+Math.sin(h*5-c*4)*.07;a.setX(l,a.getX(l)*f),a.setZ(l,a.getZ(l)*f)}let o=r.toNonIndexed();return o.computeVertexNormals(),o})(),new Ei({matcap:Ka(),color:"#8d7fc0"}),s.length)},this.mt.im.frustumCulled=!1,this.scene.add(this.mt.im),this.o=new Be}balloons(t){let e=[["#e4412f","#fff4dc"],["#f2b632","#a92619"],["#3fa7d6","#fff4dc"],["#7fc241","#f2c14e"],["#f277a8","#8f6be0"]];this.ba=e.map(([i,s],r)=>{let a=new gi(8,24,16),o=a.attributes.position;for(let _=0;_<o.count;_++){let d=o.getY(_);if(d<0){let g=1+d/8*.42*Math.min(1,-d/5);o.setX(_,o.getX(_)*g),o.setZ(_,o.getZ(_)*g),o.setY(_,d*1.28)}}let l=a.toNonIndexed();l.computeVertexNormals();let c=[],h=vi(i),f=vi(s);for(let _=0;_<l.attributes.position.count;_+=3){let d=l.attributes.position.getX(_)+l.attributes.position.getX(_+1)+l.attributes.position.getX(_+2),g=l.attributes.position.getZ(_)+l.attributes.position.getZ(_+1)+l.attributes.position.getZ(_+2),b=Math.floor((Math.atan2(g,d)+Math.PI)/6.2832*12)%2?h:f;for(let v=0;v<3;v++)c.push(b.r,b.g,b.b)}l.setAttribute("color",new Bt(c,3)),l.deleteAttribute("uv");let u=new ai(3,2.4,3).translate(0,-15,0).toNonIndexed();u.deleteAttribute("uv");let p=[];for(let _=0;_<u.attributes.position.count;_++)p.push(.35,.2,.1);u.setAttribute("color",new Bt(p,3));let m=new Ot(ue([l,u]),new Ei({matcap:Ka(),vertexColors:!0}));return m.scale.setScalar(.8+t()*.8),this.scene.add(m),{m,x:r*118+t()*50,y:-6+t()*36,z:-110-t()*170,a:t()*6,P:590}})}bottles(){let t=Ty(),e=[["#1f7a48",["#fff4dc","#a92619"]],["#b52c48",["#ffe9ec","#7b1a30"]],["#2a6fb0",["#eef8ff","#1b3f78"]]],i=Mm(new Ei({matcap:bm(),color:"#f6bb35",side:ze}),.35);this.mt3=e.map(([s,r])=>({gl:Mm(new Ei({matcap:bm(),color:s}),.5),l:[!1,!0].map(a=>new Ei({matcap:Ka(),map:wy(a,r)})),r:new Ei({matcap:Ka(),color:r[1]})})),this.bp=Array.from({length:this.tv?10:5},()=>{let s=r=>{let a=new Xe,o=new Ot(t.glass),l=new Ot(t.label),c=new Ot(t.ring),h=new Ot(t.ring);return h.position.y=-21.2,a.add(o,new Ot(t.foil,i),l,c,h),r&&(a.rotation.x=Math.PI),this.scene.add(a),{q:a,set:f=>{let u=this.mt3[f];o.material=u.gl,l.material=u.l[r?1:0],c.material=h.material=u.r}}};return{d:s(!1),u:s(!0),i:-1}})}particles(){let t=this.N=this.tv?700:300;this.pp=new Float32Array(t*3).fill(-9999),this.pc=new Float32Array(t*3),this.pv=Array.from({length:t},()=>({l:0})),this.pi=0;let e=new he;e.setAttribute("position",new be(this.pp,3)),e.setAttribute("color",new be(this.pc,3)),this.pts=new dn(e,new Xi({size:2,map:Ke(32,32,i=>{i.fillStyle="#fff",i.beginPath(),i.arc(16,16,15,0,7),i.fill()}),alphaTest:.4,vertexColors:!0,fog:!1})),this.pts.frustumCulled=!1,this.scene.add(this.pts)}puff(t,e,i,s=10,r=26,{vx:a=0,vy:o=0,g:l=60,l:c=.7,z:h=3}={}){for(let f=0;f<s;f++){let u=this.pi=(this.pi+1)%this.N,p=this.pv[u],m=Math.random()*6.28,_=r*(.25+Math.random()),d=vi(i[Math.random()*i.length|0]);p.l=c*(.5+Math.random()*.8),p.x=Math.cos(m)*_+a,p.y=Math.sin(m)*_+o,p.g=l,this.pp.set([t,Xc(e),h+(Math.random()-.5)*5],u*3),this.pc.set([d.r,d.g,d.b],u*3)}}mood(t,e){this.sg+=(t/11-this.sg)*e;let i=Math.min(lf.length-1.001,Math.max(0,this.sg)),s=Math.floor(i),r=i-s,a=r*r*(3-2*r),o=lf[s],l=lf[s+1],c=(h,f)=>h.copy(o[f]).lerp(l[f],a);c(this.u.a.value,"a"),c(this.u.b.value,"b"),c(this.u.c.value,"c"),c(this.u.s.value,"s"),c(this.scene.fog.color,"f"),this.u.g.value=o.g+(l.g-o.g)*a,this.night=o.st+(l.st-o.st)*a,this.stars.material.opacity=this.night,this.u.sun.value.set(.74,(62+o.y+(l.y-o.y)*a)/124);for(let h of this.cl)c(h.im.material.color,"cl");this.mt.im.material.color.copy(this.scene.fog.color).lerp(this.u.a.value,.38);for(let h of this.ba)c(h.m.material.color,"cl")}add(t,{ghost:e=!1}={}){let i=We(t),s=Ry(),r=new Xe,a=e?{transparent:!0,opacity:.34}:{},o=zc(a,vi(i)),l=new Ot(s.body,o);r.add(l);let c=[1,-1].map(_=>{let d=new Xe;return d.add(new Ot(s.wing,o),new Ot(s.tip,o)),d.position.set(-1.7,.6,_*1.5),r.add(d),d}),h=document.createElement("canvas");h.width=is,h.height=ns;let f=h.getContext("2d"),u=new Pi(h);u.colorSpace=Ve,u.anisotropy=4,Ar(f,0,0,i),kc(t,this.code).then(_=>{Ar(f,0,0,i,_),u.needsUpdate=!0}).catch(()=>{});let p=new Ot(new Qe(7.4,7.4*ns/is).translate(0,7.4*ns/is*.135,0),new Ie({map:u,transparent:!0,alphaTest:e?.05:.3,opacity:e?.5:1,fog:!1,depthWrite:!e}));p.position.set(.5,1.5,6.5),p.renderOrder=e?1:3,r.add(p),l.position.y=c[0].position.y=c[1].position.y=-2,l.scale.setScalar(.86),e&&r.traverse(_=>{_.material&&(_.renderOrder||=1)}),this.scene.add(r);let m={p:t,c:i,G:r,h:p,W:c,cv:h,r:0,f:Math.random()*6};return this.k.set(t.id,m),m}label(t,e){let i=Ke(512,110,r=>{r.font='800 58px "Figtree Variable", sans-serif',r.textAlign="center",r.textBaseline="middle",r.lineWidth=13,r.lineJoin="round",r.strokeStyle="rgba(20,20,60,.85)",r.strokeText(e,256,56,490),r.fillStyle="#fff4dc",r.fillText(e,256,56,490)}),s=new In(new fn({map:i,fog:!1,depthTest:!1}));s.scale.set(19,4.1,1),s.position.set(0,-6.6,4),s.renderOrder=6,t.G.add(s)}bird(t,e,i,s,r,{idle:a=!1,dead:o=!1,show:l=!0}={}){let c=this.k.get(t);if(!c||(c.G.visible=l&&i<135,!c.G.visible))return;let h=s<6&&!a&&!o;c.f+=r*(h?40:a?15:11);let f=Math.sin(c.f)*(h?.85:.42)+(h?.1:.5);if(c.W[0].rotation.x=f,c.W[1].rotation.x=-f,o)c.r-=r*11;else{let u=a?0:Math.max(-.95,Math.min(.42,-s/105));c.r+=(u-c.r)*(1-Math.exp(-r*(s<0?22:9)))}c.G.position.set(e,Xc(i),0),c.G.rotation.z=c.r,!o&&!a&&Math.random()<r*(h?46:16)&&this.puff(e-4.2,i+2.4+Math.sin(-c.r)*3,["#ffffff","#fff4dc","#ffe9b0"],1,5,{vx:14,vy:-12,g:8,l:.55,z:0})}frame(t,e,i,s,r,a=()=>0){this.t+=s,this.X=t,this.resize(),this.mood(r,1-Math.exp(-s*1.4));let o=t+this.off,l=this.o;this.cy+=(e-this.cy)*(1-Math.exp(-s*4)),this.sh=Math.max(0,this.sh-s*2.2);let c=this.sh*this.sh;this.cam.position.set(o+Math.sin(this.t*71)*c*2.6,this.cy*.1+Math.cos(this.t*83)*c*2.6,Lr),this.cam.lookAt(o+Math.sin(this.t*71)*c*2.6,this.cy*.02,0),this.stars.position.x=o*.985,this.stars.material.size=this.stars.material.size;let h=(_,d,g,b)=>{let v=_-b+g;return b-g+(v%d+d)%d};for(let{im:_,q:d,P:g,half:b,L:v}of this.cl)d.forEach((y,w)=>{let S=h(y.x+this.t*(v+1)*.8,g,b,o);l.position.set(S,y.y+Math.sin(this.t*.7+y.a)*.5,y.z),l.rotation.set(0,y.a,0),l.scale.set(y.s*y.w,y.s*y.fl,y.s),l.updateMatrix(),_.setMatrixAt(w,l.matrix)}),_.instanceMatrix.needsUpdate=!0;this.mt.q.forEach((_,d)=>{l.position.set(h(_.x,this.mt.P,this.mt.half+130,o),-96,_.z),l.rotation.set(0,d*1.7,0),l.scale.set(_.w,_.h,_.w*.7),l.updateMatrix(),this.mt.im.setMatrixAt(d,l.matrix)}),this.mt.im.instanceMatrix.needsUpdate=!0;for(let _ of this.ba)_.m.position.set(h(_.x-this.t*2,_.P,_.P/2,o),_.y+Math.sin(this.t*.5+_.a)*4,_.z),_.m.rotation.set(0,this.t*.2+_.a,Math.sin(this.t*.4+_.a)*.06);let f=o-this.W/2-14,u=o+this.W/2+14,p=0;for(let _ of this.C.g){if(_.x<f)continue;if(_.x>u||p>=this.bp.length)break;let d=this.bp[p++],g=Ja(_,a(_)),b=_.mv?1:_.twin||this.C.g[_.i+1]?.twin?2:0;d.i!==_.i&&(d.i=_.i,d.d.set(b),d.u.set(b)),d.d.q.visible=d.u.q.visible=!0;let v=d.hop=Math.max(0,this.hit?.i===_.i?1-(this.t-this.hit.t)*3:0);d.d.q.position.set(_.x,Xc(g+_.gap/2)-v*.6,0),d.u.q.position.set(_.x,Xc(g-_.gap/2)+v*.6,0),d.d.q.rotation.y=.14,d.u.q.rotation.y=-.14,Math.random()<s*5&&this.puff(_.x,g+_.gap/2-.4,["#ffffff","#fff4dc"],1,2,{vy:9,g:-3,l:1,z:0})}for(;p<this.bp.length;p++){let _=this.bp[p];_.i=-1,_.d.q.visible=_.u.q.visible=!1}if(this.night>.5&&Math.random()<s*1.5){let _=o+(Math.random()-.5)*this.W*1.1,d=8+Math.random()*34,g=["#ffd45e","#ff6b7e","#8fe07a","#7fd0ff","#ff9ee0"][Math.random()*5|0];this.puff(_,d,[g,g,"#ffffff"],this.tv?46:26,30,{g:20,l:1.1,z:-60})}let m=this.pp;for(let _=0;_<this.N;_++){let d=this.pv[_];if(d.l<=0)continue;d.l-=s;let g=_*3;if(d.l<=0){m[g+1]=-9999;continue}d.y-=d.g*s,m[g]+=d.x*s,m[g+1]+=d.y*s}this.pts.geometry.attributes.position.needsUpdate=!0,this.pts.geometry.attributes.color.needsUpdate=!0,this.r.render(this.scene,this.cam)}dispose(){this.scene.traverse(t=>{t.isInstancedMesh&&t.dispose();let e=t.material;e&&!e.isDead&&(e.isDead=!0,e.map?.dispose?.(),e.dispose?.())}),this.r.dispose(),this.r.forceContextLoss?.()}};var Iy=["#ffffff","#fff4dc","#ffe9b0"];var cf=class{constructor(){this.m=new Map}push(t,e){for(let[i,s,r,a,o,l]of t){let c=this.m.get(i);if(c||this.m.set(i,c={b:[],a:0,t0:0,dead:0}),!a){c.end=!0;continue}(c.a!==a||!c.t0&&o)&&c.a!==a&&(c.dead=0,c.b=[]),c.a=a,c.dead||(c.t0=o);let h=(l-e)/1e3;l&&(!c.b.length||h>c.b[c.b.length-1][0])&&(c.b.push([h,s,r]),c.b.length>24&&c.b.shift())}}at(t,e){let i=this.m.get(t);if(!i)return null;if(i.dead){let o=e-i.dt;return o>1.3?null:{x:i.dx+o*9,y:i.dy-62*o+131*o*o,v:60,dead:!0,a:i.a}}if(i.end)return null;if(!i.t0)return{x:0,y:46,v:0,idle:!0,a:i.a};let s=i.b,r=46,a=0;if(s.length){let o=s.length-1;if(e>=s[o][0]){let l=Math.min(.3,e-s[o][0]);r=s[o][1]+s[o][2]*l+131*l*l,a=s[o][2]+262*l}else{for(;o>0&&s[o-1][0]>e;)o--;let l=s[Math.max(0,o-1)],c=s[o],h=c[0]>l[0]?Math.max(0,(e-l[0])/(c[0]-l[0])):0;r=l[1]+(c[1]-l[1])*h,a=l[2]+(c[2]-l[2])*h}}return{x:Ir(e-i.t0/1e3),y:Math.min(r,90),v:a,t:e-i.t0/1e3,a:i.a}}crash(t,e){let i=this.m.get(t.id);i&&(i.dead=1,i.dt=e,i.dx=t.d,i.dy=t.y,t.end&&(i.end=!0))}};var $c=class{constructor(t,{P:e,now:i,send:s,code:r,before:a}){this.race=t,this.now=i,this.P=e,this.count=9,this.tr=new cf,this.ids=t.ids,this.C=Pr(t.seed),this.root=Li('<div id="tv" class="ftv"><canvas class="gl"></canvas><div class="lap"></div><div class="feed"></div><div class="big"></div><canvas class="strip"></canvas></div>'),document.body.insertBefore(this.root,a),this.q=l=>this.root.querySelector(l),this.w=new ja(this.q(".gl"),t.seed,{code:r,tv:!0});for(let l of t.ids){let c=this.w.add(e(l));t.ids.length<=16&&this.w.label(c,e(l).name)}this.w.r.compile(this.w.scene,this.w.cam),this.x=0,this.y=46,this.lead=null;let o=t.ids.filter(l=>e(l).bot).map(l=>({id:l}));o.length&&(this.bd=new qc(t.seed,o,{now:i,startAt:t.startAt,send:(l,c)=>s({t:"bot",id:l,m:c})})),this.lb=Date.now(),this.iv=setInterval(()=>{if(!this.bd)return;let l=Date.now(),c=Math.min(1,(l-this.lb)/1e3);for(this.lb=l;c>0;){let h=Math.min(c,.016666666666666666);this.bd.step(h),c-=h}l-(this.bs||0)>95&&(this.bs=l,s({t:"bots",k:this.bd.pack()}))},40),this.last=performance.now(),this.w.r.setAnimationLoop(()=>{!this.dead&&!this.pause&&this.frame()})}destroy(){this.dead=!0,clearInterval(this.iv),this.w.r.setAnimationLoop(null),this.w.dispose(),this.root.remove()}feed(t){let e=this.q(".feed"),i=Li(`<div>${t}</div>`);for(e.prepend(i);e.children.length>4;)e.lastChild.remove();setTimeout(()=>i.remove(),4200)}big(t,e=""){this.q(".big").innerHTML=t?`<div class="${e}">${t}</div>`:""}time(){return(this.now()-this.race.startAt)/1e3}msg(t){if(t.t==="s")this.tr.push(t.k,this.race.startAt);else if(t.t==="fx"&&t.f==="crash"){let e=this.P(t.id);if(this.tr.crash(t,this.time()-.2),this.w.puff(t.d,t.y,[...Iy,"#ffd23f",We(e)],40,52,{l:1.1}),Math.abs(t.d-this.x)<110){ge("hurt"),this.w.sh=Math.max(this.w.sh,t.id===this.lead?.85:.35);let i=this.C.g.find(s=>Math.abs(s.x-t.d)<11);i&&(this.w.hit={i:i.i,t:this.w.t})}t.end&&this.feed(`<b style="color:${We(e)}">${Pe(e.name)}</b> agota sus intentos`)}}frame(){let t=performance.now(),e=(t-this.last)/1e3,i=Math.min(.1,e);this.last=t;let s=this.time(),r=this.w,a=[],o=0,l=Math.max(0,Math.ceil(-s));l!==this.count&&(l<=3&&l>0&&(this.big(l),ge("beep")),l<=0&&this.count>0&&this.count<9&&(this.big("\xA1YA!","go"),ge("go"),setTimeout(()=>this.big(""),800)),this.count=Math.max(0,l));let c=0;for(let g of this.ids){let b=s<0?{x:0,y:46,v:0,idle:!0,a:1}:this.tr.at(g,s-.2);b&&!b.dead&&o++,b&&a.push([g,b])}let h=a.filter(([,g])=>!g.idle&&!g.dead).sort((g,b)=>b[1].x-g[1].x),f=h.find(([g])=>g===this.lead);(!f||h[0]&&h[0][1].x>f[1].x+24)&&(this.hold>0&&!f?this.hold-=i:(f=h[0],f&&this.lead!==f[0]&&(this.lead=f[0]),this.hold=.9));let u=f?f[1].x:h[0]?h[0][1].x:a.length&&!a.some(([,g])=>g.dead)?0:this.x,p=Math.abs(u-this.x);this.x+=f&&p<6?u-this.x:(u-this.x)*(1-Math.exp(-i*(p>200?9:5))),f&&(this.y+=(f[1].y-this.y)*i*4,this.ct=f[1].t);let m=new Map;for(let[g,b]of a){let v=b.x,y=b.y;if(b.idle){let w=c++,S=Math.floor(w/6);v=-12-w%6*13-S%2*6,y=46+(S+1>>1)*(S%2?-13:13)+Math.sin(t/300+w)*1.6}m.set(g,[v,y]),r.bird(g,v,y,b.v,i,{idle:b.idle,dead:b.dead,show:Math.abs(v-this.x-r.off)<r.W/2+12})}for(let g of this.ids)m.has(g)||r.bird(g,0,300,0,i);r.frame(this.x,50-this.y,s,i,Math.max(0,this.C.g.findIndex(g=>g.x>this.x)),()=>this.ct||0),r.pace(e);let _=120-s,d=s<0?"":_<20?`Quedan ${Math.max(0,Math.ceil(_))} segundos`:o?`${o} ${o===1?"sigue":"siguen"} en juego`:"";if(this.s!==d){this.s=d;let g=this.q(".lap");g.textContent=d,g.hidden=!d,g.classList.toggle("hot",_<20)}this.strip(a)}strip(t){let e=this.q(".strip"),i=Math.min(2,devicePixelRatio||1),s=e.clientWidth*i,r=e.clientHeight*i;e.width!==Math.round(s)&&(e.width=s,e.height=r);let a=e.getContext("2d"),o=Math.max(this.mx||0,this.C.g[11].x,...t.map(([,f])=>f.x*1.08));this.mx=o;let l=r*.68,c=r*.4,h=s-r*.5;a.clearRect(0,0,s,r),a.lineCap="round",a.lineWidth=r*.13,a.strokeStyle="rgba(14,30,60,.55)",a.beginPath(),a.moveTo(c,l),a.lineTo(h,l),a.stroke(),a.fillStyle="rgba(255,244,220,.75)";for(let f of this.C.g){if(f.x>o)break;a.beginPath(),a.arc(c+(h-c)*f.x/o,l,r*.035,0,7),a.fill()}for(let[f,u]of[...t].sort((p,m)=>p[1].x-m[1].x)){if(u.idle)continue;let p=this.w.k.get(f),m=r*.92;p&&(a.globalAlpha=u.dead?.5:1,a.drawImage(p.cv,c+(h-c)*Math.min(1,u.x/o)-m*.36,l-m*.66,m*192/264,m))}a.globalAlpha=1}};function wm(n,t,e,i){let s=new ja(n,t,{code:i,tv:!0}),r=Pr(t);e.forEach(l=>s.add(l));let a=performance.now(),o=0;s.r.setAnimationLoop(()=>{if(!n.isConnected){s.r.setAnimationLoop(null),s.dispose();return}let l=performance.now(),c=Math.min(.05,(l-a)/1e3);a=l,o+=c,s.off=0;let h=40+o*26;s.off=0,e.forEach((f,u)=>{let p=h+14-u*13,m=r.g.find(v=>v.x>p)||r.g[0],_=m.i?r.g[m.i-1]:{x:0,c:46},d=Math.max(0,Math.min(1,(p-_.x)/(m.x-_.x))),g=d*d*(3-2*d),b=Math.sin(o*9+u*1.3);s.bird(f.id,p,_.c+(m.c-_.c)*g+b*1.8,b*26-5,c)}),s.frame(h,0,o,c,4+o*.7,()=>0)})}var Py=[["eiffel","Torre Eiffel, Par\xEDs","Francia","FR",48.85908,2.29287,5760,"5/5a/Mapillary_%284jQnB8XkNUM3E59wDzG1Io%29_%28Harsake%29_2024-06-10_06H23M43S000.jpg","Harsake","CC BY-SA 4.0","En verano el hierro se dilata y la torre crece unos 15 cent\xEDmetros."],["louvre","Louvre, Par\xEDs","Francia","FR",48.86169,2.33342,12864,"d/d6/Louvre_panosphere_20200303.jpg","Daniel Kraft","CC BY-SA 3.0","Antes de ser museo fue fortaleza y palacio de los reyes de Francia."],["londres","Puente de Westminster, Londres","Reino Unido","GB",51.50076,-.12121,12750,"6/6f/Westminster_Bridge_panosphere_20250522.jpg","Domob","CC BY-SA 4.0","Big Ben es el nombre de la campana, no el de la torre."],["roma","Coliseo, Roma","Italia","IT",41.89,12.49115,7680,"b/b8/Mapillary_%28cbpvK42wjRoZV3Tri0Iaxy%29_%28mapconcierge%29_2025-03-06_07H17M12S505.jpg","mapconcierge","CC BY-SA 4.0","Cab\xEDan unas 50.000 personas y la entrada era gratis."],["vaticano","Plaza de San Pedro","Ciudad del Vaticano","VA",41.90206,12.45747,7680,"c/c8/Mapillary_%28mapconcierge%29_2025-04-21_14H36M30S514_%282112408869182068_at_m2eOt8RdrXv9nx3oSl6ZgJ_with_RICOH_RICOH_THETA_X%29.jpg","mapconcierge","CC BY-SA 4.0","Es la plaza principal del pa\xEDs m\xE1s peque\xF1o del mundo."],["venecia","Plaza de San Marcos, Venecia","Italia","IT",45.43428,12.33846,16384,"4/43/Piazza_san_marco_%E2%80%93_Panorama_%28Greg_Zaal_and_Rico_Cilliers_via_Poly_Haven%29.jpg","Greg Zaal y Rico Cilliers","CC0","La ciudad se reparte en m\xE1s de cien islas unidas por puentes."],["berlin","Puerta de Brandeburgo, Berl\xEDn","Alemania","DE",52.51631,13.37809,7296,"4/40/2024-03-19_192645_Berlin_Brandenburger_Tor.jpg","Tim Rademacher","CC BY-SA 4.0","Durante casi treinta a\xF1os qued\xF3 encerrada junto al Muro."],["bruselas","Grand-Place, Bruselas","B\xE9lgica","BE",50.84668,4.35269,8704,"6/6a/Grand-Place%2C_Brussels%2C_photosphere.jpg","Sdkb","CC BY-SA 4.0","Cada dos veranos la cubren con una alfombra de flores gigante."],["santorini","Imerovigli, Santorini","Grecia","GR",36.43105,25.42463,1e4,"b/b3/Imerovigli_Panoramic_360_View_-_Santorini.jpg","Anna Tsolidou","CC BY-SA 4.0","La bah\xEDa es el cr\xE1ter de un volc\xE1n que se hundi\xF3 en el mar."],["reikiavik","Hallgr\xEDmskirkja, Reikiavik","Islandia","IS",64.14251,-21.92743,5760,"d/d3/Hallgr%C3%ADmskirkja_Reykjavik_Iceland_360_degree_panorama_2026-02-08_08-00-31_1.jpg","G. Edward Johnson","CC BY 4.0","La fachada imita las columnas de basalto de los volcanes."],["geysir","G\xE9iser Strokkur","Islandia","IS",64.31276,-20.30035,5760,"8/8d/Strokkur_Geysir_Iceland_360_degree_panorama_2026-02-06_07-59-00_1.jpg","G. Edward Johnson","CC BY 4.0","La palabra g\xE9iser viene de aqu\xED: de Geysir, su vecino."],["alpes","Gornergrat, frente al Cervino","Suiza","CH",45.98219,7.78225,19218,"4/48/Gornergrat_360_Grad_Panorama.jpg","Daniel Reust","CC BY-SA 4.0","Se llega en un tren cremallera que sube hasta los 3.089 metros."],["bombay","Puerta de la India, Bombay","India","IN",18.9225,72.8341,6528,"b/bc/Pano-20230403-Gateway-of-India.jpg","Fuzheado","CC BY-SA 4.0","Se levant\xF3 para recordar la visita del rey Jorge V en 1911."],["katmandu","Swayambhunath, Katmand\xFA","Nepal","NP",27.71626,85.28392,8704,"4/4e/Swayambhunath_Area_01_360.jpg","Acharya Bipin","CC BY-SA 4.0","Lo llaman el templo de los monos, y se entiende al llegar."],["ruta66","Roy\u2019s Motel, Ruta 66","Estados Unidos","US",34.55858,-115.74333,5760,"0/07/360_degree_panorama_Roys_Motel_Amboy_CA_2026-04-05_12-43-59_1.jpg","G. Edward Johnson","CC BY 4.0","Est\xE1 en Amboy, un pueblo casi vac\xEDo del desierto de Mojave."],["washington","Monumento a Lincoln, Washington","Estados Unidos","US",38.8892,-77.05007,6720,"e/ed/Lincoln_Memorial_Interior%2C_360_degrees_%28acf47c1c-9601-4b1b-9225-cf25f6a89bf9%29.jpg","NPS","dominio p\xFAblico","En esta escalinata dijo Martin Luther King que ten\xEDa un sue\xF1o."],["canon","Gran Ca\xF1\xF3n del Colorado","Estados Unidos","US",36.04419,-111.82615,5376,"8/8a/Grand_Canyon_National_Park-_Desert_View_Point_and_Watchtower.jpg","Grand Canyon NPS","CC BY 2.0","Mide unos 446 kil\xF3metros de largo."],["niagara","Cataratas del Ni\xE1gara","Canad\xE1","CA",43.0796,-79.07825,5760,"e/e9/360_photo_between_Horseshoe_and_American_Falls_Niagara_Falls_Canada_2025-09-06_19-12-46_1.jpg","G. Edward Johnson","CC BY 4.0","El agua hace de frontera entre Canad\xE1 y Estados Unidos."],["mexico","Z\xF3calo, Ciudad de M\xE9xico","M\xE9xico","MX",19.43275,-99.13332,12e3,"b/b4/Panorama_esf%C3%A9rico_de_la_Plaza_de_la_Constituci%C3%B3n_de_la_Ciudad_de_M%C3%A9xico.jpg","ProtoplasmaKid","CC BY-SA 4.0","Debajo est\xE1n los restos de Tenochtitlan, la capital azteca."],["teotihuacan","Pir\xE1mides de Teotihuac\xE1n","M\xE9xico","MX",19.69899,-98.84415,6528,"0/06/Teotihuacan_Mexico_20251126_panorama_360.jpg","Fuzheado","CC0","Cuando llegaron los aztecas ya llevaba siglos abandonada."],["iguazu","Cataratas del Iguaz\xFA","Brasil y Argentina","BR",-25.69098,-54.43704,7168,"f/f5/Cataratas_do_Igua%C3%A7u_-_Panorama_360.jpg","Ricardo de Sampaio Dagnino","CC BY-SA 4.0","Son unos 275 saltos de agua en fila."],["cabo","Monta\xF1a de la Mesa, Ciudad del Cabo","Sud\xE1frica","ZA",-33.95855,18.40561,16384,"d/da/Table_mountain_1_%E2%80%93_Panorama_%28Greg_Zaal_and_Rico_Cilliers_via_Poly_Haven%29.jpg","Greg Zaal y Rico Cilliers","CC0","A la nube que la cubre la llaman el mantel."],["muralla","Gran Muralla, Mutianyu","China","CN",40.4329,116.57,8192,"b/b7/Mutianyu_%E2%80%93_Panorama_%28Greg_Zaal_via_Poly_Haven%29.jpg","Greg Zaal","CC0","Est\xE1s dentro de una de sus torres de vigilancia."],["shanghai","El Bund, Shangh\xE1i","China","CN",31.24168,121.48601,16384,"8/88/Shanghai_bund_%E2%80%93_Panorama_%28Greg_Zaal_via_Poly_Haven%29.jpg","Greg Zaal","CC0","Los rascacielos de enfrente eran campos y almacenes hasta los noventa."],["pekin","Puerta de Zhengyang, Pek\xEDn","China","CN",39.90098,116.39789,16384,"3/3d/Zhengyang_gate_%E2%80%93_Panorama_%28Greg_Zaal_via_Poly_Haven%29.jpg","Greg Zaal","CC0","Est\xE1 al sur de Tiananm\xE9n, en el eje de la Ciudad Prohibida."],["tokio","Shinjuku, Tokio","Jap\xF3n","JP",35.69186,139.70128,4992,"3/3d/360_panorama_-_Japan_-_Shinjuku_Station_-_east_exit_-_Nov_1_2016.jpg","nesnad","CC BY-SA 3.0","Es la estaci\xF3n con m\xE1s viajeros del mundo."],["retiro","Parque del Retiro, Madrid","Espa\xF1a","ES",40.41721,-3.6831,5760,"f/fc/360_panorama_Monument_to_Alfonso_XII_Madrid_2026-08-15_04-29-59_1.jpg","G. Edward Johnson","CC BY 4.0","El monumento que mira al estanque es el de Alfonso XII."],["sol","Puerta del Sol, Madrid","Espa\xF1a","ES",40.4169,-3.70262,5660,"4/4b/Mapillary_%28brnojom78tgxkhnpwfg7n9%29_%28ccossio%29_2017-05-19_05H27M24S000.jpg","ccossio","CC BY-SA 4.0","En Nochevieja, de aqu\xED salen las doce campanadas."],["moscu","Catedral de San Basilio, Mosc\xFA","Rusia","RU",55.75278,37.62367,5760,"0/05/Mapillary_%28maxfromh%29_2020-07-01_05H16M14S000_%28266815358527665_at_qc19xszhiv5ttybu453get_with_GoPro_GoPro_Max%29.jpg","maxfromh","CC BY-SA 4.0","La mand\xF3 construir Iv\xE1n el Terrible en el siglo XVI."],["amsterdam","Canales de \xC1msterdam","Pa\xEDses Bajos","NL",52.37463,4.88807,8e3,"3/33/Mapillary_%28MOhnWRiMH9YywAA_l23Ydg%29_%28amsterdam%29_2016-08-17_05H57M48S454.jpg","amsterdam","CC BY-SA 4.0","Tiene m\xE1s de mil puentes y m\xE1s bicis que habitantes."],["bangkok","Columpio Gigante, Bangkok","Tailandia","TH",13.752,100.50132,7680,"7/76/Mapillary_%28JIgtm4r7flTEpoxc28sjDG%29_%28mapconcierge%29_2024-12-18_02H00M32S034.jpg","mapconcierge","CC BY-SA 4.0","Los valientes se columpiaban en \xE9l para atrapar una bolsa de monedas."],["habana","Gran Teatro, La Habana","Cuba","CU",23.13627,-82.35962,5660,"a/a7/Mapillary_16H47M30S000_La_Habana_cu_%28_0ELnhDot6i_VZAi5SR1sA%2C_469586530822344%29_%28gyllen%29_2016-12-20.jpg","gyllen","CC BY-SA 4.0","Es la sede del Ballet Nacional de Cuba, al lado del Capitolio."],["times","Times Square, Nueva York","Estados Unidos","US",40.75851,-73.98558,5760,"7/74/Mapillary_%2850GnIhPjvNzgDSRtlBMafH%29_%28CartographDots%29_2022-06-28_12H31M20S000.jpg","CartographDots","CC BY-SA 4.0","En Nochevieja baja aqu\xED una bola luminosa, seis horas m\xE1s tarde que en Espa\xF1a."],["machu","Machu Picchu","Per\xFA","PE",-13.16339,-72.54451,4096,"b/b0/Mapillary_%2838thnbClp0kOZUc5WNDfYK%29_%28jaderbavaresco%29_2023-12-29_09H43M52S178_%287324758794221145_via_GoPro_GoPro_Max%29.jpg","jaderbavaresco","CC BY-SA 4.0","Las piedras encajan sin cemento."],["everest","Campo base del Everest","Nepal","NP",28.00443,86.85711,7680,"8/84/Mapillary_%28gallimaps%29_2024-04-30_06H50M25S000_%281133332504454607_at_rRikwTcQ7W9zA8F5x4SpIe_with_Labpano_Pilot_Era%29.jpg","gallimaps","CC BY-SA 4.0","Est\xE1 a m\xE1s de 5.300 metros: aqu\xED falta la mitad del aire."]],Ly=Py.map(([n,t,e,i,s,r,a,o,l,c,h])=>({k:n,n:t,c:e,cc:i,la:s,lo:r,w:a,u:o,by:l,lic:c,fact:h})),Yc=Object.fromEntries(Ly.map(n=>[n.k,n])),Em="https://upload.wikimedia.org/wikipedia/commons/",Tm=(n,t)=>{let e=Yc[n];return e&&(t?`${Em}thumb/${e.u}/${t}px-${e.u.slice(5)}`:Em+e.u)},ew=Math.PI/180;var Am=n=>n<1?"en el sitio exacto":`a ${Rm(n<100?Math.round(n):Math.round(n/10)*10)} km`,Rm=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,n<1e4?"":".");var Dr=new Map,Dy=n=>new Promise(t=>setTimeout(t,n));async function Ny(n,t){for(let e=0;e<4;e++){try{let i=await fetch(e%2?Tm(n,t):`/api/geo/${n}/${t}`);if(i.ok)return await createImageBitmap(await i.blob())}catch{}await Dy(500*e)}throw Error("foto")}function Qa(n,t){let e=n+t;if(!Dr.has(e)){let i=Ny(n,t);i.catch(()=>Dr.delete(e)),Dr.set(e,i)}return Dr.get(e)}function hf(n=[]){for(let[t,e]of Dr)n.some(i=>t.startsWith(i))||(Dr.delete(t),e.then(i=>i.close?.(),()=>{}))}var Uy=`#version 300 es
precision highp float;in vec2 p;out vec4 o;uniform sampler2D t;uniform vec4 v;uniform float a;
void main(){vec3 d=normalize(vec3(p.x*v.w*v.z,p.y*v.z,-1.));float c=cos(v.y),s=sin(v.y);d=vec3(d.x,d.y*c-d.z*s,d.y*s+d.z*c);float l=atan(d.x,-d.z)+v.x;o=vec4(texture(t,vec2(l*.15915494+.5,.5-asin(clamp(d.y,-1.,1.))*.31830989)).rgb*a,1.);}`,Zc=class{constructor(t,{fov:e=74,spin:i=0,touch:s=!0,onLook:r}={}){Object.assign(this,{cv:t,fov:e,spin:i,yaw:0,pitch:0,vy:0,vp:0,a:0,ready:!1,dirty:!0,onLook:r});let a=this.g=t.getContext("webgl2",{antialias:!1,alpha:!1,powerPreference:"high-performance"});if(!a)return;let o=(h,f)=>{let u=a.createShader(h);return a.shaderSource(u,f),a.compileShader(u),u},l=a.createProgram();a.attachShader(l,o(a.VERTEX_SHADER,`#version 300 es
out vec2 p;void main(){p=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;gl_Position=vec4(p,0.,1.);}`)),a.attachShader(l,o(a.FRAGMENT_SHADER,Uy)),a.linkProgram(l),a.useProgram(l),this.uv=a.getUniformLocation(l,"v"),this.ua=a.getUniformLocation(l,"a"),this.max=a.getParameter(a.MAX_TEXTURE_SIZE);let c=a.createTexture();a.bindTexture(a.TEXTURE_2D,c);for(let[h,f]of[[a.TEXTURE_WRAP_S,a.REPEAT],[a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE],[a.TEXTURE_MIN_FILTER,a.LINEAR],[a.TEXTURE_MAG_FILTER,a.LINEAR]])a.texParameteri(a.TEXTURE_2D,h,f);s&&this.touch()}async show(t,e=0,i=0){if(this.k=t,this.ready=!1,this.a=0,this.yaw=e,this.pitch=0,this.vy=this.vp=0,this.dirty=!0,!!this.g)for(let s of i?[1920,3840,0]:[1920,3840])try{let r=await Qa(t,s);if(this.k!==t||this.dead||r.width>this.max)return;let a=this.g;a.texImage2D(a.TEXTURE_2D,0,a.RGB,a.RGB,a.UNSIGNED_BYTE,r),this.ready=!0,this.dirty=!0}catch{if(this.k!==t)return}}touch(){let t=this.cv,e=new Map,i=0,s=0,r=()=>2*Math.tan(this.fov*Math.PI/360)/t.clientHeight;t.addEventListener("pointerdown",o=>{try{t.setPointerCapture(o.pointerId)}catch{}e.set(o.pointerId,[o.clientX,o.clientY]),i=0,this.held=!0,this.vy=this.vp=0}),t.addEventListener("pointermove",o=>{let l=e.get(o.pointerId);if(!l)return;let c=performance.now(),h=Math.max(.008,(c-s)/1e3);s=c;let f=r()/e.size,u=(o.clientX-l[0])*f,p=(o.clientY-l[1])*f;if(this.turn(-u,p),e.size===1&&(this.vy=this.vy*.5-u/h*.5,this.vp=this.vp*.5+p/h*.5),e.set(o.pointerId,[o.clientX,o.clientY]),e.size===2){let[m,_]=[...e.values()],d=Math.hypot(m[0]-_[0],m[1]-_[1]);i&&this.zoom(i/d),i=d}this.spin=0,this.onLook?.()});let a=o=>{e.delete(o.pointerId),i=0,e.size||(this.held=!1,performance.now()-s>80&&(this.vy=this.vp=0))};t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a),t.addEventListener("wheel",o=>{o.preventDefault(),this.zoom(1+Math.sign(o.deltaY)*.08)},{passive:!1})}zoom(t){this.fov=Math.max(28,Math.min(100,this.fov*t)),this.dirty=!0}turn(t,e){this.yaw+=t,this.pitch=Math.max(-1.45,Math.min(1.45,this.pitch+e)),this.dirty=!0}frame(t){let e=this.g,i=this.cv;if(!e)return;let s=Math.min(2,devicePixelRatio||1),r=Math.round(i.clientWidth*s),a=Math.round(i.clientHeight*s);if(!(!r||!a)){if((i.width!==r||i.height!==a)&&(i.width=r,i.height=a,this.dirty=!0),!this.held&&Math.abs(this.vy)+Math.abs(this.vp)>.01){this.turn(this.vy*t,this.vp*t);let o=Math.exp(-t*4.5);this.vy*=o,this.vp*=o}this.spin&&(this.yaw+=this.spin*t,this.dirty=!0),this.ready&&this.a<1&&(this.a=Math.min(1,this.a+t*3),this.dirty=!0),!this.ready&&this.a&&(this.a=0,this.dirty=!0),this.dirty&&(this.dirty=!1,e.viewport(0,0,r,a),e.uniform4f(this.uv,this.yaw,this.pitch,Math.tan(this.fov*Math.PI/360),r/a),e.uniform1f(this.ua,this.a),e.drawArrays(e.TRIANGLES,0,3))}}dispose(){this.dead=!0,this.g?.getExtension("WEBGL_lose_context")?.loseContext()}};var bn=Math.PI*2,Fy=["#fbe9bd","#dfe79b","#f6cf92","#f3bfae","#cfe0b4"],Oy="#8fc7cf",Cm,Kc=()=>Cm||=fetch("/world.json").then(n=>n.json()).catch(n=>{throw Cm=null,n}),Ps=n=>(n+180)/360,Ur=n=>.5-Math.log(Math.tan(Math.PI/4+Math.max(-85,Math.min(85,n))*Math.PI/360))/bn,By=n=>(Math.atan(Math.exp((.5-n)*bn))*2-Math.PI/2)*180/Math.PI,Nr=(n,t,e)=>Math.max(t,Math.min(e,n));function Im(n,t){let e=new Path2D,i=[9e9,9e9,-9e9,-9e9];for(let s of n){let r=0,a=0;for(let o=0;o<s.length;o+=2){r+=s[o],a+=s[o+1];let l=Ps(r/t)*4096,c=Ur(a/t)*4096;o?e.lineTo(l,c):e.moveTo(l,c),l<i[0]&&(i[0]=l),c<i[1]&&(i[1]=c),l>i[2]&&(i[2]=l),c>i[3]&&(i[3]=c)}e.closePath()}return{p:e,b:i}}var Jc,Pm,zy=n=>{Jc||(Jc=n.C.map(t=>({cc:t[0],n:t[1],x:Ps(t[2])*4096,y:Ur(t[3])*4096,a:Math.sqrt(t[4]),c:Fy[t[5]],lo:Im(t[6],20),hr:t[7]})).sort((t,e)=>e.a-t.a),Pm=n.T.map(t=>({n:t[0],x:Ps(t[1])*4096,y:Ur(t[2])*4096,r:t[3],cap:t[4]})).sort((t,e)=>e.r-t.r))},to=class n{constructor(t,{pick:e=null,big:i=1,small:s=1}={}){Object.assign(this,{cv:t,pick:e,big:i,small:s,x:.53,y:.4,z:0,marks:[],target:null,dirty:!0,t:0}),this.c=t.getContext("2d"),Kc().then(r=>{zy(r),this.ok=!0,this.dirty=!0},()=>{}),e&&this.touch()}size(){let t=this.cv,e=Math.min(2,devicePixelRatio||1),i=t.clientWidth,s=t.clientHeight;if(i&&(this.W!==i||this.H!==s||this.r!==e)){let r=this.W;if(this.W=i,this.H=s,this.r=e,t.width=Math.round(i*e),t.height=Math.round(s*e),(!r||!this.z)&&(this.z=this.min()),this.lim(),this.dirty=!0,this.refit){let a=this.refit;this.fit(...a)}}return i>0}min(){return Math.max(this.W*this.small,this.H/.62)}lim(){this.z=Nr(this.z,this.min(),9e4);let t=this.H/2/this.z;this.y=t*2>.7?.41:Nr(this.y,.06+t,.76-t),this.x-=Math.floor(this.x)}home(){this.an=null,this.refit=null,this.x=.53,this.y=.4,this.W&&(this.z=this.min(),this.lim()),this.dirty=!0}to(t,e,i,s=.9){this.an={x0:this.x,y0:this.y,z0:this.z,x:this.x+((t-this.x+1.5)%1+1)%1-.5,y:e,z:i,t:0,d:s}}fit(t,e=[40,40,40,40],i=7e3,s=1.1){if(this.refit=[t,e,i,0],!this.W||!t.length)return;let r=Ps(t[0][1]),a=9,o=9,l=-9,c=-9;for(let[p,m]of t){let _=Ps(m);_+=Math.round(r-_);let d=Ur(p);a=Math.min(a,_),l=Math.max(l,_),o=Math.min(o,d),c=Math.max(c,d)}let h=this.W-e[1]-e[3],f=this.H-e[0]-e[2],u=Nr(Math.min(h/Math.max(1e-6,l-a),f/Math.max(1e-6,c-o)),Math.min(this.min(),1e9),i);this.to((a+l)/2+(e[1]-e[3])/2/u,(o+c)/2+(e[2]-e[0])/2/u,u,s),s||(Object.assign(this,{x:this.an.x,y:this.an.y,z:u}),this.an=null,this.lim())}zoom(t,e=this.W/2,i=this.H/2){this.an=this.refit=null;let s=Nr(this.z*t,this.min(),9e4),r=this.x+(e-this.W/2)/this.z,a=this.y+(i-this.H/2)/this.z;this.z=s,this.x=r-(e-this.W/2)/s,this.y=a-(i-this.H/2)/s,this.lim(),this.dirty=!0}step(t){this.refit=null,this.to(this.x,this.y,Nr(this.z*t,this.min(),9e4),.3)}at(t,e){return[By(this.y+(e-this.H/2)/this.z),((this.x+(t-this.W/2)/this.z)%1+1)%1*360-180]}touch(){let t=this.cv,e=new Map,i=0,s=0,r=0,a=!1,o=[0,0],l=0,c=0,h=u=>{let p=t.getBoundingClientRect();return[u.clientX-p.left,u.clientY-p.top]};t.addEventListener("pointerdown",u=>{try{t.setPointerCapture(u.pointerId)}catch{}e.size?a=!0:(s=0,a=!1,r=performance.now()),e.set(u.pointerId,h(u)),i=0,this.an=this.gl=null}),t.addEventListener("pointermove",u=>{let p=e.get(u.pointerId);if(!p)return;let m=h(u),_=m[0]-p[0],d=m[1]-p[1];if(s+=Math.hypot(_,d),e.set(u.pointerId,m),s<7&&!a){e.set(u.pointerId,m),this.x-=0;return}let g=1/this.z/e.size,b=performance.now(),v=Math.max(8,b-l);if(l=b,this.refit=null,this.x-=_*g,this.y-=d*g,o=[o[0]*.5-_/v*.5,o[1]*.5-d/v*.5],e.size===2){let[y,w]=[...e.values()],S=Math.hypot(y[0]-w[0],y[1]-w[1]);i&&this.zoom(S/i,(y[0]+w[0])/2,(y[1]+w[1])/2),i=S}this.lim(),this.dirty=!0});let f=u=>{let p=e.get(u.pointerId);if(!p||(e.delete(u.pointerId),i=0,e.size))return;let m=performance.now();if(u.type==="pointerup"&&!a&&s<7&&m-r<600)if(m-c<280){c=0;let[_,d]=this.at(...p);this.to(Ps(d),Ur(_),Math.min(9e4,this.z*2.6),.35)}else c=m,this.pick(...this.at(...p));else!a&&m-l<60&&(this.gl=o);o=[0,0]};t.addEventListener("pointerup",f),t.addEventListener("pointercancel",f),t.addEventListener("wheel",u=>{u.preventDefault(),this.zoom(Math.exp(-u.deltaY*(u.ctrlKey?.01:.0022)),...h(u))},{passive:!1})}spread(){let t=this.marks.filter(a=>a.im||a.dot===void 0),e=this.big*(t.some(a=>a.name)?58:42);for(let a of t)a.dx=0,a.dy=0;if(t.length<2)return;let i=t.map(a=>[this.sx(a.lo),this.sy(a.la)]),s=this.z,r=this.target&&[this.sx(this.target.lo),this.sy(this.target.la)];for(let a=0;a<60;a++)for(let o=0;o<t.length;o++){for(let l=o+1;l<t.length;l++){let c=t[o],h=t[l],f=i[o][0]+c.dx-i[l][0]-h.dx,u=i[o][1]+c.dy-i[l][1]-h.dy,p=Math.hypot(f,u);if(p>=e)continue;if(p<.5){let _=(o*7+l*3)%12/12*bn;f=Math.cos(_),u=Math.sin(_),p=1}let m=(e-p)/2/p*.6;c.dx+=f*m,c.dy+=u*m,h.dx-=f*m,h.dy-=u*m}if(r){let l=t[o],c=i[o][0]+l.dx-r[0],h=i[o][1]+l.dy-e*.55-r[1]+e*.4,f=Math.hypot(c,h)||1;if(f<e*1.05){let u=(e*1.05-f)/f*.5;l.dx+=(c||1)*u,l.dy+=h*u}}}}sx(t){let e=Ps(t)-this.x;return e-=Math.round(e),this.W/2+e*this.z}sy(t){return this.H/2+(Ur(t)-this.y)*this.z}frame(t){if(!this.size())return;this.t+=t;let e=this.an;if(e){e.t=Math.min(1,e.t+t/e.d);let s=e.t<.5?4*e.t**3:1-(2-2*e.t)**3/2,r=e.z0*(e.z/e.z0)**s,a=Math.abs(e.z-e.z0)<1?s:(1/e.z0-1/r)/(1/e.z0-1/e.z);this.z=r,this.x=e.x0+(e.x-e.x0)*a,this.y=e.y0+(e.y-e.y0)*a,this.lim(),this.dirty=!0,e.t>=1&&(this.an=null,this.spread())}if(this.gl){this.x+=this.gl[0]/this.z*t*1e3,this.y+=this.gl[1]/this.z*t*1e3;let s=Math.exp(-t*6);this.gl=[this.gl[0]*s,this.gl[1]*s],Math.hypot(...this.gl)<.02&&(this.gl=null),this.lim(),this.dirty=!0}for(let s of this.marks)s.u<1&&(s.u=Math.min(1,s.u+Math.max(0,t-(s.w>0?t:0))*3.2),s.w>0&&(s.w-=t),this.dirty=!0);let i=this.target;i&&(i.w>0?i.w-=t:i.u=Math.min(1,(i.u||0)+t*2.4),this.dirty=!0),this.dirty&&(this.dirty=!1,this.draw())}draw(){let{c:t,W:e,H:i,r:s,z:r,big:a}=this;if(t.setTransform(s,0,0,s,0,0),t.fillStyle=Oy,t.fillRect(0,0,e,i),!this.ok)return;let o=r/4096,l=r>2600,c=(this.x-e/2/r)*4096,h=(this.x+e/2/r)*4096,f=(this.y-i/2/r)*4096,u=(this.y+i/2/r)*4096,p=[];for(let _=Math.floor(c/4096)-1;_<=Math.floor(h/4096);_++)p.push(_);t.lineJoin="round";for(let _ of p){t.setTransform(s*o,0,0,s*o,(_*4096-c)*o*s,-f*o*s),t.lineWidth=(l?1:.7)/o,t.strokeStyle="rgba(94,84,52,.55)";for(let d of Jc){let g=d.lo.b,b=_*4096;if(g[0]+b>h||g[2]+b<c||g[1]>u||g[3]<f)continue;let v=l?d.hi||=Im(d.hr,100):d.lo;t.fillStyle=d.c,t.fill(v.p),t.stroke(v.p)}}t.setTransform(s,0,0,s,0,0),this.labels(p,o,c,f);let m=this.target;if(m&&m.u>0)for(let _ of this.marks){if(_.u<1||_.noline)continue;let[d,g]=[this.sx(_.lo),this.sy(_.la)],b=this.sx(m.lo),v=this.sy(m.la),y=m.lo-_.lo;y-=Math.round(y/360)*360,b=d+y/360*r;let w=Math.min(1,m.u);t.beginPath(),t.moveTo(b,v),t.lineTo(b+(d-b)*w,v+(g-v)*w),t.lineWidth=2.4*a,t.setLineDash([7*a,6*a]),t.strokeStyle=_.c||"#1b1512",t.stroke(),t.setLineDash([])}for(let _ of this.marks)this.pin(_);m&&m.u>0&&this.star(m)}pin(t){if(!(t.u>0))return;let{c:e,big:i}=this,s=t.u,r=1+2.2*(s-1)**3+1.2*(s-1)**2,a=this.sx(t.lo),o=this.sy(t.la);if(t.dot!==void 0){e.beginPath(),e.arc(a,o,5*i,0,bn),e.fillStyle=t.c,e.fill(),e.lineWidth=1.5*i,e.strokeStyle="#fff",e.stroke();return}let l=(t.r||18)*i*Math.max(.01,r),c=a+(t.dx||0),h=o+(t.dy||0)-l*1.5-(1-s)*60*i;e.beginPath(),e.arc(a,o,3.2*i,0,bn),e.fillStyle="#1b1512",e.fill(),e.beginPath();let f=Math.atan2(o-h,a-c),u=.62;e.moveTo(c+Math.cos(f-u)*l,h+Math.sin(f-u)*l),e.lineTo(a,o),e.lineTo(c+Math.cos(f+u)*l,h+Math.sin(f+u)*l),e.fillStyle=t.c,e.fill(),e.beginPath(),e.arc(c,h,l,0,bn),e.fillStyle=t.c,e.fill(),e.lineWidth=1.4*i,e.strokeStyle="rgba(27,21,18,.55)",e.stroke(),t.im&&(e.save(),e.beginPath(),e.arc(c,h,l*.86,0,bn),e.clip(),e.drawImage(t.im,c-l*.86,h-l*.86,l*1.72,l*1.72),e.restore()),t.name&&(e.font=`800 ${13*i}px "Figtree Variable",sans-serif`,e.textAlign="center",e.lineWidth=4*i,e.lineJoin="round",e.strokeStyle="rgba(255,250,235,.95)",e.strokeText(t.name,c,h-l-5*i),e.fillStyle="#1b1512",e.fillText(t.name,c,h-l-5*i))}star(t){let{c:e,big:i}=this,s=t.u,r=this.sx(t.lo),a=this.sy(t.la),o=1+2.7*(s-1)**3+1.7*(s-1)**2,l=this.t*.9%1;s>=1&&(e.beginPath(),e.arc(r,a,(12+26*l)*i,0,bn),e.lineWidth=3*i,e.strokeStyle=`rgba(228,65,47,${.75*(1-l)})`,e.stroke());let c=16*i*Math.max(.01,o);e.beginPath(),e.arc(r,a,c,0,bn),e.fillStyle="#e4412f",e.fill(),e.lineWidth=3*i,e.strokeStyle="#fff",e.stroke(),e.beginPath();for(let h=0;h<10;h++){let f=h*Math.PI/5-Math.PI/2,u=c*(h%2?.28:.66);e.lineTo(r+Math.cos(f)*u,a+Math.sin(f)*u)}e.closePath(),e.fillStyle="#ffd23f",e.fill()}labels(t,e,i,s){let{c:r,W:a,H:o,big:l}=this,c=[],h=this.z/l,f=(m,_,d,g)=>{if(m<-d||_<0||m>a+d||_>o)return!0;for(let b of c)if(Math.abs(b[0]-m)*2<b[2]+d&&Math.abs(b[1]-_)*2<b[3]+g)return!0;return c.push([m,_,d,g]),!1};r.textAlign="center",r.textBaseline="middle",r.lineJoin="round";let u=(m,_,d,g,b,v)=>{let y=v*l;r.font=`${g} ${y}px "Figtree Variable",sans-serif`;let w=(u.m[m]??=r.measureText(m).width/y)*y;return f(_,d,w+8*l,y*1.15)?!1:(r.lineWidth=3*l,r.strokeStyle="rgba(255,250,235,.85)",r.strokeText(m,_,d),r.fillStyle=b,r.fillText(m,_,d),!0)};u.m=n.m||={};for(let m of t)for(let _ of Jc){if(!_.n)continue;let d=_.a*h/360;if(d<17&&h<22e3&&(_.a>1||d<7))break;d>900||u(_.n,(_.x+m*4096-i)*e,(_.y-s)*e,800,"#3a3322",Nr(9+d/16,10,17))}if(h<1500){r.textBaseline="alphabetic";return}let p=72-6.2*Math.log2(h/1500);for(let m of t)for(let _ of Pm){if(_.r<p)break;let d=(_.x+m*4096-i)*e,g=(_.y-s)*e;d<-40||d>a+40||g<0||g>o||u(_.n,d,g-9*l,_.cap?700:600,"#5d2417",_.cap?12.5:11.5)&&(r.beginPath(),r.arc(d,g,(_.cap?3:2.3)*l,0,bn),r.fillStyle=_.cap?"#a92619":"#5d2417",r.fill())}r.textBaseline="alphabetic"}};var ky=(n,t)=>n%628/100+t*2.1,Lm=(n,t,e)=>{let i={c:We(n),u:0,...e};return Er(es(n,t)).catch(()=>Er(As(Ts(n.av||0)))).then(s=>{i.im=s,i.map&&(i.map.dirty=!0)},()=>{}),i},uf=n=>{Kc().catch(()=>{}),Qa(n[0],1920).catch(()=>{})},Hy=n=>`Foto: ${Pe(n.by)}, ${n.lic}, Wikimedia Commons`;var jc=class{constructor(t,{P:e,now:i,code:s,before:r}){Object.assign(this,{race:t,P:e,now:i,code:s}),this.i=-1,this.ph="",this.count=9,this.root=Li(`<div id="tv" class="gtv pre"><canvas class="pan"></canvas><div class="tm"><canvas></canvas></div><div class="lap" hidden></div><b class="gt" hidden></b><div class="gload" hidden>Cargando la foto\u2026</div><div class="wall2">${t.ids.map(o=>`<img data-id="${o}" data-av="${e(o).av}" class="face" style="--c:${We(e(o))}" src="${es(e(o),s)}" alt="">`).join("")}</div><section class="info" hidden></section><div class="big"></div>${t.dbl?'<div class="x2">Puntos dobles</div>':""}</div>`),document.body.insertBefore(this.root,r),this.q=o=>this.root.querySelector(o),this.pano=new Zc(this.q(".pan"),{fov:68,spin:.1,touch:!1}),this.map=new to(this.q(".tm canvas"),{big:Math.max(1,innerHeight/640),small:.64}),uf(t.places),this.last=performance.now();let a=()=>{this.dead||(this.raf=requestAnimationFrame(a),this.pause||this.frame())};a()}destroy(){this.dead=!0,cancelAnimationFrame(this.raf),this.pano.dispose(),this.root.remove(),hf()}msg(t){if(t.t==="s")if(this.from=t.from,this.until=t.until,(t.i!==this.i||t.ph==="look"&&this.ph==="show")&&this.next(t.i),t.ph==="look"){let e=new Set(t.k),i=!1;for(let s of this.root.querySelectorAll(".wall2 img")){let r=e.has(s.dataset.id);r&&!s.classList.contains("ok")&&(i=!0),s.classList.toggle("ok",r)}i&&ge("join")}else this.ph!=="show"&&t.g&&this.reveal(t.g)}next(t){let e=this.race.places,i=e[t],s=Yc[i];this.i=t,this.ph="look",this.root.classList.remove("show"),this.q(".info").hidden=!0,this.map.marks=[],this.map.target=null;for(let a of this.root.querySelectorAll(".wall2 img"))a.classList.remove("ok");hf(e.slice(t,t+2)),this.pano.show(i,ky(this.race.seed,t),s.w>4200&&s.w<=Math.min(8704,this.pano.max||0)),this.pre=e[t+1];let r=this.q(".lap");r.hidden=!1,r.textContent=`Sitio ${t+1} de ${e.length}`}reveal(t){this.ph="show";let e=Yc[this.race.places[this.i]],i=this.map,s=[...t].sort((u,p)=>u[3]-p[3]),r=t.length<=14;this.root.classList.add("show"),i.refit=null,i.an=null,i.home(),i.marks=s.map(([u,p,m],_)=>Lm(this.P(u),this.code,{la:p,lo:m,r:t.length>18?17:21,w:.7+_*Math.min(.12,1.6/s.length),map:i,name:r||_<3?this.P(u).name:""})).reverse(),i.target={la:e.la,lo:e.lo,u:0,w:2.6};let a=s[0],o=this.q(".info");o.hidden=!1,o.innerHTML=`<h2>${Pe(e.n)}</h2><h3>${Pe(e.c)}</h3><p>${Pe(e.fact)}</p>${a?`<div class="near"><img class="face" data-av="${this.P(a[0]).av}" style="--c:${We(this.P(a[0]))}" src="${es(this.P(a[0]),this.code)}" alt=""><span>Quien m\xE1s se acerca<b>${Pe(this.P(a[0]).name)}</b>${Am(a[3])}</span></div>`:"<p><b>Nadie ha marcado nada.</b></p>"}<small>${Hy(e)}</small>`;let l=[[e.la,e.lo],...s.map(u=>[u[1],u[2]])],c=()=>{let u=innerHeight,p=innerWidth;return[u*.15,p*.06,u*.12,p*.34]},h=this.i;setTimeout(()=>{!this.dead&&this.i===h&&i.fit(l,c(),4200,1.3)},350),setTimeout(()=>ge("drum"),900),setTimeout(()=>{this.dead||ge("fin")},2700);let f=s.filter((u,p)=>p<6&&u[3]<Math.max(400,a[3]*3)).map(u=>[u[1],u[2]]);s.length>1&&f.length&&s.at(-1)[3]>1200&&setTimeout(()=>{!this.dead&&this.i===h&&this.ph==="show"&&i.fit([[e.la,e.lo],...f],c(),9e3,1.6)},6e3)}frame(){let t=performance.now(),e=Math.min(.1,(t-this.last)/1e3);this.last=t;let i=this.now(),s=(i-this.race.startAt)/1e3,r=Math.max(0,Math.ceil(-s));if(r!==this.count){let h=this.q(".big");r>3?h.firstChild||(h.innerHTML='<div class="win">\xBFD\xF3nde estamos?</div>'):r>0?(h.innerHTML=`<div>${r}</div>`,ge("beep")):(this.root.classList.remove("pre"),h.innerHTML="",this.count<9&&ge("go")),this.count=r}this.ph==="look"&&(this.pano.pitch=Math.sin(t/9e3)*.1,this.pano.frame(e)),this.ph==="show"&&this.map.frame(e);let a=this.q(".gt"),o=Math.max(0,Math.ceil((this.until-i)/1e3)),l=this.ph==="look"&&s>=0&&i>=this.from;a.hidden===l&&(a.hidden=!l),l&&this.sec!==o&&(this.sec=o,a.textContent=o,a.classList.toggle("hot",o<=10),o<=10&&o>0&&ge("beep"));let c=l&&!this.pano.ready;if(this.q(".gload").hidden===c&&(this.q(".gload").hidden=!c),this.pre&&this.pano.ready&&i>this.from+4e3){let h=this.pre;this.pre=null,Qa(h,1920).then(()=>Qa(h,3840)).catch(()=>{})}}};function Dm(n,t,e){let i=new to(n,{big:Math.max(1,innerHeight/700)}),s=[[40.4,-3.7],[-13.2,-72.5],[35.7,139.7],[40.7,-74],[-34,18.4],[64.1,-21.9],[55.7,37.6],[-33.9,151.2],[19.4,-99.1],[27.2,78]],r=performance.now(),a=0;Kc().then(()=>{i.marks=t.slice(0,10).map((l,c)=>Lm(l,e,{la:s[c][0],lo:s[c][1],r:22,w:.5+c*.25,map:i}))},()=>{});let o=()=>{if(!n.isConnected)return;requestAnimationFrame(o);let l=performance.now(),c=Math.min(.05,(l-r)/1e3);r=l,a+=c,i.x+=c*.012,i.dirty=!0,i.frame(c)};o()}matchMedia("(pointer:coarse)").matches&&Math.min(innerWidth,innerHeight)<600&&!location.hash&&location.replace("/j");var Le=n=>document.querySelector(n),Ui=Le("#app"),Ni,St=null,rs=ao.get("room"),Fr=null,Ai=null,Mn="",Nm=new Set,eo=null;addEventListener("error",n=>{let t=n.target;t?.dataset?.av!=null&&!t.dataset.f&&(t.dataset.f=1,t.src=As(Ts(+t.dataset.av)))},!0);document.fonts?.load('800 20px "Figtree Variable"');document.fonts?.load('20px "Bowlby One"');var li=n=>St.players.find(t=>t.id===n)||{id:n,name:"\u2014",n:0,av:0,team:-1},Ls=(n,t="")=>`<img class="face" style="--c:${We(n)};${t}" src="${es(n,St.code)}" alt="" data-av="${n.av}">`,tn=(n,t={})=>Ni?.send({t:"cmd",c:n,...t}),Bm={vuelo:"fly",geo:"geo"};function df(n=""){Mn="cover",Ui.className="cover",Ui.innerHTML=`<div class="logo">${Pc}</div><h1>Uvalimpiadas</h1><p>Los juegos ol\xEDmpicos de tu Nochevieja</p><div class="row"><button class="btn" data-x="new">Abrir una sala</button>${rs?`<button class="btn alt" data-x="back">Seguir en la sala ${rs.code}</button>`:""}</div><p class="err">${n}</p>`}Ui.addEventListener("click",async n=>{let t=n.target.closest("[data-x]");if(t){if(Wc(),t.dataset.x==="new"){t.disabled=!0;try{let e=await fetch("/api/rooms",{method:"POST"});if(!e.ok)throw 0;rs=await e.json(),ao.set("room",rs),Um()}catch{df("No se ha podido abrir la sala. Comprueba la conexi\xF3n y vuelve a probar.")}}else if(t.dataset.x==="back"){try{if((await fetch(`/api/r/${rs.code}/ws`)).status===404)return ao.set("room",null),rs=null,df("Esa sala ha caducado. Abre una nueva.")}catch{}Um()}}});function Um(){Ni=new ro(rs.code,"?host="+rs.token,Gy);try{document.documentElement.requestFullscreen?.().catch(()=>{})}catch{}navigator.wakeLock?.request("screen").catch(()=>{}),document.addEventListener("visibilitychange",()=>{document.hidden||navigator.wakeLock?.request("screen").catch(()=>{})}),Le("#bar").hidden=!1}function Gy(n){if(n.t==="open")Le("#off").hidden=!0;else if(n.t==="down")n.n>1&&(Le("#off").hidden=!1);else if(n.t==="state"){let t=!St;St=n;let e=new Set(n.players.map(i=>i.id));if(!t)for(let i of n.players)!Nm.has(i.id)&&!i.bot&&ge("join");Nm=e,Ai&&St.phase!=="race"&&(Ai.destroy(),Ai=null,Fr=null),St.phase!=="intro"&&St.phase!=="race"&&nf(),Vy()}else if(n.t==="race"){Fr=n,Ai&&(Ai.destroy(),Ai=null);let t={vuelo:$c,geo:jc}[Fr.game];Ai=t?new t(Fr,{P:li,now:()=>Ni.now(),send:e=>Ni.send(e),code:St.code,before:Le("#bar")}):new pf(Fr),t&&On(Bm[Fr.game]),Mn="race"}else n.t==="kicked"||n.t==="nope"||Ai&&Ai.msg(n)}function Vy(){if(Vm(),document.body.classList.toggle("uvas",St.mid),St.mid){Qy();return}eo&&(cancelAnimationFrame(eo),eo=null,Mn="");let n={lobby:qy,intro:Qc,results:Jy,ranking:Ky,podium:jy}[St.phase];if(St.phase==="race"){Ui.className="race",Ui.innerHTML="",On(Bm[St.intro?.game]||"race");return}Ui.classList.remove("race"),On("lobby"),n?.()}function Sn(n,t){let e=Mn!==n;return(e||Sn.h!==t)&&(Mn=n,Sn.h=t,Ui.className=n+(e?" in":""),Ui.innerHTML=t),e}var zm=()=>`${location.origin}/j?${St.code}`;function Wy(n){let t=If(0,"M");t.addData(n),t.make();let e=t.getModuleCount(),i="";for(let s=0;s<e;s++)for(let r=0;r<e;r++)t.isDark(s,r)&&(i+=`M${r} ${s}h1v1h-1z`);return`<svg viewBox="-3 -3 ${e+6} ${e+6}" shape-rendering="crispEdges"><path d="${i}" fill="#0e2a22"/></svg>`}function qy(){let n=St.players.filter(h=>!h.bot),t=n.length,e=St.set.bots,i=t<=6?8.6:t<=12?6.8:t<=20?5.4:4.3,s=St.set.teams,r=s?Math.ceil(t/s):0,a=s===2?r<=9?5:3.6:s===3?r<=6?4.4:2.7:r<=6?3.1:2.4,o=St.set.teams?`<div class="tw" style="--n:${St.set.teams}">${Ic.slice(0,St.set.teams).map((h,f)=>`<div style="--t:${h.c}"><h3>${h.name}</h3><div class="wall" style="--z:${a}rem">${n.filter(u=>u.team===f).map(Fm).join("")}</div></div>`).join("")}</div>`:`<div class="wall" style="--z:${i}rem">${n.map(Fm).join("")}</div>`;Mn!=="lobby"&&Sn("lobby",`<section class="qr">${Wy(zm())}<h2>Escanea y juega</h2><p>${Pe(location.host)}/j<br>C\xF3digo <b>${St.code}</b></p></section><section class="who"><header><div class="logo">${Pc}</div><div><h1>Uvalimpiadas</h1><p class="cnt"></p></div></header><div class="ws"></div></section>`),Le(".cnt").textContent=t?`${t} ${t===1?"piloto":"pilotos"} en la parrilla${e?` y ${e} bots`:""}`:e?`${e} bots esperando rival`:"Coge el m\xF3vil, ponte un mote y a jugar";let l=Le(".ws"),c=new Set([...l.querySelectorAll("[data-p]")].map(h=>h.dataset.p));l.innerHTML=t?o:`<div class="wall void" style="--z:8.6rem">${"<i></i>".repeat(6)}</div>`,l.querySelectorAll("[data-p]").forEach(h=>{c.has(h.dataset.p)||h.classList.add("new")})}var Fm=n=>`<button class="p${n.on?"":" off"}" data-p="${n.id}" title="Opciones de ${Pe(n.name)}">${Ls(n)}<b>${Pe(n.name)}</b>${n.cap?"<em>Mando</em>":""}</button>`,Xy=[["Toca para subir","Si no tocas, caes"],["Un punto por obst\xE1culo","Rozar una botella acaba el vuelo"],["Tres intentos","Solo cuenta el mejor"],["Dos minutos","Quien no apure, se queda sin tiempo"]];function $y(){let n=St.intro;Sn("intro",`<div class="mapw fv"><canvas></canvas></div><div><p class="rd">${St.dbl?"Gran final: puntos dobles":"Prueba "+St.round}</p><h1>Vuelo entre botellas</h1><p class="tg">Gana quien llegue m\xE1s lejos.</p><div class="its two">${Xy.map(([t,e])=>`<div><span><b>${t}</b>${e}</span></div>`).join("")}</div><p class="cd"><span>Salimos en</span> <b></b></p></div>`)&&(ge("campana"),wm(Le(".fv canvas"),n.seed,St.players.filter(t=>t.on).slice(0,5),St.code)),mf(n)}var Yy=[["Mira alrededor","Arrastra la foto en 360\xB0 y busca pistas"],["Toca el mapa","Pon tu chincheta y confirma"],["Cinco sitios","45 segundos cada uno, o menos si contest\xE1is todos"],["Cuanto m\xE1s cerca, mejor","Al acabar cada sitio se ve qui\xE9n se ha acercado"]];function Zy(){let n=St.intro;Sn("intro",`<div class="mapw fv"><canvas></canvas></div><div><p class="rd">${St.dbl?"Gran final: puntos dobles":"Prueba "+St.round}</p><h1>\xBFD\xF3nde estamos?</h1><p class="tg">Cinco fotos de sitios reales y un mapa.</p><div class="its two">${Yy.map(([t,e])=>`<div><span><b>${t}</b>${e}</span></div>`).join("")}</div><p class="cd"><span>Salimos en</span> <b></b></p></div>`)&&(ge("campana"),Dm(Le(".fv canvas"),St.players.filter(t=>t.on),St.code),uf(n.places)),mf(n)}var mf=n=>{clearInterval(Qc.t);let t=()=>{let e=Le(".cd b");if(!e||St.phase!=="intro")return clearInterval(Qc.t);e.textContent=Math.max(0,Math.ceil((n.until-Ni.now())/1e3))};Qc.t=setInterval(t,200),t()};function Qc(){if(St.intro.game==="vuelo")return $y();if(St.intro.game==="geo")return Zy();let n=St.intro,t=Ns.find(e=>e.id===n.circuit);Sn("intro",`<div class="mapw"><canvas width="900" height="900"></canvas></div><div><p class="rd">${St.dbl?"Gran final: puntos dobles":"Prueba "+St.round}</p><h1>${t.name}${n.mirror?" al rev\xE9s":""}</h1><p class="tg">${t.tag}. ${n.laps} ${n.laps===1?"vuelta":"vueltas"}.</p><div class="its">${Object.entries(lo).map(([e,i])=>`<div><i class="${i.kind}">${$a(e)}</i><span><b>${i.verb}</b>${i.hint}</span></div>`).join("")}</div><p class="cd"><span>Salimos en</span> <b></b></p></div>`)&&(tf(Le(".mapw canvas"),Us(n.circuit,n.mirror),[]),ge("campana"),setTimeout(()=>{St.phase==="intro"&&ef(n,St.code,!0)},700)),mf(n)}function Jy(){let n=St.results,t=Ns.find(s=>s.id===n.circuit),e=t?"en "+t.name.replace(/^(Avenida|Puerto|Muelle)/,s=>({Avenida:"la Avenida",Puerto:"el Puerto",Muelle:"el Muelle"})[s]):n.game==="geo"?`con un ${n.rows[0]?.txt||""}`:`el vuelo con ${n.rows[0]?.txt||""}`,i=n.rows.length>10;Sn("results",`<section><h1>${Pe(li(n.rows[0]?.id).name)} gana ${e}</h1><ol class="${i?"two":""}" style="--r:${i?Math.ceil(n.rows.length/2):n.rows.length};--rh:${Math.min(3.7,27/(i?Math.ceil(n.rows.length/2):n.rows.length)-.5).toFixed(2)}rem">${n.rows.map((s,r)=>{let a=li(s.id);return`<li style="--i:${r}"><span class="n">${s.pos}</span>${Ls(a)}<b>${Pe(a.name)}</b><span class="t">${s.n??s.txt??(s.ms?Lc(s.ms):s.pct+" %")}</span><span class="g">${a.bot?"bot":"+"+s.gain}</span></li>`}).join("")}</ol></section><aside><h2>Premios especiales</h2>${n.fast?`<div class="aw" style="--i:0">${Ls(li(n.fast.id))}<div><b>Vuelta r\xE1pida</b><span>${Pe(li(n.fast.id).name)}, ${Lc(n.fast.ms)}</span></div></div>`:""}${n.awards.map((s,r)=>`<div class="aw" style="--i:${r+1}">${Ls(li(s.id))}<div><b>${Pe(s.title)}</b><span>${Pe(li(s.id).name)}. ${Pe(s.why)}</span></div></div>`).join("")}${!n.fast&&!n.awards.length?"<p>Hoy nadie ha hecho m\xE9ritos.</p>":""}</aside>`)&&ge("fin")}var km=()=>St.players.filter(n=>!n.bot).sort((n,t)=>t.pts-n.pts||t.wins-n.wins),Hm=()=>St.set.teams?Ic.slice(0,St.set.teams).map((n,t)=>{let e=St.players.filter(i=>!i.bot&&i.team===t&&i.played);return{...n,i:t,pts:e.length?Math.round(e.reduce((i,s)=>i+s.pts,0)/e.length):0}}).sort((n,t)=>t.pts-n.pts):[];function Ky(){let n=km(),t=Math.max(1,n[0]?.pts||1),e=n.length>11?Math.ceil(n.length/2):n.length,i=[...n].sort((a,o)=>o.pts-o.last-(a.pts-a.last)),s=Hm();if(Sn("ranking",`<header><h1>Clasificaci\xF3n general</h1><p>${St.round} ${St.round===1?"prueba disputada":"pruebas disputadas"}</p></header>${s.length?`<div class="teams">${s.map(a=>`<div style="--t:${a.c}"><b>${a.name}</b><span>${a.pts}</span></div>`).join("")}<p>Media de puntos por equipo</p></div>`:""}<ol class="${e<n.length?"two":""}" style="--r:${e};--rh:${Math.min(4,(s.length?24:29)/Math.max(1,e)-.5).toFixed(2)}rem">${n.map((a,o)=>`<li data-id="${a.id}"><span class="n">${o+1}</span>${Ls(a)}<div class="bar"><b>${Pe(a.name)}</b><i style="width:${Math.max(3,a.pts/t*100)}%;--c:${We(a)}"></i></div><span class="pt">${a.pts}</span></li>`).join("")}</ol>${n.length?"":'<p class="none">A\xFAn no hay puntos: falta la primera prueba.</p>'}`)&&n.some(a=>a.last)){let a=Object.fromEntries([...Ui.querySelectorAll("li")].map(h=>[h.dataset.id,h])),o=n.map(h=>a[h.id].getBoundingClientRect());i.forEach((h,f)=>{let u=n.indexOf(h),p=a[h.id],m=o[f],_=o[u];p.querySelector(".pt").textContent=h.pts-h.last,p.animate([{transform:`translate(${m.left-_.left}px,${m.top-_.top}px)`},{transform:`translate(${m.left-_.left}px,${m.top-_.top}px)`,offset:.45},{transform:"none"}],{duration:2200,easing:"cubic-bezier(.3,0,.2,1)"})});let l=performance.now(),c=()=>{let h=Math.min(1,Math.max(0,(performance.now()-l-250)/900));Mn==="ranking"&&(n.forEach(f=>{let u=Ui.querySelector(`li[data-id="${f.id}"] .pt`);u&&(u.textContent=Math.round(f.pts-f.last*(1-h)))}),h<1&&requestAnimationFrame(c))};c()}}function jy(){let n=km().slice(0,3),t=Hm();Sn("podium",`<h1>${n[0]?"Y el oro ol\xEDmpico es para\u2026":"Sin medallas todav\xEDa"}</h1><div class="pod">${[1,0,2].map(e=>n[e]?`<div class="s${e}">${Ls(n[e])}<b>${Pe(n[e].name)}</b><div><span>${e+1}</span><small>${n[e].pts} puntos</small></div></div>`:"<div></div>").join("")}</div>${t.length?`<p class="tm" style="--t:${t[0].c}">Equipo campe\xF3n: <b>${t[0].name}</b></p>`:""}<canvas class="conf"></canvas>`)&&(ge("drum"),setTimeout(()=>{Mn!=="podium"||!n[0]||(Le(".podium h1").textContent=`\xA1${n[0].name}!`,ge("fin"),Gm(Le(".conf")))},3300))}function Gm(n){if(!n)return;let t=n.getBoundingClientRect();n.width=t.width,n.height=t.height;let e=n.getContext("2d"),i=Array.from({length:260},()=>({x:Math.random()*n.width,y:-Math.random()*n.height,v:120+Math.random()*220,r:Math.random()*6,s:8+Math.random()*14,c:["#e4412f","#f2b632","#3fa7d6","#c4e05a","#f277a8","#fff4dc"][Math.random()*6|0]})),s=performance.now(),r=a=>{if(!n.isConnected)return;let o=Math.min(.05,(a-s)/1e3);s=a,e.clearRect(0,0,n.width,n.height);for(let l of i){l.y+=l.v*o,l.r+=o*4,l.y>n.height+20&&(l.y=-20),e.save(),e.translate(l.x+Math.sin(l.r)*14,l.y),e.rotate(l.r),e.fillStyle=l.c;let c=Math.abs(Math.cos(l.r*1.4));e.fillRect(-l.s/2,-l.s*c/2,l.s,l.s*c+1),e.restore()}requestAnimationFrame(r)};requestAnimationFrame(r)}function Qy(){On(null),Mn!=="mid"&&(Sn("mid",`<div class="logo">${Pc}</div><div><h1></h1><p></p></div>`),Ai&&(Ai.pause=!0)),cancelAnimationFrame(eo);let n=new Date,t=n.getMonth()===0&&n.getDate()===1?n.getFullYear():n.getFullYear()+1,e=+new Date(t,0,1),i=-2,s=!1,r=()=>{if(Mn!=="mid")return;let a=e-Date.now(),o=Le(".mid h1"),l=Le(".mid p"),c,h;if(a>0){let f=Math.ceil(a/1e3),u=Math.floor(f/86400),p=Math.floor(f%86400/3600),m=Math.floor(f%3600/60),_=d=>String(d).padStart(2,"0");c=u?`${u} ${u===1?"d\xEDa":"d\xEDas"}`:f>60?`${p?p+":":""}${_(m)}:${_(f%60)}`:String(f),h=u?`y ${_(p)}:${_(m)}:${_(f%60)} para ${t}`:f>60?`para ${t}`:"Doce uvas a mano"}else{let f=Math.floor(-a/3e3);if(f<12)c=String(f+1),h="campanadas",f!==i&&f>=0&&(i=f,ge("campana"),document.querySelectorAll(".mid .g").forEach((u,p)=>u.classList.toggle("eat",11-p<f+1)));else if(c=`\xA1Feliz ${t}!`,h="La primera prueba del a\xF1o os espera",!s){s=!0,ge("fin");let u=Li('<canvas class="conf"></canvas>');Ui.append(u),Gm(u)}}o.textContent!==c&&(o.textContent=c),l.textContent!==h&&(l.textContent=h),eo=requestAnimationFrame(r)};r()}var io=(n,t,e)=>`<label>${t}<select data-s="${n}">${e.map(([i,s])=>`<option value="${i}"${String(St.set[n])===String(i)?" selected":""}>${s}</option>`).join("")}</select></label>`;function Vm(){let n=St.phase,t=St.players.some(r=>r.on),e={lobby:["race",St.round?"Siguiente prueba":"Empezar"],intro:["skip","Salir ya"],results:["next","Ver clasificaci\xF3n"],ranking:["race","Siguiente prueba"],podium:["reset","Nuevas olimpiadas"],race:["stop","Terminar prueba"]}[n],i=`<button class="btn main" data-c="${e[0]}"${n==="lobby"&&!t?" disabled":""}>${e[1]}</button>${n==="ranking"?'<button class="btn gold" data-c="final">Gran final x2</button><button class="btn alt" data-c="podium">Podio</button>':""}${n==="ranking"||n==="podium"?'<button class="btn alt" data-c="lobby">Sala y QR</button>':""}${n==="lobby"&&St.round?'<button class="btn alt" data-c="stop">Clasificaci\xF3n</button>':""}
    ${n==="lobby"||n==="ranking"?io("game","Juego",[["azar","Alternar"],["kart","Karts"],["vuelo","Vuelo"],["geo","\xBFD\xF3nde estamos?"]])+(n==="lobby"?io("teams","Equipos",[[0,"No"],[2,"2"],[3,"3"],[4,"4"]]):"")+(n==="lobby"&&St.set.teams?'<button class="btn alt" data-c="mix">Mezclar</button>':"")+'<button class="btn alt" data-u="test">Ajustes y pruebas</button>':""}
    <span class="sp"></span><button class="btn alt" data-u="mid">${St.mid?"Volver al juego":"Campanadas"}</button><button class="btn alt" data-u="mute">${Qu()?"Sin sonido":"Sonido"}</button><button class="btn alt" data-u="full">Ampliar</button>`,s=Le("#bar");s.h!==i&&(s.h=i,s.innerHTML=i),s.classList.toggle("ghost",n==="race"||n==="intro"||St.mid)}Le("#bar").addEventListener("click",n=>{let t=n.target.closest("button");if(t)if(Wc(),t.blur(),t.dataset.c){if(t.dataset.c==="reset"&&!ff(t,"\xBFBorrar puntos?")||t.dataset.c==="stop"&&St.phase==="race"&&!ff(t,"\xBFSeguro?"))return;tn(t.dataset.c)}else{if(t.dataset.u==="mid"&&St.phase==="race"&&!St.mid&&!ff(t,"\xBFCortar prueba?"))return;th(t.dataset.u)}});function ff(n,t){if(n.dataset.ok)return!0;let e=n.textContent;return n.dataset.ok=1,n.textContent=t,setTimeout(()=>{delete n.dataset.ok,n.textContent=e},2500),!1}Le("#bar").addEventListener("change",n=>{let t=n.target,e=t.value;tn("set",{set:{[t.dataset.s]:isNaN(e)?e:+e}}),t.blur()});function th(n){n==="test"?tb():n==="mid"?tn("mid",{on:!St.mid}):n==="mute"?(gm(!Qu()),Vm()):n==="full"&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())}addEventListener("keydown",n=>{if(!(!St||n.repeat||n.metaKey||n.ctrlKey||n.target.tagName==="SELECT"))if(Wc(),n.key===" "||n.key==="Enter"){if(n.target.closest?.("#menu")||(n.preventDefault(),St.mid))return;let t={lobby:"race",intro:"skip",results:"next",ranking:"race"}[St.phase];t&&tn(t)}else n.key==="m"?th("mute"):n.key==="f"?th("full"):n.key==="c"&&St.phase!=="race"&&th("mid")});function tb(){Le("#menu")?.remove();let n=Li(`<div id="menu" class="tests"><b>Karts</b>${io("laps","Vueltas",[1,2,3,4,5].map(e=>[e,e]))+io("circuit","Circuito",[["azar","Sorpresa"],...Ns.map(e=>[e.id,e.name])])}<b>Todos los juegos</b>${io("bots","Bots",[0,2,4,6,7,8,10,12].map(e=>[e,e||"Ninguno"]))}<b>Pruebas</b><button class="btn" data-k="phone">Abrir un m\xF3vil en este PC</button><button class="btn alt" data-k="quick">Prueba r\xE1pida con 7 bots</button><button class="btn alt" data-k="fps">${St.set.fps?"Ocultar":"Mostrar"} fluidez en los m\xF3viles</button><button class="btn alt" data-k="clean">Volver a la normalidad</button><p>El m\xF3vil de prueba se maneja con el rat\xF3n, o con las flechas, espacio para el objeto y May\xFAs para frenar.</p></div>`);document.body.append(n);let t=Le("[data-u=test]").getBoundingClientRect();n.style.left=Math.min(innerWidth-n.offsetWidth-12,t.left-n.offsetWidth/2)+"px",n.style.top=t.top-n.offsetHeight-14+"px",n.onchange=e=>{let i=e.target,s=i.value;tn("set",{set:{[i.dataset.s]:isNaN(s)?s:+s}})},n.onclick=e=>{let i=e.target.dataset.k;i&&(i==="phone"?window.open(zm()+"&prueba","uva"+Date.now(),"popup,width=412,height=860"):i==="fps"?tn("set",{set:{fps:!St.set.fps}}):i==="clean"?tn("set",{set:{fps:!1,bots:0,laps:3}}):(tn("set",{set:{bots:7,laps:1}}),setTimeout(()=>tn("race"),150)),n.remove())}}addEventListener("pointerdown",n=>{n.target.closest("#menu,[data-u=test],[data-p]")||Le("#menu")?.remove()});var Om;addEventListener("pointermove",()=>{document.body.classList.add("awake"),clearTimeout(Om),Om=setTimeout(()=>document.body.classList.remove("awake"),2600)});Ui.addEventListener("click",n=>{let t=n.target.closest("[data-p]");if(Le("#menu")?.remove(),!t)return;let e=li(t.dataset.p),i=t.getBoundingClientRect(),s=Li(`<div id="menu"><b>${Pe(e.name)}</b><button class="btn alt" data-m="cap">${e.cap?"Quitar el mando":"Dar el mando"}</button><button class="btn" data-m="kick">Sacar de la sala</button></div>`);document.body.append(s),s.style.left=Math.min(innerWidth-s.offsetWidth-12,Math.max(12,i.left+i.width/2-s.offsetWidth/2))+"px",s.style.top=Math.min(innerHeight-s.offsetHeight-12,i.top+i.height*.55)+"px",s.onclick=r=>{let a=r.target.dataset.m;a&&(tn(a,{id:e.id}),s.remove())}});var pf=class{constructor(t){this.race=t;let e=this.T=Us(t.circuit,t.mirror);this.goal=e.L*t.laps,this.t=0,this.fins=[...t.order||[]],this.times=new Map,this.g=new Za,this.traps=new Map,this.root=Li(`<div id="tv"><div class="lap"></div><canvas class="map" width="420" height="420"></canvas><div class="feed"></div><div class="big"></div><div class="cam"></div>${t.dbl?'<div class="x2">Puntos dobles</div>':""}</div>`),document.body.insertBefore(this.root,Le("#bar")),this.q=a=>this.root.querySelector(a);let i=_m(t,St.code,!0);i.cv.style.cssText="",this.root.prepend(i.cv),this.w=i.w,this.w.resize();let s=t.ids.map(li);this.w.people(s,null),t.ids.forEach((a,o)=>{let l=[a,-5-Math.floor(o/4)*4.2-o%4*.7,[-5.4,-1.8,1.8,5.4][o%4],0,0,0];this.g.push({T:Ni.now(),k:[l]})});for(let a of t.traps||[])this.w.trap(a);let r=t.ids.map((a,o)=>({id:a,slot:o})).filter(a=>li(a.id).bot);r.length&&(this.bd=new Hr({T:e,goal:this.goal},r,{now:()=>Ni.now(),startAt:t.startAt,send:(a,o)=>Ni.send({t:"bot",id:a,m:o})})),this.shot={k:"pre",until:0},this.jumps=e.gaps.map(a=>{let o=e.cannon&&a.a>e.cannon.a&&a.a<e.cannon.b;return{a:a.a-(o?46:30),m:(a.a+a.b)/2,b:a.b,c:o}}),this.count=9,this.last=performance.now(),this.onR=()=>this.w.resize(),addEventListener("resize",this.onR),this.w.r.setAnimationLoop(()=>this.frame()),this.lb=Date.now(),this.iv=setInterval(()=>this.bots(),50)}destroy(){clearInterval(this.iv),removeEventListener("resize",this.onR),this.dead=!0,this.w.dispose(),this.root.remove()}bots(){if(!this.bd)return;let t=Date.now(),e=Math.min(1,(t-this.lb)/1e3);this.lb=t;let i=this.order(),s=new Map(i.map((a,o)=>[a[0],o+1])),r=Math.max(...i.map(a=>a[1]));for(;e>0;){let a=Math.min(e,.025);this.bd.step(a,s,r),e-=a}t-(this.bs||0)>95&&(this.bs=t,Ni.send({t:"bots",k:this.bd.pack()}))}order(){let t=e=>{let i=this.fins.indexOf(e);return i<0?999:i};return[...this.w.karts.keys()].map(e=>[e,this.g.get(e)?.s||0]).sort((e,i)=>t(e[0])-t(i[0])||i[1]-e[1])}msg(t){t.t==="s"?this.g.push(t):t.t==="fx"&&(this.bd?.fx(t),this.fx(t))}fx(t){let e=this.w,i=r=>`<b style="color:${We(li(r))}">${Pe(li(r).name)}</b>`,s=e.karts.get(t.by);if(t.f==="trap")e.trap(t);else if(t.f==="trapgone")e.untrap(t.id);else if(t.f==="uva")e.shot(t),ge("uva"),t.to&&this.cut(t.to,"front",3.4,t.hit-Ni.now()+1300);else if(t.f==="hit"){let r=e.karts.get(t.to);r&&e.puff(r.x,r.y+1.5,r.z,t.w==="uva"?"#c4e05a":"#a9693d",26,12,11,.9),ge("hurt"),t.by!==t.to?this.feed(`${i(t.by)} ${$a(t.w)} ${i(t.to)}`):this.feed(`${i(t.to)} pisa su propio turr\xF3n`)}else t.f==="block"?ge("block"):t.f==="cava"||t.f==="cohete"?ge(t.f==="cohete"?"cohete":"cava"):t.f==="confeti"||t.f==="campana"?(ge(t.f),s&&e.puff(s.x,s.y+3,s.z,"#f2b632",40,20,16,1.2),this.feed(`${i(t.by)} ${$a(t.f)} ${t.to.length>1?`a ${t.to.length} rivales`:t.to[0]?i(t.to[0]):""}`)):t.f==="fin"?(this.fins.includes(t.id)||this.fins.push(t.id),this.times.set(t.id,t.ms),t.pos===1&&(ge("fin"),this.big(`\xA1Gana ${Pe(li(t.id).name)}!`,"win"),setTimeout(()=>this.big(""),3200),e.party=!0,this.cut(t.id,"front",9,4500,!0)),this.feed(`${i(t.id)} cruza la meta`)):t.f==="closing"&&(this.closing=t.until)}feed(t){let e=this.q(".feed"),i=Li(`<div>${t}</div>`);for(e.prepend(i);e.children.length>4;)e.lastChild.remove();setTimeout(()=>i.remove(),5e3)}big(t,e=""){this.q(".big").innerHTML=`<div class="${e}">${t}</div>`}cut(t,e,i,s,r){!r&&(this.t-(this.cutT||0)<2.6||Math.random()<.35)||(this.cutT=this.t,this.shot={id:t,k:e,side:Math.random()>.5?1:-1,until:this.t+Math.max(i||3,(s||4e3)/1e3)},this.snap=!0)}direct(t){if(this.shot.k!=="jump"&&this.t-(this.jt||-9)>11)for(let o of this.jumps){let l=t.find(([c,h])=>!this.fins.includes(c)&&ve(h-o.a,this.T.L)<9);if(l){this.jt=this.cutT=this.t,this.shot={id:l[0],k:"jump",side:Math.random()>.5?1:-1,s:o.m,c:o.c,until:this.t+(o.c?4.2:3)},this.snap=!0;return}}if(this.t<this.shot.until&&(this.shot.k!=="side"||Math.abs(this.g.get(this.shot.id)?.s-this.shot.s)<48))return;let e=t.filter(o=>!this.fins.includes(o[0]));e.length||(e=t);let i=e[0],s=-1;e.slice(0,8).forEach((o,l)=>{let c=e[l+1],h=c?o[1]-c[1]:60,f=(c?22/(4+h):.5)+(l===0?1.6:1/(l+1))+Math.random()*1.5;f>s&&(s=f,i=o)});let r=["chase","front","heli","side","chase","front"],a;do a=r[Math.random()*r.length|0];while(a===this.shot.k);this.cutT=this.t,this.shot={id:i[0],k:a,side:Math.random()>.5?1:-1,s:i[1]+34,until:this.t+5+Math.random()*2.5},this.snap=!0}frame(){if(this.dead||St.mid)return;let t=performance.now(),e=Math.min(.1,(t-this.last)/1e3);this.last=t,this.t+=e;let i=Ni.now(),s=this.race,r=this.w,a=this.T,o=this.t;r.resize(),this.g.step(e,i);let l=Math.ceil((s.startAt-i)/1e3);l!==this.count&&(l<=3&&l>0&&(this.big(l),ge("beep")),l<=0&&this.count>0&&this.count<9&&(this.big("\xA1YA!","go"),ge("go"),setTimeout(()=>this.big(""),900)),this.count=Math.max(0,l));let c=this.order();for(let[y]of r.karts){let w=this.g.get(y);w&&r.setKart(y,{...w,hot:1},e,o,r.karts.get(y).near)}r.tick(e,o,i,y=>this.g.get(y)),this.board(c,i);let h={},f={},u,p,m=52,_=5;if(i<s.startAt+900){let y=Math.max(0,1-(s.startAt-i)/5500),w=s.ids.length,S=8+Math.ceil(w/4)*4.2;if(y<.55){let x=y/.55;ne(a,17-x*6,7-x*13,h),ne(a,-6-x*S*.4,0,f),u=[h.x,h.y+2.4+x*2,h.z],p=[f.x,f.y+1.6,f.z],this.pk!==1&&(this.pk=1,this.snap=!0)}else ne(a,-S-7,0,h),ne(a,14,0,f),u=[h.x,h.y+6.5,h.z],p=[f.x,f.y+1,f.z],this.pk!==2&&(this.pk=2,this.snap=!0)}else{this.direct(c);let y=this.shot,w=this.g.get(y.id)||this.g.get(c[0][0]);if(ne(a,w.s,w.d,f),f.y+=w.y||0,p=[f.x,f.y+1.7,f.z],y.k==="jump"){if(ne(a,y.s,y.side*(y.c?46:27),h),u=[h.x,h.y+(y.c?13:5.5),h.z],m=y.c?50:46,_=9,!y.c){let S=ne(a,y.s,0,{});p=[S.x+(f.x-S.x)*.45,S.y+2.4,S.z+(f.z-S.z)*.45]}}else if(y.k==="chase"){ne(a,w.s-12,w.d*.7,h);let S=ne(a,w.s+7,w.d*.6,{});u=[h.x,Math.max(h.y,f.y-1)+5.4,h.z],p=[S.x,S.y+1.2+(w.y||0)*.8,S.z],_=7}else if(y.k==="front"){ne(a,w.s+11.5,w.d*.5+y.side*4.2,h),u=[h.x,h.y+3.1+(w.y||0)*.8,h.z];let S=ne(a,w.s-5,w.d*.7,{});p=[(f.x+S.x)/2,f.y+1.8,(f.z+S.z)/2],_=8}else if(y.k==="heli"){ne(a,w.s-16,y.side*17,h),u=[h.x,h.y+27,h.z];let S=ne(a,w.s+4,0,{});p=[S.x,S.y,S.z],m=46,_=3}else ne(a,y.s,y.side*(11.8+.6),h),u=[h.x,h.y+3.4,h.z],m=Math.max(26,58-Math.hypot(h.x-f.x,h.z-f.z)*.7),_=12}let d=this.c||={p:[...u],l:[...p],f:m},g=this.snap?1:Math.min(1,e*_);this.snap=!1;for(let y=0;y<3;y++)d.p[y]+=(u[y]-d.p[y])*g,d.l[y]+=(p[y]-d.l[y])*Math.min(1,g*1.5);d.f+=(m-d.f)*Math.min(1,g);let b=d.f;r.camAt(...d.p,...d.l,b),r.light(...d.l);let v=i>s.startAt+900?this.shot.id:null;for(let[y,w]of r.karts){let S=Math.hypot(w.x-d.p[0],w.y-d.p[1],w.z-d.p[2]),x=Math.max(.75,Math.min(5,S*b/1050))*(y===v?1.2:1);w.lab.scale.set(5.2*x,1.14*x,1),w.ly=4.25+x*.75,w.lab.position.y=w.y+w.ly,w.lab.material.opacity=S>60&&y!==v?0:1,w.near=S<7&&y!==v,w.lab.visible=!w.near}r.pace(e),r.render()}board(t,e){if(e-(this.bt||0)<160)return;this.bt=e;let i=t[0]?.[1]||0,s=Math.min(this.race.laps,Math.max(1,Math.floor(i/this.T.L)+1));this.q(".lap").textContent=this.closing?`La meta cierra en ${Math.max(0,Math.ceil((this.closing-e)/1e3))}`:s===this.race.laps?"\xDAltima vuelta":`Vuelta ${s} de ${this.race.laps}`,this.q(".lap").classList.toggle("hot",!!this.closing||s===this.race.laps),s===this.race.laps&&On("race",!0),tf(this.q(".map"),this.T,[...t].reverse().map(([a,o])=>[a,o,0,We(li(a))]),t[0]?.[0]);let r=this.g.get(this.shot.id);this.q(".cam").innerHTML=r&&e>this.race.startAt+900&&this.camId!==this.shot.id?(this.camId=this.shot.id,`${Ls(li(this.shot.id))}<b>${Pe(li(this.shot.id).name)}</b>`):this.q(".cam").innerHTML}};(()=>{let n=Le(".bub"),t=n.getContext("2d"),e=[],i=0,s=()=>{n.width=innerWidth/2,n.height=innerHeight/2,e=Array.from({length:70},()=>({x:Math.random()*n.width,y:Math.random()*n.height,r:1.5+Math.random()**3*15,p:Math.random()*6}))};s(),addEventListener("resize",s);let r=a=>{if(requestAnimationFrame(r),Ai||a-i<32)return;let o=Math.min(.06,(a-i)/1e3);i=a,t.clearRect(0,0,n.width,n.height);for(let l of e){l.y-=(9+l.r*2.4)*o,l.y<-20&&(l.y=n.height+20,l.x=Math.random()*n.width);let c=l.x+Math.sin(a/900+l.p)*5;t.beginPath(),t.arc(c,l.y,l.r,0,7),t.fillStyle="rgba(196,224,90,.09)",t.fill(),t.beginPath(),t.arc(c-l.r*.35,l.y-l.r*.35,l.r*.2,0,7),t.fillStyle="rgba(255,244,220,.28)",t.fill()}};requestAnimationFrame(r)})();df();window.UVA={get tv(){return Ai},get S(){return St},get net(){return Ni},cmd:tn};

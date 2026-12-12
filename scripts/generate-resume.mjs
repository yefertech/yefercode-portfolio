import {readFileSync,writeFileSync} from 'node:fs';
function makePdf(cv,lang){
const d=cv[lang],pages=[[],[]],navy="0.063 0.165 0.263",teal="0.09 0.40 0.51",ink="0.14 0.22 0.30",pale="0.92 0.96 0.97";let page=0,y=0;
const hex=s=>Array.from(s).map(c=>(c.charCodeAt(0)<=255?c.charCodeAt(0):45).toString(16).padStart(2,"0")).join("");
const text=(s,x,y,z=11,b=false,c=ink)=>pages[page].push(`BT /${b?"F2":"F1"} ${z} Tf ${c} rg 1 0 0 1 ${x} ${y} Tm <${hex(s)}> Tj ET`);
const rect=(x,y,w,h,c)=>pages[page].push(`${c} rg ${x} ${y} ${w} ${h} re f`);
const wrap=(s,w,z,b=false)=>{const width=s=>Array.from(s).reduce((a,c)=>a+("ilI.,:;!| 'í".includes(c)?.29:"MW@%".includes(c)?.91:/[A-ZÁÉÍÓÚÑ]/.test(c)?.72:.57),0)*z*(b?1.05:1);let a="",out=[];for(const v of s.split(" ")){if(a&&width(a+" "+v)>w){out.push(a);a=v}else a+=(a?" ":"")+v}if(a)out.push(a);return out};
const para=(s,x,w,z=10.5,leading=14)=>{for(const l of wrap(s,w,z)){text(l,x,y,z,false,"0.27 0.35 0.42");y-=leading}};
let headingIndex=0;
const glyph=(x,y,k)=>{const paths=[
"5 9 m 5 11 9 11 9 9 c 9 7 5 7 5 9 c S 3 3 m 3 7 11 7 11 3 c S",
"3 3 8 7 re S 5 10 m 5 12 l 9 12 l 9 10 l S 3 7 m 11 7 l S",
"2 10 m 7 13 l 12 10 l 7 7 l h S 4 8 m 4 4 l 7 2 l 10 4 l 10 8 l S",
"2 10 m 7 13 l 12 10 l 7 7 l h S 2 7 m 7 4 l 12 7 l S 2 4 m 7 1 l 12 4 l S",
"5 11 m 2 7 l 5 3 l S 9 11 m 12 7 l 9 3 l S 8 12 m 6 2 l S",
"7 2 m 2 8 2 13 7 13 c 12 13 12 8 7 2 c S 6 9 2 2 re S",
"3 3 8 8 re S 5 5 m 5 9 l S 7 5 m 7 9 l 10 9 l 10 5 l S",
"2 4 m 5 4 l 5 10 l 9 10 l 9 4 l 12 4 l S",
"7 1 m 0 1 0 13 7 13 c 14 13 14 1 7 1 c S 1 7 m 13 7 l S 7 1 m 2 5 2 9 7 13 c 12 9 12 5 7 1 c S"
];pages[page].push("q 1 0 0 1 "+x+" "+y+" cm "+teal+" RG 1 w 1 J 1 j "+paths[k]+" Q");};
const heading=(label)=>{rect(44,y-4,20,20,pale);glyph(47,y-1,headingIndex++);text(label,73,y+1,13,true,teal);y-=25;};
const item=(name,date,desc)=>{const parts=name.split(" | ");for(const l of wrap(name,524,11.5,true)){text(l,44,y,11.5,true,navy);y-=15;}const meta=date;if(meta){for(const l of wrap(meta,524,9.5)){text(l,44,y,9.5,true,teal);y-=14;}}para(desc,44,524,10.5,13);y-=9;};
rect(44,749,30,4,teal);text(cv.name,44,720,25,true,navy);text(d.role,44,696,11,true,teal);
glyph(44,672,5);text("Gachetá, Colombia",62,675,9.5);glyph(178,672,7);text("github.com/yefertech",196,675,9.5);glyph(318,672,6);text("linkedin.com/in/yefertech/",336,675,9.5);
glyph(44,654,8);text((lang==="es"?"Portafolio: ":"Portfolio: ")+"yefertech.netlify.app",62,657,10,true,teal);
y=625;heading(lang==="es"?"Perfil profesional":"Professional profile");para(d.profile,44,524,11,15);y-=18;heading(d.sections[0][0]);
for(const row of d.sections[0][1])item(...row);
const bottom1=y;if(y<35)throw Error("page 1 overflow "+lang+" "+y);
page=1;rect(44,749,30,4,teal);text(cv.name,44,724,18,true,navy);y=689;heading(d.sections[1][0]);
for(const row of d.sections[1][1])item(...row);
heading(d.sections[2][0]);
for(const [name,,desc] of d.sections[2][1]){text(name,44,y,11.5,true,navy);y-=15;para(desc,44,524,10.5,14);y-=9;}
heading(d.sections[3][0]);
for(const [name,,desc] of d.sections[3][1]){text(name,44,y,11,true,navy);y-=14;para(desc,44,524,10.5,14);y-=5;}
if(y<35)throw Error("page 2 overflow "+lang+" "+y);const bottom2=y;
const streams=pages.map(p=>p.join("\n")+"\n");const objs=["<< /Type /Catalog /Pages 2 0 R >>","<< /Type /Pages /Kids [3 0 R 4 0 R] /Count 2 >>","<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> /Contents 7 0 R /Annots [9 0 R 10 0 R 11 0 R] >>","<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> /Contents 8 0 R >>","<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>","<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",...streams.map(s=>`<< /Length ${s.length} >>\nstream\n${s}endstream`),"<< /Type /Annot /Subtype /Link /Rect [178 670 300 687] /Border [0 0 0] /A << /S /URI /URI (https://github.com/yefertech) >> >>","<< /Type /Annot /Subtype /Link /Rect [318 670 470 687] /Border [0 0 0] /A << /S /URI /URI (https://www.linkedin.com/in/yefertech/) >> >>","<< /Type /Annot /Subtype /Link /Rect [44 652 250 669] /Border [0 0 0] /A << /S /URI /URI (https://yefertech.netlify.app/) >> >>"];let doc="%PDF-1.4\n",offsets=[0];objs.forEach((o,i)=>{offsets.push(doc.length);doc+=`${i+1} 0 obj\n${o}\nendobj\n`});const x=doc.length;doc+=`xref\n0 ${offsets.length}\n0000000000 65535 f \n`+offsets.slice(1).map(o=>String(o).padStart(10,"0")+" 00000 n \n").join("")+`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${x}\n%%EOF\n`;return {doc,bottom1,bottom2};
}
const cv=JSON.parse(readFileSync('components/resume/resumeData.ts','utf8').replace(/^export const resumeData\s*=\s*/, '').replace(/;\s*$/, ''));
for(const lang of ['es','en'])writeFileSync('public/cv/Yeferson-Camilo-Zaque-Bautista-'+lang+'.pdf',makePdf(cv,lang).doc,'ascii');

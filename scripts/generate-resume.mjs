import {readFileSync,writeFileSync} from 'node:fs';
function makePdf(cv,lang){
const d=cv[lang],pages=[[],[]],navy="0.063 0.165 0.263",teal="0.09 0.40 0.51",ink="0.14 0.22 0.30",pale="0.92 0.96 0.97";let page=0,y=0;
const hex=s=>Array.from(s).map(c=>(c.charCodeAt(0)<=255?c.charCodeAt(0):45).toString(16).padStart(2,"0")).join("");
const text=(s,x,y,z=11,b=false,c=ink)=>pages[page].push(`BT /${b?"F2":"F1"} ${z} Tf ${c} rg 1 0 0 1 ${x} ${y} Tm <${hex(s)}> Tj ET`);
const rect=(x,y,w,h,c)=>pages[page].push(`${c} rg ${x} ${y} ${w} ${h} re f`);
const wrap=(s,w,z,b=false)=>{const width=s=>Array.from(s).reduce((a,c)=>a+("ilI.,:;!| 'í".includes(c)?.29:"MW@%".includes(c)?.91:/[A-ZÁÉÍÓÚÑ]/.test(c)?.72:.57),0)*z*(b?1.05:1);let a="",out=[];for(const v of s.split(" ")){if(a&&width(a+" "+v)>w){out.push(a);a=v}else a+=(a?" ":"")+v}if(a)out.push(a);return out};
const para=(s,x,w,z=10.5,leading=14)=>{for(const l of wrap(s,w,z)){text(l,x,y,z);y-=leading}};
const heading=(label)=>{text(label,44,y,13,true,teal);y-=24;};
const item=(name,date,desc)=>{const parts=name.split(" | ");for(const l of wrap(parts[0],524,11.5,true)){text(l,44,y,11.5,true,navy);y-=15;}const meta=[parts[1],date].filter(Boolean).join("  |  ");if(meta){for(const l of wrap(meta,524,9.5)){text(l,44,y,9.5,false,teal);y-=14;}}para(desc,44,524,10.5,13);y-=9;};
rect(44,749,30,4,teal);text(cv.name,44,720,25,true,navy);text(d.role,44,696,11,true,teal);
text("Gachetá, Colombia",44,675,9.5);text("github.com/yefertech",158,675,9.5);text("linkedin.com/in/yeferson-zaque",280,675,9.5);
y=642;heading(lang==="es"?"Perfil profesional":"Professional profile");para(d.profile,44,524,11,15);y-=18;heading(d.sections[0][0]);
for(const row of d.sections[0][1])item(...row);
const bottom1=y;if(y<35)throw Error("page 1 overflow "+lang+" "+y);
page=1;rect(44,749,30,4,teal);text(cv.name,44,724,18,true,navy);y=689;heading(d.sections[1][0]);
for(const row of d.sections[1][1])item(...row);
heading(d.sections[2][0]);
for(const [name,,desc] of d.sections[2][1]){text(name,44,y,11.5,true,navy);y-=15;para(desc,44,524,10.5,14);y-=9;}
heading(d.sections[3][0]);
for(const [name,,desc] of d.sections[3][1]){text(name,44,y,11,true,navy);y-=14;para(desc,44,524,10.5,14);y-=5;}
if(y<35)throw Error("page 2 overflow "+lang+" "+y);const bottom2=y;
const streams=pages.map(p=>p.join("\n")+"\n");const objs=["<< /Type /Catalog /Pages 2 0 R >>","<< /Type /Pages /Kids [3 0 R 4 0 R] /Count 2 >>","<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> /Contents 7 0 R /Annots [9 0 R 10 0 R] >>","<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> /Contents 8 0 R >>","<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>","<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",...streams.map(s=>`<< /Length ${s.length} >>\nstream\n${s}endstream`),"<< /Type /Annot /Subtype /Link /Rect [158 672 264 687] /Border [0 0 0] /A << /S /URI /URI (https://github.com/yefertech) >> >>","<< /Type /Annot /Subtype /Link /Rect [280 672 460 687] /Border [0 0 0] /A << /S /URI /URI (https://www.linkedin.com/in/yeferson-zaque) >> >>"];let doc="%PDF-1.4\n",offsets=[0];objs.forEach((o,i)=>{offsets.push(doc.length);doc+=`${i+1} 0 obj\n${o}\nendobj\n`});const x=doc.length;doc+=`xref\n0 ${offsets.length}\n0000000000 65535 f \n`+offsets.slice(1).map(o=>String(o).padStart(10,"0")+" 00000 n \n").join("")+`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${x}\n%%EOF\n`;return {doc,bottom1,bottom2};
}
const cv=JSON.parse(readFileSync('components/resume/resumeData.ts','utf8').replace(/^export const resumeData\s*=\s*/, '').replace(/;\s*$/, ''));
for(const lang of ['es','en'])writeFileSync('public/cv/Yeferson-Camilo-Zaque-Bautista-'+lang+'.pdf',makePdf(cv,lang).doc,'ascii');

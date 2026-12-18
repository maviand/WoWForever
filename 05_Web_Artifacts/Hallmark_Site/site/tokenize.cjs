const fs=require('fs');const M={2:'3xs',4:'2xs',8:'xs',12:'sm',16:'md',24:'lg',40:'xl',64:'2xl',96:'3xl'};
for(const f of process.argv.slice(2)){let c=fs.readFileSync(f,'utf8');
c=c.replace(/((?:padding|margin|gap|row-gap|column-gap|padding-block|padding-inline|margin-inline|margin-block|padding-left|padding-right|padding-top|padding-bottom|margin-top|margin-bottom)\s*:\s*)([^;}]+)/g,(m,p,v)=>p+v.replace(/(?<![\w.-])(\d+)px/g,(mm,n)=>M[n]?`var(--space-${M[n]})`:mm));
fs.writeFileSync(f,c)}

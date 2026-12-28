export type Category = 'All' | 'Branding' | 'Packaging' | 'Web & UI/UX' | 'Campaigns';
export type Project = { id:string; name:string; category:Exclude<Category,'All'>[]; image:string; description:string; role:string; link:string; linkLabel:string; tone:string };
const asset = (name:string) => './media/'+name+'.webp';
export const projects:Project[] = [
  {id:'saccura-web',name:'Saccura Global',category:['Web & UI/UX'],image:asset('website'),description:'A digital home for global packaging sourcing, designed to make a complex product catalogue feel simple and approachable.',role:'Web design & development',link:'https://www.saccuraglobal.com/',linkLabel:'Visit website',tone:'#c5ced4'},
  {id:'dream-bench',name:'Dream Bench',category:['Branding','Packaging'],image:asset('packaging'),description:'A warm café identity that carries its personality from the counter to the takeaway cup and packaging.',role:'Brand identity & packaging design',link:'https://socialbuddystudios.com/projects/dream-bench',linkLabel:'View studio case study',tone:'#bb805a'},
  {id:'saccura-brand',name:'Saccura Global Identity',category:['Branding'],image:asset('brand'),description:'Visual identity work for a B2B packaging and sourcing brand, including brand application across digital and physical touchpoints.',role:'Branding contribution',link:'https://socialbuddystudios.com/projects/saccura-global',linkLabel:'View studio case study',tone:'#a1aab1'},
  {id:'four-square',name:'Four Square',category:['Campaigns'],image:asset('campaign'),description:'A creative social-content direction showcasing the possibilities of large-scale LED displays.',role:'Creative & social content',link:'https://socialbuddystudios.com/projects/four-square',linkLabel:'View studio case study',tone:'#242238'},
  {id:'luna-kor',name:'Luna Kor',category:['Branding'],image:asset('luna'),description:'An expressive visual identity and brand system for a footwear concept.',role:'Brand identity',link:'https://socialbuddystudios.com/projects/luna-kor',linkLabel:'View studio case study',tone:'#dbbfcf'},
];
export const categories:Exclude<Category,'All'>[] = ['Branding','Packaging','Web & UI/UX','Campaigns'];

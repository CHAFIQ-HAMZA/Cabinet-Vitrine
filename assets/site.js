'use strict'
const one = (s, root=document) => root.querySelector(s)
const all = (s, root=document) => Array.from(root.querySelectorAll(s))
const clamp = (v, min, max) => Math.min(Math.max(v,min),max)

// Project the real app screen into the four corners of the laptop at every size.
const display = one('.display')
function positionScreen() {
  const {width:w,height:h} = one('.scene').getBoundingClientRect()
  if (!w || !h) return
  const [a,b,c,d] = [[664.5,228],[1391.5,196.5],[1355.7,712.2],[625.1,664.3]]
    .map(([x,y])=>({x:x*w/1536,y:y*h/1024}))
  const x1=b.x-c.x, x2=d.x-c.x, x3=a.x-b.x+c.x-d.x
  const y1=b.y-c.y, y2=d.y-c.y, y3=a.y-b.y+c.y-d.y
  const det=x1*y2-x2*y1, u=(x3*y2-x2*y3)/det, v=(x1*y3-x3*y1)/det
  const m=[(b.x*(1+u)-a.x)/w, (b.y*(1+u)-a.y)/w,0,u/w,
           (d.x*(1+v)-a.x)/h, (d.y*(1+v)-a.y)/h,0,v/h,0,0,1,0,a.x,a.y,0,1]
  display.style.transform='matrix3d('+m.join(',')+')'
  display.style.opacity='1'
}
positionScreen()
new ResizeObserver(positionScreen).observe(one('.scene'))

const toggle=one('.toggle'), nav=one('nav')
function menu(open) {
  nav.classList.toggle('open', open)
  toggle.setAttribute('aria-expanded', String(open))
  toggle.setAttribute('aria-label',open?'Fermer le menu':'Ouvrir le menu')
}
toggle.onclick=e=>{
  const open=!nav.classList.contains('open')
  menu(open)
  // The mobile menu precedes its trigger in the header's tab order.
  if(open && e.detail===0)navLinks[0].focus()
}
document.addEventListener('click',e=>{if(!toggle.contains(e.target)) menu(false)})
document.addEventListener('focusin',e=>{if(!one('.masthead').contains(e.target)) menu(false)})
matchMedia('(min-width:801px)').addEventListener('change',()=>menu(false))
const navLinks=all('nav a')
function currentSection() {
  const cursor=one('.masthead').offsetHeight+100
  const atEnd=scrollY+innerHeight>=document.documentElement.scrollHeight-1
  const active=atEnd?navLinks.at(-1):navLinks.filter(a=>one(a.hash).getBoundingClientRect().top<=cursor).at(-1)
  for(const link of navLinks){
    link.classList.toggle('active',link===active)
    if(link===active) link.setAttribute('aria-current','location')
    else link.removeAttribute('aria-current')
  }
}
window.addEventListener('scroll',currentSection,{passive:true})
window.addEventListener('resize',currentSection)
currentSection()

const steps=[
  [
    "tableau",
    "La journée en un regard",
    "Sur ce tableau de bord fictif, 100 € HT restent à facturer et 180 € TTC à encaisser. L’agenda réunit les tâches du jour et les échéances à confirmer."
  ],
  [
    "dossier",
    "Le dossier de Camille Exemple",
    "La fiche « Conseil contractuel » rassemble la cliente, le tarif de 200 € HT par heure, les documents et l’historique de l’affaire."
  ],
  [
    "temps",
    "Une heure et demie de travail",
    "Saisissez la durée ou lancez le chronomètre. Ici, les 90 minutes consacrées à l’analyse du contrat représentent 300 € HT."
  ],
  [
    "taches",
    "La prochaine échéance",
    "La relecture de la convention est en retard. L’appel à la cliente est prévu aujourd’hui. Le délai du dossier papier reste à vérifier et à confirmer."
  ],
  [
    "ordinaire",
    "Un mois dans un cas fictif",
    "Dans cet exemple d’appel civil à Paris, la signification du 15 décembre 2026 conduit au 15 janvier 2027. Le calcul sur dossier exige une validation professionnelle."
  ],
  [
    "report",
    "Quand la date tombe à Noël",
    "Dans cette simulation, Cabinet explique le report au lundi 28 décembre 2026, après le jour férié et le week-end. Aucun rappel n’est créé."
  ],
  [
    "visa",
    "Une validation avant le calcul",
    "L’avocat vérifie la procédure et le calendrier. Seule une édition validée pour le coffre concerné peut proposer une date. Toute échéance reste à confirmer."
  ],
  [
    "agenda",
    "Une audience dans l’agenda",
    "Planifiez les rendez-vous et les audiences. Pour retrouver les alertes dans votre agenda local, exportez un fichier ICS et vérifiez son import."
  ],
  [
    "mobile",
    "Votre agenda à emporter",
    "Choisissez la période et vérifiez le contenu de la copie protégée. Transférez-la localement sur votre téléphone. La consultation est en lecture seule."
  ],
  [
    "honoraires",
    "Deux langues, une référence",
    "Retrouvez les versions française et anglaise du même état. La réimpression conserve sa référence et ne modifie aucun solde."
  ],
  [
    "reglements",
    "Un règlement partiel",
    "Sur les 300 € facturés, Camille a réglé 120 €. Cabinet rattache le paiement au bon état et affiche le solde de 180 € TTC."
  ],
  [
    "finance",
    "Des mouvements aux soldes",
    "Comparez vos facturations et vos encaissements. Vérifiez la TVA, rapprochez les factures et retrouvez les écritures dans le classeur Excel."
  ],
  [
    "excel",
    "Un relevé pour Excel",
    "Pour un relevé simple, vérifiez les 100 € HT à facturer et les 180 € TTC à encaisser. Confirmez ensuite l’export CSV dans un dossier local protégé."
  ],
  [
    "relance",
    "Un rappel adapté au client",
    "Relisez le solde et le texte du brouillon dans la langue choisie. L’export EML vous laisse le contrôle de l’envoi."
  ],
  [
    "documents",
    "Les pièces du dossier",
    "Retrouvez les deux versions Word du même état et les révisions de la convention. Filtrez par dossier ou par langue pour consulter la bonne pièce."
  ],
  [
    "courriers",
    "Préparer un courrier",
    "Choisissez le dossier, le modèle et la langue. Personnalisez le texte et contrôlez l’aperçu avant d’exporter un fichier Word."
  ],
  [
    "equipe",
    "Des accès nominatifs",
    "Attribuez à chacun un rôle adapté à sa mission. Sur ce poste, les membres du cabinet se connectent à tour de rôle."
  ],
  [
    "maroc",
    "Un exemple à Casablanca",
    "Dans ce coffre marocain, le tarif horaire fictif est de 1 200 MAD. Pour 1 h 30 de travail, la saisie indique 1 800 MAD HT."
  ]
]
const screenSrc=i=>'assets/ecrans/'+steps[i][0]+'.png'
const features=all('[data-feature]')
function showFeature(i,collapse=false) {
  for(const [j,b] of features.entries()){
    const expanded=i===j && !collapse
    b.setAttribute('aria-expanded',String(expanded))
    one('use',b).setAttribute('href',expanded?'#minus':'#plus')
    one('#f'+j).hidden=!expanded
  }
  const shot=one('.feature-view img')
  const index=Number(features[i].dataset.step ?? i)
  shot.src=screenSrc(index)
  shot.alt=steps[index][1]+'. '+steps[index][2]
  for(const b of all('.feature-view [data-demo]')) b.dataset.demo=index
}
features.forEach((b,i)=>{
  b.onclick=()=>showFeature(i,b.getAttribute('aria-expanded')==='true')
  // The full preview sits above the list on narrow screens.
  const view=document.createElement('button')
  view.type='button'
  view.className='feature-open'
  view.dataset.demo=b.dataset.step
  view.textContent='Voir cette étape de la visite'
  view.setAttribute('aria-label',view.textContent+' · '+steps[Number(b.dataset.step)][1])
  one('#f'+i).append(view)
})
showFeature(0)
for(const b of all('[data-lang]')) b.onclick=()=>{
  const english=b.dataset.lang==='en'
  const paper=one('.paper img')
  paper.alt=english?'État en anglais de 300 euros TTC':'État en français de 300 euros TTC'
  paper.src='assets/etat-'+b.dataset.lang+'.png'
  one('.example').textContent=english?'Contract review · €300.00':'Analyse du contrat · 300,00 € TTC'
  one('.example').lang=b.dataset.lang
  for(const option of all('[data-lang]'))option.setAttribute('aria-pressed',String(option===b))
}

for(const b of all('[data-country]')) b.onclick=()=>{
  const morocco=b.dataset.country==='MA'
  for(const option of all('[data-country]'))option.setAttribute('aria-pressed',String(option===b))
  one('.market-city').textContent=morocco?'Heure de Casablanca · MAD':'Heure de Paris · EUR'
  one('.market-price').textContent=morocco?'1.800,00 MAD HT':'300,00 € HT'
  one('.market-basis').textContent=morocco?'Exemple fictif de 1 h 30 à 1 200 MAD par heure.':'Exemple fictif de 1 h 30 à 200 € par heure.'
  one('.market-ledger [data-demo]').dataset.demo=morocco?'17':'2'
}

// Both views use native modal semantics, including focus isolation and Escape.
const tour=one('#tour'),reader=one('#reader')
for(const dialog of [tour, reader]) {
  one('[data-close]',dialog).onclick=()=>dialog.close()
  dialog.addEventListener('click', e=>{
    const box=dialog.getBoundingClientRect()
    if(e.target===dialog && (e.clientX<box.left || e.clientX>box.right || e.clientY<box.top || e.clientY>box.bottom))dialog.close()
  })
}
// Keep keyboard focus in the same group when the first or last item is reached.
function limitButtons(previous,next,atStart,atEnd) {
  const active=document.activeElement
  previous.disabled=atStart
  next.disabled=atEnd
  if(active===previous && atStart)next.focus({preventScroll:true})
  if(active===next && atEnd)previous.focus({preventScroll:true})
}
const demoStage=one('.demo-stage'), enlarge=one('button',demoStage), zoomControl=one('.tour-zoom')
let step=0
const stepInput=one('.step-nav')
steps.forEach((s,i)=>stepInput.add(new Option((i+1)+' / '+steps.length+' · '+s[1],i)))
stepInput.onchange=()=>showStep(Number(stepInput.value))
function zoomDemo(on,event) {
  const action=on?'Réduire':'Agrandir'
  const image=one('img',demoStage)
  const rect=image.getBoundingClientRect()
  const scale=Math.min(rect.width/2760,rect.height/1800)
  const pointer=on && event?.detail && event.currentTarget===enlarge && scale>0
  const x=pointer ? .5+(event.clientX-rect.left-rect.width/2)/(2760*scale) : .5
  const y=pointer ? .5+(event.clientY-rect.top-rect.height/2)/(1800*scale) : .5
  for(const button of [enlarge,zoomControl]){
    button.setAttribute('aria-pressed',String(on))
    button.setAttribute('aria-label',action+' la capture')
  }
  one('span',zoomControl).textContent=action
  one('use',zoomControl).setAttribute('href',on?'#expand':'#zoom')
  demoStage.scrollTo(on?x*image.offsetWidth-demoStage.clientWidth/2:0,
                     on?y*image.offsetHeight-demoStage.clientHeight/2:0)
  if(on)demoStage.focus({preventScroll:true})
}
enlarge.onclick=zoomControl.onclick=e=>zoomDemo(enlarge.getAttribute('aria-pressed')!=='true',e)
function showStep(i){
  step=clamp(i,0,steps.length-1)
  zoomDemo(false)
  const [,heading,desc]=steps[step]
  const img=one('img',demoStage)
  img.src=screenSrc(step)
  img.alt='Aperçu de Cabinet · '+heading
  one('.demo-meta h3').textContent=heading
  one('.demo-meta p').textContent=desc
  one('.demo-meta').scrollTop=0
  limitButtons(one('#back'),one('#next'),!step,false)
  one('#next span').textContent=step===steps.length-1?'Terminer':'Suivant'
  stepInput.value=String(step)
}
for(const b of all('[data-demo]')) b.onclick=()=>{
  tour.showModal()
  showStep(Number(b.dataset.demo))
}
one('#back').onclick=()=>showStep(step-1)
one('#next').onclick=()=>step===steps.length-1?tour.close():showStep(step+1)

// All guide resources are local, individual page images. The source document stays private.
const sheet=one('.page-sheet'), stage=one('.reader-stage'), chapter=one('#chapter')
const pageNumber=n=>String(n).padStart(2,'0')
let page=1,zoom=1
guidePages.forEach((item,i)=>chapter.add(new Option(pageNumber(i+1)+' · '+item.title,i+1)))
// Remember the center in page coordinates, including the margins of a fitted sheet.
let center=[.5,.5]
function rememberCenter() {
  if(!reader.open || !sheet.offsetWidth)return
  const frame=stage.getBoundingClientRect(), paper=sheet.getBoundingClientRect()
  center=[(frame.left+frame.width/2-paper.left)/paper.width,(frame.top+frame.height/2-paper.top)/paper.height]
}
stage.addEventListener('scroll',rememberCenter,{passive:true})
function layoutPage(target=null) {
  const w=stage.clientWidth,h=stage.clientHeight
  if(!w||!h)return
  const natural=Math.max(1,Math.min(w-24,(h-26)*1308/1850))
  if(target)zoom=clamp((w-20)/(natural*target[2]/100),1,4.5)
  sheet.style.width=Math.round(natural*zoom)+'px'
  limitButtons(one('#less'),one('#more'),zoom<=1,zoom>=4.5)
  if(target) {
    const [x,y,sw,sh]=target
    center=[(x+sw/2)/100,(y+sh/2)/100]
  }else if(zoom===1)center=[.5,.5]
  stage.scrollTo(center[0]*sheet.offsetWidth-w/2,center[1]*sheet.offsetHeight-h/2)
}
function guide(n){
  page=clamp(n,1,guidePages.length)
  chapter.value=String(page)
  const item=guidePages[page-1], img=one('img',sheet)
  img.alt='Page '+page+' · '+ item.title
  img.src='assets/guide/'+pageNumber(page)+'.webp'
  // Only the open page is requested, with its accessible transcript.
  const transcript=one('#reading')
  const snippet=document.createElement('script')
  snippet.src='assets/guide/'+pageNumber(page)+'.js'
  transcript.replaceChildren(snippet)
  one('.reader-bottom span').textContent='Page '+page+' sur '+guidePages.length
  limitButtons(one('#prevPage'),one('#nextPage'),page===1,page===guidePages.length)
  const links=one('.page-links')
  const restoreFocus=links.contains(document.activeElement)
  links.replaceChildren()
  for(const [area,dest] of item.links) {
    const [x,y,w,h]=area
    const b=document.createElement('button')
    b.type='button'
    b.style.cssText='left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%'
    if(page===1) b.dataset.cover=''
    if(Array.isArray(dest)){
      b.dataset.zoom=''
      b.setAttribute('aria-label','Agrandir cette illustration')
      b.onclick=()=>{layoutPage(dest);stage.focus({preventScroll:true})}
    }else{
      b.setAttribute('aria-label',page===dest?'Afficher la page entière':dest+' · '+guidePages[dest-1].title)
      b.onclick=()=>{if(page===dest){zoom=1;layoutPage();stage.focus({preventScroll:true})}else guide(dest)}
    }
    links.appendChild(b)
  }
  if(restoreFocus)stage.focus({preventScroll:true})
  zoom=1
  layoutPage()
}
for(const b of all('[data-guide]'))b.onclick=()=>{
  reader.showModal()
  guide(Number(b.dataset.guide))
}
chapter.onchange=()=>guide(Number(chapter.value))
one('#prevPage').onclick=()=>guide(page-1)
one('#nextPage').onclick=()=>guide(page+1)
one('[data-goto]').onclick=()=>guide(2)
one('#fit').onclick=()=>{zoom=1;layoutPage()}
function scale(delta){
  rememberCenter()
  zoom=clamp(zoom+delta,1,4.5)
  layoutPage()
}
one('#less').onclick=()=>scale(-.5)
one('#more').onclick=()=>scale(.5)
new ResizeObserver(()=>{if(reader.open)layoutPage()}).observe(stage)
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && nav.classList.contains('open')){menu(false);toggle.focus()}
  if(e.altKey||e.ctrlKey||e.metaKey||e.target.tagName==='SELECT')return
  const delta=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0
  if(!delta || !(reader.open || tour.open)) return
  e.preventDefault()
  const enlarged=reader.open && zoom>1 ? stage :
    tour.open && enlarge.getAttribute('aria-pressed')==='true' ? demoStage : null
  if(enlarged){
    enlarged.scrollBy(delta*Math.round(enlarged.clientWidth/4),0)
    return
  }
  if(tour.open)showStep(step+delta)
  if(reader.open)guide(page+delta)
})

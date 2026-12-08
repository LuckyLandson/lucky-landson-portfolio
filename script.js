/* All portfolio content is local; project processing runs in its own application. */
const projects = {
 mesinstrip: {
  category:'PROJECT-BASED WORK · SOFTWARE DEVELOPER · 2026', title:'MesinStrip. A more deliberate document workflow.',
  intro:'Developed for Kantor Notaris & PPAT Lolitawati, SH, M.Kn, MesinStrip turns repetitive, keyboard-based hyphen insertion into a software-assisted workflow for notarial document processing.',
  tags:['Python','FastAPI','PyMuPDF','LibreOffice','SuperDoc','JavaScript','Docker','Cloudflare Tunnel'], image:'assets/projects/mesinstrip.webp', alt:'MesinStrip document workspace and configuration panel',
  problem:'Notarial document formatting involved repeatedly inserting hyphens with a keyboard, line by line. The project started by analyzing administrative workflows, identifying repetitive tasks, gathering user requirements, and translating operational needs into functional and technical specifications.',
  approach:['Designed a multi-layer architecture with a presentation layer, FastAPI backend, background worker, document engine, and temporary storage management.','Developed Python algorithms with PyMuPDF and LibreOffice for text-line detection, coordinate extraction, available-space calculation, and adaptive hyphen insertion.','Built the HTML, CSS, and JavaScript interface and integrated SuperDoc for previews, manual adjustments, and editable DOCX processing.','Configured Docker deployment, worker management, resource allocation, and API health monitoring.','Conducted functional tests, layout validation, debugging, and algorithm optimization for document processing of up to 150 pages.','Deployed the functional application through Cloudflare Tunnel with HTTPS access and PDF or editable DOCX export.'],
  outcome:'Delivered a functional document workspace so notarial staff can focus on review and validation instead of manually inserting hyphens across individual text lines. The workflow connects automated formatting, interactive preview, manual adjustment, layout validation, and export.',
  note:'Project-based Software Developer engagement for Kantor Notaris & PPAT Lolitawati, SH, M.Kn, 2026. The application was deployed with HTTPS access through Cloudflare Tunnel. This portfolio presents its documentation; the processing application runs separately.',
  gallery:[{src:'assets/projects/mesinstrip-editor.webp',caption:'Document editor and strip controls in one workspace.'},{src:'assets/projects/mesinstrip-review.webp',caption:'Reviewing layout checks and export results.'}], documents:[], next:'semantic'
 },
 semantic: {
  category:'UNDERGRADUATE THESIS · AI & NLP', title:'Different words. Similar meaning.',
  intro:'Detecting semantic similarity and contextual duplication in thesis titles using a Multilingual E5 bi-encoder and mean pooling.',
  tags:['Python','Multilingual E5','Mean pooling','Cosine similarity','FastAPI','React','PostgreSQL'],image:'assets/projects/semantic.webp',alt:'Thesis title semantic similarity search application',
  problem:'Two research titles can use different words while describing a closely related topic. Looking for identical keywords alone can miss that overlap. This research explores representing the meaning of a title rather than only its spelling.',
  approach:['Process research titles and encode them using a Multilingual E5 bi-encoder.','Use mean pooling to produce a vector representation of each title.','Compare vectors with cosine similarity to retrieve semantically related titles.','Present ranked similarity results in a React interface connected to a FastAPI backend and PostgreSQL database.'],
  outcome:'The documented evaluation reports an F1-score of 77.56% at a similarity threshold of 0.72. The tool supports review of potentially overlapping topics; a similarity score alone does not establish plagiarism.',
  note:'The full thesis draft is available below for the methodology, dataset, evaluation, and research limitations.',
  gallery:[{src:'assets/projects/thesis-interface.webp',caption:'Application interface and similarity output, as documented in the thesis.'},{src:'assets/projects/thesis-evaluation.webp',caption:'Evaluation methodology, confusion matrix, and reported metrics from the thesis draft.'}],documents:[{href:'assets/documents/Thesis-Multilingual-E5-Lucky-Landson.pdf',label:'Read thesis documentation · PDF'}],next:'board'
 },
 board: {
  category:'INTERNSHIP PROJECT · WEB APPLICATION',title:'Information, in the right place.',
  intro:'A web-based Digital Information Board that brings internal announcements into a structured, accessible channel.',
  tags:['PHP','JavaScript','HTML','CSS','Bootstrap','MySQL','Black-box testing'],image:'assets/projects/board.webp',alt:'Digital Information Board employee portal and admin control',
  problem:'Important announcements could become buried in group-chat conversations. The project addresses the need for a more structured way to create, authorize, manage, and display internal information.',
  approach:['Analyze user needs and document requirements using a Waterfall development process.','Model workflows and use cases, and design relational MySQL tables.','Build a responsive Bootstrap interface, PHP authentication, role-based access, and content management.','Test functional behavior, deploy the application, and present the completed system to the supervisor.'],
  outcome:'The internship work covered the development lifecycle, including black-box testing across 16 functional categories with the documented scenarios meeting expected results. The accompanying article explains the application design and testing approach.',
  note:'Article: “Perancangan Aplikasi Papan Informasi Digital Berbasis Web Menggunakan Framework Bootstrap” — Lucky Landson and Henny Dwi Bhakti, JTII, Vol. 10, No. 02, November 2025.',
  gallery:[{src:'assets/projects/board-interface.webp',caption:'Application screens documented in the project article.'},{src:'assets/projects/board-workflow.webp',caption:'Proposed workflow and role interactions from the project article.'}],documents:[{href:'assets/documents/Article-Digital-Information-Board.pdf',label:'Read project article · PDF'}],next:'mesinstrip'
 }
};
const menuButton=document.querySelector('.menu-toggle');
const navigation=document.querySelector('#navigation');
function closeMenu(){navigation.classList.remove('open');menuButton.setAttribute('aria-expanded','false');}
menuButton.addEventListener('click',()=>{const expanded=menuButton.getAttribute('aria-expanded')==='true';navigation.classList.toggle('open',!expanded);menuButton.setAttribute('aria-expanded',String(!expanded));});
navigation.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu();});
window.matchMedia('(min-width: 761px)').addEventListener('change',event=>{if(event.matches)closeMenu();});
document.querySelector('#year').textContent=new Date().getFullYear();
const motionButton=document.querySelector('#motion-toggle');
motionButton.addEventListener('click',()=>{const paused=document.body.classList.toggle('motion-paused');motionButton.setAttribute('aria-pressed',String(paused));motionButton.setAttribute('aria-label',paused?'Resume moving text':'Pause moving text');motionButton.firstElementChild.textContent=paused?'▷':'Ⅱ';});
const dialog=document.querySelector('#project-dialog');
const detail=document.querySelector('#project-detail');
let projectTrigger=null;
function openProject(key,trigger){
 const project=projects[key];if(!project)return;
 if(trigger&&!dialog.open)projectTrigger=trigger;
 detail.innerHTML=`<header class="detail-header"><span class="eyebrow">${project.category}</span><h2 id="dialog-title">${project.title}</h2><p class="lead">${project.intro}</p><div class="detail-tags">${project.tags.map(tag=>`<span>${tag}</span>`).join('')}</div></header><figure class="detail-image"><img src="${project.image}" alt="${project.alt}"></figure><div class="detail-content"><div class="detail-columns"><section><h3>The challenge</h3><p>${project.problem}</p></section><section><h3>The approach</h3><ul>${project.approach.map(item=>`<li>${item}</li>`).join('')}</ul></section></div><section class="detail-section"><h3>The result</h3><p>${project.outcome}</p></section>${project.gallery.length?`<section class="detail-section"><h3>Inside the project</h3><div class="detail-gallery">${project.gallery.map(item=>`<figure><a href="${item.src}" target="_blank" rel="noopener noreferrer" aria-label="Open image: ${item.caption}"><img src="${item.src}" alt="${item.caption}" loading="lazy"></a><figcaption>${item.caption}</figcaption></figure>`).join('')}</div></section>`:''}<section class="detail-section"><h3>Project notes & documentation</h3><p class="detail-note">${project.note}</p>${project.documents.length?`<div class="detail-documents">${project.documents.map(doc=>`<a href="${doc.href}" target="_blank" rel="noopener noreferrer">${doc.label}</a>`).join('')}</div>`:''}</section></div><div class="detail-bottom"><button class="text-button" data-close>Back to selected work</button><button class="next-project" data-next="${project.next}">Next project <span aria-hidden="true">+</span></button></div>`;
 if(!dialog.open){dialog.showModal();document.body.classList.add('modal-open');}
 dialog.scrollTop=0;document.querySelector('#close-project').focus({preventScroll:true});
}
document.querySelectorAll('[data-project]').forEach(button=>button.addEventListener('click',()=>openProject(button.dataset.project,button)));
document.querySelector('#close-project').addEventListener('click',()=>dialog.close());
detail.addEventListener('click',event=>{const next=event.target.closest('[data-next]');if(next)openProject(next.dataset.next);if(event.target.closest('[data-close]'))dialog.close();});
dialog.addEventListener('click',event=>{const rect=dialog.getBoundingClientRect();if(event.target===dialog&&(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom))dialog.close();});
dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');projectTrigger?.focus({preventScroll:true});});
if('IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.08});document.querySelectorAll('.about-grid,.human-grid,.experience-row,.project,.skills-layout,.education-grid').forEach(element=>{element.classList.add('reveal');observer.observe(element);});}

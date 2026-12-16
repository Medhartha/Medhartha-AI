document.querySelector('footer').insertAdjacentHTML('afterbegin', `<div class="shell stay-close"><div class="stay-heading"><p class="eyebrow gold">STAY CLOSE</p><h2>Stay close to<br><em>Medhartha.</em></h2><p>Pick the way that suits you. We reply to every message.</p></div><div class="stay-grid"><article><span>01</span><h3>Newsletter</h3><p>One useful AI idea each week, in plain language.</p><a href="#join">Subscribe <i>→</i></a></article><article><span>02</span><h3>Contact us</h3><p>Questions about a program or your team? Write to us.</p><a href="mailto:hello@medhartha.com">Send a message <i>↗</i></a></article><article><span>03</span><h3>Support us</h3><p>Sponsor a seat for a student who cannot afford one.</p><a href="mailto:hello@medhartha.com?subject=Sponsor%20a%20Medhartha%20seat">Sponsor a seat <i>↗</i></a></article><article><span>04</span><h3>Community</h3><p>Learn alongside other builders and share what works.</p><a href="mailto:hello@medhartha.com?subject=Join%20the%20Medhartha%20community">Join the community <i>↗</i></a></article></div></div>`);
const footerStyles = document.createElement('style'); footerStyles.textContent = `.stay-close{padding:104px 0 72px;display:grid;grid-template-columns:.82fr 1.18fr;gap:85px}.stay-heading h2{font:500 clamp(42px,4.6vw,62px)/.98 "Playfair Display",serif;letter-spacing:-.055em;margin:0}.stay-heading h2 em{color:var(--sage)}.stay-heading>p:last-child{font-size:14px;line-height:1.6;color:#c7d2c5;max-width:255px;margin:22px 0 0}.stay-grid{display:grid;grid-template-columns:1fr 1fr;gap:0 35px}.stay-grid article{padding:21px 0 24px;border-top:1px solid rgba(247,245,238,.24)}.stay-grid article:nth-last-child(-n+2){border-bottom:1px solid rgba(247,245,238,.24)}.stay-grid span{font:10px "DM Mono",monospace;color:var(--gold-light)}.stay-grid h3{font:500 22px "Playfair Display",serif;margin:14px 0 8px}.stay-grid p{font-size:12px;line-height:1.55;color:#c7d2c5;margin:0 0 15px;max-width:205px}.stay-grid a{font-size:12px;font-weight:700;color:var(--gold-light);text-decoration:none}.stay-grid i{font-style:normal;margin-left:6px}.footer-inner{border-top:1px solid rgba(247,245,238,.24)}@media(max-width:760px){.stay-close{padding:75px 0 45px;grid-template-columns:1fr;gap:38px}.stay-grid{grid-template-columns:1fr;gap:0}.stay-grid article:nth-last-child(-n+2){border-bottom:0}.stay-grid article:last-child{border-bottom:1px solid rgba(247,245,238,.24)}}`; document.head.appendChild(footerStyles);
const inbox = 'contactus@medhartha.com';
document.querySelectorAll('a[href*="hello@medhartha.com"]').forEach((link) => { link.href = link.href.replace('hello@medhartha.com', inbox); link.textContent = link.textContent.replace('hello@medhartha.com', inbox); });
document.getElementById('interest-form').addEventListener('submit', function (event) {
  event.preventDefault();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('form-message');
  if (!email) return;
  message.textContent = 'Opening your email app so you can join the list.';
  window.location.href = 'mailto:' + inbox + '?subject=' + encodeURIComponent('Medhartha build log signup') + '&body=' + encodeURIComponent('Please add ' + email + ' to the Medhartha weekly recap.');
});

const thoughtModal = document.createElement('div');
thoughtModal.className = 'thought-modal';
thoughtModal.innerHTML = `<div class="thought-card" role="dialog" aria-modal="true" aria-labelledby="thought-title"><button class="close-thought" aria-label="Close">×</button><p class="eyebrow">A SMALL QUESTION FOR YOU</p><h2 id="thought-title">What would you love AI to help with?</h2><p class="thought-copy">Your note goes directly to the Medhartha team. It helps shape the videos and future sessions we create.</p><textarea id="visitor-thought" placeholder="For example: I want help creating content, managing my work, or building an idea…"></textarea><button class="send-thought">Share my thought <span>→</span></button><p class="thought-note">Your email app will open with your message ready to send.</p></div>`;
document.body.appendChild(thoughtModal);
const modalStyles = document.createElement('style');
modalStyles.textContent = `.thought-modal{position:fixed;inset:0;background:rgba(20,42,33,.68);display:none;place-items:center;padding:20px;z-index:40}.thought-modal.open{display:grid}.thought-card{width:min(510px,100%);background:var(--ivory);padding:37px;box-shadow:12px 13px 0 rgba(223,199,150,.55);position:relative}.thought-card h2{font:500 34px/1.03 "Playfair Display",serif;letter-spacing:-.04em;margin:0 0 15px}.thought-copy{font-size:14px;line-height:1.58;color:var(--muted);max-width:420px}.thought-card textarea{width:100%;min-height:122px;border:1px solid var(--line);background:#fffdf8;font:14px/1.5 "DM Sans",sans-serif;padding:13px;margin:17px 0;resize:vertical;color:var(--ink)}.send-thought{border:0;background:var(--forest);color:var(--ivory);font:700 13px "DM Sans",sans-serif;padding:14px 17px;cursor:pointer}.send-thought span{color:var(--gold-light);margin-left:8px}.thought-note{font-size:10px;color:var(--muted);margin:12px 0 0}.close-thought{position:absolute;right:14px;top:11px;border:0;background:transparent;color:var(--forest);font-size:26px;cursor:pointer}.path-grid a{cursor:pointer}`;
document.head.appendChild(modalStyles);
let selectedPath = '';
document.querySelectorAll('.path-grid a').forEach((link) => link.addEventListener('click', (event) => {
  event.preventDefault();
  selectedPath = link.querySelector('span').textContent.trim();
  thoughtModal.classList.add('open');
  document.getElementById('visitor-thought').focus();
}));
document.querySelector('.close-thought').addEventListener('click', () => thoughtModal.classList.remove('open'));
thoughtModal.addEventListener('click', (event) => { if (event.target === thoughtModal) thoughtModal.classList.remove('open'); });
document.querySelector('.send-thought').addEventListener('click', () => {
  const thought = document.getElementById('visitor-thought').value.trim();
  const body = `Visitor path: ${selectedPath}\n\nWhat they want help with:\n${thought || 'No message added.'}`;
  window.location.href = 'mailto:' + inbox + '?subject=' + encodeURIComponent(`Medhartha visitor — ${selectedPath}`) + '&body=' + encodeURIComponent(body);
});

// Content is intentionally honest about the channel's early stage.
document.querySelector('.hero h1').innerHTML = 'Learn AI with me,<br><em>one useful step at a time.</em>';
document.querySelector('.hero .intro').textContent = 'I’m learning AI in public and sharing what I discover, so we can explore useful tools and ideas together.';
document.querySelector('.video-surface .play').textContent = '✦';
document.querySelector('.video-surface p').innerHTML = 'FIRST VIDEO<br>COMING SOON';
document.querySelectorAll('.lesson-list i').forEach(icon => icon.remove());
document.querySelectorAll('.lesson-list article').forEach(item => item.setAttribute('aria-label', item.innerText + ' — coming soon'));
const founder = document.createElement('section');
founder.className = 'founder shell';
founder.innerHTML = `<p class="eyebrow muted">A NOTE FROM THE FOUNDER</p><h2>Learning together,<br><em>with purpose.</em></h2><p>I started Medhartha because I love teaching and believe education should make new ideas feel accessible. I’m exploring AI one step at a time, sharing what I learn, and inviting you to learn alongside me. My hope is to turn this journey into practical lessons and courses as it grows.</p>`;
document.querySelector('.journey').before(founder);
const founderStyles = document.createElement('style'); founderStyles.textContent = `.founder{padding:100px 0}.founder h2{font:500 clamp(42px,5vw,65px)/1 "Playfair Display",serif;letter-spacing:-.05em;margin:0 0 22px}.founder h2 em{color:#71876d}.founder>p:last-child{max-width:670px;color:#53645b;font-size:17px;line-height:1.75}.stay-grid article:nth-child(3) p{max-width:230px}@media(max-width:760px){.founder{padding:72px 0}}`; document.head.appendChild(founderStyles);
const supportCard = document.querySelector('.stay-grid article:nth-child(3)');
supportCard.querySelector('h3').textContent = 'Support the journey';
supportCard.querySelector('p').textContent = 'Have an idea, resource, or collaboration that could help Medhartha grow? We’d love to hear from you.';
supportCard.querySelector('a').textContent = 'Get in touch';
supportCard.querySelector('a').href = 'mailto:contactus@medhartha.com?subject=Supporting%20the%20Medhartha%20journey';
const communityCard = document.querySelector('.stay-grid article:nth-child(4)');
communityCard.querySelector('p').textContent = 'A space to learn together is coming soon. Get in touch to hear updates.';
communityCard.querySelector('a').textContent = 'Ask about the community';
document.querySelector('.join small').textContent = 'This opens your email app to send a signup request; you are not subscribed until you send it.';
document.querySelector('.thought-copy').textContent = 'Tell us what you’re interested in. Your email app will open with a message ready for you to send.';

// Direct visitors to the Google Sheets-connected AI journey form.
document.querySelectorAll('.path-grid a').forEach(link => {
  const replacement = link.cloneNode(true);
  replacement.href = 'ai-journey-form.html';
  link.replaceWith(replacement);
});
const signupForm = document.getElementById('interest-form');
signupForm.outerHTML = '<div class="join-form-link"><p>Tell us where you are in your AI journey, and opt in to email updates if you wish.</p><a class="button solid" href="ai-journey-form.html">Share your AI story</a></div>';
document.querySelectorAll('.stay-grid a[href="#join"]').forEach(link => { link.href = 'ai-journey-form.html'; });

// Proposed content direction for review; no changes to the Medhartha palette or logo.
document.querySelector('.hero .eyebrow').innerHTML = '<b></b> AI learning, made practical';
document.querySelector('.hero h1').innerHTML = 'Learn AI with<br><em>confidence.</em>';
document.querySelector('.hero .intro').textContent = 'Join me as I explore AI, share honest lessons, and turn new ideas into useful steps for everyday work.';
const heroButtons = document.querySelectorAll('.hero .actions a');
heroButtons[0].href = 'ai-journey-form.html';
heroButtons[0].textContent = 'Join the workshop interest list';
heroButtons[1].href = '#drops';
heroButtons[1].textContent = 'Explore the learning journey';
document.querySelector('.hero .microcopy').textContent = 'FOR CURIOUS BEGINNERS, WORKING PROFESSIONALS AND SMALL-BUSINESS OWNERS.';
const founderSection = document.querySelector('.founder');
founderSection.innerHTML = '<p class="eyebrow muted">A NOTE FROM THE FOUNDER</p><h2>Hi, I’m Monika.<br><em>Let’s learn together.</em></h2><p>I started Medhartha because I love teaching and believe new ideas should feel accessible, not overwhelming. I’m learning AI in public, sharing what I discover, and creating a space where curious people can build confidence one practical step at a time.</p>';
const workshop = document.createElement('section');
workshop.className = 'shell proposed-workshop';
workshop.innerHTML = `<div class="proposed-box"><div><p class="eyebrow muted">A FUTURE HANDS-ON EXPERIENCE</p><h2>Meet the <em>AI Confidence Lab.</em></h2><p>We’re exploring a beginner-friendly live session for people who want to try AI with guidance. The date, format and price are still being planned.</p><a class="button solid" href="ai-journey-form.html">Tell me when it’s ready</a></div><div class="proposed-outcomes"><h3>What we’re considering</h3><ul><li>Learn how to ask clearer questions.</li><li>Try one everyday task with an AI assistant.</li><li>Practise checking an answer and protecting sensitive information.</li></ul><p>Share what you would like to learn in the AI journey form.</p></div></div>`;
document.querySelector('.paths').before(workshop);
const proposedStyle = document.createElement('style');
proposedStyle.textContent = `.proposed-workshop{padding:0 0 105px}.proposed-box{background:#e5ece1;padding:clamp(28px,5vw,58px);display:grid;grid-template-columns:1.15fr .85fr;gap:50px}.proposed-box h2{font:500 clamp(38px,4.6vw,62px)/1.04 'Playfair Display',serif;letter-spacing:-.05em;margin:12px 0 20px}.proposed-box h2 em{color:#7d9278}.proposed-box p,.proposed-box li{font-size:16px;line-height:1.65;color:#53685b}.proposed-outcomes{border-left:1px solid #b9c9b6;padding-left:35px;align-self:center}.proposed-outcomes h3{font:500 26px 'Playfair Display',serif}.proposed-outcomes ul{padding-left:20px}.proposed-box .button{margin-top:15px}.proposed-note{background:#20382d;color:#f7f5ee;padding:11px 20px;text-align:center;font:600 13px 'DM Sans',sans-serif}@media(max-width:760px){.proposed-workshop{padding-bottom:70px}.proposed-box{grid-template-columns:1fr;gap:24px}.proposed-outcomes{border-left:0;border-top:1px solid #b9c9b6;padding:20px 0 0}}`;
document.head.appendChild(proposedStyle);
// The reviewed design is ready for publication.

// A small hands-on experience makes the first visit useful immediately.
document.querySelector('.hero h1').innerHTML = 'Your ideas + AI.<br><em>Let’s make something.</em>';
document.querySelector('.hero .intro').textContent = 'Curious about AI but not sure where to start? Turn one everyday task into your first useful AI prompt—right here.';
heroButtons[0].href = '#prompt-lab'; heroButtons[0].textContent = 'Try the free Prompt Lab';
heroButtons[1].textContent = 'See what we’re learning';
const promptLab = document.createElement('section'); promptLab.id = 'prompt-lab'; promptLab.className = 'shell prompt-lab';
promptLab.innerHTML = `<div class="prompt-heading"><div><p class="eyebrow muted">YOUR FIRST LITTLE WIN</p><h2>Meet your <em>Prompt Lab.</em></h2></div><p>No jargon. No perfect question needed. Tell us what you’re working on and create a starting prompt you can copy into your favourite AI assistant.</p></div><div class="prompt-panel"><form id="prompt-lab-form"><label for="prompt-task">What would you like help with?</label><p>Think of one real task: planning a trip, explaining an idea, writing an email, or organising your week.</p><textarea id="prompt-task" maxlength="500" required placeholder="For example: help me turn my idea for a small business into a simple plan"></textarea><label for="prompt-audience">Who is it for? <span>(optional)</span></label><input id="prompt-audience" maxlength="150" placeholder="For example: beginners, my customers, or just me"><button class="button solid" type="submit">Build my prompt</button><p class="prompt-privacy">Your words stay in this browser. Don’t include private or confidential information.</p></form><div class="prompt-result"><span class="eyebrow muted">YOUR READY-TO-USE PROMPT</span><p id="prompt-output" aria-live="polite">Your prompt will appear here. Make it yours, then take it to your AI assistant.</p><button id="copy-prompt" type="button" disabled>Copy prompt</button><p id="copy-status" role="status"></p></div></div></section>`;
document.querySelector('#drops').before(promptLab);
const promptCss = document.createElement('style'); promptCss.textContent = `.prompt-lab{padding:105px 0}.prompt-heading{display:flex;justify-content:space-between;align-items:end;gap:40px;margin-bottom:35px}.prompt-heading h2{font:500 clamp(40px,5.2vw,68px)/1 'Playfair Display',serif;letter-spacing:-.05em;margin:0}.prompt-heading h2 em{color:#7d9278}.prompt-heading>p{max-width:360px;color:#53685b;line-height:1.6}.prompt-panel{display:grid;grid-template-columns:1fr 1fr;background:#e5ece1;gap:2px}.prompt-panel form,.prompt-result{padding:clamp(25px,4vw,45px)}.prompt-panel form{background:#e5ece1}.prompt-result{background:#20382d;color:#f7f5ee}.prompt-panel label{display:block;font-weight:700;margin-bottom:8px}.prompt-panel label span{font-weight:400}.prompt-panel form p{color:#53685b;line-height:1.55;font-size:14px}.prompt-panel textarea,.prompt-panel input{display:block;width:100%;background:#f7f5ee;border:1px solid #a9bba8;padding:13px;font:16px/1.5 'DM Sans',sans-serif;color:#20382d;margin:10px 0 21px}.prompt-panel textarea{min-height:115px;resize:vertical}.prompt-panel button{border:0;cursor:pointer}.prompt-panel .prompt-privacy{font-size:12px}.prompt-result .eyebrow{color:#dfc796}.prompt-result>p{font:500 22px/1.55 'Playfair Display',serif;white-space:pre-wrap;min-height:140px}.prompt-result button{background:#f7f5ee;color:#20382d;padding:12px 18px;border-radius:25px;font-weight:700}.prompt-result button:disabled{opacity:.5}.prompt-result #copy-status{font:14px 'DM Sans',sans-serif;min-height:20px}@media(max-width:760px){.prompt-lab{padding:70px 0}.prompt-heading{display:block}.prompt-heading>p{margin-top:18px}.prompt-panel{grid-template-columns:1fr}}`;
document.head.appendChild(promptCss);
const promptForm = document.getElementById('prompt-lab-form');
promptForm.addEventListener('submit', event => { event.preventDefault(); const task = document.getElementById('prompt-task').value.trim(); const audience = document.getElementById('prompt-audience').value.trim(); if (!task) return; document.getElementById('prompt-output').textContent = 'Please help me with this task: ' + task + (audience ? '\n\nThis is for: ' + audience + '.' : '') + '\n\nAsk me any questions you need first. Then explain your approach in simple steps and give me a practical first draft. Tell me what I should check or adjust.'; document.getElementById('copy-prompt').disabled = false; document.getElementById('copy-status').textContent = ''; });
document.getElementById('copy-prompt').addEventListener('click', async () => { try { await navigator.clipboard.writeText(document.getElementById('prompt-output').textContent); document.getElementById('copy-status').textContent = 'Copied! Paste it into your AI assistant.'; } catch (_) { document.getElementById('copy-status').textContent = 'Select the prompt above and copy it manually.'; } });

// Compact, multi-page proposal for review.
document.querySelector('.nav nav').innerHTML = '<a href="index.html">Home</a><a href="job-application-engine.html">Job Application Engine</a><a href="index.html#prompt-lab">Prompt Lab</a><a href="ai-drops.html">AI Quickies</a><a href="about.html">About</a><a href="contact.html">Contact</a>';
document.querySelector('.nav-button').href = 'contact.html'; document.querySelector('.nav-button').textContent = 'Get in touch';
heroButtons[1].href = 'ai-drops.html'; heroButtons[1].textContent = 'Explore AI Quickies';
document.querySelector('.statement').remove(); document.querySelector('#drops').remove(); document.querySelector('.journey').remove(); document.querySelector('.proposed-workshop').remove(); document.querySelector('.join').remove();
founderSection.innerHTML = '<p class="eyebrow muted">ABOUT MEDHARTHA</p><h2>Curiosity first.<br><em>Confidence follows.</em></h2><p>Medhartha is a space to explore AI with curiosity and purpose. We share honest lessons and practical ideas to help you learn at your own pace, one small step at a time.</p><a class="button quiet" href="about.html">Discover Medhartha</a>';
const compactFooter = document.createElement('style'); compactFooter.textContent = '.stay-close{padding:55px 0 35px;gap:40px}.stay-grid article{padding:14px 0}.stay-grid h3{margin:8px 0 5px}.stay-grid p{margin-bottom:9px}.paths{padding:65px 0}.path-grid a{min-height:210px}@media(max-width:760px){.stay-close{padding:48px 0 32px}.paths{padding:55px 0}.path-grid a{min-height:165px}}'; document.head.appendChild(compactFooter);
const compactNavigation = document.createElement('style'); compactNavigation.textContent = '@media(max-width:760px){.nav nav{display:flex;position:absolute;left:0;right:0;top:71px;background:#f7f5ee;justify-content:center;gap:15px;padding:13px 8px;border-bottom:1px solid rgba(32,56,45,.17)}.nav nav a{font-size:11px}.hero-grid{padding-top:100px}}'; document.head.appendChild(compactNavigation);
const finishingTouches = document.createElement('style'); finishingTouches.textContent = `.hero-art img{width:min(320px,78%)}.hero-art:before{width:340px;height:340px}.halo-one{width:375px;height:375px}.halo-two{width:415px;height:415px}.hero-art{height:440px}.stay-close{display:grid;grid-template-columns:.82fr 1.18fr;gap:45px;padding:48px 0 30px}.stay-grid{display:grid;grid-template-columns:1fr 1fr;gap:0 26px}.stay-grid article{padding:12px 0}.stay-grid h3{margin:7px 0 4px}.stay-grid p{margin:0 0 8px}.stay-heading h2{font-size:clamp(38px,4vw,52px)}@media(max-width:760px){.hero-art{height:290px}.hero-art img{width:min(245px,72%)}.hero-art:before{width:260px;height:260px}.halo-one{width:275px;height:275px}.halo-two{width:295px;height:295px}.stay-close{grid-template-columns:1fr;gap:22px;padding:38px 0 25px}.stay-grid{grid-template-columns:1fr 1fr;gap:0 18px}.stay-grid article{padding:10px 0}.stay-grid article:nth-last-child(-n+2){border-bottom:1px solid rgba(247,245,238,.24)}.stay-grid p{max-width:none}.stay-heading h2{font-size:38px}}`; document.head.appendChild(finishingTouches);
const logoPlacement = document.createElement('style');
logoPlacement.textContent = `.hero-grid{grid-template-columns:minmax(0,1fr) minmax(230px,.65fr);gap:30px}.hero-art{justify-self:end;width:100%;max-width:390px}.hero-art img{width:min(280px,80%)}@media(max-width:760px){.hero-grid{grid-template-columns:minmax(0,1fr) minmax(105px,.43fr);gap:8px;align-items:start}.hero-copy{grid-column:1;grid-row:1}.hero-art{grid-column:2;grid-row:1;order:0;justify-self:end;width:100%;height:185px;overflow:visible}.hero-art img{width:min(150px,100%)}.hero-art:before{width:160px;height:160px}.halo-one{width:170px;height:170px}.halo-two{width:180px;height:180px}.hero-art p{display:none}.hero h1{font-size:clamp(35px,8vw,55px);overflow-wrap:anywhere}.hero .intro{font-size:15px}.hero .actions{align-items:flex-start;flex-direction:column}.hero .microcopy{font-size:9px}}`; document.head.appendChild(logoPlacement);
const logoSizeAdjustment = document.createElement('style');
logoSizeAdjustment.textContent = `.hero-grid{grid-template-columns:minmax(0,1fr) minmax(280px,.78fr)}.hero-art{max-width:430px}.hero-art img{width:min(350px,92%)}.hero-art:before{width:380px;height:380px}.halo-one{width:405px;height:405px}.halo-two{width:430px;height:430px}@media(max-width:760px){.hero-grid{grid-template-columns:minmax(0,1fr) minmax(135px,.58fr)}.hero-art{height:210px}.hero-art img{width:min(195px,100%)}.hero-art:before{width:190px;height:190px}.halo-one{width:200px;height:200px}.halo-two{width:210px;height:210px}}`; document.head.appendChild(logoSizeAdjustment);
const readableLogo = document.createElement('style'); readableLogo.textContent = `.hero-grid{grid-template-columns:minmax(0,1fr) minmax(360px,.95fr)}.hero-art{max-width:500px;height:500px}.hero-art img{width:min(460px,100%)}.hero-art:before{width:440px;height:440px}.halo-one{width:475px;height:475px}.halo-two{width:500px;height:500px}@media(max-width:760px){.hero-grid{display:flex;flex-direction:column;gap:20px}.hero-copy{order:0}.hero-art{order:1;align-self:flex-end;width:min(360px,100%);height:auto;aspect-ratio:1}.hero-art img{width:100%}.hero-art:before{width:95%;height:auto;aspect-ratio:1}.halo-one{width:98%;height:auto;aspect-ratio:1}.halo-two{width:100%;height:auto;aspect-ratio:1}.hero h1{font-size:clamp(43px,10vw,55px)}.hero .actions{flex-direction:row;flex-wrap:wrap}}`; document.head.appendChild(readableLogo);
const balancedLogo = document.createElement('style'); balancedLogo.textContent = `.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(300px,.85fr);gap:25px}.hero-art{justify-self:end;width:100%;max-width:440px;height:440px}.hero-art img{width:min(385px,94%)}.hero-art:before{width:390px;height:390px}.halo-one{width:415px;height:415px}.halo-two{width:440px;height:440px}@media(max-width:760px){.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(140px,.65fr);gap:8px;align-items:start}.hero-copy{grid-column:1;grid-row:1}.hero-art{grid-column:2;grid-row:1;order:0;justify-self:end;align-self:start;width:100%;height:220px;aspect-ratio:auto}.hero-art img{width:min(210px,100%)}.hero-art:before{width:98%;height:auto;aspect-ratio:1}.halo-one{width:100%;height:auto;aspect-ratio:1}.halo-two{width:105%;height:auto;aspect-ratio:1}.hero h1{font-size:clamp(35px,8vw,55px)}.hero .actions{flex-direction:column;align-items:flex-start}}`; document.head.appendChild(balancedLogo);
const smallerPaths = document.createElement('style'); smallerPaths.textContent = `.paths{padding:50px 0}.paths .section-top{margin-bottom:28px}.path-grid{gap:14px}.path-grid a{min-height:165px;padding:18px}.path-grid h3{font-size:23px;margin:25px 0 16px}.path-grid b{margin-top:auto}@media(max-width:760px){.paths{padding:45px 0}.path-grid a{min-height:135px;padding:16px}.path-grid h3{font-size:21px;margin:15px 0 12px}}`; document.head.appendChild(smallerPaths);

// Build a useful, editable prompt from the visitor's chosen goal.
document.querySelector('.prompt-heading h2').innerHTML = 'Your ideas, <em>better prompts.</em>';
document.querySelector('.prompt-heading>p').textContent = 'Choose what you want to do, add a little context, and build a prompt you can use in your favourite AI assistant.';
document.querySelector('.prompt-panel').innerHTML = `<form id="lab-v2"><label for="lab-goal">What are you creating?</label><select id="lab-goal"><option value="writing">An email or message</option><option value="learning">Learn a new topic</option><option value="ideas">Brainstorm ideas</option><option value="planning">A practical plan</option><option value="content">Social media content</option><option value="analysis">Compare or decide</option></select><label for="lab-task">What do you need help with?</label><textarea id="lab-task" maxlength="700" required placeholder="For example: write a friendly follow-up email after a workshop"></textarea><label for="lab-context">What should the AI know? <span>(optional)</span></label><textarea id="lab-context" maxlength="700" placeholder="Add background, useful details or a constraint. Avoid personal or confidential information."></textarea><label for="lab-audience">Who is this for? <span>(optional)</span></label><input id="lab-audience" maxlength="150" placeholder="For example: a beginner, my customers, or me"><button class="button solid" type="submit">Create my prompt</button><p class="prompt-privacy">This builds a prompt in your browser. It doesn’t contact an AI service or store your answers.</p></form><div class="prompt-result"><span class="eyebrow muted">YOUR PERSONAL STARTING PROMPT</span><p id="lab-result" aria-live="polite">Your tailored prompt will appear here. You can copy it, adjust it, and paste it into an AI assistant.</p><button id="lab-copy" type="button" disabled>Copy prompt</button><p id="lab-status" role="status"></p></div>`;
const labStyles = document.createElement('style'); labStyles.textContent = `.prompt-panel select{display:block;width:100%;background:#f7f5ee;border:1px solid #a9bba8;padding:13px;font:16px 'DM Sans',sans-serif;color:#20382d;margin:10px 0 21px}.prompt-panel textarea{min-height:90px}.prompt-result #lab-result{font:15px/1.7 'DM Sans',sans-serif;white-space:pre-wrap;min-height:180px}.prompt-result #lab-status{font:14px 'DM Sans',sans-serif;min-height:20px}.prompt-panel label span{font-weight:400}`; document.head.appendChild(labStyles);
const labGoals = {
  writing:{role:'a clear and thoughtful writing partner', steps:'Draft a clear, natural message. Suggest a subject line if relevant. Keep the tone appropriate to the audience, and provide one shorter alternative.'},
  learning:{role:'a patient teacher', steps:'Explain the topic in plain language, starting with a simple analogy. Break it into small steps, give one practical example, and finish with three questions to test understanding.'},
  ideas:{role:'a creative brainstorming partner', steps:'Suggest 7 distinct ideas. For each, explain the core concept and one practical first step. Include a mix of straightforward and more original ideas.'},
  planning:{role:'a practical planning partner', steps:'Turn the goal into a realistic step-by-step plan. Organise it into priorities, suggest a simple first action, identify possible obstacles, and state assumptions.'},
  content:{role:'an audience-focused content planner', steps:'Suggest 5 distinct content angles suited to the audience and any platform mentioned. For each, provide a clear title, key takeaway and suggested format. Avoid unsupported claims.'},
  analysis:{role:'a balanced decision-making partner', steps:'Identify the decision criteria, compare the options against those criteria, explain trade-offs, and note what information is missing. Do not invent facts.'}
};
document.getElementById('lab-v2').addEventListener('submit', event => {
  event.preventDefault();
  const choice = labGoals[document.getElementById('lab-goal').value];
  const task = document.getElementById('lab-task').value.trim();
  const context = document.getElementById('lab-context').value.trim();
  const audience = document.getElementById('lab-audience').value.trim();
  if (!task) return;
  const prompt = ['Act as '+choice.role+'.', 'My goal: '+task, context && 'Context and constraints: '+context, audience && 'Audience: '+audience, 'What I need: '+choice.steps, 'If essential details are missing, ask up to three clarifying questions first. Clearly flag uncertainty and anything I should verify.'].filter(Boolean).join('\n\n');
  document.getElementById('lab-result').textContent = prompt; document.getElementById('lab-copy').disabled = false; document.getElementById('lab-status').textContent = '';
});
document.getElementById('lab-copy').addEventListener('click', async () => { try { await navigator.clipboard.writeText(document.getElementById('lab-result').textContent); document.getElementById('lab-status').textContent = 'Copied! Paste it into your AI assistant.'; } catch (_) { document.getElementById('lab-status').textContent = 'Select the prompt above and copy it manually.'; } });

// Keep the prompt builder focused: one goal, one sentence, and a practical prompt.
document.querySelector('.prompt-heading>p').textContent = 'Pick a goal, describe what you need in one sentence, and get a ready-to-use prompt for your favourite AI assistant.';
const oldLabForm = document.getElementById('lab-v2');
const simpleLab = oldLabForm.cloneNode(false);
oldLabForm.replaceWith(simpleLab);
simpleLab.innerHTML = `<label for="simple-goal">What do you want to do?</label><select id="simple-goal"><option value="writing">Write an email or message</option><option value="learning">Learn a topic</option><option value="ideas">Brainstorm ideas</option><option value="planning">Make a plan</option><option value="content">Create social media content</option><option value="analysis">Compare options or decide</option></select><label for="simple-task">Describe it in one sentence</label><textarea id="simple-task" maxlength="700" required placeholder="For example: help me plan Instagram content for my AI education brand"></textarea><button class="button solid" type="submit">Create my prompt</button><p class="prompt-privacy">Your words stay in this browser. This tool builds a prompt; it does not contact an AI service. Don’t include sensitive or confidential details.</p>`;
const simpleTemplates = {
  writing: 'Create a clear, natural first draft suited to the intended reader. If the audience, purpose, or tone is not stated, identify what you need rather than making it up. Include a subject line if appropriate and one shorter alternative.',
  learning: 'Explain the topic in plain language for a beginner, using one everyday analogy. Organise the explanation into three short sections, include one practical example, and finish with three questions to check understanding.',
  ideas: 'Develop seven distinct and practical ideas. Present each with a short title, its key benefit, and one first step. Include a mix of straightforward and original approaches and avoid repeating the same idea.',
  planning: 'Create a practical step-by-step plan. List the first three priorities, actions in a sensible order, likely obstacles, and a simple way to measure progress. Mark any timeline or resource assumptions clearly.',
  content: 'Suggest five distinct content ideas suited to the request. For each, give a working title, the main takeaway, an appropriate format, and one question to invite discussion. Avoid repetitive ideas and unsupported claims.',
  analysis: 'Clarify the decision, identify sensible comparison criteria, and explain the trade-offs between the options. Present a concise comparison table where useful, then suggest a next step based on the stated priorities. Flag missing information.'
};
const simpleRoles = {writing:'a thoughtful writing partner',learning:'a patient teacher',ideas:'a creative brainstorming partner',planning:'a practical planning partner',content:'an audience-focused content planner',analysis:'a balanced decision-making partner'};
simpleLab.addEventListener('submit', event => {
  event.preventDefault();
  const goal = document.getElementById('simple-goal').value;
  const task = document.getElementById('simple-task').value.trim();
  if (!task) return;
  document.getElementById('lab-result').textContent = `Act as ${simpleRoles[goal]}.\n\nMy request: ${task}\n\nWhat I need: ${simpleTemplates[goal]}\n\nIf essential information is missing, ask up to three focused questions first. Do not invent facts, credentials, results, or sources. Clearly flag assumptions and anything I should verify.`;
  document.getElementById('lab-copy').disabled = false;
  document.getElementById('lab-status').textContent = '';
});

// Use natural, task-specific instructions instead of a labelled form summary.
const polishedLab = simpleLab.cloneNode(true); simpleLab.replaceWith(polishedLab);
const productFeature = document.createElement('section');
productFeature.className = 'medhartha-feature shell';
productFeature.innerHTML = `<div class="feature-copy"><p class="eyebrow muted">A MEDHARTHA DIGITAL RESOURCE</p><h2>Your next application deserves <em>a better strategy.</em></h2><p>Meet The Job Application Engine: a six-step AI workflow to help you understand a role, tailor your application and prepare for interviews.</p><a class="button solid" href="job-application-engine.html">Explore the Job Application Engine <span>→</span></a><p class="feature-meta">18-page digital guide · ₹299 one-time</p></div><a class="feature-cover" href="job-application-engine.html" aria-label="Explore The Job Application Engine"><img src="job-application-engine-cover.webp" alt="The Job Application Engine by Medhartha"></a>`;
document.getElementById('prompt-lab').before(productFeature);
const productFeatureStyle = document.createElement('style');
productFeatureStyle.textContent = `.medhartha-feature{margin-top:0;margin-bottom:45px;padding:44px;display:grid;grid-template-columns:1fr .78fr;align-items:center;gap:55px;background:transparent;border-top:1px solid #d6dfd2;border-bottom:1px solid #d6dfd2}.medhartha-feature h2{font:500 clamp(32px,3.5vw,46px)/1.08 'Playfair Display',serif;letter-spacing:-.045em;margin:14px 0}.medhartha-feature h2 em{color:#7d9278}.medhartha-feature .feature-copy>p:not(.eyebrow){color:#53685b;line-height:1.6;max-width:530px}.medhartha-feature .feature-meta{font-size:12px;margin:15px 0 0}.feature-cover img{display:block;width:100%;height:auto;box-shadow:10px 10px 0 #dfd8c4}@media(max-width:760px){.medhartha-feature{grid-template-columns:1fr;padding:28px;gap:28px}.medhartha-feature h2{font-size:34px}}`;
document.head.appendChild(productFeatureStyle);
const balancedHeadingStyle = document.createElement('style');
balancedHeadingStyle.textContent = `.hero h1{font-size:clamp(42px,4.5vw,58px);line-height:1.06}.medhartha-feature h2{font-size:clamp(36px,3.6vw,48px);line-height:1.12}.medhartha-feature{padding:55px 24px}@media(max-width:760px){.hero h1{font-size:clamp(30px,6.2vw,38px);line-height:1.08}.medhartha-feature h2{font-size:clamp(31px,6vw,36px);line-height:1.13}.medhartha-feature{padding:38px 12px;gap:25px}}`;
document.head.appendChild(balancedHeadingStyle);
const siteTypography = document.createElement('style');
siteTypography.textContent = `.prompt-heading h2,.founder h2,.paths .section-top h2,.stay-heading h2{font-size:clamp(36px,3.6vw,48px);line-height:1.12;letter-spacing:-.04em}.prompt-heading>p,.founder>p:not(.eyebrow),.paths .section-top>p{font-size:16px;line-height:1.65}.founder>p:not(.eyebrow){max-width:690px}.prompt-lab{padding:75px 0}.founder{padding:75px 0}.prompt-panel label{font-size:15px}.prompt-panel textarea,.prompt-panel select{font-size:16px}.prompt-result #lab-result{font-size:15px;line-height:1.7}.path-grid h3{font-size:21px;line-height:1.18}.stay-grid h3{font-size:20px}.stay-grid p{font-size:13px}@media(max-width:760px){.prompt-heading h2,.founder h2,.paths .section-top h2,.stay-heading h2{font-size:clamp(31px,6vw,36px);line-height:1.13}.prompt-lab,.founder{padding:55px 0}.prompt-heading>p,.founder>p:not(.eyebrow),.paths .section-top>p{font-size:15px}.path-grid h3{font-size:20px}}`;
document.head.appendChild(siteTypography);
const polishedTemplates = {
  writing: {intro:'Act as an experienced writing partner.', deliver:'Write a clear, natural first draft suited to the intended reader. Use the requested tone and length if provided. Include a subject line when appropriate, followed by one shorter alternative. Preserve my meaning and avoid generic corporate language.'},
  learning: {intro:'Act as a patient, skilled teacher.', deliver:'Explain the subject in clear, everyday language. Start with a simple analogy, then break the idea into three manageable parts. Include a practical example and finish with three questions I can use to check my understanding.'},
  ideas: {intro:'Act as a creative strategist and brainstorming partner.', deliver:'Suggest seven distinct ideas that fit my request. For each, include a short working title, the central idea, why it might be useful, and one practical first step. Include both approachable and original options, without repeating the same idea.'},
  planning: {intro:'Act as a practical strategist and planning partner.', deliver:'Create an actionable plan with the first three priorities, steps in a sensible order, likely obstacles, and a simple measure of progress. Suggest a realistic first action I can take today. Make any assumptions about timing, budget, or resources explicit.'},
  content: {intro:'Act as a content strategist.', deliver:'Suggest five distinct post ideas. For each one, include a working title, the main takeaway, a suggested format, and one question to invite discussion. Keep the ideas practical, specific to my request, and easy to understand.'},
  analysis: {intro:'Act as a thoughtful decision-making adviser.', deliver:'Identify the most relevant criteria and compare the options against them. Explain the main advantages, drawbacks, and trade-offs in a concise table where useful. Recommend a practical next step based on the priorities I provide, and flag the information still needed.'}
};
polishedLab.addEventListener('submit', event => {
  event.preventDefault();
  const choice = polishedTemplates[document.getElementById('simple-goal').value];
  const request = document.getElementById('simple-task').value.trim();
  if (!request) return;
  const sentence = /[.!?]$/.test(request) ? request : request + '.';
  document.getElementById('lab-result').textContent = `${choice.intro} ${sentence}\n\n${choice.deliver}\n\nIf you need essential details to do this well, ask up to three focused questions before continuing. Don’t invent claims, credentials, results, or sources. Clearly flag assumptions and anything I should verify.`;
  document.getElementById('lab-copy').disabled = false; document.getElementById('lab-status').textContent = '';
});

// Keep ordinary typing, including the spacebar, inside the prompt field.
const promptTextField = document.getElementById('simple-task');
promptTextField.setAttribute('spellcheck', 'true');
['keydown', 'keypress', 'keyup'].forEach(type => {
  promptTextField.addEventListener(type, event => event.stopPropagation());
});

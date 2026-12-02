// Current page
const page = document.body.dataset.page || 'home';

// BizPilot Supabase connection
const SUPABASE_URL = 'https://hhosqhbnkmpnwrfpeljg.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_oQSiQ1rpAEEMm-UXJuCF7A_eUnW9y8R';

const supabaseClient =
  (page === 'portal' || page === 'admin') && window.supabase?.createClient
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;

const navItems=[['Home','index.html','home'],['Services','services.html','services'],['Portfolio','portfolio.html','portfolio'],['About','about.html','about'],['Pricing','pricing.html','pricing'],['Contact','contact.html','contact']];
const services=[
['✦','Website Design','Distinctive, conversion-aware website experiences shaped around your brand, audience and business goals.'],
['⌘','Website Development','Responsive, fast and accessible websites built with clean front-end foundations and room to grow.'],
['↗','Website Redesign','Modernise an outdated website with sharper messaging, stronger usability and a more confident visual identity.'],
['▣','Landing Pages','Focused campaign pages designed to turn attention into enquiries, sign-ups and sales.'],
['◇','E-commerce','Storefront design and development for product discovery, smooth checkout journeys and easier management.'],
['⚙','Website Care','Ongoing updates, performance checks, backups and practical support to keep your site in good shape.']];
const projects=[
['Northstar Studio','Architecture & Creative','A refined digital experience for a modern architecture and creative studio.','creative','northstar-studio/'],
['Forma Living','Furniture & Interiors','An elegant concept storefront for a premium furniture and interior lifestyle brand.','commerce','forma-living/'],
['Apex Advisory','Business Consulting','A sophisticated digital presence for a professional advisory firm.','business','apex-advisory/'],
['Pulse Fitness','Fitness & Training','A bold, energetic website concept for a modern fitness and personal training brand.','landing','pulse-fitness/'],
['Lume Café','Hospitality & Café','A warm, inviting digital experience for a contemporary specialty coffee shop.','business','lume-cafe/'],
['Orbit Fitness','Fitness & Wellness','A modern, technology-inspired website concept for a fitness and wellness brand.','landing','orbit-fitness/']];
const footer=`<footer class="footer"><div class="container"><div class="footer-grid"><div><a class="brand" href="index.html"><img src="assets/bizpilot-logo.png" alt="BizPilot logo"><span>BIZPILOT</span></a><p style="max-width:280px;margin-top:18px">Business management made simple. Thoughtful digital experiences built to move your business forward.</p><div class="socials"><a href="#" aria-label="Instagram">◎</a><a href="#" aria-label="LinkedIn">in</a><a href="#" aria-label="Facebook">f</a></div></div><div><h4>Explore</h4><a href="services.html">Services</a><a href="portfolio.html">Portfolio</a><a href="about.html">About BizPilot</a><a href="pricing.html">Pricing</a></div><div><h4>Get started</h4><a href="contact.html">Start a project</a><a href="portal.html">Client portal</a><a href="contact.html#faq">FAQs</a><a href="contact.html">Support</a></div><div><h4>Legal</h4><a href="privacy.html">Privacy policy</a><a href="terms.html">Terms & conditions</a><a href="contact.html">Contact</a></div></div><div class="footer-bottom"><span>© ${new Date().getFullYear()} BizPilot. All rights reserved.</span><span>Designed with clarity. Built for momentum.</span></div></div></footer>`;
function header(){return `<div class="nav-wrap"><div class="container nav"><a class="brand" href="index.html"><img src="assets/bizpilot-logo.png" alt="BizPilot logo"><span>BIZPILOT</span></a><nav class="nav-links" id="navLinks">${navItems.map(([n,u,k])=>`<a class="${page===k?'active':''}" href="${u}">${n}</a>`).join('')}<a href="portal.html">Client portal</a></nav><div class="nav-actions"><button class="icon-btn" id="themeToggle" aria-label="Toggle light and dark theme">☼</button><a class="btn small" href="contact.html">Let's talk ↗</a><button class="menu-btn" id="menuBtn" aria-label="Open navigation">☰</button></div></div></div>`}
function heroTitle(eyebrow,title,desc){return `<section class="page-hero"><div class="container"><div class="breadcrumbs"><a href="index.html">Home</a> / ${eyebrow}</div><span class="eyebrow">${eyebrow}</span><h1>${title}</h1><p>${desc}</p></div></section>`}
function cta(){return `<section class="section-sm"><div class="container"><div class="cta-band reveal"><div><span class="eyebrow">Your next move starts here</span><h2>Ready to build something <span class="gradient-text">remarkable?</span></h2><p>Tell us where you want to go. We'll help map the way.</p></div><a class="btn" href="contact.html">Start a project ↗</a></div></div></section>`}
function serviceCards(){return `<div class="grid-3">${services.map(s=>`<article class="card reveal"><div class="service-icon">${s[0]}</div><h3>${s[1]}</h3><p>${s[2]}</p><a class="card-link" href="contact.html">Discuss this service →</a></article>`).join('')}</div>`}
function projectCards(){
const links=[
'https://bizpilotwebdevelopment.github.io/BizPilot/northstar-studio/',
'https://bizpilotwebdevelopment.github.io/BizPilot/forma-living/',
'https://bizpilotwebdevelopment.github.io/BizPilot/apex-advisory/',
'https://bizpilotwebdevelopment.github.io/BizPilot/pulse-fitness/',
'https://bizpilotwebdevelopment.github.io/BizPilot/lume-cafe/',
'https://bizpilotwebdevelopment.github.io/BizPilot/orbit-fitness/'
];
return `<div class="grid-3" id="projectGrid">
${projects.map((p,i)=>`
<article class="card project-card reveal" data-category="${p[3]}">
<div class="project-thumb">
<span class="tag">DEMO PROJECT</span>
<iframe src="${links[i]}" title="${p[0]} website preview" loading="lazy"></iframe>
</div>
<div class="project-info">
<span class="tag">${p[1]}</span>
<h3>${p[0]}</h3>
<p>${p[2]}</p>
<a class="card-link" href="${links[i]}" target="_blank" rel="noopener noreferrer">View Website ↗</a>
</div>
</article>`).join('')}
</div>`;
}
function home(){return `<section class="hero"><div class="particles">${'<i></i>'.repeat(5)}</div><div class="container hero-grid"><div class="hero-copy"><span class="eyebrow">Your digital growth partner</span><h1>Make your next move <span class="gradient-text">count.</span></h1><p>We design and build purposeful digital experiences that make your business look sharper, work smarter and grow with confidence.</p><div class="hero-actions"><a class="btn" href="contact.html">Build with BizPilot ↗</a><a class="btn secondary" href="services.html">Explore what we do</a></div><div class="trust-line"><i class="pulse-dot"></i> Strategy-led. Design-focused. Built around your goals.</div></div><div class="hero-art"><div class="orbit"></div><img class="hero-logo" src="assets/bizpilot-logo.png" alt="BizPilot symbol"><div class="float-card one"><strong>Digital presence</strong><small>Designed to make an impact</small><div class="mini-bars"><i></i><i></i><i></i><i></i><i></i></div></div><div class="float-card two"><strong>✦ Built around you</strong><small>Clear thinking. Better outcomes.</small></div></div></div></section><section class="section-sm"><div class="container"><div class="stats reveal"><div class="stat"><strong>01</strong><span>One clear direction</span></div><div class="stat"><strong>02</strong><span>Thoughtful design</span></div><div class="stat"><strong>03</strong><span>Reliable development</span></div><div class="stat"><strong>∞</strong><span>Room to grow</span></div></div></div></section><section class="section"><div class="container"><div class="section-head reveal"><span class="eyebrow">What we do</span><h2>Digital foundations for <span class="gradient-text">ambitious businesses.</span></h2><p>From first impression to final interaction, we bring the pieces together to create a website that works as hard as you do.</p></div>${serviceCards()}</div></section><section class="section"><div class="container"><div class="section-head reveal"><span class="eyebrow">Selected concepts</span><h2>Good ideas deserve <span class="gradient-text">great execution.</span></h2><p>Explore a few illustrative directions. These are demonstration concepts, not client work or performance claims.</p></div>${projectCards().replace('id="projectGrid"','')}</div></section><section class="section"><div class="container grid-2"><div class="reveal"><span class="eyebrow">A better way to build</span><h2>Clear process. <span class="gradient-text">Confident progress.</span></h2><p>Good work starts with listening. We align on the goal, map the experience, build with care and refine before launch.</p><a class="btn secondary" href="about.html">Meet BizPilot →</a></div><div class="card reveal"><div class="milestone"><i>01</i><div><b>Discover</b><p>Understand your business, audience and priorities.</p></div></div><div class="milestone"><i>02</i><div><b>Design</b><p>Shape the structure, visual direction and user journey.</p></div></div><div class="milestone"><i>03</i><div><b>Develop</b><p>Build a responsive experience and test the details.</p></div></div><div class="milestone"><i>04</i><div><b>Launch</b><p>Prepare your website for its next chapter.</p></div></div></div></div></section>${cta()}`}
function servicesPage(){return `${heroTitle('Services','A sharper digital presence, <span class="gradient-text">built with purpose.</span>','Flexible website services for businesses ready to present themselves with clarity, credibility and confidence.')}<section class="section"><div class="container">${serviceCards()}<div class="card reveal" style="margin-top:20px"><span class="eyebrow">How we work</span><h2>Not a one-size-fits-all process.</h2><p>We shape the scope around your objectives, content, functionality and timeline. E-commerce, integrations and ongoing support are confirmed during project discovery.</p><a class="btn" href="contact.html">Tell us what you need</a></div></div></section>${cta()}`}
function portfolioPage(){return `${heroTitle('Portfolio','Ideas made <span class="gradient-text">visible.</span>','A showcase of illustrative website directions and interface concepts. Demonstration projects are clearly labelled and are not presented as completed client engagements.')}<section class="section-sm"><div class="container"><div class="filter-row">${[['all','All concepts'],['creative','Creative'],['commerce','E-commerce'],['business','Business'],['landing','Landing pages']].map((f,i)=>`<button class="filter ${i===0?'active':''}" data-filter="${f[0]}">${f[1]}</button>`).join('')}</div>${projectCards()}<div class="card reveal" style="margin-top:25px"><span class="eyebrow">Want to see your idea here?</span><h3>Let's create a project around your business.</h3><a class="card-link" href="contact.html">Start a conversation →</a></div></div></section>${cta()}`}
function aboutPage(){return `${heroTitle('About BizPilot','Business management made <span class="gradient-text">simple.</span>','BizPilot is built around a straightforward belief: your digital presence should make running and growing your business easier, not more complicated.')}<section class="section"><div class="container grid-2"><div class="card reveal"><span class="eyebrow">Our story</span><h2>Clarity over complexity.</h2><p>BizPilot brings strategy, design and practical development together in one focused experience. We aim to make the process approachable, collaborative and grounded in what your business actually needs.</p><p>This is the beginning of the BizPilot story. As the company grows, this page can be updated with the founder's name, background and verified milestones.</p></div><div class="card reveal"><span class="eyebrow">Our mission</span><h2>Help businesses move forward.</h2><p>Our mission is to make quality digital experiences more accessible through clear communication, considered design and dependable execution.</p><span class="eyebrow">Our vision</span><h3>A more confident digital future.</h3><p>We want every business we work with to have a digital foundation that reflects its value and supports its next stage of growth.</p></div></div></section><section class="section-sm"><div class="container"><div class="section-head center"><span class="eyebrow">Our philosophy</span><h2>Built on four principles.</h2></div><div class="grid-3">${[['01','Listen first','Understand the real need before choosing a solution.'],['02','Make it clear','Remove friction and make every interaction feel intentional.'],['03','Build with care','Prioritise responsiveness, accessibility and performance.']].map(x=>`<div class="card reveal"><span class="eyebrow">${x[0]}</span><h3>${x[1]}</h3><p>${x[2]}</p></div>`).join('')}</div></div></section>${cta()}`}

function pricingPage(){
const packages=[
['Starter','R 4,500','For businesses establishing their online presence.',[
'Up to 4 core pages',
'Professional responsive design',
'Contact and WhatsApp links',
'Basic on-page SEO',
'Social media links',
'Launch support'
]],
['Growth','R 9,500','For businesses ready to grow and attract more customers.',[
'Up to 8 core pages',
'Custom visual direction',
'Lead-generation sections',
'Contact enquiry form',
'SEO foundations',
'Analytics setup guidance',
'Two refinement rounds'
]],
['Professional','R 14,999','For businesses requiring a more advanced digital presence.',[
'Up to 10 core pages',
'Premium custom design',
'Advanced animations and interactions',
'Advanced enquiry functionality',
'SEO and analytics setup',
'Content structure planning',
'Three refinement rounds'
]],
['E-commerce','From R 16,000','For businesses ready to sell products online.',[
'Custom online storefront',
'Product catalogue setup',
'Shopping cart functionality',
'Payment integration',
'Order management setup',
'Mobile-responsive design',
'Launch support'
]]
];

const care=[
['Basic Care','R 199','Small updates and basic website checks.'],
['Growth Care','R 399','Regular content updates and ongoing website support.'],
['Premium Care','R 699','Priority support and more frequent website maintenance.']
];

return `${heroTitle('Pricing','Invest in your <span class="gradient-text">online growth.</span>','Transparent starting prices for businesses of different sizes. Every project is scoped around your goals.')}

<section class="section-sm">
<div class="container">
<div class="grid-3">
${packages.map((p,i)=>`
<article class="card price-card reveal ${i===1?'featured':''}">
${i===1?'<span class="popular">MOST POPULAR</span>':''}
<span class="eyebrow">${p[0]} package</span>
<h3>${p[2]}</h3>
<div class="price">${p[1]}<small> / starting from</small></div>
<ul>${p[3].map(x=>`<li>${x}</li>`).join('')}</ul>
<a class="btn ${i===1?'':'secondary'}" href="contact.html?package=${encodeURIComponent(p[0])}">Request a quote ↗</a>
</article>`).join('')}
</div>
<p style="font-size:.82rem;margin-top:20px">All prices are starting prices. Domain registration, hosting, paid services, copywriting and third-party fees may be quoted separately. E-commerce projects require a detailed scope and payment-provider assessment.</p>
</div>
</section>

<section class="section">
<div class="container">
<div class="section-heading">
<span class="eyebrow">Ongoing support</span>
<h2>Keep your website <span class="gradient-text">performing.</span></h2>
<p>Optional monthly website care for businesses that want ongoing assistance.</p>
</div>
<div class="grid-3">
${care.map((p,i)=>`
<article class="card price-card reveal">
<span class="eyebrow">${p[0]}</span>
<div class="price">${p[1]}<small> / month</small></div>
<p>${p[2]}</p>
<a class="btn secondary" href="contact.html?package=${encodeURIComponent(p[0])}">Enquire about care ↗</a>
</article>`).join('')}
</div>
</div>
</section>

<section class="section">
<div class="container grid-2">
<div>
<span class="eyebrow">Quick estimate</span>
<h2>Plan your <span class="gradient-text">project budget.</span></h2>
<p>Explore an indicative project price based on your requirements.</p>
</div>
<div class="card">
<div class="field">
<label for="estType">Website package</label>
<select id="estType">
<option value="4500">Starter business website</option>
<option value="9500">Growth website</option>
<option value="14999">Professional website</option>
<option value="16000">E-commerce website</option>
</select>
</div>
<div class="field" style="margin-top:16px">
<label for="estPages">Number of pages: <b id="pageCount">5</b></label>
<input id="estPages" type="range" min="1" max="15" value="5">
</div>
<div class="field" style="margin-top:16px">
<label for="estExtras">Additional functionality</label>
<select id="estExtras">
<option value="0">Standard functionality</option>
<option value="1800">Booking / advanced forms</option>
<option value="3500">Custom integrations</option>
<option value="6000">Advanced portal functionality</option>
</select>
</div>
<div style="margin-top:25px">
<small style="color:var(--muted)">Indicative estimate</small>
<div class="price" id="estimate">R 4,500 – R 6,500</div>
<p style="font-size:.78rem">This is a planning estimate only. Final pricing is confirmed after discussing your project.</p>
<a class="btn" href="contact.html">Request a tailored quote ↗</a>
</div>
</div>
</div>
</section>
${cta()}`;
}

function contactPage(){return `${heroTitle('Contact',"Let's make your next move <span class=\"gradient-text\">a smart one.</span>",'Share a little about your business and what you want to build. BizPilot can then follow up with the right next steps.')}<section class="section-sm"><div class="container"><div class="card form-card"><form id="enquiryForm" action="https://formspree.io/f/xzerndab" method="POST">
<input type="hidden" name="_subject" value="New BizPilot Website Enquiry">
<div class="form-grid">
<div class="field"><label for="name">Your name *</label><input id="name" name="name" required placeholder="Full name"></div>
<div class="field"><label for="email">Email address *</label><input id="email" name="email" type="email" required placeholder="you@company.com"></div>
<div class="field"><label for="company">Business name</label><input id="company" name="company" placeholder="Your business"></div>
<div class="field"><label for="service">What do you need? *</label><select id="service" name="service" required><option value="">Choose a service</option>${services.map(s=>`<option>${s[1]}</option>`).join('')}<option>Not sure yet</option></select></div>
<div class="field"><label for="budget">Estimated budget</label><select id="budget" name="budget"><option>Not sure yet</option><option>Under R 5,000</option><option>R 5,000 – R 10,000</option><option>R 10,000 – R 20,000</option><option>R 20,000+</option></select></div>
<div class="field"><label for="deadline">Ideal timeline</label><select id="deadline" name="deadline"><option>Flexible</option><option>Within 2–4 weeks</option><option>Within 1–2 months</option><option>Within 3 months</option><option>Specific date / event</option></select></div>
<div class="field full"><label for="details">Tell us about your project *</label><textarea id="details" name="details" required placeholder="What are you hoping to achieve? Include any features, references or questions..."></textarea></div>
<div class="field full"><label style="display:flex;gap:10px;align-items:flex-start"><input type="checkbox" name="consent" value="Agreed" required style="width:auto;margin-top:5px"> I agree that BizPilot may use these details to respond to my enquiry.</label></div>
<div class="field full"><button class="btn" type="submit">Send project enquiry ↗</button></div>
</div></form></div></div></section><section class="section-sm" id="faq"><div class="container grid-2"><div><span class="eyebrow">Helpful answers</span><h2>Frequently asked <span class="gradient-text">questions.</span></h2><p>Still unsure? Send us a message and we'll help you work out the right next step.</p></div><div>${[['How long does a website take?','Timing depends on the number of pages, content readiness and required functionality. A timeline is agreed during project planning.'],['Can you redesign my existing website?','Yes. A redesign can focus on visual direction, structure, mobile usability, content clarity or a broader rebuild.'],['Do you provide hosting and domains?','These can be discussed as part of your project. Domain and hosting costs are generally third-party charges.'],['Can I update my website myself?','We can plan an appropriate content management approach based on your needs and the chosen platform.'],['Do you offer ongoing support?','Website maintenance and support can be scoped separately to cover updates, checks and agreed improvements.']].map((f,i)=>`<div class="faq-item"><div class="faq-q"><span>${f[0]}</span><b>+</b></div><div class="faq-a">${f[1]}</div></div>`).join('')}</div></div></section>${cta()}`}


function portalPage(){
return `${heroTitle(
'CLIENT PORTAL',
'Your business. Your project. <span class="gradient-text">One workspace.</span>',
'Your private BizPilot client workspace.'
)}
<section class="section-sm">
<div class="container">
<div class="card portal-box" style="max-width:950px;margin:auto;padding:40px">

<img class="portal-mark" src="assets/bizpilot-logo.png" alt="BizPilot logo">

<span class="eyebrow">SECURE CLIENT ACCESS</span>
<h2 id="portalHeading">Welcome to <span class="gradient-text">BizPilot.</span></h2>
<p id="portalDescription">Sign in using the email address associated with your invitation.</p>

<form id="portalLoginForm">
<div class="field">
<label for="portalEmail">Email address</label>
<input type="email" id="portalEmail" required placeholder="you@company.com">
</div>
<div class="field" style="margin-top:15px">
<label for="portalPassword">Password</label>
<input type="password" id="portalPassword" required placeholder="Your password">
</div>
<button class="btn" type="submit" style="width:100%;margin-top:22px">Sign in ↗</button>
</form>

<form id="portalSetupForm" style="display:none">
<div class="field">
<label for="newPortalPassword">Create a password</label>
<input type="password" id="newPortalPassword" minlength="8" required placeholder="At least 8 characters">
</div>
<div class="field" style="margin-top:15px">
<label for="confirmPortalPassword">Confirm password</label>
<input type="password" id="confirmPortalPassword" minlength="8" required placeholder="Enter password again">
</div>
<button class="btn" type="submit" style="width:100%;margin-top:22px">Set password ↗</button>
</form>

<div id="portalDashboard" style="display:none;text-align:left;margin-top:35px">

<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:15px">
<div>
<span class="eyebrow">PRIVATE CLIENT WORKSPACE</span>
<h2>Welcome back.</h2>
<p>Account: <b id="portalAccountEmail"></b></p>
</div>
<button class="btn secondary" id="portalSignOut" type="button">Sign out ↗</button>
</div>

<div class="grid grid-3" style="margin-top:30px">

<div class="card">
<span class="eyebrow">YOUR PROJECTS</span>
<h2 id="projectCount">0</h2>
<p>Active projects</p>
</div>

<div class="card">
<span class="eyebrow">PROJECT UPDATES</span>
<h2 id="updateCount">0</h2>
<p>Latest updates</p>
</div>

<div class="card">
<span class="eyebrow">INVOICES</span>
<h2 id="invoiceCount">0</h2>
<p>Your invoices</p>
</div>

</div>

<div class="card" style="margin-top:25px;padding:25px">
<span class="eyebrow">PROJECT OVERVIEW</span>
<h3>Your projects</h3>
<div id="portalProjects">
<p>Your projects will appear here.</p>
</div>
</div>

<div class="card" style="margin-top:20px;padding:25px">
<span class="eyebrow">LATEST ACTIVITY</span>
<h3>Project updates</h3>
<div id="portalUpdates">
<p>Your project updates will appear here.</p>
</div>
</div>

<div class="card" style="margin-top:20px;padding:25px">
<span class="eyebrow">BILLING</span>
<h3>Invoices and payments</h3>
<div id="portalInvoices">
<p>Your invoices will appear here.</p>
</div>

<div class="card" style="margin-top:25px;padding:25px">
  <span class="eyebrow">PROJECT DOCUMENTS</span>
  <h3>Shared files</h3>
  <p>Download documents and files shared with you by BizPilot.</p>

  <div id="portalFiles">
    <p>Your shared files will appear here.</p>
  </div>
</div>

</div>

</div>

<div id="portalNotice" class="notice" role="status" aria-live="polite" style="margin-top:20px"></div>

<div id="portalLoginExtras" style="margin-top:20px">
<button type="button" class="card-link" id="portalForgotPassword">Forgot your password?</button>
<p style="font-size:.82rem;margin-top:15px">Client accounts are invitation-only. Contact BizPilot if you need access.</p>
</div>

</div>
</div>
</section>${cta()}`;
}



function adminPage(){
return `${heroTitle(
'BIZPILOT ADMIN',
'Your business. <span class="gradient-text">Your control.</span>',
'Manage client projects, progress, updates, invoices and communication from one workspace.'
)}
<section class="section-sm">
<div class="container">
<div class="card portal-box" style="max-width:1000px;margin:auto;padding:35px">

<span class="eyebrow">ADMINISTRATOR ACCESS</span>
<h2>BizPilot <span class="gradient-text">Dashboard.</span></h2>
<p>Sign in with your authorised administrator account.</p>

<form id="adminLoginForm">
<div class="field">
<label for="adminEmail">Email address</label>
<input type="email" id="adminEmail" required placeholder="Admin email">
</div>
<div class="field" style="margin-top:15px">
<label for="adminPassword">Password</label>
<input type="password" id="adminPassword" required placeholder="Your password">
</div>
<button class="btn" type="submit" style="width:100%;margin-top:20px">Admin sign in ↗</button>
</form>

<div id="adminDashboard" style="display:none;text-align:left;margin-top:30px">

<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:15px">
<div>
<span class="eyebrow">ADMIN WORKSPACE</span>
<h2>Welcome back.</h2>
<p id="adminAccountEmail"></p>
</div>
<button class="btn secondary" id="adminSignOut" type="button">Sign out</button>
</div>

<div class="card" style="margin-top:25px;padding:25px">
<span class="eyebrow">PROJECT MANAGEMENT</span>
<h3>Create a client project</h3>

<form id="adminProjectForm">
<div class="field">
<label for="adminClientId">Client User UID</label>
<input id="adminClientId" required placeholder="Paste the client's Supabase User UID">
</div>
<div class="field" style="margin-top:15px">
<label for="adminProjectName">Project name</label>
<input id="adminProjectName" required placeholder="Website design project">
</div>
<div class="field" style="margin-top:15px">
<label for="adminProjectDescription">Description</label>
<textarea id="adminProjectDescription" placeholder="Describe the project"></textarea>
</div>
<div class="field" style="margin-top:15px">
<label for="adminProjectStatus">Status</label>
<select id="adminProjectStatus">
<option>Pending</option>
<option>In Progress</option>
<option>Review</option>
<option>Completed</option>
</select>
</div>
<div class="field" style="margin-top:15px">
<label for="adminProjectProgress">Progress (%)</label>
<input type="number" id="adminProjectProgress" min="0" max="100" value="0" required>
</div>
<button class="btn" type="submit" style="margin-top:20px">Create project ↗</button>
</form>
</div>

<div class="card" style="margin-top:25px;padding:25px">
<span class="eyebrow">CLIENT COMMUNICATION</span>
<h3>Publish a project update</h3>
<p>Share progress, milestones and important messages with your client.</p>

<form id="adminUpdateForm">
<div class="field">
<label for="adminUpdateProject">Select project</label>
<select id="adminUpdateProject" required>
<option value="">Loading projects...</option>
</select>
</div>

<div class="field" style="margin-top:15px">
<label for="adminUpdateTitle">Update title</label>
<input id="adminUpdateTitle" required maxlength="120" placeholder="e.g. Homepage design completed">
</div>

<div class="field" style="margin-top:15px">
<label for="adminUpdateMessage">Message to client</label>
<textarea id="adminUpdateMessage" required maxlength="3000" rows="5" placeholder="Write your project update here..."></textarea>
</div>

<button class="btn" type="submit" style="margin-top:20px">Publish update ↗</button>
</form>
</div>

<div class="card" style="margin-top:25px;padding:25px">
<span class="eyebrow">FINANCE MANAGEMENT</span>
<h3>Create a client invoice</h3>
<p>Create and track invoices for your client projects.</p>

<form id="adminInvoiceForm">

<div class="field">
<label for="adminInvoiceProject">Select project</label>
<select id="adminInvoiceProject" required>
<option value="">Loading projects...</option>
</select>
</div>

<div class="field" style="margin-top:15px">
<label for="adminInvoiceNumber">Invoice number</label>
<input id="adminInvoiceNumber" required maxlength="50" placeholder="e.g. BP-2026-001">
</div>

<div class="field" style="margin-top:15px">
<label for="adminInvoiceAmount">Amount (ZAR)</label>
<input id="adminInvoiceAmount" type="number" min="0.01" step="0.01" required placeholder="4500.00">
</div>

<div class="field" style="margin-top:15px">
<label for="adminInvoiceDueDate">Due date</label>
<input id="adminInvoiceDueDate" type="date">
</div>

<div class="field" style="margin-top:15px">
<label for="adminInvoiceStatus">Invoice status</label>
<select id="adminInvoiceStatus">
<option value="Unpaid">Unpaid</option>
<option value="Paid">Paid</option>
<option value="Overdue">Overdue</option>
</select>
</div>

<button class="btn" type="submit" style="margin-top:20px">Create invoice ↗</button>
</form>
</div>

<div class="card" style="margin-top:25px;padding:25px">
<span class="eyebrow">FILE MANAGEMENT</span>
<h3>Share project files</h3>
<p>Upload documents, images and other project files for your clients.</p>

<form id="adminFileForm">
  <div class="field">
    <label for="adminFileProject">Select client project</label>
    <select id="adminFileProject" required>
      <option value="">Loading projects...</option>
    </select>
  </div>

  <div class="field" style="margin-top:15px">
    <label for="adminProjectFile">Choose file</label>
    <input
      type="file"
      id="adminProjectFile"
      required
      accept=".pdf,.png,.jpg,.jpeg,.doc,.docx,.xls,.xlsx,.zip"
    >
  </div>

  <button class="btn" type="submit" style="margin-top:20px">
    Upload and share file ↗
  </button>
</form>
</div>

<div class="card" style="margin-top:25px;padding:25px">
  <span class="eyebrow">CLIENT COMMUNICATION</span>
  <h3>Client Messages</h3>
  <p>Read messages from clients and reply to them.</p>
  <div id="adminMessages">
    <p>Loading client messages...</p>
  </div>
</div>
<div class="card" style="margin-top:25px;padding:25px">
<span class="eyebrow">CLIENT PROJECTS</span>
<h3>All projects</h3>
<div id="adminProjects">
<p>Projects will appear here.</p>
</div>
</div>
</div>

<div id="adminNotice" class="notice" role="status" aria-live="polite" style="margin-top:20px"></div>
</div>
</div>
</section>`;
}


function legalPage(which){let privacy=which==='privacy';return `${heroTitle(privacy?'Privacy policy':'Terms & conditions',privacy?'Respecting your <span class="gradient-text">information.</span>':'Clear expectations. <span class="gradient-text">Better collaboration.</span>',privacy?'This page outlines the intended privacy approach for the BizPilot website. It should be reviewed and finalised for your actual business and tools before launch.':'These draft terms provide a starting framework for BizPilot website enquiries and services. They are not legal advice and should be reviewed by a South African legal professional before publication.')}<section class="section-sm"><div class="container"><div class="card" style="max-width:900px;margin:auto"><p><b>Last updated: 25 November 2026</b></p>${privacy?`<h3>Information we may collect</h3><p>When you submit an enquiry, we may collect details such as your name, email address, business name, project requirements and information you choose to provide.</p><h3>How information is used</h3><p>Information should only be used for responding to enquiries, preparing proposals, delivering agreed services, providing support and meeting applicable legal obligations.</p><h3>Sharing and retention</h3><p>Personal information should not be sold. It may be processed by service providers needed to operate the website or deliver services, subject to appropriate safeguards. Retention periods should be limited to legitimate business and legal needs.</p><h3>Cookies and analytics</h3><p>Any analytics or cookies should be disclosed clearly, configured with privacy in mind and used in accordance with applicable consent requirements.</p><h3>Your choices</h3><p>Visitors should be able to request access to, correction of or deletion of personal information where applicable under South African data protection law.</p><h3>Contact</h3><p>For privacy questions, use the <a class="card-link" href="contact.html">BizPilot contact page</a>. Add the business's verified privacy contact details before launch.</p>`:`<h3>Enquiries and proposals</h3><p>Submitting an enquiry does not create a client relationship or guarantee acceptance of a project. Any proposal should define deliverables, fees, assumptions, timelines and revision limits.</p><h3>Project scope and payment</h3><p>Work should begin only after the scope, payment schedule and responsibilities have been agreed in writing. Third-party costs such as hosting, domains, plugins and payment fees should be identified separately.</p><h3>Client responsibilities</h3><p>Clients are responsible for supplying accurate content, timely feedback and materials they have permission to use. Delays in approvals or content may affect delivery dates.</p><h3>Intellectual property</h3><p>Ownership and licensing of designs, code, content and third-party assets should be set out in the signed project agreement. Third-party licences remain subject to their own terms.</p><h3>Revisions, cancellation and support</h3><p>Revision rounds, cancellation terms, post-launch support and maintenance arrangements should be stated in the applicable proposal or service agreement.</p><h3>Liability and governing law</h3><p>Any limitation of liability and governing-law provisions must be agreed in a binding contract and reviewed for compliance with applicable South African law.</p><h3>Contact</h3><p>Questions about these draft terms can be sent through the <a class="card-link" href="contact.html">contact page</a>.</p>`}<p style="margin-top:30px;padding-top:20px;border-top:1px solid var(--line);font-size:.82rem">Important: This is starter website copy, not a substitute for tailored legal advice. Confirm your business details, policies, actual data practices and legal obligations before publishing.</p></div></div></section>`}
const pages={home,services:servicesPage,portfolio:portfolioPage,about:aboutPage,pricing:pricingPage,contact:contactPage,portal:portalPage,admin:adminPage,privacy:()=>legalPage('privacy'),terms:()=>legalPage('terms')};document.getElementById('app').innerHTML=header()+(pages[page]||home)()+footer;
const menu=document.getElementById('menuBtn'),links=document.getElementById('navLinks');menu?.addEventListener('click',()=>links.classList.toggle('open'));
document.getElementById('themeToggle')?.addEventListener('click',()=>{let t=document.documentElement.dataset.theme==='light'?'dark':'light';document.documentElement.dataset.theme=t;try{localStorage.setItem('bizpilot-theme',t)}catch(e){}});
try{let t=localStorage.getItem('bizpilot-theme');if(t)document.documentElement.dataset.theme=t}catch(e){}
window.addEventListener('scroll',()=>document.querySelector('.nav-wrap')?.classList.toggle('scrolled',scrollY>20));
const observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');document.querySelectorAll('#projectGrid .project-card').forEach(c=>c.style.display=b.dataset.filter==='all'||c.dataset.category===b.dataset.filter?'':'none')}));
document.querySelectorAll('.faq-q').forEach(q=>q.addEventListener('click',()=>q.parentElement.classList.toggle('open')));
const range=document.getElementById('estPages');function estimate(){if(!range)return;let pages=+range.value;document.getElementById('pageCount').textContent=pages;let base=+document.getElementById('estType').value,extra=+document.getElementById('estExtras').value;let low=base+Math.max(0,pages-5)*350+extra,high=low+2000+pages*100;document.getElementById('estimate').textContent=`R ${low.toLocaleString('en-ZA')} – R ${high.toLocaleString('en-ZA')}`}range?.addEventListener('input',estimate);document.getElementById('estType')?.addEventListener('change',estimate);document.getElementById('estExtras')?.addEventListener('change',estimate);

// BizPilot client portal authentication

async function initPortalAuth() {
  if (page !== 'portal') return;

  const loginForm = document.getElementById('portalLoginForm');
  const setupForm = document.getElementById('portalSetupForm');
  const dashboard = document.getElementById('portalDashboard');
  const extras = document.getElementById('portalLoginExtras');
  const notice = document.getElementById('portalNotice');
  const heading = document.getElementById('portalHeading');
  const description = document.getElementById('portalDescription');

  if (!supabaseClient) {
    notice.textContent = 'The secure portal connection could not load. Please refresh the page.';
    notice.classList.add('show');
    return;
  }

  const escapeHTML = (value) => String(value ?? '').replace(
    /[&<>"']/g,
    char => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[char]
  );

  const showNotice = (message) => {
    notice.textContent = message;
    notice.classList.add('show');
  };

  const loadDashboardData = async (session) => {
    const projectsBox = document.getElementById('portalProjects');
    const updatesBox = document.getElementById('portalUpdates');
    const invoicesBox = document.getElementById('portalInvoices');
    const filesBox = document.getElementById('portalFiles');

    projectsBox.innerHTML = '<p>Loading projects...</p>';
    updatesBox.innerHTML = '<p>Loading updates...</p>';
    invoicesBox.innerHTML = '<p>Loading invoices...</p>';
    filesBox.innerHTML = '<p>Loading shared files...</p>';

    const { data: projects, error: projectError } =
      await supabaseClient
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false });

    if (projectError) {
      showNotice('Could not load projects: ' + projectError.message);
      return;
    }

    const projectList = projects || [];
    const projectIds = projectList.map(project => project.id);
    const { data: messages, error: messagesError } = await supabaseClient
  .from('project_messages')
  .select('*')
  .in('project_id', projectIds)
  .order('created_at', { ascending: true });

if (messagesError) {
  console.error('Messages loading error:', messagesError);
}

const messagesByProject = {};

(messages || []).forEach(message => {
  if (!messagesByProject[message.project_id]) {
    messagesByProject[message.project_id] = [];
  }

  messagesByProject[message.project_id].push(message);
});
    const { data: files, error: filesError } = await supabaseClient
  .from('project_files')
  .select('*')
  .in('project_id', projectIds)
  .order('created_at', { ascending: false });

if (filesError) {
  filesBox.innerHTML = '<p>Shared files could not be loaded.</p>';
  showNotice('Could not load shared files: ' + filesError.message);
} else {
  const fileList = files || [];

  filesBox.innerHTML = fileList.length
    ? fileList.map(file => `
        <div style="padding:15px 0;border-bottom:1px solid rgba(120,150,180,.2)">
          <h4>${escapeHTML(file.file_name)}</h4>
          <p>Shared: ${escapeHTML(new Date(file.created_at).toLocaleDateString('en-ZA'))}</p>
          <button
            class="btn secondary portalDownloadFile"
            type="button"
            data-file-path="${escapeHTML(file.storage_path)}"
            data-file-name="${escapeHTML(file.file_name)}"
          >
            Download file ↓
          </button>
        </div>
      `).join('')
    : '<p>No files have been shared with you yet.</p>';
}
    filesBox.onclick = async (event) => {
  const button = event.target.closest('.portalDownloadFile');

  if (!button) return;

  button.disabled = true;
  button.textContent = 'Preparing download...';

  const filePath = button.dataset.filePath;
  const fileName = button.dataset.fileName;

  const { data, error } = await supabaseClient
    .storage
    .from('project-files')
    .createSignedUrl(filePath, 60, {
      download: fileName
    });

  button.disabled = false;
  button.textContent = 'Download file ↓';

  if (error) {
    showNotice('Download failed: ' + error.message);
    return;
  }

  window.open(data.signedUrl, '_blank', 'noopener,noreferrer');
};

    const activeProjects = projectList.filter(
      project => !['completed', 'cancelled'].includes(
        String(project.status).toLowerCase()
      )
    );

    document.getElementById('projectCount').textContent =
      activeProjects.length;

    if (projectList.length === 0) {
      projectsBox.innerHTML =
        '<p>No projects have been assigned to your account yet.</p>';
      updatesBox.innerHTML =
        '<p>Your project updates will appear here.</p>';
      invoicesBox.innerHTML =
        '<p>Your invoices will appear here.</p>';

      document.getElementById('updateCount').textContent = '0';
      document.getElementById('invoiceCount').textContent = '0';
      return;
    }

    projectsBox.innerHTML = projectList.map(project => {
  const progress = Math.max(
    0,
    Math.min(100, Number(project.progress) || 0)
  );

  const projectMessages = messagesByProject[project.id] || [];

  return `
    <div class="card" style="margin-top:15px;padding:20px">
      <h4>${escapeHTML(project.project_name)}</h4>
      <p>${escapeHTML(project.description || 'Your project workspace.')}</p>
      <p><strong>Status:</strong> ${escapeHTML(project.status)}</p>
      <p><strong>Progress:</strong> ${progress}%</p>

      <div style="height:8px;background:rgba(120,150,180,.2);border-radius:20px;overflow:hidden">
        <div style="height:100%;width:${progress}%;background:linear-gradient(90deg,#287bff,#63d8ff);border-radius:20px"></div>
      </div>

      <div style="margin-top:25px;border-top:1px solid rgba(120,150,180,.2);padding-top:20px">
        <h4>Project messages</h4>

        <div style="max-height:300px;overflow-y:auto;margin:15px 0">
          ${
            projectMessages.length
              ? projectMessages.map(message => `
                <div style="padding:12px;margin-bottom:10px;border-radius:12px;background:rgba(120,150,180,.08)">
                  <strong>${message.sender_id === session.user.id ? 'You' : 'BizPilot'}</strong>
                  <p style="margin:8px 0;white-space:pre-wrap">${escapeHTML(message.message)}</p>
                  <small>${new Date(message.created_at).toLocaleString()}</small>
                </div>
              `).join('')
              : '<p>No messages yet. Send BizPilot a message below.</p>'
          }
        </div>

        <form class="clientMessageForm" data-project-id="${project.id}">
          <textarea name="message" rows="3" maxlength="5000" required placeholder="Write a message to BizPilot..." style="width:100%;margin-bottom:12px"></textarea>
          <button type="submit">Send message ↗</button>
        </form>
      </div>
    </div>
  `;
}).join('');
    projectsBox.onsubmit = async (event) => {
  const form = event.target.closest('.clientMessageForm');

  if (!form) return;

  event.preventDefault();

  const messageInput = form.querySelector('textarea[name="message"]');
  const message = messageInput.value.trim();

  if (!message) return;

  const sendButton = form.querySelector('button[type="submit"]');
  sendButton.disabled = true;
  sendButton.textContent = 'Sending...';

 const { data: sentMessage, error } = await supabaseClient
  .from('project_messages')
  .insert({
    project_id: form.dataset.projectId,
    sender_id: session.user.id,
    message: message
  })
  .select('id')
  .single();

  if (error) {
    showNotice('Message failed: ' + error.message);
    sendButton.disabled = false;
    sendButton.textContent = 'Send message ↗';
    return;
  }
      const { error: notificationError } =
  await supabaseClient.functions.invoke('super-responder', {
    body: {
      message_id: sentMessage.id
    }
  });

if (notificationError) {
  console.error('Email notification failed:', notificationError);
  console.error('Error context:', notificationError.context);

  try {
    const response = await notificationError.context.json();
    console.error('Server response:', response);
  } catch (error) {
    console.error('Could not read server response:', error);
  }
}

if (notificationError.context) {
  console.error(
    'Email error details:',
    await notificationError.context.clone().text()
  );
}
}

  showNotice('Message sent successfully!');
  await loadDashboardData(session);
};

    const projectNames = Object.fromEntries(
      projectList.map(project => [project.id, project.project_name])
    );

    const [{ data: updates, error: updateError },
           { data: invoices, error: invoiceError }] = await Promise.all([
      supabaseClient
        .from('project_updates')
        .select('*')
        .in('project_id', projectIds)
        .order('created_at', { ascending: false }),

      supabaseClient
        .from('invoices')
        .select('*')
        .in('project_id', projectIds)
        .order('created_at', { ascending: false })
    ]);

    if (updateError) {
      showNotice('Could not load updates: ' + updateError.message);
      updatesBox.innerHTML = '<p>Updates could not be loaded.</p>';
    } else {
      const updateList = updates || [];

      document.getElementById('updateCount').textContent =
        updateList.length;

      updatesBox.innerHTML = updateList.length
        ? updateList.map(update => `
            <div style="padding:15px 0;border-bottom:1px solid rgba(120,150,180,.2)">
              <h4>${escapeHTML(update.title)}</h4>
              <p>${escapeHTML(update.message)}</p>
              <small>${escapeHTML(projectNames[update.project_id] || 'Project')}</small>
            </div>
          `).join('')
        : '<p>No project updates yet.</p>';
    }

    if (invoiceError) {
      showNotice('Could not load invoices: ' + invoiceError.message);
      invoicesBox.innerHTML = '<p>Invoices could not be loaded.</p>';
    } else {
      const invoiceList = invoices || [];

      document.getElementById('invoiceCount').textContent =
        invoiceList.length;

      invoicesBox.innerHTML = invoiceList.length
        ? invoiceList.map(invoice => `
            <div style="padding:15px 0;border-bottom:1px solid rgba(120,150,180,.2)">
              <h4>${escapeHTML(invoice.invoice_number)}</h4>
              <p>Project: ${escapeHTML(projectNames[invoice.project_id] || 'Project')}</p>
              <p><strong>Amount:</strong> ${new Intl.NumberFormat('en-ZA', {
                style: 'currency',
                currency: 'ZAR'
              }).format(Number(invoice.amount) || 0)}</p>
              <p><strong>Status:</strong> ${escapeHTML(invoice.status)}</p>
              <p><strong>Due:</strong> ${escapeHTML(invoice.due_date || 'Not specified')}</p>
            </div>
          `).join('')
        : '<p>No invoices have been added yet.</p>';
    }
  };

  const showDashboard = async (session) => {
    if (!session) return;

    loginForm.style.display = 'none';
    setupForm.style.display = 'none';
    extras.style.display = 'none';
    dashboard.style.display = 'block';

    heading.textContent = 'Welcome to BizPilot.';
    description.textContent = 'Your account is signed in.';

    document.getElementById('portalAccountEmail').textContent =
      session.user.email || '';

    notice.classList.remove('show');

    await loadDashboardData(session);
  };

  const showPasswordSetup = () => {
    loginForm.style.display = 'none';
    setupForm.style.display = 'block';
    extras.style.display = 'none';

    heading.textContent = 'Set your password.';
    description.textContent =
      'Create a password to access your BizPilot client account.';
  };

  const urlParams = new URLSearchParams(
    window.location.hash.substring(1)
  );

  const authType = urlParams.get('type');

  const { data: sessionData, error: sessionError } =
    await supabaseClient.auth.getSession();

  if (sessionError) showNotice(sessionError.message);

  if (authType === 'invite' || authType === 'recovery') {
    showPasswordSetup();
  } else if (sessionData.session) {
    await showDashboard(sessionData.session);
  }

  // Client login
  loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const email = document.getElementById('portalEmail').value.trim();
    const password = document.getElementById('portalPassword').value;

    const { data, error } =
      await supabaseClient.auth.signInWithPassword({ email, password });

    if (error) {
      showNotice(error.message);
      return;
    }

    await showDashboard(data.session);
  });

  // Password setup and recovery
  setupForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const password = document.getElementById('newPortalPassword').value;
    const confirmation =
      document.getElementById('confirmPortalPassword').value;

    if (password !== confirmation) {
      showNotice('Your passwords do not match.');
      return;
    }

    const { error } = await supabaseClient.auth.updateUser({ password });

    if (error) {
      showNotice(error.message);
      return;
    }

    history.replaceState(
      {},
      document.title,
      window.location.pathname + window.location.search
    );

    const { data } = await supabaseClient.auth.getSession();

    await showDashboard(data.session);
    showNotice('Your password has been set successfully.');
  });

  // Password recovery email
  document.getElementById('portalForgotPassword')
    .addEventListener('click', async () => {
      const email =
        document.getElementById('portalEmail').value.trim();

      if (!email) {
        showNotice('Enter your email address first.');
        return;
      }

      const { error } =
        await supabaseClient.auth.resetPasswordForEmail(email, {
          redirectTo: window.location.origin + window.location.pathname
        });

      if (error) {
        showNotice(error.message);
      } else {
        showNotice('If the account exists, a password reset email will be sent.');
      }
    });

  // Sign out
  document.getElementById('portalSignOut')
    .addEventListener('click', async () => {
      const { error } = await supabaseClient.auth.signOut();

      if (error) {
        showNotice(error.message);
        return;
      }

      dashboard.style.display = 'none';
      loginForm.style.display = 'block';
      extras.style.display = 'block';

      heading.textContent = 'Welcome to BizPilot.';
      description.textContent =
        'Sign in using the email address associated with your invitation.';

      document.getElementById('portalPassword').value = '';

      showNotice('You have signed out successfully.');
    });
}



async function initAdminAuth() {
  let currentAdminId = null;
  if (page !== 'admin') return;

  const loginForm = document.getElementById('adminLoginForm');
  const dashboard = document.getElementById('adminDashboard');
  const notice = document.getElementById('adminNotice');
  const projectForm = document.getElementById('adminProjectForm');
  const projectsBox = document.getElementById('adminProjects');
  const updateForm = document.getElementById('adminUpdateForm');
  const updateProject = document.getElementById('adminUpdateProject');
  const invoiceForm = document.getElementById('adminInvoiceForm');
  const invoiceProject = document.getElementById('adminInvoiceProject');
  const fileForm = document.getElementById('adminFileForm');
  const fileProject = document.getElementById('adminFileProject');
  const fileInput = document.getElementById('adminProjectFile');
   
  if (!supabaseClient) {
    notice.textContent = 'Admin connection unavailable. Refresh the page.';
    notice.classList.add('show');
    return;
  }

  const showNotice = (message) => {
    notice.textContent = message;
    notice.classList.add('show');
  };

  const escapeHTML = (value) => String(value ?? '').replace(
    /[&<>"']/g,
    char => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[char]
  );

  const verifyAdmin = async (user) => {
    const { data, error } = await supabaseClient
      .from('admin_users')
      .select('user_id')
      .eq('user_id', user.id)
      .maybeSingle();

    if (error || !data) {
      await supabaseClient.auth.signOut();
      showNotice('Access denied. This account is not an authorised administrator.');
      return false;
    }

    return true;
  };

  const loadAdminMessages = async () => {
  const messagesBox = document.getElementById('adminMessages');

  messagesBox.innerHTML = '<p>Loading messages...</p>';

  const { data: messages, error } = await supabaseClient
    .from('project_messages')
    .select('*, projects(project_name)')
    .order('created_at', { ascending: false });

  if (error) {
    messagesBox.innerHTML = '<p>Could not load messages: ' +
      escapeHTML(error.message) + '</p>';
    return;
  }

  if (!messages || messages.length === 0) {
    messagesBox.innerHTML = '<p>No client messages yet.</p>';
    return;
  }

  messagesBox.innerHTML = messages.map(message => `
    <div class="card" style="margin-top:15px;padding:18px">
      <h4>${escapeHTML(message.projects?.project_name || 'Project')}</h4>
      <p>${escapeHTML(message.message)}</p>
      <small>${new Date(message.created_at).toLocaleString()}</small>
      <form class="adminReplyForm" data-project-id="${message.project_id}" style="margin-top:15px">
        <textarea name="message" rows="3" maxlength="5000" required placeholder="Write your reply..." style="width:100%;margin-bottom:10px"></textarea>
        <button type="submit">Reply ↗</button>
      </form>
    </div>
  `).join('');
};
  const messagesBox = document.getElementById('adminMessages');

messagesBox.onsubmit = async (event) => {
  const form = event.target.closest('.adminReplyForm');

  if (!form) return;

  event.preventDefault();

  const messageInput = form.querySelector('textarea[name="message"]');
  const message = messageInput.value.trim();

  if (!message) return;

  const replyButton = form.querySelector('button[type="submit"]');
  replyButton.disabled = true;
  replyButton.textContent = 'Sending...';

  const { data: sentMessage, error } = await supabaseClient
  .from('project_messages')
  .insert({
    project_id: form.dataset.projectId,
    sender_id: currentAdminId,
    message: message
  })
  .select('id')
  .single();

  if (error) {
    showNotice('Reply failed: ' + error.message);
    replyButton.disabled = false;
    replyButton.textContent = 'Reply ↗';
    return;
  }
  const { error: notificationError } =
  await supabaseClient.functions.invoke('super-responder', {
    body: {
      message_id: sentMessage.id
    }
  });

if (notificationError) {
  console.error('Email notification failed:', notificationError);

  try {
    const errorDetails =
      await notificationError.context.clone().text();

    console.error('Email error details:', errorDetails);
  } catch (detailsError) {
    console.error('Could not read email error:', detailsError);
  }
}

  showNotice('Reply sent successfully!');
  await loadAdminMessages();
};
  const loadAdminProjects = async () => {
    projectsBox.innerHTML = '<p>Loading projects...</p>';

    const { data, error } = await supabaseClient
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      projectsBox.innerHTML = '<p>Could not load projects.</p>';
      updateProject.innerHTML = '<option value="">Could not load projects</option>';
      showNotice(error.message);
      return;
    }

    if (!data || data.length === 0) {
      projectsBox.innerHTML = '<p>No projects have been created yet.</p>';
      updateProject.innerHTML = '<option value="">Create a project first</option>';
      return;
    }

    updateProject.innerHTML = `
      <option value="">Choose a client project</option>
      ${data.map(project => `
        <option value="${escapeHTML(project.id)}">
          ${escapeHTML(project.project_name)}
        </option>
      `).join('')}
    `;
    invoiceProject.innerHTML = `
  <option value="">Choose a client project</option>
  ${data.map(project => `
    <option value="${escapeHTML(project.id)}">
      ${escapeHTML(project.project_name)}
    </option>
  `).join('')}
`;
    fileProject.innerHTML = `
  <option value="">Choose a client project</option>
  ${data.map(project => `
    <option value="${escapeHTML(project.id)}">
      ${escapeHTML(project.project_name)}
    </option>
  `).join('')}
`;

    const statuses = [
      'Pending',
      'In Progress',
      'Review',
      'Completed',
      'Cancelled'
    ];

    projectsBox.innerHTML = data.map(project => {
      const progress = Math.max(
        0,
        Math.min(100, Number(project.progress) || 0)
      );

      return `
        <div class="card" style="margin-top:20px;padding:22px">

          <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px">
            <h3>${escapeHTML(project.project_name)}</h3>
            <span class="eyebrow">${progress}% COMPLETE</span>
          </div>

          <p><strong>Client UID:</strong></p>
          <p style="overflow-wrap:anywhere">${escapeHTML(project.client_id)}</p>

          <div style="height:8px;background:rgba(120,150,180,.2);border-radius:20px;overflow:hidden;margin:15px 0">
            <div style="height:100%;width:${progress}%;background:linear-gradient(90deg,#287bff,#63d8ff);border-radius:20px"></div>
          </div>

          <form class="adminEditProjectForm" data-project-id="${escapeHTML(project.id)}">

            <div class="field">
              <label>Project name</label>
              <input name="project_name" required value="${escapeHTML(project.project_name)}">
            </div>

            <div class="field" style="margin-top:12px">
              <label>Description</label>
              <textarea name="description">${escapeHTML(project.description || '')}</textarea>
            </div>

            <div class="field" style="margin-top:12px">
              <label>Project status</label>
              <select name="status">
                ${statuses.map(status => `
                  <option value="${status}" ${project.status === status ? 'selected' : ''}>
                    ${status}
                  </option>
                `).join('')}
              </select>
            </div>

            <div class="field" style="margin-top:12px">
              <label>Progress (%)</label>
              <input name="progress" type="number" min="0" max="100" required value="${progress}">
            </div>

            <button class="btn" type="submit" style="margin-top:18px">
              Save project changes ↗
            </button>

          </form>
        </div>
      `;
    }).join('');
  };

  const showDashboard = async (user) => {
    currentAdminId = user.id;
    const authorised = await verifyAdmin(user);
    if (!authorised) return;

    loginForm.style.display = 'none';
    dashboard.style.display = 'block';

    document.getElementById('adminAccountEmail').textContent =
      user.email || '';

    notice.classList.remove('show');

    await loadAdminProjects();
    await loadAdminMessages();
  };

  const { data: sessionData } =
    await supabaseClient.auth.getSession();

  if (sessionData.session) {
    await showDashboard(sessionData.session.user);
  }

  loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const email = document.getElementById('adminEmail').value.trim();
    const password = document.getElementById('adminPassword').value;

    const { data, error } =
      await supabaseClient.auth.signInWithPassword({ email, password });

    if (error) {
      showNotice(error.message);
      return;
    }

    await showDashboard(data.user);
  });
  fileForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const projectId = fileProject.value;
  const file = fileInput.files[0];

  if (!projectId || !file) {
    showNotice('Please select a project and a file.');
    return;
  }

  const allowedTypes = [
    'application/pdf',
    'image/png',
    'image/jpeg',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/zip',
    'application/x-zip-compressed'
  ];

  if (!allowedTypes.includes(file.type)) {
    showNotice('This file type is not supported.');
    return;
  }

  if (file.size > 10 * 1024 * 1024) {
    showNotice('Files must be smaller than 10 MB.');
    return;
  }

  const submitButton = fileForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  submitButton.textContent = 'Uploading...';

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const storagePath = `${projectId}/${Date.now()}-${safeName}`;

  const { error: uploadError } = await supabaseClient
    .storage
    .from('project-files')
    .upload(storagePath, file);

  if (uploadError) {
    showNotice('File upload failed: ' + uploadError.message);
    submitButton.disabled = false;
    submitButton.textContent = 'Upload and share file ↗';
    return;
  }

  const { error: recordError } = await supabaseClient
    .from('project_files')
    .insert({
      project_id: projectId,
      file_name: file.name,
      storage_path: storagePath
    });

  if (recordError) {
    await supabaseClient
      .storage
      .from('project-files')
      .remove([storagePath]);

    showNotice('Could not save file details: ' + recordError.message);
    submitButton.disabled = false;
    submitButton.textContent = 'Upload and share file ↗';
    return;
  }

  fileForm.reset();
  submitButton.disabled = false;
  submitButton.textContent = 'Upload and share file ↗';

  showNotice('File uploaded and shared successfully.');
});

  projectForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const clientId = document.getElementById('adminClientId').value.trim();
    const projectName = document.getElementById('adminProjectName').value.trim();
    const description = document.getElementById('adminProjectDescription').value.trim();
    const status = document.getElementById('adminProjectStatus').value;
    const progress = Number(document.getElementById('adminProjectProgress').value);

    if (!clientId || !projectName || !Number.isInteger(progress) || progress < 0 || progress > 100) {
      showNotice('Please check the client ID, project name and progress.');
      return;
    }

    const { error } = await supabaseClient
      .from('projects')
      .insert({
        client_id: clientId,
        project_name: projectName,
        description,
        status,
        progress
      });

    if (error) {
      showNotice('Could not create project: ' + error.message);
      return;
    }

    projectForm.reset();
    document.getElementById('adminProjectProgress').value = 0;

    showNotice('Project created successfully.');
    await loadAdminProjects();
  });

  updateForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const projectId = updateProject.value;
    const title = document.getElementById('adminUpdateTitle').value.trim();
    const message = document.getElementById('adminUpdateMessage').value.trim();

    if (!projectId || !title || !message) {
      showNotice('Please select a project and complete both update fields.');
      return;
    }

    const submitButton = updateForm.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    submitButton.textContent = 'Publishing...';

    const { error } = await supabaseClient
      .from('project_updates')
      .insert({
        project_id: projectId,
        title,
        message
      });

    submitButton.disabled = false;
    submitButton.textContent = 'Publish update ↗';

    if (error) {
      showNotice('Could not publish update: ' + error.message);
      return;
    }

    updateForm.reset();
    showNotice('Project update published successfully.');
  });
  
invoiceForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const projectId = invoiceProject.value;
  const invoiceNumber = document.getElementById('adminInvoiceNumber').value.trim();
  const amount = Number(document.getElementById('adminInvoiceAmount').value);
  const dueDate = document.getElementById('adminInvoiceDueDate').value;
  const status = document.getElementById('adminInvoiceStatus').value;

  if (!projectId || !invoiceNumber || !Number.isFinite(amount) || amount <= 0) {
    showNotice('Please select a project and enter a valid invoice number and amount.');
    return;
  }

  const submitButton = invoiceForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  submitButton.textContent = 'Creating invoice...';

  const { error } = await supabaseClient
    .from('invoices')
    .insert({
      project_id: projectId,
      invoice_number: invoiceNumber,
      amount: amount,
      due_date: dueDate || null,
      status: status
    });

  submitButton.disabled = false;
  submitButton.textContent = 'Create invoice ↗';

  if (error) {
    showNotice('Could not create invoice: ' + error.message);
    return;
  }

  invoiceForm.reset();
  showNotice('Invoice created successfully.');
});

  projectsBox.addEventListener('submit', async (event) => {
    const form = event.target.closest('.adminEditProjectForm');

    if (!form) return;

    event.preventDefault();

    const projectId = form.dataset.projectId;
    const projectName = form.elements.project_name.value.trim();
    const description = form.elements.description.value.trim();
    const status = form.elements.status.value;
    const progress = Number(form.elements.progress.value);

    if (!projectName || !Number.isInteger(progress) || progress < 0 || progress > 100) {
      showNotice('Please enter a valid project name and progress between 0 and 100.');
      return;
    }

    const saveButton = form.querySelector('button[type="submit"]');
    saveButton.disabled = true;
    saveButton.textContent = 'Saving...';

    const { error } = await supabaseClient
      .from('projects')
      .update({
        project_name: projectName,
        description,
        status,
        progress
      })
      .eq('id', projectId);

    if (error) {
      showNotice('Could not update project: ' + error.message);
      saveButton.disabled = false;
      saveButton.textContent = 'Save project changes ↗';
      return;
    }

    showNotice('Project updated successfully.');
    await loadAdminProjects();
  });

  document.getElementById('adminSignOut')
    .addEventListener('click', async () => {
      const { error } = await supabaseClient.auth.signOut();

      if (error) {
        showNotice(error.message);
        return;
      }

      dashboard.style.display = 'none';
      loginForm.style.display = 'block';

      document.getElementById('adminPassword').value = '';

      showNotice('You have signed out successfully.');
    });
}

initPortalAuth();
initAdminAuth();

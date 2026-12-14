/* VDS site data. Services and packages copied from the main VDS website (client data, 10 Dec 2026). */
var CONFIG = {
  whatsapp: "971568440341",
  email: "virtualdigitalsolution00@gmail.com",
  phone: "+971 56 844 0341",
  social: {
    Instagram: "https://www.instagram.com/virtual_digital_solution/",
    Facebook: "https://www.facebook.com/profile.php?id=61571140650057",
    TikTok: "https://www.tiktok.com/@vdsservice"
  }
};
var SM = ["Facebook & Instagram Management","Unlimited Ad Campaigns","Audience Engagement","SEO Keywords & Hashtags","Professional Captions","Monthly Performance Report"];
var SERVICES = [
 { id:"social", nav:"Social Media", name:"Social Media Management", short:"Posts, reels, designs and ad campaigns on Facebook and Instagram.",
   lead:"Consistent posting, scroll-stopping reels and well-run ad campaigns on Facebook and Instagram, so your pages grow and followers turn into customers.",
   chips:["Facebook","Instagram","Reels","Ad campaigns","Monthly reports"], unit:"per month", per:"month", alt:"Hand holding a phone with a social feed",
   groups:[{ plans:[
    {name:"Basic", tag:"Social Media Starter", price:1000, features:["12 Total Posts","8 Reels","4 Posters / Static Designs"].concat(SM)},
    {name:"Growth", tag:"Professional Growth", price:1800, feat:true, features:["18 Total Posts","10 Reels","6 Posters / Static Designs","2 Carousel Posts"].concat(SM)},
    {name:"Premium", tag:"Complete Social Media Management", price:2500, features:["26 Total Posts","12 Reels","10 Posters / Static Designs","4 Carousel Posts","26 Stories"].concat(SM)}]}],
   notes:["All packages include Facebook & Instagram management.","Advertising budget is not included in the package price and is paid separately by the client.","Unlimited ad campaigns means unlimited campaign setup and management, not unlimited ad spend."]},
 { id:"ads", nav:"Google Ads", name:"Google Ads Management", short:"Search campaigns set up, watched daily and tuned for leads.",
   lead:"We set up your Google Ads account, research keywords, write the ads and manage every campaign day to day, so your budget goes to clicks that convert.",
   chips:["Search campaigns","Keyword research","Conversion tracking","Daily monitoring"], unit:"per month", per:"month", alt:"Performance analytics on a laptop screen",
   groups:[{ plans:[
    {name:"Monthly management", tag:"Google Ads Growth Package", price:1200, desc:"Everything needed to run search campaigns that bring in enquiries, managed every day.", features:["Google Ads Account Setup","Search Campaign Management","Keyword Research","Competitor Analysis","Ad Copywriting","Audience & Location Targeting","Conversion Tracking Setup","Unlimited Campaign Management","Daily Campaign Monitoring","Bid & Budget Optimization","Negative Keywords Management","Monthly Performance Report","Ongoing Campaign Optimization"]}]}],
   notes:["Google Ads advertising budget is separate.","Monthly management fee: AED 1,200.","The client pays advertising costs directly to Google."]},
 { id:"web", nav:"Websites", name:"Website Development", short:"Business websites, WordPress sites and Shopify stores.",
   lead:"Professional, responsive and modern websites designed to grow your business. Choose a business website, a WordPress site or a Shopify store.",
   chips:["Business websites","WordPress","Shopify","SEO setup","Speed"], unit:"one-time", per:"one-time", alt:"Laptop with code on a desk",
   groups:[
    { id:"custom", title:"Business websites", label:"Business Website", intro:"Professional, responsive and modern websites designed to grow your business.",
      plans:[
       {name:"Basic", tag:"Business Starter Website", price:1499, features:["Up to 3 Website Pages","Custom Website Design","Mobile & Tablet Responsive","WordPress Development","Contact Form Integration","WhatsApp Integration","Social Media Integration","Basic On-Page SEO","SSL Security","Speed Optimization"]},
       {name:"Professional", tag:"Professional Business Website", price:1999, feat:true, features:["Up to 5 Website Pages","Premium Custom Design","Mobile & Tablet Responsive","WordPress Development","Free Domain & Hosting (1 Year)","Free Logo Design","Contact & Inquiry Forms","WhatsApp Integration","Google Maps Integration","Basic SEO Optimization","Speed Optimization","SSL Security"]},
       {name:"Premium", tag:"Advanced Business Website", price:2999, features:["Up to 10 Website Pages","Premium Custom Website Design","WordPress Development","Free Domain & Hosting (1 Year)","Free Professional Logo Design","Advanced SEO Setup","WhatsApp & Contact Integration","Booking / Inquiry System","Google Maps Integration","Speed & Performance Optimization","SSL Security","Google Analytics Integration","Social Media Integration","Website Training & Handover"]}],
      notes:["All websites are mobile-friendly.","Domain and hosting renewal charges apply after the first year where included.","E-commerce functionality and additional custom features are quoted separately.","Delivery time depends on project requirements and client content.","Prices are one-time website development charges, not monthly fees."]},
    { id:"wordpress", title:"WordPress", label:"WordPress", intro:"Fast WordPress sites at a lighter price, easy for you to update yourself.",
      plans:[
       {name:"Basic", tag:"WordPress Starter", price:999, features:["Up to 3 Pages","Premium Responsive Design","Mobile Friendly","Contact Form","WhatsApp Integration","Social Media Integration","Basic SEO Setup","SSL Security"]},
       {name:"Professional", tag:"Professional WordPress", price:1499, feat:true, features:["Up to 5 Pages","Custom Website Design","Free Domain & Hosting (1 Year)","Free Logo Design","WhatsApp Integration","Contact & Inquiry Forms","Google Maps Integration","Basic SEO Optimization","Speed Optimization"]},
       {name:"Premium", tag:"Advanced WordPress", price:1999, features:["Up to 10 Pages","Premium Custom Design","Free Domain & Hosting (1 Year)","Free Logo Design","Advanced SEO Setup","Booking / Inquiry System","WhatsApp Integration","Google Analytics","Speed Optimization","SSL Security","Website Training"]}],
      notes:["Domain and hosting renewal charges apply after the first year where included.","Additional pages and custom features are quoted separately.","All prices are one-time development charges."]},
    { id:"shopify", title:"Shopify stores", label:"Shopify", intro:"Online stores on Shopify, set up with products, payments and shipping, ready to sell.",
      plans:[
       {name:"Basic", tag:"Shopify Starter Store", price:1199, features:["Shopify Store Setup","Premium Theme Setup","Up to 10 Products Upload","Homepage Design","Product & Collection Setup","Payment Gateway Integration","Mobile Responsive Design","WhatsApp Integration","Basic SEO Setup"]},
       {name:"Professional", tag:"Professional Shopify Store", price:1799, feat:true, features:["Complete Shopify Store Setup","Premium Store Design","Up to 30 Products Upload","Custom Homepage Design","Collections & Categories","Payment & Shipping Setup","Essential Apps Integration","WhatsApp Integration","SEO Optimization","Mobile Responsive Design","Social Media Integration"]},
       {name:"Premium", tag:"Advanced Shopify Store", price:2499, features:["Complete E-commerce Store","Premium Custom Design","Up to 60 Products Upload","Advanced Homepage Design","Product & Collection Optimization","Payment Gateway Integration","Shipping Configuration","Essential Apps Integration","SEO Setup","Conversion-Focused Design","WhatsApp Integration","Google Analytics Setup","Store Training & Handover"]}],
      notes:["Shopify subscription and paid apps are separate.","Domain and hosting charges are separate unless specifically included.","Premium paid themes are not included.","Payment gateway approval and transaction fees are subject to the provider.","Additional pages, products and custom features may cost extra.","All prices are one-time development charges."]}]},
 { id:"seo", nav:"SEO", name:"SEO Services", short:"Rank higher on Google and get found by people already searching.",
   lead:"Improve your Google rankings, grow organic traffic and build long-term visibility with professional, monthly SEO management.",
   chips:["Site audit","Keyword research","Technical SEO","Local SEO","Blog articles"], unit:"per month", per:"month", alt:"Laptop showing website analytics",
   groups:[{ plans:[
    {name:"Basic", tag:"SEO Starter Package", price:799, features:["Complete Basic Website SEO Audit","Keyword Research (10 Keywords)","On-Page SEO Optimization","Meta Titles & Descriptions","Image Alt Text Optimization","URL Optimization","Google Search Console Setup","Google Analytics Setup","Internal Linking","Monthly SEO Performance Report"]},
    {name:"Professional", tag:"Professional SEO Package", price:1299, feat:true, features:["Complete Website SEO Audit","Keyword Research (25 Keywords)","Advanced On-Page SEO","Technical SEO Optimization","Competitor Analysis","Image & Content Optimization","Internal Linking Optimization","4 SEO Blog Articles","Google Search Console Monitoring","Website Speed Recommendations","Monthly Ranking & Traffic Report"]},
    {name:"Premium", tag:"Advanced SEO Growth Package", price:1999, features:["Complete Technical SEO Audit","Keyword Research (50 Keywords)","Advanced On-Page SEO","Technical SEO Improvements","Competitor Research","8 SEO Blog Articles","Advanced Content Optimization","Internal Linking Strategy","Local SEO Optimization","Google Business Profile Optimization","Backlink Strategy & Monitoring","Monthly SEO Ranking & Traffic Report"]}]}],
   notes:["All packages include monthly SEO management.","Paid backlinks and sponsored placements are charged separately and only placed after client approval.","Results depend on competition, website quality and search engine algorithms. No guaranteed Google ranking positions.","Monthly performance reports are included."]},
 { id:"design", nav:"Design", name:"Graphic Design & Brand Identity", short:"Logos, brand kits and social designs people remember.",
   lead:"Professional graphic design that builds a strong, consistent and recognisable brand identity, delivered every month in the files you need.",
   chips:["Logo","Brand kit","Social designs","Business cards","Guidelines"], unit:"per month", per:"month", alt:"Branded packaging on a table",
   groups:[{ plans:[
    {name:"Basic", tag:"Basic Design Package", price:599, features:["10 Social Media Designs","1 Logo Design","Basic Brand Kit","Brand Color Palette","Typography Selection","2 Revision Rounds","High-Quality PNG & JPG Files"]},
    {name:"Professional", tag:"Professional Design Package", price:999, feat:true, features:["20 Social Media Designs","2 Logo Concepts","Complete Brand Kit","Brand Color Palette","Typography & Font Selection","Social Media Templates","Business Card Design","3 Revision Rounds","High-Quality PNG, JPG & PDF Files"]},
    {name:"Premium", tag:"Premium Brand Identity Package", price:1499, features:["30 Social Media Designs","3 Logo Concepts","Premium Complete Brand Kit","Brand Guidelines","Brand Color Palette","Typography System","Social Media Templates","Business Card Design","Letterhead Design","Company Profile Cover Design","Unlimited Design Revisions*","Source Files & High-Quality Exports"]}]}],
   notes:["All packages include brand kit development and are billed monthly.","All designs are customised to your brand identity.","Additional designs can be quoted separately.","Printing charges are not included.","*Unlimited revisions apply within the agreed design scope."]},
 { id:"video", nav:"Video", name:"Video Editing", short:"Reels, shorts and promo videos cut to hold attention.",
   lead:"Professional editing that makes your content more engaging and social-media ready. Send us the footage, we handle the cut, colour, sound and captions.",
   chips:["Reels","Shorts","Captions","Colour grading","Motion graphics"], unit:"per month", per:"month", alt:"Film crew around a camera on set",
   groups:[{ plans:[
    {name:"Basic", tag:"Basic Video Editing", price:600, features:["6 Videos Editing","Professional Cutting & Trimming","Basic Transitions","Background Music","Basic Color Correction","Social Media Ready Format","HD Export Quality"]},
    {name:"Professional", tag:"Professional Video Editing", price:1100, feat:true, features:["12 Videos Editing","Advanced Transitions & Effects","Professional Color Grading","Text & Animated Captions","Background Music & Sound Effects","Smooth Video Transitions","Social Media Optimization","HD Export Quality"]},
    {name:"Premium", tag:"Premium Video Editing", price:1800, features:["20 Videos Editing","Advanced Professional Editing","Premium Color Grading","Animated Captions & Typography","Motion Graphics & Effects","Professional Sound Design","Background Music","Advanced Transitions","Reels & Shorts Optimization","High-Quality HD Export"]}]}],
   notes:["All packages are monthly.","The client provides the raw video footage.","Video shooting and on-location production are not included.","Additional editing requirements are quoted separately."]},
 { id:"ai", nav:"AI Agents", name:"AI Voice Agents & Chatbots", short:"Agents that answer, book and qualify leads around the clock.",
   lead:"AI voice agents and chatbots that handle customer calls and chats, book appointments and qualify leads, around the clock.",
   chips:["Voice agent","Chatbot","CRM integration","Appointment booking","24/7"], unit:"per project", per:"project", alt:"Headset next to a laptop",
   groups:[{ plans:[
    {name:"Voice", tag:"AI Voice Agent Development", price:10000, desc:"An AI voice assistant that talks to your customers in natural conversations.", features:["Custom AI Voice Agent Development","Human-Like AI Voice Conversations","Inbound Call Handling","Outbound Calling Automation","AI Customer Support","Appointment Booking","Lead Qualification","Customer Information Collection","CRM Integration","24/7 Automated Call Handling","Custom Voice & Language Configuration","Testing & Deployment"]},
    {name:"Chat", tag:"AI Chatbot Development", price:10000, desc:"A chatbot that automates customer conversations on your website and WhatsApp.", features:["Custom AI Chatbot Development","AI-Powered Customer Support","Website Chatbot Integration","WhatsApp Chatbot Integration","Automated Customer Responses","Lead Generation & Qualification","Appointment Booking Automation","Product & Service Information","Knowledge Base Integration","Multiple Language Support","CRM Integration","Testing & Deployment","24/7 Automated Customer Assistance"]}]}],
   notes:["Both services are one-time development projects.","Custom features and integrations depend on project requirements.","Third-party API, software and usage charges are separate.","Ongoing maintenance and additional development are quoted separately.","Final scope and delivery timeline are confirmed before development starts."]}
];

/* Photos used per service (files in /img). */
var LOOK = {
  social: { card:"social-feed", inset:"social-reel", hero:"social-feed", gallery:["social-reel","phone-shot","feed"], make:["Reels","Carousels","Static posts","Captions","Content calendar"] },
  ads:    { card:"ads-google", inset:"ads-analytics", hero:"ads-google", gallery:["ads-analytics","laptops","social"], make:["Search campaigns","Keywords","Ad copy","Tracking","Monthly reports"] },
  web:    { card:"web-code", inset:"checkout", hero:"web-mac", gallery:["checkout","code2","web-code"], make:["Business sites","WordPress","Shopify","SEO setup","Speed"] },
  seo:    { card:"seo", inset:"laptops", hero:"seo", gallery:["laptops","ads-google","code"], make:["Site audit","Keywords","Technical SEO","Local SEO","Blog articles"] },
  design: { card:"design-pack", inset:"design-sketch", hero:"design-sketch", gallery:["design-tablet","bags","design"], make:["Logo","Brand kit","Social designs","Business cards","Guidelines"] },
  video:  { card:"edit-timeline", inset:"edit-night", hero:"edit-night", gallery:["edit-timeline","edit-monitor","edit-timeline2"], make:["Cutting","Colour grading","Sound","Captions","Motion graphics"] },
  ai:     { card:"ai-headset", inset:"robot", hero:"ai-headset", gallery:["robot","code","laptops"], make:["Voice agents","Chatbots","WhatsApp","Bookings","CRM"] }
};

/* Team. photo: a name in /img (".jpg" added) or a full file name. Hashir's photo is a placeholder graphic until a real one arrives. */
var TEAM = [
  { name:"Arsal Hussain", role:"Founder & CEO", photo:"arsal-hussain", note:"Digital marketing expert" },
  { name:"Ayesha Irfan", role:"Senior Manager", photo:"ayesha", note:"Google Ads and SEO expert" },
  { name:"Usman Ashiq", role:"Senior Website Developer", photo:"usman-ashiq", note:"" },
  { name:"Anas", role:"Senior Website Developer", photo:"anas", note:"" },
  { name:"Hashir", role:"Expert Video Editor", photo:"hashir.svg", note:"", placeholder:true }
];

var REVIEWS = [
  { text:"Your social media strategies, creative content and professional approach have helped our travel business improve its online presence and reach more potential customers. Highly recommended.", who:"Travel business, social media client" },
  { text:"Amazing experience. A very professional team with excellent social media marketing and SEO services. They understood exactly what I needed, communication was smooth, and they genuinely care about results.", who:"Social media and SEO client" },
  { text:"Your service was professional, on time and very helpful. I am fully satisfied and will definitely recommend you to others. Keep up the good work.", who:"Verified client" },
  { text:"Your efforts have been great so far. Really appreciate your prompt action and commitment to the work.", who:"Ongoing client" }
];

var STEPS = [
  ["Pick a package or send the form","Compare packages on any service page, or fill in the project form and tell us what you need.","phone-shot"],
  ["We talk on WhatsApp","We reply on WhatsApp to understand your business, your goals and your budget.","team2"],
  ["We plan and start","We confirm the scope and timeline with you, then get to work right away.","mk5"],
  ["Report and improve","Monthly services come with performance reports, so you always know what your money is doing.","ads-analytics"]
];

var FAQ = [
  ["How do I get started?","Choose a package on any service page, or fill in the project form. Both open WhatsApp with your details filled in, and we take it from there."],
  ["Is the ad budget included in the social media and Google Ads packages?","No. The package covers setup and management. The money spent on ads is paid separately to Meta or Google, and you decide how much."],
  ["Are website prices monthly?","No. Website prices are one-time development charges. Where a package includes a domain and hosting, renewal charges apply after the first year."],
  ["Do you shoot the videos?","Our video packages are editing only. You send the raw footage and we handle the cut, colour, sound and captions."],
  ["What do you need from me?","Your business details, your logo if you have one, and any photos or videos you already have. We confirm exactly what is needed when we agree the scope."]
];

var BUDGETS = ["Under AED 1,000","AED 1,000 to 2,500","AED 2,500 to 5,000","AED 5,000 to 10,000","Over AED 10,000"];
var CONTACTS = ["WhatsApp","Phone call","Email"];

(function(){
var B=document.body,P=[["index.html","Home"],["about.html","About"],["services.html","Services"],["portfolio.html","Portfolio"],["contact.html","Contact"]];
var cur=location.pathname.split("/").pop()||"index.html";

// ---- Shared nav + footer ----
B.insertAdjacentHTML("afterbegin",'<div class="bar" id="bar"></div><header class="nav" id="nv"><a class="logo" href="index.html">ADEEL<span>GRAPHIX</span></a><ul class="links" id="lk">'+P.map(function(p){return '<li><a href="'+p[0]+'"'+(p[0]===cur?' class="on"':'')+'>'+p[1]+'</a></li>'}).join("")+'</ul><a class="cta" href="contact.html">Hire me</a><button class="burger" id="bg" aria-label="Menu">☰</button></header>');
B.insertAdjacentHTML("beforeend",'<footer><div class="fg"><div><a href="index.html" class="logo">ADEEL<span>GRAPHIX</span></a><p style="margin-top:1rem;max-width:300px;font-size:.92rem;color:var(--mut)">Bold visuals for artists and brands. Available for freelance.</p></div><div><h4>Pages</h4><ul>'+P.map(function(p){return '<li><a href="'+p[0]+'">'+p[1]+'</a></li>'}).join("")+'</ul></div><div><h4>Contact</h4><ul><li>Based in Pakistan</li><li><a href="mailto:adeelnaveed041@gmail.com">adeelnaveed041@gmail.com</a></li><li>+92 317 6014377</li></ul></div><div><h4>Social</h4><ul><li><a href="https://www.instagram.com/adeelgraphix1/" target="_blank" rel="noopener">Instagram</a></li><li><a href="https://www.linkedin.com/in/adeel-naveed-35aa27393/" target="_blank" rel="noopener">LinkedIn</a></li><li><a href="https://wa.me/923176014377" target="_blank" rel="noopener">WhatsApp</a></li></ul></div></div><div class="copy"><p>© '+new Date().getFullYear()+' Adeel Graphix. All rights reserved.</p><p>Crafted with precision.</p></div></footer>');
var lk=document.getElementById("lk");
document.getElementById("bg").onclick=function(){lk.classList.toggle("on")};

// ---- Page transition ----
document.addEventListener("click",function(e){var a=e.target.closest("a");
 if(!a||a.target||!a.href||a.href.indexOf(location.origin)!==0||a.href.indexOf("#")>-1||e.metaKey||e.ctrlKey)return;
 e.preventDefault();B.classList.add("out");setTimeout(function(){location.href=a.href},300)});
addEventListener("pageshow",function(){B.classList.remove("out")});

// ---- Split headline into animated words ----
document.querySelectorAll("[data-split]").forEach(function(el){var i=0,o="";
 el.childNodes.forEach(function(n){var c=n.nodeType===1?n.className:"";
  n.textContent.trim().split(/\s+/).forEach(function(w){if(w)o+='<span class="w"><span class="'+c+'" style="--i:'+(i++)+'">'+w+'</span></span> '})});
 el.innerHTML=o});

// ---- Preloader / ready ----
var pre=document.getElementById("pre");
if(pre)setTimeout(function(){pre.classList.add("done");B.classList.add("ready")},1300);else B.classList.add("ready");

// ---- Scroll: progress bar, sticky nav ----
var bar=document.getElementById("bar"),nv=document.getElementById("nv");
function sc(){var y=scrollY,h=document.documentElement.scrollHeight-innerHeight;bar.style.width=(h>0?y/h*100:0)+"%";nv.classList.toggle("s",y>40)}
addEventListener("scroll",sc,{passive:true});sc();

// ---- Reveal on scroll (staggered) ----
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;
 var t=e.target;t.classList.add("in");
 if(t.dataset.to){var to=+t.dataset.to,t0=null;(function st(n){t0=t0||n;var p=Math.min((n-t0)/1500,1);t.textContent=Math.round(to*(1-Math.pow(1-p,3)))+(t.dataset.s||"");if(p<1)requestAnimationFrame(st)})(performance.now())}
 io.unobserve(t)})},{threshold:.15});
function watch(){document.querySelectorAll(".rv,[data-to]").forEach(function(el){
 if(el.classList.contains("rv"))el.style.setProperty("--s",Array.prototype.indexOf.call(el.parentNode.children,el)%4);io.observe(el)})}

// ---- Hero: typing, marquee, mouse parallax ----
var tp=document.getElementById("typed");
if(tp){var ws=["Graphic designer","Video editor","Album cover artist","AI visual creator"],wi=0,ci=0,del=false;
 (function ty(){var w=ws[wi];ci+=del?-1:1;tp.textContent=w.slice(0,ci);var d=del?35:75;
  if(!del&&ci===w.length){del=true;d=1400}else if(del&&ci===0){del=false;wi=(wi+1)%ws.length;d=300}setTimeout(ty,d)})()}
var mq=document.querySelector(".mq div");if(mq)mq.innerHTML+=mq.innerHTML;
var hero=document.querySelector(".hero");
if(hero)hero.addEventListener("mousemove",function(e){var x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
 hero.querySelectorAll(".cc").forEach(function(c,i){var d=(i+1)*14;c.style.setProperty("--px",x*d+"px");c.style.setProperty("--py",y*d+"px")})});


// ---- Portfolio page ----
var pg=document.getElementById("pgrid");
if(pg){
 var W=[

                     // Social Media Post

     ["album","img/freelance/a3.jpg","Social Media Post","Freelance Work","2024"],


                        // Hip Hop Posters & Album covers
     ["poster","img/16.jpg","Hip Hop Posters & Album covers","Poster Design","2025"],



     ["album","img/freelance/a15.jpg","Social Media Post","Freelance Work","2024"],


                             // Music marketing

     ["music","img/agencypost/31.jpg","Music Marketing","Agency","2024"],
   

                                  // Hip Hop Posters & Album covers
     ["poster","img/artist/h132.jpg","Hip Hop Posters & Album covers","Poster Design","2025"],


     ["album","img/freelance/a35.jpg","Social Media Post","Freelance Work","2024"],

                             // Music marketing
     
    ["music","img/agencypost/1.jpg","Music Marketing","Agency","2024"],
       

     ["album","img/freelance/1post.jpg","Social Media Post","Freelance Work","2024"],

                             // Hip Hop Posters & Album covers
     ["poster","img/artist/h103.jpg","Hip Hop Posters & Album covers","Poster Design","2025"],


     ["album","img/freelance/a16.jpg","Social Media Post","Freelance Work","2024"],

                           // Music marketing
     ["music","img/agencypost/21.jpg","Music Marketing","Agency","2024"],


     ["album","img/freelance/a25.jpg","Social Media Post","Freelance Work","2024"],


                                  // Hip Hop Posters & Album covers
     ["poster","img/artist/h104.jpg","Hip Hop Posters & Album covers","Poster Design","2025"],


     ["album","img/freelance/ads2.jpg","Social Media Post","Freelance Work","2024"],

                           // Music marketing
     
     ["music","img/agencypost/40.jpg","Music Marketing","Agency","2024"],


     ["album","img/freelance/a6.png","Social Media Post","Freelance Work","2024"],

                                       // Hip Hop Posters & Album covers
     ["poster","img/artist/h101.jpg","Hip Hop Posters & Album covers","Poster Design","2025"],
          

     ["album","img/freelance/a12.jpg","Social Media Post","Freelance Work","2024"],

                                 // Music marketing

     ["music","img/agencypost/39.jpg","Music Marketing","Agency","2024"],


     ["album","img/freelance/a28.jpg","Social Media Post","Freelance Work","2024"],

                                       // Hip Hop Posters & Album covers
     ["poster","img/artist/h105.jpg","Hip Hop Posters & Album covers","Poster Design","2025"],


     ["album","img/freelance/a24.jpg","Social Media Post","Freelance Work","2024"],

                                // Music marketing

     ["music","img/agencypost/47.jpg","Music Marketing","Agency","2024"],


     ["album","img/freelance/a54.jpg","Social Media Post","Freelance Work","2024"],

                                       // Hip Hop Posters & Album covers
     ["poster","img/artist/h106.jpg","Hip Hop Posters & Album covers","Poster Design","2025"],



     ["album","img/freelance/a55.jpg","Social Media Post","Freelance Work","2024"],

                                // Music marketing

     ["music","img/agencypost/58.jpg","Music Marketing","Agency","2024"],


     ["album","img/freelance/a61.jpg","Social Media Post","Freelance Work","2024"],

                                      // Hip Hop Posters & Album covers
     ["poster","img/artist/h129.jpg","Hip Hop Posters & Album covers","Poster Design","2025"],

     
     ["album","img/freelance/a59.jpg","Social Media Post","Freelance Work","2024"],

                                 // Music marketing                 

     ["music","img/agencypost/62.jpg","Music Marketing","Agency","2024"],


     ["album","img/freelance/a52.jpg","Social Media Post","Freelance Work","2024"],

                                  // Hip Hop Posters & Album covers
     ["poster","img/artist/h127.jpg","Hip Hop Posters & Album covers","Poster Design","2025"],




     ["album","img/freelance/a58.jpg","Social Media Post","Freelance Work","2024"],

                                 // Music marketing

     ["music","img/agencypost/86.jpg","Music Marketing","Agency","2024"],


     ["album","img/freelance/a47.jpg","Social Media Post","Freelance Work","2024"],

                                       // Hip Hop Posters & Album covers
     ["poster","img/artist/h126.jpg","Hip Hop Posters & Album covers","Poster Design","2025"],



     ["album","img/freelance/a42.jpg","Social Media Post","Freelance Work","2024"],

                                   // Music marketing

     ["music","img/agencypost/3.jpg","Music Marketing","Agency","2024"],


     ["album","img/freelance/a39.jpg","Social Media Post","Freelance Work","2024"],

                                       // Hip Hop Posters & Album covers
     ["poster","img/artist/h136.jpg","Hip Hop Posters & Album covers","Poster Design","2025"],



     ["album","img/freelance/a37.jpg","Social Media Post","Freelance Work","2024"],

                                 // Music marketing
                            
     ["music","img/agencypost/19.jpg","Music Marketing","Agency","2024"],


     ["album","img/freelance/a49.jpg","Social Media Post","Freelance Work","2024"],

                                       // Hip Hop Posters & Album covers
     ["poster","img/artist/h135.jpg","Hip Hop Posters & Album covers","Poster Design","2025"],


     ["album","img/freelance/a30.jpg","Social Media Post","Freelance Work","2024"],

                                 // Music marketing

     ["music","img/agencypost/7.jpg","Music Marketing","Agency","2024"],


     ["album","img/freelance/a26.jpg","Social Media Post","Freelance Work","2024"],

                                       // Hip Hop Posters & Album covers
     ["poster","img/artist/h130.jpg","Hip Hop Posters & Album covers","Poster Design","2025"],

 


     ["album","img/freelance/a21.jpg","Social Media Post","Freelance Work","2024"],

                                 // Music marketing

     ["music","img/agencypost/45.jpg","Music Marketing","Agency","2024"],


     ["album","img/freelance/a7.png","Social Media Post","Freelance Work","2024"],

     // ["album","img/freelance/a18.jpg","Social Media Post","Freelance Work","2024"],
                                      // Hip Hop Posters & Album covers
     ["poster","img/artist/h133.jpg","Hip Hop Posters & Album covers","Poster Design","2025"],
   

     ["album","img/freelance/a20.jpg","Social Media Post","Freelance Work","2024"],

                                 // Music marketing

     ["music","img/agencypost/65.jpg","Music Marketing","Agency","2024"],


     ["album","img/freelance/a32.2.jpg","Social Media Post","Freelance Work","2024"],


                                  // Hip Hop Posters & Album covers
     ["poster","img/artist/h134.jpg","Hip Hop Posters & Album covers","Poster Design","2025"],

     ["album","img/freelance/a45.jpg","Social Media Post","Freelance Work","2024"],

                                 // Music marketing

     ["music","img/agencypost/74.jpg","Music Marketing","Agency","2024"],


     ["album","img/freelance/a51.jpg","Social Media Post","Freelance Work","2024"],

     ["album","img/freelance/a36.jpg","Social Media Post","Freelance Work","2024"],

                                 // Music marketing

     ["music","img/agencypost/56.jpg","Music Marketing","Agency","2024"],


     ["album","img/freelance/a50.jpg","Social Media Post","Freelance Work","2024"],

     ["album","img/freelance/a33.jpg","Social Media Post","Freelance Work","2024"],

                                 // Music marketing

     ["music","img/agencypost/60.jpg","Music Marketing","Agency","2024"],


     // ["album","img/freelance/a46.jpg","Social Media Post","Freelance Work","2024"],

     ["album","img/freelance/a21.jpg","Social Media Post","Freelance Work","2024"],

     ["album","img/freelance/9post.jpg","Social Media Post","Freelance Work","2024"],

                                   // Music marketing

     ["music","img/agencypost/44.jpg","Music Marketing","Agency","2024"],


     ["album","img/freelance/a19.jpg","Social Media Post","Freelance Work","2024"],








     // ["album","img/4.jpeg","Social Media Post","Freelance Work","2024"],

     // ["album","img/6.jpeg","Social Media Post","Freelance Work","2024"],


                        // Hip Hop Posters & Album covers

     ["poster","img/artist/h109.jpg","Hip Hop Posters & Album covers","Poster Design","2025"],





                                       // Hip Hop Posters & Album covers
     ["poster","img/artist/h13.jpg","Hip Hop Posters & Album covers","Poster Design","2025"],

                                       // Hip Hop Posters & Album covers
     ["poster","img/artist/h14.jpg","Hip Hop Posters & Album covers","Poster Design","2025"],

                                       // Hip Hop Posters & Album covers
     ["poster","img/artist/h15.jpg","Hip Hop Posters & Album covers","Poster Design","2025"],

                                       // Hip Hop Posters & Album covers
     ["poster","img/artist/h16.jpg","Hip Hop Posters & Album covers","Poster Design","2025"],

                                       // Hip Hop Posters & Album covers
     ["poster","img/artist/h2.jpg","Hip Hop Posters & Album covers","Poster Design","2025"],

                                       // Hip Hop Posters & Album covers
     ["poster","img/artist/h17.jpg","Hip Hop Posters & Album covers","Poster Design","2025"],

                                       // Hip Hop Posters & Album covers
     ["poster","img/artist/h18.jpg","Hip Hop Posters & Album covers","Poster Design","2025"],

                                       // Hip Hop Posters & Album covers
     ["poster","img/artist/h19.jpg","Hip Hop Posters & Album covers","Poster Design","2025"],

                                       // Hip Hop Posters & Album covers
     ["poster","img/artist/h20.jpg","Hip Hop Posters & Album covers","Poster Design","2025"],

                                       // Hip Hop Posters & Album covers
     ["poster","img/artist/h21.jpg","Hip Hop Posters & Album covers","Poster Design","2025"],

                                       // Hip Hop Posters & Album covers
     ["poster","img/artist/h22.jpg","Hip Hop Posters & Album covers","Poster Design","2025"],

                                       // Hip Hop Posters & Album covers
     ["poster","img/artist/h23.jpg","Hip Hop Posters & Album covers","Poster Design","2025"],

                                       // Hip Hop Posters & Album covers
     ["poster","img/artist/h24.jpg","Hip Hop Posters & Album covers","Poster Design","2025"],

                                       // Hip Hop Posters & Album covers
     ["poster","img/artist/h25.jpg","Hip Hop Posters & Album covers","Poster Design","2025"],


                                       // Hip Hop Posters & Album covers
     ["poster","img/artist/h26.jpg","Hip Hop Posters & Album covers","Poster Design","2025"],


                                       // Hip Hop Posters & Album covers
     ["poster","img/artist/h59.jpg","Hip Hop Posters & Album covers","Poster Design","2025"],


                                       // Hip Hop Posters & Album covers
     ["poster","img/artist/h75.jpg","Hip Hop Posters & Album covers","Poster Design","2025"],

                                    // Hip Hop Posters & Album covers
     ["poster","img/artist/h73.jpg","Hip Hop Posters & Album covers","Poster Design","2025"],

                                    // Hip Hop Posters & Album covers
     ["poster","img/artist/h74.jpg","Hip Hop Posters & Album covers","Poster Design","2025"],

                                    // Hip Hop Posters & Album covers
     ["poster","img/artist/h78.jpg","Hip Hop Posters & Album covers","Poster Design","2025"],


                        // AI visuals

     // ["ai","img/46.jpg","AI Content","AI Visual","2025"],

     // ["ai","img/4.jpg","AI Content","AI Visual","2025"],


                              // Music marketing


     ["music","img/agencypost/35.jpg","Music Marketing","Agency","2024"],

     ["music","img/agencypost/8.jpg","Music Marketing","Agency","2024"],

     ["music","img/agencypost/16.jpg","Music Marketing","Agency","2024"],

     ["music","img/agencypost/10.jpg","Music Marketing","Agency","2024"],

     ["music","img/agencypost/15.jpg","Music Marketing","Agency","2024"],

     ["music","img/agencypost/36.jpg","Music Marketing","Agency","2024"],

     ["music","img/agencypost/46.jpg","Music Marketing","Agency","2024"],

     ["music","img/agencypost/59.jpg","Music Marketing","Agency","2024"],

     ["music","img/agencypost/66.jpg","Music Marketing","Agency","2024"],

     ["music","img/agencypost/93.jpg","Music Marketing","Agency","2024"],

     ["music","img/agencypost/91.jpg","Music Marketing","Agency","2024"],

     ["music","img/agencypost/77.jpg","Music Marketing","Agency","2024"],

     ["music","img/agencypost/49.jpg","Music Marketing","Agency","2024"],

     ["music","img/agencypost/26.jpg","Music Marketing","Agency","2024"],

     ["music","img/agencypost/14.jpg","Music Marketing","Agency","2024"],

     ["music","img/agencypost/9.jpg","Music Marketing","Agency","2024"],

     ["music","img/agencypost/46.jpg","Music Marketing","Agency","2024"],

     ["music","img/agencypost/63.jpg","Music Marketing","Agency","2024"],

     ["music","img/agencypost/70.jpg","Music Marketing","Agency","2024"],

     ["music","img/agencypost/12.jpg","Music Marketing","Agency","2024"],

     ["music","img/agencypost/23.jpg","Music Marketing","Agency","2024"],

     ["music","img/agencypost/13.jpg","Music Marketing","Agency","2024"],

     ["music","img/agencypost/34.jpg","Music Marketing","Agency","2024"],

     ["music","img/agencypost/92.jpg","Music Marketing","Agency","2024"],

     ["music","img/agencypost/32.jpg","Music Marketing","Agency","2024"],

     ["music","img/agencypost/75.jpg","Music Marketing","Agency","2024"],

     ["music","img/agencypost/47.jpg","Music Marketing","Agency","2024"],

     ["music","img/agencypost/88.jpg","Music Marketing","Agency","2024"],

     ["music","img/agencypost/28.jpg","Music Marketing","Agency","2024"],

     ["music","img/agencypost/25.jpg","Music Marketing","Agency","2024"],

     ["music","img/agencypost/34.jpg","Music Marketing","Agency","2024"],

     ["music","img/agencypost/84.jpg","Music Marketing","Agency","2024"],

     ["music","img/agencypost/5.jpg","Music Marketing","Agency","2024"],

     ["music","img/agencypost/64.jpg","Music Marketing","Agency","2024"],





     
     







                               // Carousel posts

     ["carousel","img/carousel/slide.jpg","Carousel Post 1","Music Carousel","2025"],

     ["carousel","img/carousel/slide2.jpg","Carousel Post 2","Music Carousel","2025"],

     ["carousel","img/carousel/slide3.jpg","Carousel Post 3","Music Carousel","2025"],

     ["carousel","img/carousel/slide4.jpg","Carousel Post 4","Music Carousel","2025"],


     ["carousel","img/carousel/1st page.jpg","Carousel Post 1","Music Carousel","2025"],

     ["carousel","img/carousel/2nd page.jpg","Carousel Post 2","Music Carousel","2025"],

     ["carousel","img/carousel/3rd page.jpg","Carousel Post 3","Music Carousel","2025"],


     ["carousel","img/carousel/1.jpg","Carousel Post 1","Music Carousel","2025"],

     ["carousel","img/carousel/2.jpg","Carousel Post 2","Music Carousel","2025"],

     ["carousel","img/carousel/3.jpg","Carousel Post 3","Music Carousel","2025"],

     ["carousel","img/carousel/4.jpg","Carousel Post 4","Music Carousel","2025"],

     ["carousel","img/carousel/5.jpg","Carousel Post 5","Music Carousel","2025"],

     ["carousel","img/carousel/6.jpg","Carousel Post 6","Music Carousel","2025"],

     ["carousel","img/carousel/7.jpg","Carousel Post 7","Music Carousel","2025"],




    ];

                                // VIDEO EDITING

 var V=[
 ["motion.mp4","Music Video Edit","Hip-Hop Video"],

 ["q trap 3.mp4","Artist Music Video","Video Editing"],

 ["video4.mp4","Hip-Hop Visual","Music Video"],

 ["video5.mp4","Artist Promo","Video Editing"],

 ["adss.mp4","AI Music Video","AI Visuals"],

 ["video10.mp4","Cinematic AI Edit","AI Video"],

 ["video11.mp4","AI Artist Visual","AI Content"],

 ["video12.mp4","Cinematic AI Video","AI Visuals"]];


 pg.innerHTML=W.map(function(w){return '<a class="card rv" data-c="'+w[0]+'" href="detail.html?image='+encodeURIComponent(w[1])+'&title='+encodeURIComponent(w[2])+'&category='+encodeURIComponent(w[3])+'&year='+w[4]+'"><img src="'+w[1]+'" alt="'+w[2]+'" loading="lazy"><div class="info"><h3>'+w[2]+'</h3><p>'+w[3]+', '+w[4]+'</p></div></a>'}).join("");
 document.getElementById("vgrid").innerHTML=V.map(function(v){return '<div class="card rv" data-video="'+v[0]+'" tabindex="0"><div class="ph"></div><div class="play">▶</div><div class="info"><h3>'+v[1]+'</h3><p>'+v[2]+'</p></div></div>'}).join("");
 var fb=document.querySelectorAll(".fb");
 fb.forEach(function(b){b.onclick=function(){fb.forEach(function(x){x.classList.remove("on")});b.classList.add("on");
  pg.querySelectorAll(".card").forEach(function(c){c.style.display=(b.dataset.f==="all"||c.dataset.c===b.dataset.f)?"":"none"})}});
 var lb=document.getElementById("lb"),lv=document.getElementById("lv");
 function cl(){lb.classList.remove("on");lv.pause();lv.removeAttribute("src");B.style.overflow=""}
 document.querySelectorAll("#vgrid .card").forEach(function(c){function op(){lv.src=c.dataset.video;lb.classList.add("on");lv.play().catch(function(){});B.style.overflow="hidden"}
  c.onclick=op;c.onkeydown=function(e){if(e.key==="Enter")op()}});
 document.getElementById("x").onclick=cl;lb.onclick=function(e){if(e.target===lb)cl()};
 addEventListener("keydown",function(e){if(e.key==="Escape")cl()});
}
watch();
})();

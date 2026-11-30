:root{--ink:#16143a;--mute:#6b6a8c;--line:#e4e2f5;--a:#5b3df5;--b:#12c2b0;--c:#ff8a3d;--bad:#e5384f;--card:rgba(255,255,255,.88)}
*{box-sizing:border-box;margin:0}
body{font-family:'DM Sans',system-ui,sans-serif;color:var(--ink);background:#eef0ff;min-height:100vh;overflow-x:hidden}
.bg{position:fixed;inset:0;z-index:-1;background:linear-gradient(135deg,#efeaff,#e3f8f5 55%,#fff1e5)}
.bg i{position:absolute;border-radius:50%;filter:blur(70px);opacity:.55;animation:drift 18s ease-in-out infinite alternate}
.bg i:nth-child(1){width:420px;height:420px;background:var(--a);top:-120px;left:-100px}
.bg i:nth-child(2){width:380px;height:380px;background:var(--b);bottom:-100px;right:-80px;animation-delay:-6s}
.bg i:nth-child(3){width:300px;height:300px;background:var(--c);top:40%;left:55%;animation-delay:-11s;opacity:.35}
@keyframes drift{to{transform:translate(70px,50px) scale(1.15)}}
.hero{max-width:1100px;margin:0 auto;padding:56px 24px 28px;animation:rise .9s cubic-bezier(.2,.8,.2,1) both}
.hero h1{font-family:Sora,sans-serif;font-weight:800;font-size:clamp(2rem,5vw,3.4rem);line-height:1.1;letter-spacing:-.02em;background:linear-gradient(90deg,var(--a),var(--b) 60%,var(--c));-webkit-background-clip:text;background-clip:text;color:transparent}
.hero p{margin-top:14px;color:var(--mute);font-size:1.05rem;max-width:52ch}
.route{width:min(420px,80%);height:50px;margin-bottom:10px}
.route path{fill:none;stroke:var(--a);stroke-width:3;stroke-dasharray:3 9;stroke-linecap:round;opacity:.5}
.route circle{fill:var(--c)}
@keyframes rise{from{opacity:0;transform:translateY(26px)}}
main{max-width:1100px;margin:0 auto;padding:0 24px 70px;display:grid;gap:26px}
.card{background:var(--card);backdrop-filter:blur(14px);border:1px solid #fff;border-radius:22px;padding:30px;box-shadow:0 20px 50px -20px rgba(60,40,160,.3)}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:20px}
.f span{display:block;font-size:.84rem;font-weight:700;margin-bottom:7px}
input,select{width:100%;padding:13px 14px;font:inherit;color:var(--ink);background:#fff;border:1.5px solid var(--line);border-radius:12px;outline:0;transition:border-color .2s,box-shadow .2s,transform .2s}
select{appearance:none;cursor:pointer;background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none' stroke='%235b3df5' stroke-width='2'%3E%3Cpath d='M1 1l5 5 5-5'/%3E%3C/svg%3E") no-repeat right 14px center}
input:focus,select:focus{border-color:var(--a);box-shadow:0 0 0 4px rgba(91,61,245,.16);transform:translateY(-1px)}
.bad{border-color:var(--bad)!important;animation:shake .35s}
@keyframes shake{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
.msg{min-height:22px;margin:16px 0 4px;color:var(--bad);font-weight:500;font-size:.92rem}
.btn{position:relative;overflow:hidden;width:100%;height:56px;border:0;border-radius:14px;cursor:pointer;font:700 1.05rem Sora,sans-serif;color:#fff;background:linear-gradient(110deg,var(--a),#8a4dff,var(--b),var(--a));background-size:300% 100%;animation:flow 6s linear infinite;box-shadow:0 12px 28px -10px rgba(91,61,245,.7);transition:transform .2s,box-shadow .2s}
@keyframes flow{to{background-position:300% 0}}
.btn:hover{transform:translateY(-3px);box-shadow:0 18px 34px -10px rgba(91,61,245,.8)}
.btn:active{transform:scale(.97)}
.btn:focus-visible{outline:3px solid var(--c);outline-offset:3px}
.btn::after{content:"";position:absolute;top:0;left:-60%;width:40%;height:100%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.5),transparent);transform:skewX(-20deg);transition:left .7s}
.btn:hover::after{left:130%}
.ripple{position:absolute;border-radius:50%;background:rgba(255,255,255,.55);transform:scale(0);animation:rp .6s ease-out forwards;pointer-events:none}
@keyframes rp{to{transform:scale(4);opacity:0}}
.spin,.ok{display:none;margin:auto}
.spin{width:24px;height:24px;border:3px solid rgba(255,255,255,.4);border-top-color:#fff;border-radius:50%;animation:sp .7s linear infinite}
@keyframes sp{to{transform:rotate(360deg)}}
.ok{width:28px;height:28px;fill:none;stroke:#fff;stroke-width:3;stroke-linecap:round;stroke-dasharray:30;animation:draw .5s ease forwards}
@keyframes draw{from{stroke-dashoffset:30}to{stroke-dashoffset:0}}
.btn.loading .t,.btn.done .t{display:none}.btn.loading .spin,.btn.done .ok{display:block}
.btn:disabled{cursor:not-allowed}
.bar{display:flex;flex-wrap:wrap;gap:14px;justify-content:space-between;align-items:center;margin-bottom:18px}
h2{font-family:Sora,sans-serif;font-size:1.25rem;display:flex;align-items:center;gap:10px}
h2 b{background:linear-gradient(135deg,var(--a),var(--b));color:#fff;border-radius:99px;padding:2px 13px;font-size:.9rem}
.bar input{max-width:280px}
.wrap{overflow-x:auto;border-radius:14px;border:1px solid var(--line);background:#fff;max-height:480px}
table{width:100%;border-collapse:collapse;font-size:.92rem;white-space:nowrap}
th{position:sticky;top:0;background:linear-gradient(90deg,#5b3df5,#3d6cf5);color:#fff;text-align:left;padding:13px 14px;font-weight:700}
td{padding:12px 14px;border-top:1px solid var(--line)}
tbody tr{transition:background .2s}tbody tr:hover{background:#f4f1ff}
tbody tr.new{animation:flash 2s}
@keyframes flash{from{background:#cdf7f1;transform:translateX(-12px);opacity:0}}
.tag{padding:3px 11px;border-radius:99px;font-weight:700;font-size:.8rem}
.tag.North{background:#e5defe;color:#4a2fd0}.tag.South{background:#ffe6d2;color:#b84c00}
.tag.Veg{background:#d6f5e0;color:#12803a}.tag.Non-Veg{background:#ffdde2;color:#c2223a}
.empty{text-align:center;color:var(--mute);padding:26px;display:none}
.toast{position:fixed;left:50%;bottom:30px;transform:translate(-50%,120px);background:var(--ink);color:#fff;padding:14px 24px;border-radius:14px;font-weight:500;transition:transform .45s cubic-bezier(.2,1.4,.4,1);z-index:9}
.toast.show{transform:translate(-50%,0)}.toast.err{background:var(--bad)}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
@media(max-width:600px){.card{padding:20px}.hero{padding-top:36px}}

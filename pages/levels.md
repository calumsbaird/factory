# Maturity levels

> A project is at the highest level whose test it passes.

<ol class="lvl">
<li><span class="lx">×1</span><span class="ld"></span><div>
<h3>L0. Owner does everything</h3>
<p>The human writes, tests and ships; agents answer questions.</p>
<p><b>Test:</b> the owner authored most changes in the last 2 weeks.</p>
<p><b>Example:</b> you write a website's code yourself and paste snippets from a chatbot.</p>
<p><b>To move up:</b> add a smoke test and a one-command build, so agent changes feel safe.</p>
</div></li>
<li><span class="lx">×10</span><span class="ld"></span><div>
<h3>L1. Assisted</h3>
<p>Agents write the changes; the owner reviews, merges and deploys each one.</p>
<p><b>Test:</b> agents author most changes, but the owner touches every merge or deploy.</p>
<p><b>Example:</b> an agent opens a pull request for dark mode; you read the diff, merge it and deploy.</p>
<p><b>To move up:</b> a fresh reviewer agent per change and a coordinator that merges.</p>
</div></li>
<li><span class="lx">×100</span><span class="ld"></span><div>
<h3>L2. Coordinated</h3>
<p>One coordinator briefs workers, gets fresh reviews and merges. The owner gives intent only.</p>
<p><b>Test:</b> no PRs reviewed by the owner in a week; every ask logged with an id.</p>
<p><b>Example:</b> you type "add dark mode" in a chat; a worker builds it, a fresh reviewer checks it, and you get a link once it's live.</p>
<p><b>To move up:</b> script the ship train; ask for permissions once, batched.</p>
</div></li>
<li><span class="lx">×1,000</span><span class="ld"></span><div>
<h3>L3. Measured flow</h3>
<p>No owner steps; the goal measures publish themselves daily.</p>
<p><b>Test:</b> measures update daily without hand edits; no owner manual steps in 7 days.</p>
<p><b>Example:</b> each morning a short report shows asks waiting, time from ask to live, and today's bottleneck. Nobody compiles it.</p>
<p><b>To move up:</b> link every failure and report to the task that caused it.</p>
</div></li>
<li><span class="lx">×10,000</span><span class="ld"></span><div>
<h3>L4. Self-healing</h3>
<p>Failing tests and repeat reports reopen work; five whys change the process.</p>
<p><b>Test:</b> the last 3 regressions were reopened and fixed before the owner noticed.</p>
<p><b>Example:</b> a deploy breaks a page; the smoke test reopens the task, it is fixed, and a five whys note adds a check so it can't recur.</p>
</div></li>
</ol>

<p class="lvl-note">Each level is roughly ten times the output of the one before for the same owner attention, so the steps are even on a log scale. <strong>TODO:</strong> the examples and the ×10 scale are placeholders, to be rewritten.</p>

<script>{const l=document.querySelector('.lvl');const d=l?l.querySelectorAll('.ld'):[];if(d.length){const f=()=>{const r=l.getBoundingClientRect(),a=d[0].getBoundingClientRect(),z=d[d.length-1].getBoundingClientRect(),t=a.top+a.height/2-r.top,b=z.top+z.height/2-r.top;l.style.setProperty('--top',t+'px');l.style.setProperty('--bot',r.height-b+'px');const y=innerHeight*.6-r.top-t,h=b-t;l.style.setProperty('--fill',Math.max(0,Math.min(1,y/h)).toFixed(3));l.querySelectorAll('li').forEach(i=>i.classList.toggle('on',i.getBoundingClientRect().top+14<innerHeight*.6))};addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f()}}</script>

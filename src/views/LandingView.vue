<script setup>
import '../styles/landing.css'
import KlerrMark from '../components/KlerrMark.vue'
import GameCard from '../components/GameCard.vue'

const games = [
  {
    name: 'Fishing Kitty',
    href: 'https://www.roblox.com/games/108186393335024/Fishing-Kitty',
    cover: 'https://tr.rbxcdn.com/180DAY-609e30c057759dae6a5873f7f76f8f6f/512/512/Image/Png/noFilter',
  },
  {
    name: 'Egg Factory',
    href: 'https://www.roblox.com/games/109742109264863/Egg-Factory',
    cover: 'https://tr.rbxcdn.com/180DAY-adb25ec203f570e4affbd80e5eb5711d/512/512/Image/Png/noFilter',
  },
  {
    name: 'Lucky Arsenal Royale',
    href: 'https://www.roblox.com/games/138070159103228/Lucky-Arsenal-Royale',
    cover: 'https://tr.rbxcdn.com/180DAY-c6e55697e603ca890b60cff99e84862e/512/512/Image/Png/noFilter',
  },
]
</script>

<template>
  <div class="landing-root">
    <div class="bg-grid" aria-hidden="true"></div>
    <div class="blob blob--a" aria-hidden="true"></div>
    <div class="blob blob--b" aria-hidden="true"></div>

    <main class="shell">
      <div class="stage">

        <section class="lead-col">
          <div class="lockup">
            <span class="mark" aria-hidden="true"><KlerrMark /></span>
            <h1 class="wordmark" aria-label="klerr.dev">Klerr<span class="tld">.dev</span><span class="caret" aria-hidden="true"></span></h1>
          </div>

          <p class="tagline">QA <span>·</span> Testing Studio</p>

          <p class="lede">
            Exersează test case-urile într-un magazin online: autentificare,
            produse, coș și comandă, după specificație.
          </p>

          <div class="cta-wrap">
            <RouterLink class="cta" to="/qa-shop">
              <span class="cta-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M6.5 8h11l-.8 11.2a1.5 1.5 0 0 1-1.5 1.3H8.8a1.5 1.5 0 0 1-1.5-1.3L6.5 8Z" />
                  <path d="M9 8V7a3 3 0 0 1 6 0v1" />
                </svg>
              </span>
              <span class="cta-text">
                <span class="cta-title">Magazin QA</span>
                <span class="cta-sub">deschide magazinul</span>
              </span>
              <span class="cta-arrow" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </RouterLink>

            <a class="cta" href="/qa-lab/">
              <span class="cta-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="5" y="4" width="14" height="16" rx="2" />
                  <path d="M9 9h6M9 13h6M9 17h4" />
                </svg>
              </span>
              <span class="cta-text">
                <span class="cta-title">QA Lab</span>
                <span class="cta-sub">Raportează și urmărește bug-uri</span>
              </span>
              <span class="cta-arrow" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M5 12h14m-7-7 7 7-7 7" />
                </svg>
              </span>
            </a>
          </div>
        </section>

        <aside class="panel" aria-hidden="true">
          <div class="panel-bar">
            <span class="dot"></span><span class="dot"></span><span class="dot"></span>
            <span class="panel-file">tc-01.txt</span>
          </div>

          <pre class="code"><code><span class="k">ID</span>          <span class="c">TC-01</span>
<span class="k">Titlu</span>       <span class="s">Login reușit</span>
<span class="k">Prioritate</span>  <span class="c">1</span>
<span class="k">Pas 1</span>       <span class="c">Deschide /qa-shop</span>
<span class="k">Pas 4</span>       <span class="c">Apasă „Intră în magazin”</span>
<span class="k">Așteptat</span>    <span class="c">Lista de produse</span>
<span class="k">Status</span>      <span class="t">Passed</span><span class="p">;</span></code></pre>

          <ul class="feats">
            <li class="feat">
              <span class="feat-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
                  <path d="M14 2v6h6" />
                  <path d="M8 13h8M8 17h5" />
                </svg>
              </span>
              <span class="feat-text">
                <span class="feat-name">Specificație</span>
                <span class="feat-desc">regulile pentru rezultatul așteptat</span>
              </span>
            </li>
            <li class="feat">
              <span class="feat-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M9 11l2 2 4-4" />
                  <rect x="4" y="3" width="16" height="18" rx="2" />
                </svg>
              </span>
              <span class="feat-text">
                <span class="feat-name">Exemplu de test case</span>
                <span class="feat-desc">pași, status și șablon gol</span>
              </span>
            </li>
            <li class="feat">
              <span class="feat-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="3" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </span>
              <span class="feat-text">
                <span class="feat-name">Două conturi</span>
                <span class="feat-desc">standard_user și buggy_user</span>
              </span>
            </li>
          </ul>
        </aside>

      </div>

      <section class="games">
        <div class="games-head">
          <h2 class="games-title">Игры</h2>
          <p class="games-note">Проекты на Roblox</p>
        </div>
        <div class="games-grid">
          <GameCard
            v-for="game in games"
            :key="game.href"
            :href="game.href"
            :cover="game.cover"
            :name="game.name"
          />
        </div>
      </section>

      <footer class="foot">
        <span>klerr.dev</span>
        <span>Magazin QA</span>
      </footer>
    </main>
  </div>
</template>

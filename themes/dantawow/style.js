export const Style = () => (
  <style jsx global>{`
    :root {
      --dt-paper: #f6f0e4;
      --dt-ink: #382f29;
      --dt-muted: #766c61;
      --dt-line: #ded1bc;
      --dt-brown: #76543b;
      --dt-moss: #687457;
      --dt-berry: #895b71;
    }

    html.dark {
      --dt-paper: #211f1d;
      --dt-ink: #f2eee6;
      --dt-muted: #b0a99f;
      --dt-line: #403b36;
      --dt-brown: #c09a7f;
      --dt-moss: #a6af8e;
      --dt-berry: #c496ad;
    }

    #theme-dantawow,
    .dantawow-shell {
      background: var(--dt-paper);
      color: var(--dt-ink);
      min-height: 100vh;
    }

    .dantawow-shell {
      font-family: 'PingFang SC', 'Noto Sans SC', 'Microsoft YaHei', sans-serif;
      padding: 0 28px;
    }

    .dantawow-header,
    .dantawow-main {
      margin: 0 auto;
      max-width: 1160px;
    }

    .dantawow-header {
      align-items: center;
      border-bottom: 1px solid var(--dt-line);
      display: flex;
      gap: 9px;
      min-height: 82px;
    }

    .dantawow-brand {
      color: var(--dt-ink);
      font-family: Georgia, serif;
      font-size: 21px;
      text-decoration: none;
    }

    .dantawow-egg-mark {
      color: var(--dt-brown);
      height: 34px;
      width: 34px;
    }

    .dantawow-text-link {
      color: inherit;
      text-decoration: none;
    }

    .dantawow-text-link:hover {
      color: var(--dt-berry);
    }

    .dantawow-main {
      padding: 72px 0 96px;
    }

    .dantawow-notice {
      background: color-mix(in srgb, var(--dt-moss) 10%, var(--dt-paper));
      border: 1px solid var(--dt-line);
      color: var(--dt-ink);
      margin: 0 auto;
      max-width: 1160px;
      padding: 12px 18px;
    }

    .dantawow-home {
      padding-top: 0;
    }

    .dantawow-house-hero {
      margin-left: calc(50% - 50vw);
      overflow: hidden;
      position: relative;
      width: 100vw;
      height: 100vh;
      height: 100svh;
      background: #2b1d14;
    }

    .dantawow-house-art-picture {
      display: block;
      inset: 0;
      position: absolute;
    }

    .dantawow-house-night-veil {
      background: rgba(10, 10, 30, 0.12);
      opacity: 0;
      pointer-events: none;
      position: absolute;
      transition: opacity 800ms ease;
    }

    .dantawow-house-hero.is-fire-off .dantawow-house-night-veil--artboard {
      opacity: 1;
    }

    /*
     * 画板始终保持插画原比例，并放大到盖满视口（等同 object-fit: cover），
     * 超出部分由 Hero 裁掉。热点、雪花、火光都是画板内的百分比坐标，
     * 随画板一起缩放平移，无需为裁切另算位置。
     * --house-focus-x / y 等同 object-position，决定裁切时优先保留哪一侧。
     */
    .dantawow-house-artboard {
      --house-ratio: var(--house-aspect-ratio);
      --house-focus-x: 60%;
      --house-focus-y: 90%;
      aspect-ratio: var(--house-ratio);
      left: var(--house-focus-x);
      position: absolute;
      top: var(--house-focus-y);
      transform: translate(
        calc(-1 * var(--house-focus-x)),
        calc(-1 * var(--house-focus-y))
      );
      width: max(100vw, calc(100vh * (var(--house-ratio))));
      width: max(100vw, calc(100svh * (var(--house-ratio))));
    }

    /* 超宽屏上下裁得多，焦点上移，保住地图与猫 */
    @media (min-aspect-ratio: 2/1) {
      .dantawow-house-artboard {
        --house-focus-y: 75%;
      }
    }

    /* 标题压在画面上，顶部加一层暖褐渐变保证可读 */
    .dantawow-house-hero::after {
      background: linear-gradient(180deg, #1d120bb8 0%, #1d120b00 100%);
      content: '';
      height: 130px;
      inset: 0 0 auto;
      pointer-events: none;
      position: absolute;
      z-index: 2;
    }

    .dantawow-house-art-picture .dantawow-house-image {
      object-fit: cover;
    }

    .dantawow-house-hotspots {
      inset: 0;
      pointer-events: none;
      position: absolute;
      z-index: 3;
    }

    .dantawow-house-hotspots--mobile {
      display: none;
    }

    .dantawow-house-hotspot {
      align-items: center;
      appearance: none;
      background: transparent;
      border: 0;
      border-radius: 16px;
      color: #fff8ea;
      cursor: pointer;
      display: flex;
      justify-content: center;
      padding: 0;
      pointer-events: auto;
      position: absolute;
      text-decoration: none;
      touch-action: manipulation;
      transition: filter 180ms ease;
      z-index: 1;
    }

    .dantawow-house-hotspot:hover,
    .dantawow-house-hotspot:focus-visible {
      background: radial-gradient(ellipse, #ffe1a022 0%, transparent 72%);
      filter: drop-shadow(0 0 8px #f7d69a66);
      outline: none;
    }

    .dantawow-house-hotspot-label {
      background: transparent;
      border: 0;
      color: #fff0d0;
      font-family: Georgia, 'Songti SC', 'Noto Serif SC', serif;
      font-size: 12px;
      font-weight: 500;
      left: calc(50% + 10px);
      opacity: 0;
      padding: 0;
      position: absolute;
      top: 50%;
      text-shadow:
        0 1px 4px rgba(24, 17, 12, 0.78),
        0 0 10px rgba(24, 17, 12, 0.66);
      transform: translateY(-50%);
      transition: opacity 180ms ease;
      white-space: nowrap;
      z-index: 3;
    }

    .dantawow-house-hotspot-indicator {
      height: 6px;
      pointer-events: none;
      position: absolute;
      transform: translate(-50%, -50%);
      width: 6px;
      z-index: 4;
    }

    .dantawow-house-hotspot-indicator::before {
      animation: dantawow-hotspot-breathe 2.6s ease-in-out infinite;
      background: #f6d58d;
      border-radius: 50%;
      box-shadow: 0 0 7px 2px rgba(246, 213, 141, 0.46);
      content: '';
      height: 6px;
      left: 50%;
      position: absolute;
      top: 50%;
      transform: translate(-50%, -50%);
      width: 6px;
    }

    .dantawow-house-hotspot-indicator.is-guiding::before {
      animation: dantawow-hotspot-guide 650ms ease both;
    }

    .dantawow-house-hotspot-indicator .dantawow-house-hotspot-label {
      left: calc(50% + 10px);
      top: 50%;
    }

    .dantawow-house-hotspot:hover
      + .dantawow-house-hotspot-indicator
      .dantawow-house-hotspot-label,
    .dantawow-house-hotspot:focus-visible
      + .dantawow-house-hotspot-indicator
      .dantawow-house-hotspot-label,
    .dantawow-house-hotspot:active
      + .dantawow-house-hotspot-indicator
      .dantawow-house-hotspot-label {
      opacity: 1;
    }

    .dantawow-house-fire-effect {
      pointer-events: none;
      position: absolute;
      z-index: 0;
    }

    .dantawow-house-fire-dim {
      background: rgba(20, 14, 10, 0.88);
      border-radius: 50% 50% 0 0 / 38% 38% 0 0;
      clip-path: polygon(0 0, 100% 0, 100% 100%, 0 85%);
      inset: 0;
      opacity: 0;
      pointer-events: none;
      position: absolute;
      transition: opacity 800ms ease;
    }

    .dantawow-house-hero.is-fire-off .dantawow-house-fire-dim {
      opacity: 1;
    }

    .dantawow-house-fire-glow {
      background: radial-gradient(
        ellipse 38% 40% at 50% 50%,
        rgba(255, 139, 43, 0.58) 0%,
        rgba(255, 178, 67, 0.32) 48%,
        transparent 100%
      );
      inset: -12%;
      mix-blend-mode: screen;
      opacity: 0;
      pointer-events: none;
      position: absolute;
      transition: opacity 800ms ease;
    }

    .dantawow-house-fire-effect.is-lit .dantawow-house-fire-glow {
      animation: dantawow-fire-flicker 1.2s ease-in-out infinite;
      opacity: 0.7;
    }

    .dantawow-house-fire-glow--two {
      background: radial-gradient(
        ellipse 29% 32% at 50% 50%,
        rgba(255, 203, 93, 0.62) 0%,
        rgba(255, 128, 33, 0.3) 54%,
        transparent 100%
      );
      inset: -8%;
    }

    .dantawow-house-fire-effect.is-lit .dantawow-house-fire-glow--two {
      animation-delay: -0.6s;
    }

    /* 熄火时柴堆里留一点余烬，缓慢明暗，暗示可以点燃 */
    .dantawow-house-ember {
      background: radial-gradient(
        ellipse at 50% 50%,
        #ffe6a3 0%,
        #ffc04d 10%,
        rgba(250, 150, 40, 0.85) 20%,
        rgba(226, 106, 24, 0.42) 38%,
        rgba(200, 80, 16, 0.14) 56%,
        transparent 70%
      );
      height: 46%;
      left: 50%;
      opacity: 0;
      position: absolute;
      top: 74%;
      transform: translate(-50%, -50%);
      transition: opacity 800ms ease;
      width: 74%;
    }

    .dantawow-house-hero.is-fire-off .dantawow-house-ember {
      animation: dantawow-ember-breathe 4.5s ease-in-out infinite;
      opacity: 0.8;
    }

    /* 余烬本身就是提示，熄火时不再叠加通用圆点 */
    .dantawow-house-hotspot-indicator.is-ember::before {
      display: none;
    }

    .dantawow-house-night-veil--artboard {
      inset: 0;
      z-index: 1;
    }

    .dantawow-house-snow-canvas {
      border-radius: 3px;
      clip-path: inset(0 round 3px);
      height: var(--snow-height);
      left: var(--snow-left);
      pointer-events: none;
      position: absolute;
      top: var(--snow-top);
      width: var(--snow-width);
      z-index: 2;
    }

    @media (hover: none) {
      .dantawow-house-hotspot:focus
        + .dantawow-house-hotspot-indicator
        .dantawow-house-hotspot-label {
        opacity: 1;
      }
    }

    @keyframes dantawow-hotspot-breathe {
      0%,
      100% {
        opacity: 0.5;
      }
      50% {
        opacity: 0.9;
      }
    }

    @keyframes dantawow-hotspot-guide {
      0% {
        opacity: 0.5;
        transform: translate(-50%, -50%) scale(1);
      }
      45% {
        box-shadow: 0 0 12px 5px rgba(255, 219, 145, 0.82);
        opacity: 1;
        transform: translate(-50%, -50%) scale(2);
      }
      100% {
        opacity: 0.7;
        transform: translate(-50%, -50%) scale(1);
      }
    }

    @keyframes dantawow-fire-flicker {
      0% {
        opacity: 0.34;
        transform: scale(0.96);
      }
      17% {
        opacity: 0.59;
        transform: scale(1.03);
      }
      39% {
        opacity: 0.42;
        transform: scale(0.98);
      }
      63% {
        opacity: 0.68;
        transform: scale(1.04);
      }
      82% {
        opacity: 0.37;
        transform: scale(0.97);
      }
      100% {
        opacity: 0.54;
        transform: scale(1.01);
      }
    }

    @keyframes dantawow-ember-breathe {
      0%,
      100% {
        opacity: 0.5;
        transform: translate(-50%, -50%) scale(0.86);
      }
      50% {
        opacity: 1;
        transform: translate(-50%, -50%) scale(1.06);
      }
    }

    .dantawow-house-image-missing {
      align-items: center;
      background: #3f3831;
      color: #f6f0e4;
      display: flex;
      height: 100%;
      justify-content: center;
      line-height: 1.8;
      position: relative;
      text-align: center;
      z-index: 1;
    }

    .dantawow-house-copy {
      color: #fff8ea;
      left: 50%;
      max-width: min(620px, 90vw);
      position: absolute;
      text-align: center;
      text-shadow: 0 2px 8px #211811;
      top: 10px;
      transform: translateX(-50%);
      width: max-content;
      z-index: 3;
    }

    .dantawow-house-copy .dantawow-eyebrow {
      color: #f3e5ca;
      font-size: 8px;
      letter-spacing: 0.16em;
      margin: 0 0 2px;
    }

    .dantawow-house-copy h1 {
      font-family: Georgia, 'Songti SC', 'Noto Serif SC', serif;
      font-size: clamp(24px, 3vw, 34px);
      font-weight: 500;
      letter-spacing: 0.08em;
      line-height: 1.08;
      margin: 0;
    }

    .dantawow-house-copy h1 a {
      color: inherit;
      text-decoration: none;
    }

    .dantawow-house-copy > p:not(.dantawow-eyebrow) {
      font-family: Georgia, 'Songti SC', 'Noto Serif SC', serif;
      font-size: 11px;
      line-height: 1.5;
      margin: 2px 0 0;
    }

    .dantawow-house-scroll {
      align-items: center;
      background: #f6f0e4e8;
      bottom: 14px;
      border-radius: 100px;
      box-shadow: 0 2px 10px #33241940;
      color: #4e3b2e;
      display: flex;
      font-family: Georgia, 'Songti SC', serif;
      font-size: 12px;
      gap: 5px;
      left: 50%;
      line-height: 1;
      padding: 7px 13px;
      position: absolute;
      text-decoration: none;
      transform: translateX(-50%);
      z-index: 3;
    }

    .dantawow-eyebrow {
      color: var(--dt-moss);
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.16em;
      margin: 0 0 18px;
    }

    .dantawow-hero h1,
    .dantawow-page-title {
      color: var(--dt-ink);
      font-family: Georgia, 'Noto Serif SC', serif;
      font-size: clamp(42px, 6vw, 72px);
      font-weight: 400;
      letter-spacing: 0.04em;
      line-height: 1.2;
      margin: 0;
    }

    .dantawow-tagline {
      color: var(--dt-brown);
      font-size: clamp(17px, 2vw, 21px);
      line-height: 1.8;
      margin: 20px 0 10px;
    }

    .dantawow-intro {
      color: var(--dt-muted);
      font-size: 14px;
      line-height: 2;
      margin: 0;
      max-width: 440px;
    }

    .dantawow-button {
      align-items: center;
      background: var(--dt-moss);
      border-radius: 2px;
      color: #fff;
      display: inline-flex;
      font-size: 14px;
      gap: 18px;
      margin-top: 28px;
      padding: 13px 18px;
      text-decoration: none;
      transition: background 160ms ease;
    }

    .dantawow-button:hover {
      background: var(--dt-brown);
    }

    .dantawow-hero-image {
      aspect-ratio: 4 / 5;
      background: linear-gradient(145deg, #e9e3d8, #d9d7ca 55%, #c6c8b6);
      max-height: 500px;
      overflow: hidden;
      position: relative;
    }

    .dantawow-hero-image > img,
    .dantawow-photo img {
      height: 100%;
      object-fit: cover;
      width: 100%;
    }

    .dantawow-hero-placeholder {
      align-items: center;
      color: #786f62;
      display: flex;
      flex-direction: column;
      height: 100%;
      justify-content: center;
      letter-spacing: 0.08em;
      gap: 12px;
    }

    .dantawow-hero-placeholder > span:first-child {
      font-size: 10px;
      letter-spacing: 0.2em;
    }

    .dantawow-hero-placeholder .dantawow-egg-mark {
      height: 48px;
      width: 48px;
    }

    .dantawow-hero-caption {
      background: #211f1dcc;
      bottom: 14px;
      color: white;
      font-size: 12px;
      left: 14px;
      padding: 7px 10px;
      position: absolute;
    }

    .dantawow-section {
      margin-top: 82px;
    }

    .dantawow-section-heading {
      align-items: end;
      border-bottom: 1px solid var(--dt-line);
      display: flex;
      justify-content: space-between;
      margin-bottom: 25px;
      padding-bottom: 17px;
    }

    .dantawow-section-heading .dantawow-eyebrow {
      margin-bottom: 7px;
    }

    .dantawow-section-heading h2 {
      font-family: Georgia, 'Noto Serif SC', serif;
      font-size: 27px;
      font-weight: 400;
      margin: 0;
    }

    .dantawow-section-heading > span,
    .dantawow-text-link {
      color: var(--dt-muted);
      font-size: 12px;
    }

    .dantawow-gallery {
      align-items: start;
      display: grid;
      gap: 16px;
      grid-template-columns: repeat(5, minmax(0, 1fr));
    }

    .dantawow-photo {
      display: flex;
      flex-direction: column;
      margin: 0;
      min-width: 0;
    }

    .dantawow-photo-image {
      aspect-ratio: 4 / 5;
      background: var(--dt-line);
      display: block;
      overflow: hidden;
      position: relative;
    }

    .dantawow-photo-image img {
      object-position: center;
      transition: transform 400ms ease;
    }

    .dantawow-photo-image:hover img {
      transform: scale(1.03);
    }

    .dantawow-photo-image:focus-visible {
      outline: 2px solid var(--dt-moss);
      outline-offset: 3px;
    }

    .dantawow-photo figcaption {
      color: var(--dt-muted);
      font-family: Georgia, 'Songti SC', 'Noto Serif SC', serif;
      font-size: 13px;
      line-height: 1.65;
      padding: 10px 2px 0;
    }

    .dantawow-gallery-empty {
      align-items: center;
      background: color-mix(in srgb, var(--dt-moss) 8%, var(--dt-paper));
      color: var(--dt-muted);
      display: flex;
      gap: 12px;
      justify-content: center;
      min-height: 150px;
      padding: 20px;
      text-align: center;
    }

    .dantawow-gallery-empty p {
      font-size: 13px;
      margin: 0;
    }

    .dantawow-gallery-empty .dantawow-egg-mark {
      flex: none;
    }

    .dantawow-article-list {
      display: grid;
      gap: 28px;
      grid-template-columns: repeat(2, 1fr);
    }

    .dantawow-article {
      border-bottom: 1px solid var(--dt-line);
      min-width: 0;
      padding: 0 0 20px;
    }

    .dantawow-article-cover {
      aspect-ratio: 16 / 9;
      background: color-mix(in srgb, var(--dt-moss) 12%, var(--dt-paper));
      margin-bottom: 16px;
      overflow: hidden;
      position: relative;
    }

    .dantawow-article-cover > a {
      display: block;
      inset: 0;
      position: absolute;
    }

    .dantawow-article-cover img {
      object-fit: cover;
      transition: transform 400ms ease;
    }

    .dantawow-article-cover a:hover img {
      transform: scale(1.035);
    }

    .dantawow-article-content {
      min-width: 0;
    }

    .dantawow-article a,
    .dantawow-archive a {
      color: inherit;
      text-decoration: none;
    }

    .dantawow-article-meta {
      color: var(--dt-muted);
      display: flex;
      flex-wrap: wrap;
      font-size: 11px;
      gap: 12px;
    }

    .dantawow-article-meta > a {
      color: var(--dt-berry);
    }

    .dantawow-article h3 {
      font-family: Georgia, 'Noto Serif SC', serif;
      font-size: 19px;
      font-weight: 400;
      margin: 10px 0 5px;
    }

    .dantawow-article h3 a {
      align-items: center;
      display: inline-flex;
      gap: 5px;
    }

    .dantawow-article-byline {
      align-items: center;
      color: var(--dt-muted);
      display: flex;
      flex-wrap: wrap;
      font-size: 11px;
      gap: 10px;
    }

    .dantawow-article-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }

    .dantawow-article-tags a {
      border: 1px solid var(--dt-line);
      border-radius: 100px;
      color: var(--dt-berry);
      font-size: 11px;
      line-height: 1.4;
      padding: 2px 8px;
    }

    .dantawow-article .dantawow-article-summary,
    .dantawow-empty-copy {
      color: var(--dt-muted);
      font-size: 13px;
      line-height: 1.8;
      margin: 10px 0 0;
    }

    .dantawow-article h3 a:hover {
      color: var(--dt-brown);
    }

    .dantawow-archive-category {
      color: var(--dt-berry) !important;
    }

    .dantawow-article-lock {
      background: color-mix(in srgb, var(--dt-moss) 8%, var(--dt-paper));
      border: 1px solid var(--dt-line);
      margin: 40px auto;
      max-width: 520px;
      padding: 28px;
      text-align: center;
    }

    .dantawow-article-lock h2 {
      font-family: Georgia, 'Noto Serif SC', serif;
      font-size: 24px;
      font-weight: 400;
      margin: 0 0 8px;
    }

    .dantawow-article-lock p {
      color: var(--dt-muted);
      font-size: 13px;
      margin: 0 0 16px;
    }

    .dantawow-password-field {
      display: flex;
    }

    .dantawow-password-field input {
      background: var(--dt-paper);
      border: 1px solid var(--dt-line);
      color: var(--dt-ink);
      flex: 1;
      min-width: 0;
      padding: 11px 12px;
    }

    .dantawow-password-field button {
      background: var(--dt-brown);
      border: 0;
      color: #fffaf0;
      cursor: pointer;
      padding: 0 18px;
    }

    .dantawow-article-lock .dantawow-password-error {
      color: #a33c45;
      margin: 12px 0 0;
    }

    .dantawow-archive-month {
      border-top: 1px solid var(--dt-line);
      padding: 24px 0;
      scroll-margin-top: 24px;
    }

    .dantawow-archive-month h2 {
      color: var(--dt-brown);
      font-family: Georgia, 'Noto Serif SC', serif;
      font-size: 22px;
      font-weight: 400;
      margin: 0 0 12px;
    }

    .dantawow-archive-month ul {
      list-style: none;
      margin: 0;
      padding: 0;
    }

    .dantawow-archive-month li {
      align-items: baseline;
      border-left: 2px solid var(--dt-line);
      display: flex;
      flex-wrap: wrap;
      gap: 8px 14px;
      padding: 9px 12px;
    }

    .dantawow-archive-month li:hover {
      border-left-color: var(--dt-berry);
    }

    .dantawow-archive-month time {
      color: var(--dt-muted);
      flex: 0 0 100px;
      font-size: 12px;
    }

    .dantawow-archive-category {
      font-size: 11px;
    }

    .dantawow-sr-only {
      clip: rect(0, 0, 0, 0);
      clip-path: inset(50%);
      height: 1px;
      overflow: hidden;
      position: absolute;
      white-space: nowrap;
      width: 1px;
    }

    .dantawow-footer {
      margin: 48px -28px 0;
    }

    .dantawow-footer-nav {
      display: flex;
      flex-wrap: wrap;
      gap: 6px 26px;
      justify-content: center;
      margin-bottom: 16px;
    }

    .dantawow-footer-nav a:hover,
    .dantawow-archive-more a:hover,
    .dantawow-column a:hover {
      text-decoration: underline;
      text-underline-offset: 4px;
    }

    .dantawow-archive-more {
      font-size: 14px;
      margin: 34px 0 0;
      text-align: center;
    }

    .dantawow-archive-more a {
      color: var(--dt-brown);
      display: inline-block;
      padding: 10px 16px;
    }

    .dantawow-columns {
      display: grid;
      gap: 40px;
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    .dantawow-column h3 {
      font-family: Georgia, 'Noto Serif SC', serif;
      font-size: 21px;
      font-weight: 400;
      margin: 0 0 8px;
    }

    .dantawow-column h3 span {
      color: var(--dt-moss);
      font-size: 16px;
    }

    .dantawow-column ul {
      list-style: none;
      margin: 0;
      padding: 0;
    }

    .dantawow-column li {
      border-top: 1px solid var(--dt-line);
      display: grid;
      font-size: 15px;
      gap: 5px;
      line-height: 1.6;
      padding: 13px 0;
    }

    .dantawow-column time {
      color: var(--dt-muted);
      font-size: 12px;
    }

    .dantawow-favorites {
      display: grid;
      gap: 14px;
      grid-template-columns: repeat(3, 1fr);
      list-style: none;
      margin: 0;
      padding: 0;
    }

    .dantawow-favorites li {
      border: 1px solid var(--dt-line);
      display: grid;
      gap: 8px;
      padding: 20px;
    }

    .dantawow-favorites strong {
      font-family: Georgia, 'Songti SC', 'Noto Serif SC', serif;
      font-size: 17px;
      font-weight: 400;
    }

    .dantawow-favorites span {
      color: var(--dt-muted);
      font-size: 13px;
      line-height: 1.7;
    }

    .dantawow-main > .dantawow-eyebrow {
      margin-bottom: 12px;
    }

    .dantawow-page-title {
      font-size: clamp(36px, 5vw, 54px);
      margin-bottom: 24px;
    }

    .dantawow-category-list {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
    }

    .dantawow-category-list a {
      border: 1px solid var(--dt-line);
      color: var(--dt-ink);
      padding: 12px 16px;
      text-decoration: none;
    }

    .dantawow-category-list span {
      color: var(--dt-muted);
      margin-left: 8px;
    }

    .dantawow-post {
      margin: 0 auto;
      max-width: 680px;
    }

    .dantawow-post-body {
      min-width: 0;
    }

    /* 正文排版；!important 用于盖过 styles/notion.css 的同名规则 */
    .dantawow-post-body .notion {
      font-family: 'Noto Serif SC', 'Songti SC', Georgia, serif !important;
      font-size: 18px;
      line-height: 1.9;
    }

    .dantawow-post-body .notion-text,
    .dantawow-post-body .notion-quote,
    .dantawow-post-body .notion-list {
      line-height: 1.9;
      margin: 0 0 1.2em !important;
    }

    .dantawow-post-body .notion-text {
      padding: 0 !important;
    }

    .dantawow-post-body .notion-quote {
      font-size: 1em;
    }

    /* 标题层级：段前距明显大于段后距，让标题归属下文 */
    .dantawow-post-body .notion-h {
      font-weight: 700;
      line-height: 1.45;
      padding: 0;
    }

    .dantawow-post-body .notion-h b {
      font-weight: inherit;
    }

    .dantawow-post-body .notion-h1 {
      font-size: 28px;
      margin: 72px 0 20px;
    }

    .dantawow-post-body .notion-h2 {
      font-size: 22px;
      margin: 56px 0 16px;
    }

    .dantawow-post-body .notion-h3 {
      font-size: 18px;
      margin: 40px 0 12px;
    }

    /* 紧跟上级标题的小标题、文章开头的标题，不再叠加大段前距 */
    .dantawow-post-body .notion-h1 + .notion-h2,
    .dantawow-post-body .notion-h1 + .notion-h3,
    .dantawow-post-body .notion-h2 + .notion-h3 {
      margin-top: 20px;
    }

    .dantawow-post-body .notion-h:first-child {
      margin-top: 0;
    }

    .dantawow-article-hero {
      align-items: center;
      color: #fffaf0;
      display: flex;
      justify-content: center;
      margin-left: calc(50% - 50vw);
      min-height: 384px;
      overflow: hidden;
      padding: 48px 28px;
      position: relative;
      width: 100vw;
    }

    .dantawow-article-hero--brown {
      background: #76543b;
    }

    .dantawow-article-hero--moss {
      background: #5b664b;
    }

    .dantawow-article-hero > img {
      object-fit: cover;
      object-position: center;
    }

    .dantawow-article-hero-shade {
      background: rgba(28, 21, 16, 0.62);
      inset: 0;
      position: absolute;
    }

    .dantawow-article-hero-copy {
      max-width: 900px;
      position: relative;
      text-align: center;
      text-shadow: 0 1px 8px #1c151099;
    }

    .dantawow-article-hero-category {
      border: 1px solid #fffaf0cc;
      border-radius: 3px;
      display: inline-block;
      font-size: 13px;
      letter-spacing: 0.08em;
      padding: 4px 12px;
    }

    .dantawow-article-hero h1 {
      font-family: Georgia, 'Songti SC', 'Noto Serif SC', serif;
      font-size: clamp(28px, 4vw, 46px);
      font-weight: 500;
      line-height: 1.35;
      margin: 20px 0 16px;
      overflow-wrap: anywhere;
    }

    .dantawow-article-hero h1 img {
      display: inline-block;
      height: 1em;
      width: 1em;
    }

    .dantawow-article-hero-meta,
    .dantawow-article-hero-tags {
      display: flex;
      flex-wrap: wrap;
      font-size: 13px;
      gap: 6px 18px;
      justify-content: center;
    }

    .dantawow-article-hero-tags {
      font-size: 12px;
      gap: 8px;
      margin-top: 18px;
    }

    .dantawow-article-hero-tags a {
      background: #fffaf02e;
      border-radius: 100px;
      padding: 3px 11px;
    }

    .dantawow-article-hero a:hover {
      background: #fffaf04d;
    }

    .dantawow-toc {
      display: none;
    }

    .dantawow-toc-mobile {
      border: 1px solid var(--dt-line);
      margin-bottom: 28px;
      padding: 12px 16px;
    }

    .dantawow-toc-mobile summary {
      cursor: pointer;
      font-size: 15px;
    }

    .dantawow-toc-mobile .dantawow-toc-list {
      margin-top: 12px;
    }

    .dantawow-toc-list a {
      border-left: 2px solid var(--dt-line);
      color: var(--dt-muted);
      display: block;
      font-size: 14px;
      line-height: 1.5;
      padding: 5px 0;
    }

    .dantawow-toc-list a:hover {
      color: var(--dt-ink);
    }

    .dantawow-toc-list a[aria-current] {
      border-left-color: var(--dt-moss);
      color: var(--dt-ink);
      font-weight: 600;
    }

    @media (min-width: 1024px) {
      /* 正文与目录作为一组居中，左右留白对称 */
      .dantawow-post.has-toc {
        display: grid;
        gap: 48px;
        grid-template-columns: minmax(0, 680px) 220px;
        justify-content: center;
        max-width: none;
      }

      .has-toc .dantawow-post-body {
        grid-column: 1;
        grid-row: 1;
      }

      .dantawow-toc-mobile {
        display: none;
      }

      .dantawow-toc {
        align-self: start;
        display: block;
        grid-column: 2;
        grid-row: 1;
        position: sticky;
        top: 32px;
      }

      .dantawow-toc .dantawow-toc-list {
        max-height: calc(100vh - 140px);
        overflow-y: auto;
        overscroll-behavior: contain;
        position: relative;
        scrollbar-width: thin;
      }
    }

    .dantawow-toc-title {
      display: flex;
      font-size: 15px;
      justify-content: space-between;
      margin: 0 0 10px;
    }

    .dantawow-toc-title span {
      color: var(--dt-muted);
      font-size: 14px;
    }

    .dantawow-toc-progress {
      background: var(--dt-line);
      border-radius: 4px;
      height: 4px;
      margin-bottom: 18px;
      overflow: hidden;
    }

    .dantawow-toc-progress span {
      background: var(--dt-moss);
      display: block;
      height: 100%;
    }

    .dantawow-not-found {
      align-items: center;
      display: flex;
      flex-direction: column;
      min-height: 50vh;
      justify-content: center;
      text-align: center;
    }

    .dantawow-not-found .dantawow-egg-mark {
      height: 60px;
      margin-bottom: 18px;
      width: 60px;
    }

    .dantawow-not-found h1 {
      font-family: Georgia, 'Noto Serif SC', serif;
      font-size: 30px;
      font-weight: 400;
      margin: 0;
    }

    /* 超宽屏相机贴近底边，按钮移到左侧地毯上，不挡相机 */
    @media (min-aspect-ratio: 2/1) {
      .dantawow-house-scroll {
        left: 14%;
      }
    }

    /* 竖屏用竖版插画；断点须与 HouseHero.js 的 PORTRAIT_QUERY 一致 */
    @media (max-aspect-ratio: 1/1) {
      .dantawow-house-artboard {
        --house-ratio: var(--house-mobile-aspect-ratio);
        --house-focus-x: 55%;
      }

      .dantawow-house-snow-canvas {
        height: var(--snow-mobile-height);
        left: var(--snow-mobile-left);
        top: var(--snow-mobile-top);
        width: var(--snow-mobile-width);
      }

      .dantawow-house-hotspots--desktop {
        display: none;
      }

      .dantawow-house-hotspots--mobile {
        display: block;
      }

      /* 让开右下角的猫 */
      .dantawow-house-scroll {
        left: 32%;
      }
    }

    @media (max-width: 960px) {
      .dantawow-gallery {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }

    @media (max-width: 700px) {
      .dantawow-shell {
        padding: 0 18px;
      }

      .dantawow-header {
        min-height: 68px;
      }

      .dantawow-brand {
        font-size: 18px;
      }

      .dantawow-egg-mark {
        height: 29px;
        width: 29px;
      }

      .dantawow-main {
        padding: 48px 0 68px;
      }

      .dantawow-home {
        padding-top: 0;
      }

      .dantawow-house-hero {
        margin-left: calc(50% - 50vw);
      }

      .dantawow-house-copy {
        max-width: 94vw;
        top: 8px;
      }

      .dantawow-house-copy .dantawow-eyebrow {
        font-size: 7px;
      }

      .dantawow-house-copy h1 {
        font-size: 24px;
      }

      .dantawow-house-copy > p:not(.dantawow-eyebrow) {
        font-size: 9px;
        margin-top: 2px;
      }

      .dantawow-house-hotspot-label {
        font-size: 10px;
      }

      .dantawow-house-scroll {
        bottom: 12px;
        font-size: 10px;
      }

      .dantawow-section {
        margin-top: 58px;
      }

      .dantawow-gallery {
        gap: 12px;
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }

      .dantawow-photo figcaption {
        font-size: 11px;
        line-height: 1.55;
        padding-top: 7px;
      }

      .dantawow-article-list {
        grid-template-columns: 1fr;
      }

      .dantawow-footer {
        margin: 36px -18px 0;
      }

      .dantawow-article-hero {
        min-height: 300px;
        padding: 36px 20px;
      }

      .dantawow-columns,
      .dantawow-favorites {
        grid-template-columns: 1fr;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      *,
      *::before,
      *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        scroll-behavior: auto !important;
        transition-duration: 0.01ms !important;
      }

      .dantawow-button {
        transition: none;
      }
    }
  `}</style>
)

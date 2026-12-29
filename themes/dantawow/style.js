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
    .dantawow-footer,
    .dantawow-main {
      margin: 0 auto;
      max-width: 1160px;
    }

    .dantawow-header {
      align-items: center;
      border-bottom: 1px solid var(--dt-line);
      display: flex;
      justify-content: space-between;
      min-height: 82px;
    }

    .dantawow-brand,
    .dantawow-nav,
    .dantawow-footer,
    .dantawow-footer-note {
      align-items: center;
      display: flex;
    }

    .dantawow-brand {
      color: var(--dt-ink);
      font-family: Georgia, serif;
      font-size: 21px;
      gap: 9px;
      text-decoration: none;
    }

    .dantawow-egg-mark {
      color: var(--dt-brown);
      height: 34px;
      width: 34px;
    }

    .dantawow-nav {
      align-items: center;
      color: var(--dt-muted);
      gap: 30px;
      font-size: 14px;
    }

    .dantawow-menu-group {
      position: relative;
    }

    .dantawow-menu-group summary {
      cursor: pointer;
      list-style: none;
    }

    .dantawow-menu-group summary::-webkit-details-marker {
      display: none;
    }

    .dantawow-menu-group summary::after {
      content: '⌄';
      margin-left: 5px;
    }

    .dantawow-menu-submenu {
      background: var(--dt-paper);
      border: 1px solid var(--dt-line);
      box-shadow: 0 10px 26px #21181120;
      display: grid;
      gap: 12px;
      min-width: 160px;
      padding: 14px;
      position: absolute;
      right: 0;
      top: 100%;
      z-index: 10;
    }

    .dantawow-nav a,
    .dantawow-footer a,
    .dantawow-text-link {
      color: inherit;
      text-decoration: none;
    }

    .dantawow-nav a:hover,
    .dantawow-footer a:hover,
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
      background: #322d2a;
    }

    .dantawow-house-backdrop-picture,
    .dantawow-house-art-picture {
      display: block;
      inset: 0;
      position: absolute;
    }

    .dantawow-house-backdrop-picture {
      z-index: 0;
    }

    .dantawow-house-backdrop-picture .dantawow-house-image {
      filter: blur(18px) brightness(0.62);
      inset: 0;
      object-fit: cover;
      transform: scale(1.05);
    }

    .dantawow-house-night-veil {
      background: rgba(10, 10, 30, 0.12);
      opacity: 0;
      pointer-events: none;
      position: absolute;
      transition: opacity 800ms ease;
    }

    .dantawow-house-night-veil--backdrop {
      inset: 0;
      z-index: 1;
    }

    .dantawow-house-hero.is-fire-off .dantawow-house-night-veil--backdrop,
    .dantawow-house-hero.is-fire-off .dantawow-house-night-veil--artboard {
      opacity: 1;
    }

    .dantawow-house-stage {
      height: auto;
      position: relative;
      z-index: 2;
    }

    .dantawow-house-artboard {
      aspect-ratio: var(--house-aspect-ratio);
      background: #3f3831;
      box-shadow: 0 18px 70px #17120f80;
      max-width: 100%;
      overflow: hidden;
      position: relative;
      width: 100%;
    }

    .dantawow-house-art-picture .dantawow-house-image {
      object-fit: contain;
      object-position: center;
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
      background: radial-gradient(
        ellipse 42% 36% at 50% 50%,
        rgba(20, 15, 10, 0.75) 0%,
        rgba(20, 15, 10, 0.75) 62%,
        transparent 100%
      );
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

    .dantawow-house-embers {
      inset: 0;
      opacity: 0;
      pointer-events: none;
      position: absolute;
      transition: opacity 800ms ease;
    }

    .dantawow-house-embers span {
      animation: none;
      background: #ff9e46;
      border-radius: 50%;
      box-shadow: 0 0 5px 2px #ff782466;
      height: 3px;
      position: absolute;
      width: 3px;
    }

    .dantawow-house-embers span:nth-child(1) {
      left: 40%;
      top: 44%;
    }

    .dantawow-house-embers span:nth-child(2) {
      left: 48%;
      top: 40%;
    }

    .dantawow-house-embers span:nth-child(3) {
      left: 54%;
      top: 48%;
    }

    .dantawow-house-hero.is-fire-off .dantawow-house-embers {
      opacity: 1;
    }

    .dantawow-house-hero.is-fire-off .dantawow-house-embers span {
      animation: dantawow-ember-breathe 1.2s ease-in-out infinite alternate;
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
      from {
        opacity: 0.42;
        transform: scale(0.75);
      }
      to {
        opacity: 1;
        transform: scale(1.2);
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

    .dantawow-house-copy > p:not(.dantawow-eyebrow) {
      font-family: Georgia, 'Songti SC', 'Noto Serif SC', serif;
      font-size: 11px;
      line-height: 1.5;
      margin: 2px 0 0;
    }

    .dantawow-house-scroll {
      align-items: center;
      background: #f6f0e4e8;
      bottom: 22px;
      border-radius: 100px;
      box-shadow: 0 2px 10px #33241940;
      color: #4e3b2e;
      display: flex;
      flex-direction: column;
      font-family: Georgia, 'Songti SC', serif;
      font-size: 12px;
      gap: 5px;
      left: 50%;
      padding: 8px 14px;
      position: absolute;
      text-decoration: none;
      transform: translateX(-50%);
      z-index: 3;
    }

    .dantawow-feature-photo {
      margin: 0 0 80px;
      margin-left: calc(50% - 50vw);
      width: 100vw;
    }

    .dantawow-feature-photo-frame {
      background: #4a4138;
      height: clamp(480px, 76vh, 740px);
      overflow: hidden;
      position: relative;
      width: 100%;
    }

    .dantawow-feature-photo-frame > img {
      height: 100%;
      object-fit: cover;
      object-position: center 34%;
      width: 100%;
    }

    .dantawow-feature-photo-placeholder {
      background:
        radial-gradient(ellipse at 72% 35%, #aeb6ad 0 5%, transparent 5.5%),
        linear-gradient(135deg, #6a786f 0 25%, #b7ad91 25% 62%, #465449 62%);
      height: 100%;
      width: 100%;
    }

    .dantawow-feature-photo-shade {
      background: linear-gradient(
        90deg,
        #201b18b8 0%,
        #201b1852 42%,
        #201b1800 78%
      );
      inset: 0;
      position: absolute;
    }

    .dantawow-feature-photo-copy {
      color: #fffaf0;
      left: max(36px, calc((100vw - 1160px) / 2));
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      z-index: 1;
    }

    .dantawow-feature-photo-copy .dantawow-eyebrow {
      color: #e9d5b2;
      font-size: 11px;
      margin-bottom: 20px;
    }

    .dantawow-feature-photo-copy h2 {
      font-family: Georgia, 'Songti SC', 'Noto Serif SC', serif;
      font-size: clamp(56px, 8vw, 112px);
      font-weight: 400;
      letter-spacing: 0.04em;
      line-height: 1.12;
      margin: 0 0 25px -0.08em;
      text-shadow: 0 3px 18px #1f171360;
    }

    .dantawow-berry-block {
      background: var(--dt-berry);
      color: #fffaf0;
      display: inline-block;
      font-size: 12px;
      letter-spacing: 0.12em;
      padding: 10px 16px;
    }

    .dantawow-feature-photo-caption {
      bottom: 28px;
      color: #fffaf0;
      font-size: 13px;
      letter-spacing: 0.04em;
      margin: 0;
      max-width: min(420px, 45vw);
      position: absolute;
      right: max(32px, calc((100vw - 1160px) / 2));
      text-align: right;
      text-shadow: 0 1px 6px #1f1713;
      z-index: 1;
    }

    .dantawow-favorites {
      margin-top: 0;
    }

    .dantawow-favorites-placeholder {
      align-items: center;
      background: #eee4d1;
      border: 1px solid var(--dt-line);
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      justify-content: center;
      min-height: 148px;
      padding: 26px;
      position: relative;
    }

    .dantawow-favorites-placeholder > span {
      border: 1px solid #a88f70;
      border-radius: 100px;
      color: #67513c;
      font-family: Georgia, 'Songti SC', 'Noto Serif SC', serif;
      font-size: 14px;
      padding: 9px 15px;
    }

    .dantawow-favorites-placeholder > p {
      color: var(--dt-muted);
      flex-basis: 100%;
      font-size: 12px;
      margin: 4px 0 0;
      text-align: center;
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

    .dantawow-category-section {
      border-bottom: 1px solid var(--dt-line);
      border-top: 1px solid var(--dt-line);
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      margin: 76px 0 90px;
    }

    .dantawow-category {
      border-right: 1px solid var(--dt-line);
      color: var(--dt-ink);
      display: grid;
      grid-template-columns: 1fr auto;
      padding: 24px 22px 24px 0;
      row-gap: 8px;
      text-decoration: none;
    }

    .dantawow-category + .dantawow-category {
      padding-left: 24px;
    }

    .dantawow-category:last-child {
      border: 0;
    }

    .dantawow-category-number {
      color: var(--dt-berry);
      font-size: 11px;
      letter-spacing: 0.1em;
    }

    .dantawow-category-name {
      font-family: Georgia, 'Noto Serif SC', serif;
      font-size: 25px;
      grid-column: 1;
    }

    .dantawow-category-note {
      color: var(--dt-muted);
      font-size: 12px;
      grid-column: 1;
    }

    .dantawow-category-arrow {
      align-self: center;
      color: var(--dt-moss);
      font-size: 20px;
      grid-column: 2;
      grid-row: 1 / span 3;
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
      display: grid;
      gap: 14px;
      grid-template-columns: repeat(3, 1fr);
    }

    .dantawow-photo {
      display: flex;
      flex-direction: column;
      margin: 0;
      min-width: 0;
    }

    .dantawow-photo-image {
      aspect-ratio: 4 / 3;
      background: var(--dt-line);
      overflow: hidden;
      position: relative;
    }

    .dantawow-photo:nth-child(4n + 2) .dantawow-photo-image {
      aspect-ratio: 3 / 4;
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
    .dantawow-article-info a,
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

    .dantawow-article-byline,
    .dantawow-article-info-meta {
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

    .dantawow-article-info {
      border-bottom: 1px solid var(--dt-line);
      margin-bottom: 32px;
      padding-bottom: 24px;
    }

    .dantawow-article-info .dantawow-page-title {
      align-items: center;
      display: flex;
      gap: 10px;
      margin-bottom: 14px;
    }

    .dantawow-article-info .dantawow-page-title img {
      height: 1em;
      object-fit: contain;
      width: 1em;
    }

    .dantawow-article-info-meta {
      font-size: 13px;
      gap: 12px 18px;
      margin-bottom: 12px;
    }

    .dantawow-article-info-meta a,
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
      border-top: 1px solid var(--dt-line);
      color: var(--dt-muted);
      font-size: 12px;
      gap: 24px;
      justify-content: space-between;
      min-height: 90px;
    }

    .dantawow-footer-note {
      gap: 7px;
    }

    .dantawow-footer-note .dantawow-egg-mark {
      height: 25px;
      width: 25px;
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
      max-width: 760px;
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

      .dantawow-nav {
        flex-wrap: wrap;
        gap: 8px 14px;
        font-size: 12px;
        justify-content: flex-end;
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

      .dantawow-house-artboard {
        aspect-ratio: var(--house-mobile-aspect-ratio);
        height: auto;
        max-width: 100%;
        width: 100%;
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

      .dantawow-feature-photo {
        margin-bottom: 54px;
      }

      .dantawow-feature-photo-frame {
        height: min(76svh, 600px);
        min-height: 460px;
      }

      .dantawow-feature-photo-frame > img {
        object-position: center 32%;
      }

      .dantawow-feature-photo-shade {
        background: linear-gradient(
          180deg,
          #201b1830 0%,
          #201b186b 48%,
          #201b18a6 100%
        );
      }

      .dantawow-feature-photo-copy {
        left: 22px;
        top: 46%;
      }

      .dantawow-feature-photo-copy .dantawow-eyebrow {
        font-size: 9px;
        margin-bottom: 13px;
      }

      .dantawow-feature-photo-copy h2 {
        font-size: clamp(47px, 14vw, 64px);
        margin-bottom: 18px;
      }

      .dantawow-berry-block {
        font-size: 10px;
        padding: 8px 12px;
      }

      .dantawow-feature-photo-caption {
        bottom: 18px;
        font-size: 11px;
        left: 20px;
        max-width: calc(100% - 40px);
        right: 20px;
        text-align: left;
      }

      .dantawow-favorites-placeholder {
        gap: 8px;
        min-height: 170px;
        padding: 22px 14px;
      }

      .dantawow-favorites-placeholder > span {
        font-size: 12px;
        padding: 8px 11px;
      }

      .dantawow-favorites-placeholder > p {
        line-height: 1.7;
      }

      .dantawow-category-section {
        grid-template-columns: 1fr;
        margin: 54px 0 64px;
      }

      .dantawow-category,
      .dantawow-category + .dantawow-category {
        border-bottom: 1px solid var(--dt-line);
        border-right: 0;
        padding: 16px 4px;
      }

      .dantawow-category:last-child {
        border-bottom: 0;
      }

      .dantawow-section {
        margin-top: 58px;
      }

      .dantawow-gallery {
        gap: 8px;
        grid-template-columns: repeat(2, 1fr);
      }

      .dantawow-photo:nth-child(4n + 2) .dantawow-photo-image {
        aspect-ratio: 4 / 3;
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
        align-items: flex-start;
        flex-direction: column;
        gap: 10px;
        justify-content: center;
        padding: 20px 0;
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

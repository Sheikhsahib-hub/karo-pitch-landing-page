# KaroPitch Website — VS Code Project
An initiative by KaroStartup

## Folder Structure
karopitch/
├── index.html              ← Main HTML (open this in browser)
├── css/
│   ├── variables.css       ← Colors, fonts, spacing tokens
│   ├── reset.css           ← Base styles, buttons, shared classes
│   ├── nav.css             ← Navigation bar
│   ├── hero.css            ← Hero section + pitch card
│   ├── marquee.css         ← Scrolling ticker strip
│   ├── about.css           ← About KaroPitch section
│   ├── how.css             ← How It Works (4 steps)
│   ├── apply.css           ← Who Can Apply grid
│   ├── investors.css       ← Investor cards
│   ├── startups.css        ← Featured Startup cards
│   ├── karostartup.css     ← About KaroStartup section
│   ├── team.css            ← Team/Founders section
│   ├── cta.css             ← Final Call To Action
│   ├── footer.css          ← Footer
│   ├── animations.css      ← All keyframes + scroll reveal
│   └── responsive.css      ← Mobile & tablet breakpoints
├── js/
│   └── main.js             ← Scroll reveal, hamburger, smooth scroll
└── assets/
    ├── images/             ← Put your photos here
    └── icons/              ← Favicon, logo files

## How to Run
1. Open the `karopitch` folder in VS Code
2. Install "Live Server" extension (by Ritwick Dey)
3. Right-click index.html → "Open with Live Server"
4. Website opens at http://127.0.0.1:5500

## To Customize
- Change colors → edit css/variables.css
- Change text   → edit index.html
- Add images    → put in assets/images/, update src in index.html
- Add sections  → add HTML in index.html + new CSS file in css/

## Color Palette
--red:    #E8180C  (KaroStartup brand red)
--black:  #0A0A0A  (main background)
--white:  #FFFFFF  (text)

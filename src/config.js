import { ASSET_NAMES as A } from './assets'

const WIDTH = 928
const HEIGHT = 793
let Config = null

export const Msgs = {
  loading: 'Loading. Please wait...',
  assetsLoaded: 'All assets were loaded...',
  hi: [
    'Hi there! My name is Myroslav & I am a senior frontend',
    'software engineer with 5+ years of commercial experience',
    'in web and desktop apps. I specialize in React, TypeScript,',
    'JavaScript, HTML/CSS, Redux, TanStack Query and Electron,',
    'with solid testing skills - Jest & React Testing Library.',
    'I built features for Logi Options+ (Logitech), healthcare,',
    'construction and HR-tech products, led a team, raised',
    'accessibility to 90%+ and test coverage from 36% to 83%.',
    'Claude Certified Developer. Based in Ukraine, remote.',
    '',
    'Use A, D buttons or just touch the screen on mobile device',
    'to see my portfolio...'
  ],
  p1: [
    'Global desktop app for configuring Logitech devices, including',
    'the MX Master and MX Keys lines. Used by tens of millions of',
    'users worldwide. What I did: Designed and built a complex',
    'multi-level Action Picker feature; Covered it with robust unit',
    'tests; Delivered it in a release completed on schedule',
    '',
    'Link     : Logi Options+ ↗',
    'Stack    : Electron/React/TypeScript/Jest',
    'Position : Senior Frontend Engineer',
    'Duration : 13 months'
  ],
  p2: [
    'Enterprise healthcare software for hospital medication workflows,',
    'part of the Pyxis ecosystem of BD, a global medical technology',
    'company. What I did: Developed frontend functionality of a web',
    'app used by nurses to manage medication queuing and waste',
    'documentation; Contributed to the timely release of the app',
    '',
    'Link     : BD Pyxis ↗',
    'Stack    : React/TypeScript/Jest',
    'Position : Intermediate Frontend Engineer',
    'Duration : 5 months'
  ],
  p3: [
    'Healthcare services of UnitedHealthcare, a major US health',
    'insurance provider serving almost 50 million people.',
    'What I did: Updated the user interface; Maintained and supported',
    'existing frontend functionality',
    '',
    'Link     : UnitedHealthcare ↗',
    'Stack    : React/TypeScript',
    'Position : Intermediate Frontend Engineer',
    'Duration : 3 months'
  ],
  p4: [
    'Cloud-based construction management platform. The Documents &',
    'Specs module manages project documentation and technical',
    'specifications and connects construction teams across the',
    'project lifecycle. What I did: Updated the module UI; Raised',
    'unit test coverage from 36% to 83%',
    '',
    'Link     : Procore ↗',
    'Stack    : React/TypeScript/Jest/React Testing Library',
    'Position : Intermediate Frontend Engineer',
    'Duration : 7 months'
  ],
  p5: [
    'Business management software for IT service providers: service',
    'ticketing and client service workflows. What I did: Updated the',
    'user interface; Implemented PDF generation; Joined an extra',
    'subproject to help another team overcome delivery difficulties',
    'and contributed to an on-time release',
    '',
    'Link     : ConnectWise PSA ↗',
    'Stack    : React/TypeScript/react-pdf',
    'Position : Web UI Software Developer',
    'Duration : 5 months'
  ],
  p6: [
    'Digital recruitment platform used by 1,150+ companies: video',
    'interviewing and skills-based assessment, 70+ million interviews',
    'conducted. What I did: Raised app accessibility to over 90% by',
    'fixing issues required for VPAT; Led the team and tracked tasks;',
    'Wrote a guide for Support to write clear requirements, which cut',
    'recurring ambiguity several-fold',
    '',
    'Link     : HireVue ↗',
    'Stack    : React/JavaScript/Accessibility/Screen Readers',
    'Position : Developer / Team Lead',
    'Duration : 26 months'
  ],
  end1: ['', '', '', '', 'You don\'t need to go so deep', '', '', ''],
  end2: ['', '', '', '', 'There is nothing here...', '', '', ''],
  end3: ['', '', '', '', 'Is your finger not tired?', '', '', '']
}

export default Config = {
  // html & css & ids
  ver: 'v0.1',
  src: '',
  linkedin: 'https://www.linkedin.com/in/myroslav-mashivskyi',
  // public pages of the projects: id -> url. A project shows a link if its text has a 'Link' line.
  projectLinks: {
    p1: 'https://www.logitech.com/en-us/software/logi-options-plus.html',
    p2: 'https://www.bd.com/en-us/products-and-solutions/products/product-brands/pyxis',
    p3: 'https://www.uhc.com',
    p4: 'https://www.procore.com/en-gb',
    p5: 'https://www.connectwise.com/platform/psa',
    p6: 'https://www.hirevue.com'
  },
  canvasQuery: '#canvas',
  meId: 'me',
  srcQuery: 'a.src',
  linkedinQuery: 'a.linkedin',
  soundQuery: '.sound',
  stageQuery: 'div.stage',
  runQuery: '.run',
  contentQuery: '.content',
  linksDiv: 'div.pages',
  fullscreenQuery: '#fullscreen',
  frontColor: '#fff',
  footerColor: '#cca',
  linkColor: '#df7126',
  grayColor: '#ccc',
  textFont: '18px Ubuntu Mono, monospace',
  prjColor: '#113333',

  // game related
  fullscreen: true,
  useSetTimeout: false,
  setTimeoutDelay: 7,
  width: WIDTH,
  height: HEIGHT,
  backWidth: 2784,
  objTickMs: 30,
  intersectionOffs: 5,
  textDist: 5,
  textSpeed: .009,
  scriptsPos: 3,
  fpsPos: [30, 40],

  // me related
  stepSpeed: .15,

  // keys
  leftQuery: '#left',
  rightQuery: '#right',
  // keys: tinyurl.com/5n8deccv
  leftKey: 'KeyA',
  rightKey: 'KeyD',

  // audio
  sounds: {
    forest: A.SoundForest
  },

  // sprites
  photo: [{ x: 30, y: 100 }, A.PhotoPath],
  me: [{ x: 128, y: 581 }, {
    idleRight: [A.IdleRightPath, 6, 260],
    idleLeft: [A.IdleLeftPath, 6, 260],
    walkLeft: [A.WalkLeftPath, 8, 90],
    walkRight: [A.WalkRightPath, 8, 90]
  }],
  back: [
    [{ x: 0, y: 0 }, A.L11Path],
    [{ x: 0, y: 0 }, A.L10Path],
    [{ x: 0, y: 0 }, A.L9Path],
    [{ x: 0, y: 0 }, A.L8Path],
    [{ x: 0, y: 0 }, A.L7Path],
    [{ x: 0, y: 0 }, A.L6Path],
    [{ x: 0, y: 0 }, A.L5Path],
    [{ x: 0, y: 0 }, A.L4Path],
    [{ x: 0, y: 0 }, A.L3Path],
    [{ x: 0, y: 0 }, A.L2Path],
    [{ x: 0, y: 0 }, A.L1Path],
    [{ x: 0, y: 0 }, A.L0Path]
  ]
}
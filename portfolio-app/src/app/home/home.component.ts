import {AfterViewInit,Component,ElementRef,HostListener,OnDestroy,PLATFORM_ID,ViewEncapsulation,computed,inject,signal,} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

interface Project {
  id: string;
  title: string;
  kind: string;
  cats: string[];
  featured?: boolean;
  hue: number;
  glyph: string;
  image: string;
  desc: string;
  summary: string;
  points: string[];
  noteLabel?: string;
  note?: string;
  stack: string[];
  live?: string;
  code?: string;
}
@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  encapsulation: ViewEncapsulation.None,
})
export class HomeComponent implements AfterViewInit, OnDestroy {
  private host = inject<ElementRef<HTMLElement>>(ElementRef);
  private isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly showPreview = signal(false);

  readonly email = 'asudev70@gmail.com';
  readonly year = new Date().getFullYear();

  readonly navLinks = [
    { id: 'about', label: 'About' },
    { id: 'stack', label: 'Stack' },
    { id: 'projects', label: 'Projects' },
    { id: 'journey', label: 'Journey' },
    { id: 'contact', label: 'Contact' },
  ];

  readonly filters = [
    { id: 'all', label: 'All' },
    { id: 'ai', label: 'AI' },
    { id: 'fullstack', label: 'Full-stack' },
    { id: 'backend', label: 'Backend' },
    { id: 'embedded', label: 'Embedded' },
  ];

  readonly projects: Project[] = [
     {
      id: 'Aether AI',
      title: 'Aether AI',
      kind: 'AI · Full-stack',
      cats: ['ai', 'fullstack'],
      featured: true,
      hue: 155,
      glyph: 'AI',
      image: 'assets/images/ai-card.jpg',
      desc: 'personalized Ai that doesnt need the internet and runs in your system',
      summary:
        'personalised AI that runs in your system and doesnt need the internet,retains your data and is private and secure and can be used for various tasks like coding, writing, and more',
      points: [
        '<b>ollama integration:</b> saves conversations and retains some context for future conversations.',
        '<b>Full-stack architecture:</b> Django REST backend with an Angular frontend.',
      ],
      stack: ['Angular', 'Django', 'ollama', 'sqlite'],
      code: 'https://github.com/sudev-sep/Aether---personalised-local-AI',
    },
    {
      id: 'caltrack',
      title: 'Caltrack',
      kind: 'AI · Full-stack',
      cats: ['ai', 'fullstack'],
      featured: false,
      hue: 155,
      glyph: 'kcal',
      image: 'assets/images/cycle-green.jpg',
      desc: 'Calorie and nutrition tracker that turns a plain-English meal description into logged calories, powered by Gemini.',
      summary:
        'Caltrack replaces manual calorie lookups. You type what you ate, and the app estimates the nutrition and logs it.',
      points: [
        '<b>Gemini integration:</b> parses natural-language meal input into structured calorie data.',
        '<b>Full-stack architecture:</b> Django REST backend with an Angular frontend.',
        '<b>Deployed:</b> frontend live on Vercel, backed by PostgreSQL.',
      ],
      stack: ['Angular', 'Django', 'Python', 'Gemini API', 'PostgreSQL', 'Vercel'],
      live: 'https://caltrack-frontend.vercel.app/login',
      code: 'https://github.com/sudev-sep/caltrack',
    },
    {
      id: 'codequest',
      title: 'CodeQuest',
      kind: 'AI · Full-stack',
      cats: ['ai', 'fullstack'],
      featured: true,
      hue: 205,
      glyph: '</>',
      image: 'assets/images/codequest.jpg',
      desc: 'Analyzes any GitHub repository with a RAG pipeline so you can ask questions about the code.',
      summary:
        'CodeQuest indexes a GitHub repository and answers questions about it using retrieval-augmented generation.',
      points: [
        '<b>RAG pipeline:</b> ChromaDB for vector storage, Gemini for both embeddings and answers.',
        '<b>Per-user scoping:</b> repositories are tied to each authenticated user with SimpleJWT.',
        '<b>Deployed end to end:</b> Angular on Vercel, Django on Railway, Neon Postgres.',
      ],
      noteLabel: 'Key decision',
      note: 'I replaced sentence-transformers with Gemini embeddings to stop Railway workers timing out. I also moved from the deprecated google-generativeai package to google-genai.',
      stack: ['Angular', 'Django', 'ChromaDB', 'Gemini API', 'SimpleJWT', 'Neon', 'Railway', 'Vercel'],
      live: 'https://codequest-frontend.vercel.app/', 
      code: 'https://github.com/sudev-sep/code-Quest-code-analyzer.git',
    },
    {
      id: 'kaira',
      title: 'Kaira',
      kind: 'Full-stack',
      cats: ['fullstack'],
      hue: 330,
      glyph: 'cart',
      image: 'assets/images/ecommerce.jpg',
      desc: 'E-commerce storefront with product catalog, cart state and checkout workflows.',
      summary:
        'A full-stack e-commerce platform built for smooth catalog browsing, cart management and checkout.',
      points: [
        '<b>Cart and checkout:</b> end-to-end cart state and order processing.',
        '<b>Product management:</b> Django admin for inventory, orders and users.',
        '<b>Responsive UI:</b> component-driven Angular storefront for mobile and desktop.',
      ],
      stack: ['Angular', 'Django', 'Python', 'REST API', 'Bootstrap', 'SQLite'],
      live: 'https://kaira-ecommerce-frontend.vercel.app/home', 
      code: 'https://github.com/sudev-sep/Kaira---ecommerce-project',
    },

 {
      id: 'Artlist',
      title: 'Artlist',
      kind: 'AI · Full-stack',
      cats: ['ai', 'fullstack'],
      featured: false,
      hue: 205,
      glyph: 'Art',
      image: 'assets/images/artlist.jpg',
      desc: 'a perfect tool for searching ,wishlisting and watchlisting your favourite movies and series and also get recommendations based on your watchlist and wishlist',
      summary:
        ' Artlist is a movie and series recommendation platform that allows users to search, wishlist, and watchlist their favorite content while receiving personalized recommendations based on their preferences.',
      points: [
        '<b>React:</b> React frontend for a dynamic and responsive user interface.',
        '<b>TMDB API:</b> Integration with The Movie Database API for content discovery.',
        '<b>Deployed as an application:</b> Neon Postgres.',
      ],
      noteLabel: 'Key decision',
      note: 'i am not an expert in react but i wanted to learn it so i built this project and also i used TMDB API for fetching the data and also used neon postgres for storing the user data',
      stack: ['React', 'Django', 'React Native', 'TMDB API', 'Docker', 'Neon', 'Nginx', 'Render'],
      code: 'https://github.com/sudev-sep/artlist---movietracker.git',
    },


    {
      id: 'college',
      title: 'College Management System',
      kind: 'Backend',
      cats: ['backend'],
      hue: 35,
      glyph: 'edu',
      image: 'assets/images/collage.jpg',
      desc: 'Role-based dashboard for student enrollment, grading and faculty records.',
      summary:
        'An administrative dashboard connecting relational SQL models with a clean web interface for academic institutions.',
      points: [
        '<b>Centralized database:</b> relational schema for enrollment, grading and faculty records.',
        '<b>Role-based access:</b> separate permissions for administrators, faculty and students.',
        '<b>Structured CRUD:</b> cuts manual admin work with consistent endpoints.',
      ],
      stack: ['Python', 'Django', 'REST API', 'SQLite', 'Bootstrap'],
      code: 'https://github.com/sudev-sep/collage-management-system-',
    },
    {
      id: 'library',
      title: 'Library Management System',
      kind: 'Full-stack',
      cats: ['backend', 'fullstack'],
      hue: 265,
      glyph: 'lib',
      image: 'assets/images/library1.jpg',
      desc: 'Tracks book availability, borrowing history and due dates through a Django API.',
      summary:
        'A backend-focused application for physical book inventory, user accounts and the borrowing lifecycle.',
      points: [
        '<b>Inventory tracking:</b> availability, borrowing history and automatic due dates.',
        '<b>Search:</b> query the catalog by author, genre or ISBN.',
        '<b>Clean API design:</b> Django REST endpoints consumed by an Angular frontend.',
      ],
      stack: ['Python', 'Django', 'Angular', 'REST API', 'SQLite', 'Bootstrap'],
      code: 'https://github.com/sudev-sep/library-management',
    },
    {
      id: 'vbus',
      title: 'VBUS',
      kind: 'Embedded',
      cats: ['embedded'],
      hue: 15,
      glyph: 'gps',
      image: 'assets/images/vbus.jpg',
      desc: 'Embedded systems project built on an Arduino Uno with a GPS module and a fuel sensor.',
      summary:
        'A hardware project from my electronics engineering background, combining location and fuel-level sensing on an Arduino Uno.',
      points: [
        '<b>Hardware:</b> Arduino Uno, GPS module and fuel sensor.',
        '<b>Why it is here:</b> it shows where my engineering habits come from.',
      ],
      stack: ['Arduino', 'Embedded C', 'GPS', 'Sensors'],
      code: '',
    },
  ];

  /* ---------- UI state (signals) ---------- */
  readonly filter = signal('all');
  readonly visible = computed(() => {
    const f = this.filter();
    return f === 'all' ? this.projects : this.projects.filter((p) => p.cats.includes(f));
  });
  readonly selected = signal<Project | null>(null);
  readonly menuOpen = signal(false);
  readonly stuck = signal(false);
  readonly progress = signal(0);
  readonly active = signal('');
  readonly copied = signal(false);
  readonly roleText = signal('Django backends');

  private timers: number[] = [];
  private observers: IntersectionObserver[] = [];
  private reduceMotion = false;

  constructor() {
    if (!this.isBrowser) return;
    const root = document.documentElement;
    root.classList.add('js');
    try {
      const t = localStorage.getItem('theme');
      if (t === 'light' || t === 'dark') root.setAttribute('data-theme', t);
    } catch {}
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;
    this.reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.onScroll();
    this.startRoleRotator();
    this.observeSections();
    this.observeReveal();
  }

  ngOnDestroy(): void {
    this.timers.forEach((t) => clearTimeout(t));
    this.observers.forEach((o) => o.disconnect());
  }

  /* ---------- Handlers used by the template ---------- */
  setFilter(id: string): void {
    this.filter.set(id);
  }

  openCase(p: Project, dlg: HTMLDialogElement): void {
    this.selected.set(p);
    typeof dlg.showModal === 'function' ? dlg.showModal() : dlg.setAttribute('open', '');
  }

  onDialogClick(e: MouseEvent, dlg: HTMLDialogElement): void {
    if (e.target === dlg) dlg.close(); // click on the backdrop
  }

  toggleTheme(): void {
    const root = document.documentElement;
    const current =
      root.getAttribute('data-theme') ||
      (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try {
      localStorage.setItem('theme', next);
    } catch {}
  }

  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.email);
    } catch {
      const el = this.host.nativeElement.querySelector('#emailText');
      if (el) {
        const r = document.createRange();
        r.selectNodeContents(el);
        const s = getSelection();
        s?.removeAllRanges();
        s?.addRange(r); // fallback: select the text so the user can copy it
      }
    }
    this.copied.set(true);
    this.timers.push(window.setTimeout(() => this.copied.set(false), 1800));
  }

  onHeroMove(e: PointerEvent, hero: HTMLElement): void {
    if (this.reduceMotion) return;
    const r = hero.getBoundingClientRect();
    hero.style.setProperty('--mx', `${e.clientX - r.left}px`);
    hero.style.setProperty('--my', `${e.clientY - r.top}px`);
  }


  @HostListener('window:scroll')
  onScroll(): void {
    if (!this.isBrowser) return;
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    this.progress.set(max > 0 ? h.scrollTop / max : 0);
    this.stuck.set(h.scrollTop > 100);
  }

  /* ---------- Hero: rotating role ---------- */
  private startRoleRotator(): void {
    if (this.reduceMotion) return;
    const words = ['Django backends', 'Angular frontends', 'RAG pipelines', 'AI-powered apps'];
    let w = 0;
    let c = words[0].length;
    let deleting = true;
    const tick = () => {
      const word = words[w];
      c += deleting ? -1 : 1;
      this.roleText.set(word.slice(0, c));
      let wait = deleting ? 35 : 70;
      if (!deleting && c === word.length) {
        deleting = true;
        wait = 1700;
      } else if (deleting && c === 0) {
        deleting = false;
        w = (w + 1) % words.length;
        wait = 250;
      }
      this.timers.push(window.setTimeout(tick, wait));
    };
    this.timers.push(window.setTimeout(tick, 1800));
  }

  /* ---------- Scroll spy for the nav ---------- */
  private observeSections(): void {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) this.active.set(en.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    this.navLinks.forEach((l) => {
      const s = document.getElementById(l.id);
      if (s) spy.observe(s);
    });
    this.observers.push(spy);
  }

  /* ---------- Reveal on scroll + count-up numbers ---------- */
  private observeReveal(): void {
    const root = this.host.nativeElement;
    const els = Array.from(root.querySelectorAll<HTMLElement>('.reveal'));
    if (!('IntersectionObserver' in window) || this.reduceMotion) {
      els.forEach((e) => e.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('in');
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    els.forEach((el, i) => {
      el.style.transitionDelay = `${(i % 3) * 70}ms`;
      io.observe(el);
    });

    const co = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          co.unobserve(en.target);
          const target = en.target as HTMLElement;
          const end = Number(target.dataset['count']);
          const t0 = performance.now();
          const dur = 900;
          const step = (t: number) => {
            const k = Math.min(1, (t - t0) / dur);
            target.textContent = String(Math.round(end * (1 - Math.pow(1 - k, 3))));
            if (k < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        });
      },
      { threshold: 0.6 },
    );
    root.querySelectorAll('[data-count]').forEach((n) => co.observe(n));
    this.observers.push(io, co);
  }
}
import {
  Component,
  HostListener,
  afterNextRender,
  computed,
  inject,
  signal,
  ElementRef,
  DestroyRef,
} from '@angular/core';
import {
  AUDIENCE_ITEMS,
  FAQ_ITEMS,
  GUARANTEES,
  PORTFOLIO_CONFIG,
  PROCESS_STEPS,
  PROFILE,
  PROJECTS,
  PROJECT_CATEGORIES,
  PROJECT_TYPE_OPTIONS,
  PROOF_STATS,
  SERVICES,
  SKILL_GROUPS,
  TIMELINE_OPTIONS,
  type GitHubRepoSummary,
  type ProjectCategory,
  type ProjectItem,
  type ProjectTypeOption,
} from './portfolio-data';
import { IconComponent, type IconName } from './components/icon.component';
import { ProjectMockupComponent } from './components/project-mockup.component';

type ThemeMode = 'dark' | 'light';
type InquiryStatus = 'idle' | 'submitting' | 'sent' | 'ready' | 'error';

interface PaletteItem {
  id: string;
  group: 'Navigate' | 'Case Studies' | 'Actions';
  label: string;
  hint: string;
  icon: IconName;
  action: () => void;
}

const THEME_STORAGE_KEY = 'portfolio-theme';

@Component({
  selector: 'app-root',
  imports: [IconComponent, ProjectMockupComponent],
  templateUrl: './app.html',
})
export class App {
  private readonly hostRef = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);

  readonly config = PORTFOLIO_CONFIG;
  readonly profile = PROFILE;
  readonly proofStats = PROOF_STATS;
  readonly audienceItems = AUDIENCE_ITEMS;
  readonly services = SERVICES;
  readonly projects = PROJECTS;
  readonly guarantees = GUARANTEES;
  readonly processSteps = PROCESS_STEPS;
  readonly skillGroups = SKILL_GROUPS;
  readonly faqItems = FAQ_ITEMS;
  readonly projectCategories = PROJECT_CATEGORIES;
  readonly projectTypeOptions = PROJECT_TYPE_OPTIONS;
  readonly timelineOptions = TIMELINE_OPTIONS;
  readonly year = new Date().getFullYear();

  readonly navItems = [
    { id: 'projects', label: 'Projects' },
    { id: 'services', label: 'Services' },
    { id: 'process', label: 'Process' },
    { id: 'about', label: 'About' },
    { id: 'faq', label: 'FAQ' },
    { id: 'contact', label: 'Contact' },
  ] as const;

  readonly railSections = [
    { id: 'home', label: 'Top' },
    { id: 'projects', label: 'Projects' },
    { id: 'services', label: 'Services' },
    { id: 'process', label: 'Process' },
    { id: 'about', label: 'About' },
    { id: 'faq', label: 'FAQ' },
    { id: 'contact', label: 'Contact' },
  ] as const;

  readonly theme = signal<ThemeMode>('dark');
  readonly mobileMenuOpen = signal(false);
  readonly activeSection = signal<string>('home');
  readonly selectedCategory = signal<ProjectCategory>('All');
  readonly selectedSkillFilter = signal<string | null>(null);
  readonly activeProject = signal<ProjectItem | null>(null);
  readonly activeSlideIndex = signal(0);
  readonly openFaqIndex = signal<number | null>(0);
  readonly emailCopied = signal(false);
  readonly messageCopied = signal(false);
  readonly showFloatingCta = signal(false);
  readonly contactVisible = signal(false);
  readonly scrolled = signal(false);
  readonly scrollProgress = signal(0);

  // Live IST clock
  readonly liveIstTime = signal('');
  readonly isOnlineHours = signal(true);

  // Command Palette (Ctrl+K)
  readonly paletteOpen = signal(false);
  readonly paletteQuery = signal('');
  readonly paletteActiveIndex = signal(0);

  // Optional live GitHub activity
  readonly githubPublicRepos = signal<number | null>(null);
  readonly githubRepos = signal<GitHubRepoSummary[]>([]);

  // Contact form signals
  readonly selectedProjectType = signal<ProjectTypeOption>('Web App');
  readonly customProjectType = signal('');
  readonly senderName = signal('');
  readonly senderEmail = signal('');
  readonly selectedTimeline = signal<string>(TIMELINE_OPTIONS[1]);
  readonly projectMessage = signal('');
  readonly inquiryStatus = signal<InquiryStatus>('idle');
  readonly inquiryError = signal('');

  readonly modalSlides = computed(() => {
    const project = this.activeProject();
    if (!project) {
      return [];
    }
    if (project.galleryImages?.length) {
      return project.galleryImages.map((img, i) => ({
        kind: 'image' as const,
        label: `View ${i + 1}`,
        caption: img.caption,
        src: img.src,
        alt: img.alt,
      }));
    }
    return [
      {
        kind: 'mockup' as const,
        label: 'Interface',
        caption: `${project.shortTitle} — interactive workflow overview`,
      },
      {
        kind: 'highlights' as const,
        label: 'Highlights',
        caption: `Core modules shipped for ${project.name}`,
      },
      {
        kind: 'outcome' as const,
        label: 'Impact',
        caption: 'Business challenge, contribution, and outcome summary',
      },
    ];
  });

  readonly allPaletteItems = computed<PaletteItem[]>(() => [
    ...this.railSections.map((section) => ({
      id: `nav-${section.id}`,
      group: 'Navigate' as const,
      label: `Go to ${section.label}`,
      hint: `#${section.id}`,
      icon: 'arrow-right' as IconName,
      action: () => this.jumpToSection(section.id),
    })),
    ...this.projects.map((project) => ({
      id: `project-${project.id}`,
      group: 'Case Studies' as const,
      label: project.name,
      hint: project.type,
      icon: 'code' as IconName,
      action: () => {
        this.closePalette();
        this.openCaseStudy(project);
      },
    })),
    {
      id: 'action-theme',
      group: 'Actions',
      label: `Switch to ${this.theme() === 'dark' ? 'light' : 'dark'} theme`,
      hint: 'Theme',
      icon: this.theme() === 'dark' ? 'sun' : 'moon',
      action: () => {
        this.toggleTheme();
        this.closePalette();
      },
    },
    {
      id: 'action-copy-email',
      group: 'Actions',
      label: 'Copy email address',
      hint: this.profile.email,
      icon: 'copy',
      action: () => {
        void this.copyEmail();
        this.closePalette();
      },
    },
    {
      id: 'action-gmail',
      group: 'Actions',
      label: 'Compose email in Gmail',
      hint: 'New tab',
      icon: 'mail',
      action: () => {
        window.open(this.gmailDirectUrl, '_blank', 'noopener,noreferrer');
        this.closePalette();
      },
    },
    {
      id: 'action-whatsapp',
      group: 'Actions',
      label: 'Chat on WhatsApp',
      hint: 'Fastest',
      icon: 'whatsapp',
      action: () => {
        window.open(this.profile.whatsappLink, '_blank', 'noopener,noreferrer');
        this.closePalette();
      },
    },
  ]);

  readonly filteredPaletteItems = computed(() => {
    const q = this.paletteQuery().trim().toLowerCase();
    const items = this.allPaletteItems();
    if (!q) {
      return items;
    }
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q),
    );
  });

  readonly filteredProjects = computed(() => {
    const category = this.selectedCategory();
    const skill = this.selectedSkillFilter();
    return this.projects.filter((project) => {
      const matchCategory = category === 'All' || project.category === category;
      const matchSkill = !skill || this.projectMatchesSkill(project, skill);
      return matchCategory && matchSkill;
    });
  });

  readonly resolvedProjectType = computed(() => {
    const selected = this.selectedProjectType();
    if (selected !== 'Other') {
      return selected;
    }
    const custom = this.customProjectType().trim();
    return custom ? `Other — ${custom}` : 'Other';
  });

  readonly composedEmailSubject = computed(() => {
    const name = this.senderName().trim() || 'Potential Client';
    return `${this.resolvedProjectType()} inquiry from ${name}`;
  });

  readonly composedMessageText = computed(() => {
    const name = this.senderName().trim();
    const email = this.senderEmail().trim();
    const type = this.resolvedProjectType();
    const timeline = this.selectedTimeline();
    const message = this.projectMessage().trim();
    return [
      `Hi ${this.profile.name},`,
      '',
      `Name: ${name}`,
      `Email: ${email}`,
      `Project type: ${type}`,
      `Timeline: ${timeline}`,
      '',
      'Project details:',
      message,
    ].join('\n');
  });

  readonly composedMailtoUrl = computed(
    () =>
      `mailto:${this.profile.email}?subject=${encodeURIComponent(this.composedEmailSubject())}&body=${encodeURIComponent(this.composedMessageText())}`,
  );

  readonly composedGmailUrl = computed(
    () =>
      `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(this.profile.email)}&su=${encodeURIComponent(this.composedEmailSubject())}&body=${encodeURIComponent(this.composedMessageText())}`,
  );

  readonly gmailDirectUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(this.profile.email)}`;

  readonly composedWhatsappUrl = computed(
    () =>
      `https://wa.me/919025758346?text=${encodeURIComponent(this.composedMessageText())}`,
  );

  constructor() {
    afterNextRender(() => {
      this.initTheme();
      this.initScrollObservers();
      this.onWindowScroll();
      this.updateLiveClock();
      const clockId = window.setInterval(() => this.updateLiveClock(), 30000);
      this.destroyRef.onDestroy(() => window.clearInterval(clockId));
      void this.loadGitHubSnapshot();
    });
  }

  private updateLiveClock(): void {
    try {
      const now = new Date();
      const timeStr = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      }).format(now);
      const hour24 = Number(
        new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          hour12: false,
        }).format(now),
      );
      this.liveIstTime.set(`${timeStr} IST`);
      this.isOnlineHours.set(hour24 >= 9 && hour24 < 22);
    } catch {
      this.liveIstTime.set('IST (UTC+5:30)');
      this.isOnlineHours.set(true);
    }
  }

  private initTheme(): void {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') {
        this.applyTheme(saved);
        return;
      }
    } catch {
      // Ignore storage access errors in restricted environments.
    }
    this.applyTheme('dark');
  }

  private applyTheme(mode: ThemeMode): void {
    this.theme.set(mode);
    document.documentElement.setAttribute('data-theme', mode);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', mode === 'dark' ? '#0b0e14' : '#eef2f6');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, mode);
    } catch {
      // Ignore storage access errors.
    }
  }

  toggleTheme(): void {
    this.applyTheme(this.theme() === 'dark' ? 'light' : 'dark');
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  selectCategory(category: ProjectCategory): void {
    this.selectedCategory.set(category);
    this.selectedSkillFilter.set(null);
  }

  projectMatchesSkill(project: ProjectItem, skill: string): boolean {
    const token = skill.toLowerCase().replace(/[^a-z0-9]/g, '');
    const corpus = [
      ...project.primaryTech,
      ...project.highlights,
      ...project.technologyGroups.flatMap((group) => group.items),
    ]
      .join(' ')
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '');
    if (token === 'responsiveui' || token === 'html5' || token === 'css3') {
      return corpus.includes('html') || corpus.includes('css') || corpus.includes('ui');
    }
    if (token === 'figmauiux' || token === 'figma') {
      return corpus.includes('uiux') || corpus.includes('ui') || corpus.includes('figma');
    }
    if (token === 'restapis') {
      return corpus.includes('fastapi') || corpus.includes('api');
    }
    if (token === 'gitgithub') {
      return corpus.includes('git');
    }
    if (token === 'rendernetlify') {
      return corpus.includes('render') || corpus.includes('netlify');
    }
    return corpus.includes(token);
  }

  filterBySkill(skill: string): void {
    const matches = this.projects.filter((project) => this.projectMatchesSkill(project, skill));
    if (matches.length === 0) {
      return;
    }
    this.selectedCategory.set('All');
    this.selectedSkillFilter.set(skill);
    this.jumpToSection('projects');
  }

  clearSkillFilter(): void {
    this.selectedSkillFilter.set(null);
  }

  hasMatchingProject(skill: string): boolean {
    return this.projects.some((project) => this.projectMatchesSkill(project, skill));
  }

  jumpToSection(sectionId: string): void {
    this.closePalette();
    this.closeMobileMenu();
    requestAnimationFrame(() => {
      const el = document.getElementById(sectionId);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  // Command Palette methods
  openPalette(): void {
    this.paletteOpen.set(true);
    this.paletteQuery.set('');
    this.paletteActiveIndex.set(0);
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => {
      const input = document.getElementById('palette-search-input') as HTMLInputElement | null;
      input?.focus();
    });
  }

  closePalette(): void {
    if (!this.paletteOpen()) {
      return;
    }
    this.paletteOpen.set(false);
    this.paletteQuery.set('');
    if (!this.activeProject()) {
      document.body.style.overflow = '';
    }
  }

  updatePaletteQuery(value: string): void {
    this.paletteQuery.set(value);
    this.paletteActiveIndex.set(0);
  }

  runPaletteItem(item: PaletteItem): void {
    item.action();
  }

  onPaletteKeydown(event: KeyboardEvent): void {
    const items = this.filteredPaletteItems();
    if (!items.length) {
      return;
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.paletteActiveIndex.update((i) => (i + 1) % items.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.paletteActiveIndex.update((i) => (i - 1 + items.length) % items.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const target = items[this.paletteActiveIndex()];
      if (target) {
        this.runPaletteItem(target);
      }
    }
  }

  openCaseStudy(project: ProjectItem): void {
    this.activeProject.set(project);
    this.activeSlideIndex.set(0);
    document.body.style.overflow = 'hidden';
  }

  closeCaseStudy(): void {
    this.activeProject.set(null);
    this.activeSlideIndex.set(0);
    document.body.style.overflow = '';
  }

  prevSlide(): void {
    const total = this.modalSlides().length;
    if (total < 2) {
      return;
    }
    this.activeSlideIndex.update((i) => (i - 1 + total) % total);
  }

  nextSlide(): void {
    const total = this.modalSlides().length;
    if (total < 2) {
      return;
    }
    this.activeSlideIndex.update((i) => (i + 1) % total);
  }

  goToSlide(index: number): void {
    this.activeSlideIndex.set(index);
  }

  private scrollToContactForm(): void {
    this.inquiryStatus.set('idle');
    this.inquiryError.set('');
    this.closeCaseStudy();
    this.closeMobileMenu();

    requestAnimationFrame(() => {
      const contactSection = document.getElementById('contact');
      contactSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const nameInput = document.getElementById('contact-name') as HTMLInputElement | null;
      window.setTimeout(() => nameInput?.focus({ preventScroll: true }), 420);
    });
  }

  onCardPointerMove(event: PointerEvent): void {
    const card = event.currentTarget as HTMLElement | null;
    if (!card || event.pointerType === 'touch') {
      return;
    }
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    card.style.setProperty('--my', `${event.clientY - rect.top}px`);
  }

  startSimilarProject(projectType: ProjectTypeOption, projectName?: string): void {
    this.selectedProjectType.set(projectType);
    if (projectName && !this.projectMessage().trim()) {
      this.projectMessage.set(
        `I’d like to build something similar to "${projectName}". Here are my goals: `,
      );
    }
    this.inquiryStatus.set('idle');
    this.inquiryError.set('');
    this.closeCaseStudy();
    this.closeMobileMenu();

    requestAnimationFrame(() => {
      const contactSection = document.getElementById('contact');
      contactSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const nameInput = document.getElementById('contact-name') as HTMLInputElement | null;
      window.setTimeout(() => nameInput?.focus({ preventScroll: true }), 420);
    });
  }

  selectProjectType(type: ProjectTypeOption): void {
    this.selectedProjectType.set(type);
    if (type === 'Other') {
      requestAnimationFrame(() => {
        const input = document.getElementById('contact-other-type') as HTMLInputElement | null;
        input?.focus({ preventScroll: true });
      });
    }
  }

  toggleFaq(index: number): void {
    this.openFaqIndex.update((current) => (current === index ? null : index));
  }

  async copyEmail(): Promise<void> {
    const copied = await this.writeToClipboard(this.profile.email);
    if (copied) {
      this.emailCopied.set(true);
      window.setTimeout(() => this.emailCopied.set(false), 2200);
    }
  }

  async copyComposedMessage(): Promise<void> {
    const copied = await this.writeToClipboard(this.composedMessageText());
    if (copied) {
      this.messageCopied.set(true);
      window.setTimeout(() => this.messageCopied.set(false), 2200);
    }
  }

  private async writeToClipboard(text: string): Promise<boolean> {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // Fallback below.
    }

    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  }

  async submitInquiry(event: SubmitEvent): Promise<void> {
    event.preventDefault();
    const form = event.currentTarget;

    if (!(form instanceof HTMLFormElement) || !form.reportValidity()) {
      return;
    }

    const name = this.senderName().trim();
    const email = this.senderEmail().trim();
    const message = this.projectMessage().trim();

    if (!name || !email || !message) {
      this.inquiryError.set('Please fill in your name, email address, and project details.');
      this.inquiryStatus.set('error');
      return;
    }

    if (this.selectedProjectType() === 'Other' && !this.customProjectType().trim()) {
      this.inquiryError.set('Please specify what your project is related to.');
      this.inquiryStatus.set('error');
      return;
    }

    this.inquiryError.set('');

    if (this.config.formEndpoint) {
      this.inquiryStatus.set('submitting');
      try {
        const response = await fetch(this.config.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name,
            email,
            projectType: this.resolvedProjectType(),
            timeline: this.selectedTimeline(),
            message,
          }),
        });
        if (!response.ok) {
          throw new Error('Request failed');
        }
        this.inquiryStatus.set('sent');
      } catch {
        this.inquiryError.set(
          'Could not submit directly right now. Use one of the quick send buttons below instead.',
        );
        this.inquiryStatus.set('ready');
      }
      return;
    }

    this.inquiryStatus.set('ready');
  }

  resetInquiry(): void {
    this.inquiryStatus.set('idle');
    this.inquiryError.set('');
    this.customProjectType.set('');
    this.senderName.set('');
    this.senderEmail.set('');
    this.projectMessage.set('');
    this.selectedTimeline.set(TIMELINE_OPTIONS[1]);
  }

  editInquiry(): void {
    this.inquiryStatus.set('idle');
    this.inquiryError.set('');
  }

  getMockupUrl(project: ProjectItem): string {
    try {
      return new URL(project.liveUrl).host;
    } catch {
      return project.shortTitle;
    }
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    const y = window.scrollY || 0;
    const maxScroll = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight,
    );
    this.scrolled.set(y > 24);
    this.scrollProgress.set(maxScroll > 0 ? Math.min(100, (y / maxScroll) * 100) : 0);
    this.showFloatingCta.set(y > 420 && !this.contactVisible());
  }

  private async loadGitHubSnapshot(): Promise<void> {
    const username = this.config.githubUsername;
    if (!username || typeof fetch === 'undefined') {
      return;
    }
    const userAgent = typeof navigator !== 'undefined' ? navigator.userAgent : '';
    if (userAgent.includes('jsdom')) {
      return;
    }

    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${encodeURIComponent(username)}`),
        fetch(
          `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=6`,
        ),
      ]);

      if (userRes.ok) {
        const userData = (await userRes.json()) as { public_repos?: number };
        if (typeof userData.public_repos === 'number') {
          this.githubPublicRepos.set(userData.public_repos);
        }
      }

      if (reposRes.ok) {
        const repos = (await reposRes.json()) as Array<{
          name: string;
          description: string | null;
          language: string | null;
          html_url: string;
          updated_at: string;
          stargazers_count: number;
          fork: boolean;
        }>;
        const curated = [...repos]
          .sort((a, b) => Number(a.fork) - Number(b.fork))
          .slice(0, 3)
          .map((repo) => ({
            name: repo.name,
            description: repo.description || 'Public software project on GitHub.',
            language: repo.language,
            htmlUrl: repo.html_url,
            updatedLabel: new Date(repo.updated_at).toLocaleDateString('en-US', {
              month: 'short',
              year: 'numeric',
            }),
            stars: repo.stargazers_count,
          }));
        this.githubRepos.set(curated);
      }
    } catch {
      // Offline or rate-limited — silently skip live GitHub strip.
    }
  }

  @HostListener('document:keydown', ['$event'])
  onGlobalKeydown(event: KeyboardEvent): void {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (this.paletteOpen()) {
        this.closePalette();
      } else {
        this.openPalette();
      }
      return;
    }

    if (event.key === 'Escape') {
      if (this.paletteOpen()) {
        this.closePalette();
      } else if (this.activeProject()) {
        this.closeCaseStudy();
      } else if (this.mobileMenuOpen()) {
        this.closeMobileMenu();
      }
    }
  }

  private initScrollObservers(): void {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    const prefersReducedMotion = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const host = this.hostRef.nativeElement;

    // Reveal animations
    const revealNodes = host.querySelectorAll<HTMLElement>('[data-reveal]');
    if (prefersReducedMotion) {
      revealNodes.forEach((node) => node.classList.add('is-visible'));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
      );
      revealNodes.forEach((node) => revealObserver.observe(node));
      this.destroyRef.onDestroy(() => revealObserver.disconnect());
    }

    // Active nav scroll spy
    const sectionIds = this.railSections.map((item) => item.id);
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            if (id) {
              this.activeSection.set(id);
            }
          }
          if (entry.target.getAttribute('id') === 'contact') {
            this.contactVisible.set(entry.isIntersecting);
            this.showFloatingCta.set((window.scrollY || 0) > 420 && !entry.isIntersecting);
          }
        }
      },
      { rootMargin: '-32% 0px -55% 0px', threshold: 0 },
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        sectionObserver.observe(el);
      }
    });

    this.destroyRef.onDestroy(() => {
      sectionObserver.disconnect();
      document.body.style.overflow = '';
    });
  }
}

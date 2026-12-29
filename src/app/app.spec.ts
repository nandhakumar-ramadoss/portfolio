import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the client-focused hero, proof strip, services, process, FAQ, and projects', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('.brand-name')?.textContent?.trim()).toBe('Nandhakumar R');
    expect(compiled.querySelector('h1')?.textContent).toContain('Web apps & stores');
    expect(compiled.querySelector('.availability-pill')?.textContent).toContain(
      'Available for freelance projects',
    );
    expect(compiled.querySelectorAll('.proof-item')).toHaveLength(4);
    expect(compiled.querySelectorAll('.case-study')).toHaveLength(3);
    expect(compiled.querySelectorAll('.service-card')).toHaveLength(4);
    expect(compiled.querySelectorAll('.process-card')).toHaveLength(4);
    expect(compiled.querySelectorAll('.faq-item')).toHaveLength(5);
    expect(compiled.textContent).toContain('Parking Management System');
    expect(compiled.textContent).toContain('PR Digital & Flex');
    expect(compiled.textContent).toContain('MyCare CRM');
    expect(compiled.textContent).toContain('Anna University');
    expect(compiled.querySelector('.contact-link[href="tel:+919025758346"]')).toBeTruthy();
    expect(
      compiled.querySelector('.contact-link[href="mailto:nandhu.rk01007@gmail.com"]'),
    ).toBeTruthy();
    expect(compiled.querySelector('a[href^="https://wa.me/919025758346"]')).toBeTruthy();
  });

  it('should filter projects by category', async () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    fixture.detectChanges();

    app.selectCategory('E-commerce');
    fixture.detectChanges();
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelectorAll('.case-study')).toHaveLength(1);
    expect(fixture.nativeElement.textContent).toContain('PR Digital & Flex');

    app.selectCategory('All');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('.case-study')).toHaveLength(3);
  });

  it('should open and close the case study modal', async () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.modal-dialog')).toBeNull();
    app.openCaseStudy(app.projects[0]);
    fixture.detectChanges();
    await fixture.whenStable();

    const modal = fixture.nativeElement.querySelector('.modal-dialog') as HTMLElement;
    expect(modal).toBeTruthy();
    expect(modal.textContent).toContain('Parking Management System');
    expect(modal.textContent).toContain('SQLAlchemy');

    app.closeCaseStudy();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.modal-dialog')).toBeNull();
  });

  it('should toggle FAQ items and theme mode', async () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    fixture.detectChanges();

    expect(app.openFaqIndex()).toBe(0);
    app.toggleFaq(2);
    expect(app.openFaqIndex()).toBe(2);
    app.toggleFaq(2);
    expect(app.openFaqIndex()).toBeNull();

    const initialTheme = app.theme();
    app.toggleTheme();
    expect(app.theme()).toBe(initialTheme === 'dark' ? 'light' : 'dark');
  });

  it('should prepare the inquiry actions on valid form submit', async () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    fixture.detectChanges();

    app.selectProjectType('E-commerce');
    app.senderName.set('Karthik');
    app.senderEmail.set('karthik@example.com');
    app.projectMessage.set('I need an online store for my print shop.');
    fixture.detectChanges();

    const form = fixture.nativeElement.querySelector('.contact-form') as HTMLFormElement;
    form.dispatchEvent(new Event('submit', { cancelable: true }));
    await fixture.whenStable();
    fixture.detectChanges();

    expect(app.inquiryStatus()).toBe('ready');
    expect(fixture.nativeElement.textContent).toContain('Your inquiry is ready to send');
    expect(
      fixture.nativeElement.querySelector('a[href^="https://mail.google.com/mail/?view=cm"]'),
    ).toBeTruthy();
    expect(fixture.nativeElement.querySelector('a[href^="mailto:nandhu.rk01007@gmail.com"]')).toBeTruthy();
  });

  it('should show a custom topic input when Other is selected and include it in the inquiry', async () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('#contact-other-type')).toBeNull();

    app.selectProjectType('Other');
    fixture.detectChanges();
    await fixture.whenStable();

    const otherInput = fixture.nativeElement.querySelector('#contact-other-type') as HTMLInputElement;
    expect(otherInput).toBeTruthy();

    app.customProjectType.set('Inventory Automation');
    app.senderName.set('Meena');
    app.senderEmail.set('meena@example.com');
    app.projectMessage.set('Looking to automate stock updates.');
    fixture.detectChanges();

    expect(app.resolvedProjectType()).toBe('Other — Inventory Automation');
    expect(app.composedEmailSubject()).toContain('Other — Inventory Automation');
    expect(app.composedMessageText()).toContain('Project type: Other — Inventory Automation');

    const form = fixture.nativeElement.querySelector('.contact-form') as HTMLFormElement;
    form.dispatchEvent(new Event('submit', { cancelable: true }));
    await fixture.whenStable();
    fixture.detectChanges();

    expect(app.inquiryStatus()).toBe('ready');
    expect(app.composedGmailUrl()).toContain(encodeURIComponent('Inventory Automation'));
    expect(app.composedWhatsappUrl()).toContain(encodeURIComponent('Inventory Automation'));
  });

  it('should cycle slides inside the case study modal carousel', async () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    fixture.detectChanges();

    app.openCaseStudy(app.projects[0]);
    fixture.detectChanges();
    expect(app.activeSlideIndex()).toBe(0);
    expect(app.modalSlides()).toHaveLength(3);

    app.nextSlide();
    expect(app.activeSlideIndex()).toBe(1);
    app.prevSlide();
    expect(app.activeSlideIndex()).toBe(0);
    app.goToSlide(2);
    expect(app.activeSlideIndex()).toBe(2);
  });

  it('should support skill filtering, command palette, audience strip, and guarantees without removed sections', async () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('#live-demo')).toBeNull();
    expect(fixture.nativeElement.querySelector('#scope')).toBeNull();
    expect(fixture.nativeElement.querySelectorAll('.audience-item')).toHaveLength(3);
    expect(fixture.nativeElement.querySelectorAll('.guarantee-item')).toHaveLength(4);

    app.filterBySkill('PostgreSQL');
    expect(app.selectedSkillFilter()).toBe('PostgreSQL');
    expect(app.filteredProjects().length).toBeGreaterThanOrEqual(1);
    app.clearSkillFilter();
    expect(app.selectedSkillFilter()).toBeNull();

    app.openPalette();
    expect(app.paletteOpen()).toBe(true);
    app.updatePaletteQuery('whatsapp');
    expect(app.filteredPaletteItems().some((item) => item.label.includes('WhatsApp'))).toBe(true);
    app.closePalette();
    expect(app.paletteOpen()).toBe(false);
  });
});

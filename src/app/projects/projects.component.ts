import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { PROJECTS, PERSONAL_PROJECTS } from './project-data';
import { Chapter, Project, PersonalProject } from './project.model';

/** Tags that describe the kind of work rather than a language. */
const TYPE_TAGS = ['Research', 'Experiment', 'Game'];

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss']
})
export class ProjectsComponent implements OnInit, OnDestroy {
  activeTab: 'academic' | 'personal' = 'personal';

  readonly personalCount = PERSONAL_PROJECTS.length;
  readonly academicCount = PROJECTS.length;

  // Academic
  projects: Project[] = PROJECTS;
  filteredProjects: Project[] = PROJECTS;
  searchQuery = '';
  selectedType = 'All';
  selectedLanguage = 'All';
  availableTypes: string[] = [];
  availableLanguages: string[] = [];

  // Personal
  personalProjects: PersonalProject[] = PERSONAL_PROJECTS;
  selectedPersonalProject: PersonalProject | null = null;
  /** Which way the page swipes when the open product changes; null when a product is opened from the list. */
  swipe: 'next' | 'prev' | null = null;
  /** Flips on every step so the swipe restarts even when two steps go the same way. */
  swipeAlt = false;

  private paramsSub?: Subscription;

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    const types = new Set<string>();
    const languages = new Set<string>();
    this.projects.forEach(p => (p.languages || []).forEach(tag => (TYPE_TAGS.includes(tag) ? types : languages).add(tag)));
    this.availableTypes = Array.from(types).sort();
    this.availableLanguages = Array.from(languages).sort();

    // The URL is the source of truth for the tab and the open project, so Back and sharing work.
    this.paramsSub = this.route.queryParams.subscribe(params => {
      this.activeTab = params['tab'] === 'academic' ? 'academic' : 'personal';
      const id = params['project'];
      const previous = this.selectedPersonalProject;
      const next = id ? (this.personalProjects.find(p => p.id === id) ?? null) : null;
      if (!previous || !next) {
        this.swipe = null;
      } else if (previous.id !== next.id) {
        // Derived from the two positions, so the browser's Back and Forward swipe the right way too.
        const count = this.personalProjects.length;
        const steps = (this.personalProjects.indexOf(next) - this.personalProjects.indexOf(previous) + count) % count;
        this.swipe = steps <= count / 2 ? 'next' : 'prev';
        this.swipeAlt = !this.swipeAlt;
      }
      this.selectedPersonalProject = next;
    });
  }

  ngOnDestroy(): void {
    this.paramsSub?.unsubscribe();
  }

  /* ====== Tabs ====== */
  switchTab(tab: 'academic' | 'personal'): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab, project: null },
      queryParamsHandling: 'merge'
    });
  }

  /* ====== Personal ====== */
  trackById(_: number, project: PersonalProject): string {
    return project.id;
  }

  /** The product `offset` steps from the open one, wrapping at the ends. */
  neighbour(offset: number): PersonalProject {
    const count = this.personalProjects.length;
    const index = this.personalProjects.findIndex(p => p.id === this.selectedPersonalProject?.id);
    return this.personalProjects[(index + offset + count) % count];
  }

  stepProduct(offset: number): void {
    if (this.selectedPersonalProject) {
      this.selectPersonalProject(this.neighbour(offset));
    }
  }

  trackByChapter(_: number, chapter: Chapter): string {
    return chapter.id;
  }

  selectPersonalProject(project: PersonalProject | null): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab: 'personal', project: project ? project.id : null },
      queryParamsHandling: 'merge'
    });
  }

  /* ====== Academic filters ====== */
  get hasActiveFilters(): boolean {
    return this.searchQuery.trim() !== '' || this.selectedType !== 'All' || this.selectedLanguage !== 'All';
  }

  filterProjects(): void {
    const q = this.searchQuery.trim().toLowerCase();
    this.filteredProjects = this.projects.filter(project => {
      const tags = project.languages || [];
      const matchesSearch = !q || project.title.toLowerCase().includes(q) || project.description.toLowerCase().includes(q);
      const matchesType = this.selectedType === 'All' || tags.includes(this.selectedType);
      const matchesLang = this.selectedLanguage === 'All' || tags.includes(this.selectedLanguage);
      return matchesSearch && matchesType && matchesLang;
    });
  }

  onSearchChange(): void {
    this.filterProjects();
  }

  /** A token toggles: picking the active one again clears that facet. */
  onTypeSelect(type: string): void {
    this.selectedType = this.selectedType === type ? 'All' : type;
    this.filterProjects();
  }

  onLanguageSelect(lang: string): void {
    this.selectedLanguage = this.selectedLanguage === lang ? 'All' : lang;
    this.filterProjects();
  }

  clearFilters(): void {
    this.searchQuery = '';
    this.selectedType = 'All';
    this.selectedLanguage = 'All';
    this.filterProjects();
  }

  getLanguageIconClass(language: string): string {
    const icons: { [key: string]: string } = {
      'JavaScript': 'devicon-javascript-plain',
      'HTML': 'devicon-html5-plain',
      'CSS': 'devicon-css3-plain',
      'Java': 'devicon-java-plain',
      'JavaFX': 'devicon-java-plain',
      'Spring': 'devicon-spring-plain',
      'TypeScript': 'devicon-typescript-plain',
      'Angular': 'devicon-angularjs-plain',
      'Python': 'devicon-python-plain',
      'C++': 'devicon-cplusplus-plain',
      'C': 'devicon-c-plain',
      'SQL': 'devicon-mysql-plain',
      'NoSQL': 'devicon-mongodb-plain',
      'Node.js': 'devicon-nodejs-plain',
      'Flutter': 'devicon-flutter-plain',
      'PostgreSQL': 'devicon-postgresql-plain',
      'Next.js': 'devicon-nextjs-original',
      'React': 'devicon-react-original',
      'Tailwind CSS': 'devicon-tailwindcss-plain',
      'Framer Motion': 'fas fa-film',
      'D3': 'devicon-d3js-plain',
      'Nodemailer': 'fas fa-envelope',
      'Research': 'fas fa-microscope',
      'Experiment': 'fas fa-flask',
      'Game': 'fas fa-gamepad'
    };
    return icons[language] || 'devicon-devicon-plain';
  }
}

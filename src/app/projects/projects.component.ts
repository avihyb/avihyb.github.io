import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { PROJECTS, PERSONAL_PROJECTS } from './project-data';
import { Chapter, Project, PersonalProject } from './project.model';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss']
})
export class ProjectsComponent implements OnInit, OnDestroy {
  activeTab: 'academic' | 'personal' = 'personal';

  // Academic
  readonly projects: Project[] = PROJECTS;
  filteredProjects: Project[] = PROJECTS;
  /** Only tags shared by two or more projects: a filter that returns one row is just a link to it. */
  readonly filters: string[] = this.sharedTags();
  selectedTag: string | null = null;
  /** Names the rows while a filter runs, so each one glides to its new place. */
  filtering = false;

  // Personal
  readonly personalProjects: PersonalProject[] = PERSONAL_PROJECTS;
  selectedPersonalProject: PersonalProject | null = null;

  private filterRun?: Promise<void>;
  private paramsSub?: Subscription;

  constructor(private route: ActivatedRoute, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    // The URL is the source of truth for the tab and the open project, so Back and sharing work.
    this.paramsSub = this.route.queryParams.subscribe(params => {
      this.activeTab = params['tab'] === 'academic' ? 'academic' : 'personal';
      this.selectedPersonalProject = this.personalProjects.find(p => p.id === params['project']) ?? null;
    });
  }

  ngOnDestroy(): void {
    this.paramsSub?.unsubscribe();
  }

  trackById(_: number, item: PersonalProject | Chapter): string {
    return item.id;
  }

  trackByTitle(_: number, project: Project): string {
    return project.title;
  }

  /** The spec rows of the open product, shown beside the text. */
  factsOf(product: PersonalProject): { label: string; text: string }[] {
    return product.chapters.flatMap(chapter => chapter.facts ?? []);
  }

  /** The product after this one, wrapping at the end. */
  after(product: PersonalProject): PersonalProject {
    return this.personalProjects[(this.personalProjects.indexOf(product) + 1) % this.personalProjects.length];
  }

  /** Picking the active tag again clears it. */
  onTagSelect(tag: string): void {
    const apply = () => {
      this.selectedTag = this.selectedTag === tag ? null : tag;
      this.filteredProjects = this.projects.filter(p => !this.selectedTag || p.languages.includes(this.selectedTag));
      this.cdr.detectChanges();
    };
    const doc = document as Document & { startViewTransition?: (update: () => void) => { ready: Promise<void>; finished: Promise<void> } };
    if (!doc.startViewTransition) {
      apply();
      return;
    }
    this.filtering = true;
    document.documentElement.classList.add('in-place');
    this.cdr.detectChanges();
    const run = doc.startViewTransition(apply);
    run.ready.catch(() => {}); // rejects when the next click skips this run
    // a second click skips the first run; only the last one to finish clears the names
    this.filterRun = run.finished;
    run.finished.finally(() => {
      if (this.filterRun === run.finished) {
        this.filtering = false;
        document.documentElement.classList.remove('in-place');
      }
    });
  }

  private sharedTags(): string[] {
    const tags = PROJECTS.flatMap(p => p.languages);
    return Array.from(new Set(tags)).filter(tag => tags.filter(t => t === tag).length > 1).sort();
  }
}

import { Component, OnDestroy, OnInit } from '@angular/core';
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

  readonly projects: Project[] = PROJECTS;
  readonly personalProjects: PersonalProject[] = PERSONAL_PROJECTS;
  selectedPersonalProject: PersonalProject | null = null;
  /** Which chapter of the open product is showing. */
  openChapter = 0;

  private paramsSub?: Subscription;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    // The URL is the source of truth for the tab and the open project, so Back and sharing work.
    this.paramsSub = this.route.queryParams.subscribe(params => {
      this.activeTab = params['tab'] === 'academic' ? 'academic' : 'personal';
      this.selectedPersonalProject = this.activeTab === 'personal'
        ? this.personalProjects.find(p => p.id === params['project']) ?? null
        : null;
      this.openChapter = 0;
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

  /** The spec rows of a product, shown as one strip under its header. */
  factsOf(product: PersonalProject): { label: string; text: string }[] {
    return product.chapters.flatMap(chapter => chapter.facts ?? []);
  }

  stackOf(product: PersonalProject): string {
    return this.factsOf(product).find(fact => fact.label === 'Stack')?.text ?? '';
  }

  /** The arrow keys walk the chapters, as in any set of tabs. */
  onChapterKey(event: KeyboardEvent): void {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    if (!step) {
      return;
    }
    event.preventDefault();
    const tabs = (event.currentTarget as HTMLElement).querySelectorAll<HTMLElement>('[role="tab"]');
    this.openChapter = (this.openChapter + step + tabs.length) % tabs.length;
    tabs[this.openChapter].focus();
  }
}

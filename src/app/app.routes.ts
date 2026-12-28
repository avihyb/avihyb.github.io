import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ProjectsComponent } from './projects/projects.component';
import { ContactComponent } from './contact/contact.component';
import { PrivacyComponent } from './privacy/privacy.component';

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent, title: 'Avihay Ben David | Full Stack Developer' },
  { path: 'projects', component: ProjectsComponent, title: 'Projects | Avihay Ben David' },
  { path: 'contact', component: ContactComponent, title: 'Contact | Avihay Ben David' },
  { path: 'privacy', component: PrivacyComponent, title: 'Privacy | Avihay Ben David' },
  { path: '**', redirectTo: 'home' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'top', anchorScrolling: 'enabled', onSameUrlNavigation: 'reload', enableViewTransitions: true })],
  exports: [RouterModule]
})
export class AppRoutingModule { }

import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { AppRoutingModule } from './app.routes';
import { HomeComponent } from './home/home.component';
import { ProjectsComponent } from './projects/projects.component';
import { ContactComponent } from './contact/contact.component';
import { SpotlightDirective } from './shared/spotlight.directive';
import { MagnetDirective } from './shared/magnet.directive';
import { WorkNoteComponent } from './shared/work-note/work-note.component';
import { RouteReuseStrategy } from '@angular/router';
import { ReloadRouteReuseStrategy } from './shared/reload-route-reuse.strategy';
import { ProductArtComponent } from './projects/product-art/product-art.component';

@NgModule({
  declarations: [
    AppComponent,
    ProjectsComponent,
    ContactComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HomeComponent,
    ProductArtComponent,
    WorkNoteComponent,
    SpotlightDirective,
    MagnetDirective
  ],
  providers: [{ provide: RouteReuseStrategy, useExisting: ReloadRouteReuseStrategy }],
  bootstrap: [AppComponent]
})
export class AppModule { }

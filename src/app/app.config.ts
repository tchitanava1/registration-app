import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app.routes';
import { AppComponent } from './app';

@NgModule({
  imports: [BrowserModule, AppRoutingModule, AppComponent],
  bootstrap: [AppComponent],
})
export class AppConfig {}

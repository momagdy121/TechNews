import { Component } from '@angular/core';

import { HomeFooter } from './footer/home-footer';
import { HomeNavbar } from './navbar/home-navbar';
import { Post } from './post.model';
import { HomePosts } from './posts/home-posts';
import { HomeSubmitForm } from './submit-form/home-submit-form';

@Component({
  selector: 'app-home',
  imports: [HomeNavbar, HomeSubmitForm, HomePosts, HomeFooter],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  post?: Post;

  onPostSubmitted(post: Post): void {
    this.post = post;
  }
}

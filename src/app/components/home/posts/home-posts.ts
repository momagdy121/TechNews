import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';

import { Post } from '../post.model';

@Component({
  selector: 'app-home-posts',
  imports: [],
  templateUrl: './home-posts.html',
})
export class HomePosts implements OnChanges {
  @Input() post?: Post;

  posts: Post[] = [
    {
      title: 'OpenAI Unveils GPT-5 with Major Capabilities Upgrade',
      description:
        'OpenAI has officially announced GPT-5, the latest addition to its powerful language model series.',
    },
    {
      title: 'iPhone 16 Leaks: What to Expect This September',
      description:
        'New leaks suggest Apple’s iPhone 16 will bring significant camera improvements and a new A18 chip.',
    },
    {
      title: 'Top 10 JavaScript Frameworks in 2024',
      description:
        'A look at the most popular JavaScript frameworks developers should learn this year.',
    },
  ];

  ngOnChanges(changes: SimpleChanges): void {
    const next = changes['post']?.currentValue as Post | undefined;
    const title = next?.title?.trim() ?? '';
    const description = next?.description?.trim() ?? '';
    if (title.length >= 3 && description.length >= 10) {
      this.posts = [{ title, description }, ...this.posts];
    }
  }
}

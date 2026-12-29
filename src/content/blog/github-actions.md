---
author: Danielle Heberling
pubDatetime: 2020-10-25T22:12:03.284Z
title: Using GitHub Actions to Build a Self Updating README
slug: github-actions
description: Using GitHub Actions to Build a Self Updating README
tags: ["devops", "tutorial"]
---

## The Project Idea

A few months ago, GitHub enabled the ability to add a README section to your profile in addition to the pinned repositories.

Personally, I find this pretty exciting. I'm sure many other software engineers can relate that we have some throwaway projects and things that we built years ago on our profiles that don't fully reflect the big picture of our abilities or what we're currently into building. This gives us an extra place where we can highlight whatever we find important that we want to convey to people looking at our GitHub profile.

I decided to embark on the journey of getting mine set up and wanted the following:

- Work information (past and present)
- Interests within the Software Engineering realm i.e. what languages, frameworks, etc I enjoy
- What I'm currently excited about learning
- Links to my website and twitter
- Showcase my three most recent blog posts

## Getting Started Building

GitHub makes this pretty easy to get set up...with that said, you can make this as hard or as easy as you choose. It is definitely easy to add complication to make things challenging.

The base idea is that you create a repository named the same as your username, add a `README.md`, and anything you put in that `README.md` file will be showcased on the main page of your profile for others to see. I got that part done pretty fast and added some emojis to make it fun.

## Going Beyond Markdown

I decided I didn't want to manually update my `README` file every time I published a new post. I decided to automate it in order to ensure my three most recently published blog posts were showcased. Because I wanted a relatively lightweight solution that would be quick to implement, I decided to try out GitHub actions.

So the idea was to set up a job that runs once a day that does the following:

- Clones my repository code
- Sets up Node (my preferred language for this task)
- Runs a script that
  - Pulls down my three most recent post titles and links from my blog's rss feed
  - Replaces the links in the current README file with the new information
- If there are changes, push up the changes

## Setting up the Job

In my repo, I clicked actions and set up a new workflow. This consisted of adding a `.yml` file to `.github/workflows` in my `deeheber` repo. GitHub had tons of examples for me to take a look through and the syntax was quicker to pick up than say something like AWS CloudFormation.

In the end that file was pretty readable and looked like this

```yaml
name: Build README

on:
  workflow_dispatch:
  schedule:
    - cron: "30 15 * * *"

jobs:
  build:
    runs-on: ubuntu-latest

    steps:
      - name: Check out repo
        uses: actions/checkout@v2
      - name: Use Node
        uses: actions/setup-node@v1
        with:
          node-version: "12.x"
      - name: Install node dependencies
        run: npm install
      - name: Check for RSS feed updates
        run: npm run scrape
      - name: Commit and push if changed
        run: |-
          git diff
          git config --global user.email "actions@users.noreply.github.com"
          git config --global user.name "README-bot"
          git add -A
          git commit -m "Updated content" || exit 0
          git push
```

Even if you aren't familiar with the syntax, I think you can for the most part tell what each step is doing. This gets positive marks in my book.

The `workflow_dispatch` event allowed me to go into the GitHub UI under actions and hit a button to manually run this job to test that things were working...this was super helpful in my development workflow.

Also since this action was set up under the README GitHub repo, I didn't need to worry about providing GitHub credentials to the job. It just worked ™️.

## Reflections

I am really impressed with how easy this was to get started and how quickly I was able to get something together and working. This also got me thinking that even though this is a super simple use case, that GitHub actions might be helpful for more complex cases and I might reach for them in the future.

Here's how mine turned out

![GitHub README](/assets/github-readme.png)

<a href="https://github.com/deeheber/deeheber" target="_blank" rel="noopener noreferrer">Here's my code</a> if you want to take a look and try to build something similar yourself.

I'd encourage you to check this out. Even if you aren't in the DevOps yaml writing land like I am...I think GitHub has done a fantastic job with documentation to make this approachable for newcomers.

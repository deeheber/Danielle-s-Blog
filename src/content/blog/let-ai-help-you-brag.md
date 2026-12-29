---
title: I hate bragging about myself, so I asked AI to help
author: Danielle Heberling
pubDatetime: 2026-12-29T12:00:00-08:00
description: Setting career goals for the new year? Here's how I use a brag doc and AI to keep track of the work I'll want to remember at review time.
slug: let-ai-help-you-brag
tags: ["career", "ai"]
---

It's that time of year when a lot of us are writing our self-reviews and setting goals for the new year. Depending on how your organization handles raises and promotions, your annual performance review may be your best opportunity to advocate for yourself.

I'm really bad at bragging about myself. It feels gross. Add to that the fact that the last year was a blur and I have a hard time coming up with specific examples of things I did, especially earlier in the year.

We spend a lot of time talking about how we can use AI to get more work done faster for our employers. How about we use some of those same tools to help ourselves out too?

I came across a post by Kate Pond called <a href="https://dev.to/ohkpond/the-promotion-doc-that-writes-itself-2g1i" target="_blank" rel="noopener noreferrer">The Promotion Doc That Writes Itself</a>. She wrote a Claude Code skill that asks her about her workday and saves her answers in a Markdown file.

I liked the idea enough to make my own version. I can tell you what I worked on today and who it helped without feeling the least bit weird about it. It's also a lot easier to find that Slack message from someone thanking me for helping them out today vs. 8 months from now. 😀

Here's <a href="https://github.com/deeheber/brag-doc/blob/main/.agents/skills/daily-eval/examples/example-entry.md" target="_blank" rel="noopener noreferrer">an example of a daily entry</a> with made-up data.

## What I automated

Originally I'd run a skill at the end of the day and spend a couple of minutes answering questions. It really didn't take that long. What got tedious was typing up what I did when I'd already typed most of it in Slack, Jira, GitHub, etc.

So I modified the skill and set up a scheduled task in Claude Cowork to run it on weekday afternoons. It checks my Slack status to see if I'm out of the office. If I am, it leaves me alone.

Otherwise it looks at my standup update, other Slack messages I sent that day, Jira tickets I touched, Confluence pages I edited and PRs I opened or reviewed. It takes a first pass at writing up my day and saves it as a draft.

I did have to tell it to take my standup update with a grain of salt. What I say I'm going to work on in the morning and what I actually get around to doing can be two very different things.

A little later I get a Slack reminder to go over the draft. I correct anything it got wrong and fill in the blanks. If someone thanked me in Slack, it'll flag that for me to take a look at too.

If you're thinking about doing something similar, check with your employer first. Having the OK to use an AI tool at work doesn't necessarily mean you have the OK to give it access to Slack or your codebase.

## Using it to advocate for yourself

I also set up a skill that knows what questions my employer asks on our annual review. Given a year's worth of examples, I can ask Claude Code or Codex which ones make the strongest case for each question and why.

I'd also ask it to point me back to the original entries. I want to double-check what it's giving me and include links to the work where I can.

Anecdotally, I've noticed that as I've progressed in my engineering career, more of my time is spent doing things that are difficult to quantify in a performance review. Maybe you helped unblock another team, mentored someone or caught a potential production issue during an architecture review. A lot of that work doesn't show up in your GitHub contribution graph.

If I can't remember all the things I did, I certainly don't expect my manager to. They're busy and depending on the size of your org, the folks making decisions about raises and promotions may have very little visibility into your day-to-day work. In my opinion, it's in your best interest to hand them specific examples of how awesome you are, backed up by data, on a silver platter.

You can also use your entries to prep for those “Tell me about a time when…” interview questions. Just be mindful of what you can share outside your company.

## Want to try it?

I open sourced my first pass at this as <a href="https://github.com/deeheber/brag-doc" target="_blank" rel="noopener noreferrer">brag-doc</a>. It's the manual version. You run one skill to log your day and another to draft your review. You don't need to connect any of your work accounts.

I wrote this with software engineers in mind, but you don't have to be one to use it. Both skills are Markdown files, so you can edit the questions to fit your role.

I added the automations I mentioned above to my private repo. There's a bunch of work stuff in there that I can't share, but if you're interested in seeing how I set it up, let me know! I'd be happy to strip out the private info and share an example.

**Please keep your data private.** Check your employer's policies around where you can store work information and what you're allowed to share with AI tools. That includes your journal entries, feedback and past reviews.

The <a href="https://github.com/deeheber/brag-doc#readme" target="_blank" rel="noopener noreferrer">README</a> walks you through setting up a private copy and using both skills with Claude Code or Codex. Once you're set up you can just say “Let's log today's wins.”

I'd recommend starting with the manual version and seeing what works for you. If you find yourself doing the same tedious thing over and over again like I did, automate it!

If you're setting professional development goals for the new year, you could also add those to your repo and periodically check in on your progress.

I know I'm not the only one who struggles with this, so hopefully sharing what's been working for me will help someone else out too. 😀

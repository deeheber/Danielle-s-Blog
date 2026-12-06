---
title: Humans building for humans
author: Danielle Heberling
pubDatetime: 2026-12-06T12:00:00-08:00
description: Reflections from my sixth AWS re:Invent on shipping AI agents, learning from the people who operate our software, and making room for someone new.
slug: humans-building-for-humans
draft: false
tags: ["community", "ai", "aws", "career", "opinion"]
---

I just got back from my sixth AWS re:Invent. It felt like a week in a parallel universe, in a good way. I got to nerd out about automating platform security with people who are just as into it as I am. I didn't have to explain why that work matters. I could just ask, “How does your team do it?”

![A giant re:Invent keynote screen shows ‘US West (Oregon)’ over a snowy mountain range.](/assets/reinvent-keynote-us-west-oregon.jpg)

This year I wanted to know what it takes to ship an AI agent to production. <a href="https://aws.amazon.com/blogs/aws/aws-builds-for-more-ambitious-agents/" target="_blank" rel="noopener noreferrer">AWS previewed ways</a> to give an agent its own identity with IAM, set a per-user budget for model calls with Amazon Bedrock Gateway, and check tool calls against rules with AWS Greenlight. If we put an agent in our deployment pipeline, we'd still have to decide what it could do on its own and which steps, if any, need a human sign-off.

Before asking an AI tool to automate a deployment approval, I'd sit with the person who clicks the button. What do they check? Maybe they're catching a problem we could write a test for. Maybe the approval is left over from a problem we fixed months ago. In that case, we could remove the step altogether.

In my notes I wrote, “Are we all just Claude conductors now?” I like writing code, but I care more about whether I've made deploys any better for the person clicking that button.

That's where I'm cautiously optimistic about AI. If it saves me time writing code, I'd like to spend some of that time with the people who use and operate what I build.

I've been bringing my own questions to re:Invent for years. At my first one, I was a mid-level engineer still figuring out AWS SAM. By my sixth, I'd spoken internationally, helped build communities, and become an AWS Hero. Somehow my face ended up on the Sphere in Las Vegas. None of that was in the career plan. I kept showing up, even when I felt like I was in over my head.

![The Las Vegas Sphere at night displaying a colorful grid of AWS Heroes, with Danielle Heberling circled in the bottom row.](/assets/aws-heroes-las-vegas-sphere.jpg)

Just before re:Invent kicked off, my team built Firestarter for the Road to re:Invent hackathon. The challenge was to use an Amazon device in an unconventional way, so naturally we made an app to start arguments. Our premise was “Do you really have a healthy relationship if you aren’t fighting?”

In our demo, a couple had agreed to watch episode 3 together. When they sat down to watch, Firestarter popped up on the TV to let them know one of them had already seen it.

My job was getting that pop-up onto a Fire TV Stick. A helper suggested I build for Vega OS. Halfway through, it turned out our older Fire TV Sticks ran Fire OS, so I switched to building an Android APK. We didn’t win, but we had a great time together.

![Five members of the Firestarter team pose on the Road to re:Invent stage with a purple foam finger.](/assets/firestarter-hackathon-team.jpg)

If I could give myself one piece of advice before my first re:Invent, it would be “Be open to talking to anyone.” I don't need to recognize someone's name or know their job title to ask what they're working on. I'm happy to share what I've learned without expecting anything in return.

If you see someone hovering at the edge of your group at the next meetup, make a little room. Tell them what you were talking about so they can jump in, too.

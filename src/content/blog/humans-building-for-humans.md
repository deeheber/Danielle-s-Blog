---
title: Humans building for humans
author: Danielle Heberling
pubDatetime: 2026-12-06T12:00:00-08:00
description: Reflections from my sixth AWS re:Invent on shipping AI agents, learning from the people who operate our software, and making room for someone new.
slug: humans-building-for-humans
draft: true
tags: ["community", "ai", "aws", "career", "opinion"]
---

I just got back from my sixth AWS re:Invent. It felt like a week in a parallel universe, in a good way. I got to nerd out about automating platform security with people who are just as into it as I am. I didn't have to explain why that work matters. I could just ask, “How does your team do it?”

This year I wanted to know what it takes to ship an AI agent to production. [AWS previewed ways](https://aws.amazon.com/blogs/aws/aws-builds-for-more-ambitious-agents/) to give an agent its own identity with IAM, set a per-user budget for model calls with Amazon Bedrock Gateway, and check tool calls against rules with AWS Greenlight. If we put an agent in our deployment pipeline, we'd still have to decide what it could do on its own and which steps, if any, need a human sign-off.

Before asking an AI tool to automate a deployment approval, I'd sit with the person who clicks the button. What do they check? Maybe they're catching a problem we could write a test for. Maybe the approval is left over from a problem we fixed months ago. In that case, we could remove the step altogether.

In my notes I wrote, “Are we all just Claude conductors now?” I like writing code, but I care more about whether I've made deploys any better for the person clicking that button.

I'm cautiously optimistic about AI for much the same reason. If it saves me time writing code, I'd like to spend some of that time with the people who use and operate what I build.

I like being on the other side of that conversation, too. I went to my first re:Invent as a mid-level engineer still figuring out AWS SAM. By my sixth, I'd spoken internationally, helped build communities, and become an AWS Hero. Somehow my face ended up on the Sphere in Las Vegas. None of that was in the career plan. I kept showing up, even when I felt like I was in over my head.

If I could give myself one piece of advice before my first re:Invent, it would be “Be open to talking to anyone.” I don't need to recognize someone's name or know their job title to ask what they're working on. I'm happy to share what I've learned without expecting anything in return.

If you see someone hovering at the edge of your group at the next meetup, make a little room. Tell them what you were talking about so they can jump in, too.

# Sprig: Product Requirements Document

|                  |                    |
| ---------------- | ------------------ |
| **Status**       | Draft, in progress |
| **Last updated** | 2026-12-14         |
| **Owner**        | _your name_        |

## Overview

Sprig is a web app for planning a small garden: define your location, lay out your plots, select what to grow and get a planting calendar driven by your local weather and frost dates.

## Goals & Success Criteria

Home gardeners plan with seed packets, notebooks and guesswork. Planting dates depend on local frost dates and weather, which most people look up by hand each season, and plot layouts by hand without archiving.

### Goals

1.  Turn a ZIP code and plant selection into a personal planting calendar

2.  Let users lay out plots visually and see what grows where.

3.  Show weather that matters to a gardener: frost risk, cloud cover, soil temperature.

4.  Provide useful gardening guidance based on user specifics.

5.  Encourage user with positive feedback and emotional engagement.

6.  Give a first-time visitor a clear, engaging demo with no signup.

7.  Output clear date-specific checklists

### Success criteria

- User reaches the plot designer within 30 seconds of landing.

- App leads the user through the whole process and provides timeline within 5 minutes and then back to making revisions.

- The live demo is available and resets for each user.

## Audience

Beginner to intermediate personal or family gardeners with a backyard, raised beds and desire to grow their own produce. Gardeners who may have failed with planting timing in the past and desire to have a centralized date-specific checklist to simplify the timing and work during the whole growing season.

## Features

Sprig takes a new user from a location lookup to a dated checklist in a few minutes, then lets them add detail over time. Each step asks only for what is needed right now, so nobody gets stuck on details.

### Creating your garden

1.  **Your Zone**: Enter a ZIP code. Sprig displays the hardiness zone, frost dates and daylight hours.

2.  **Your Beds:** A fun, welcoming intro to the plot designer. Beds are simple shapes on a grid where one square is roughly 1ft. Loose layouts are encouraged so user doesn’t spend too much time trying to make it perfect. Allows for in-ground bed, raised bed, or grouped container plots.

3.  **Your Crops.** Pick from categories (tomatoes, peppers, etc) to drop a crop into a bed and drag its edges to size the area, or paint squares with a brush tool. The designer shows _what_ grows where, not how many plants.

4.  **Your Plan.** Sprig generates a calendar and dated checklist straight away, using typical dates for each category, so the user sees progress before every detail is set.

### Refining the plan

5.  **Crop Varieties.** Choose a variety from a reference list, or add a private custom variety with just a few values: days to maturity and weeks to start indoors before the last frost. Each planting is set to _from seed_ or _from seedling_, which decides which tasks appear.

6.  **Companion Plants.** Herbs and flowers sit on bed edges and corners as circle or diamond markers that overlap the grid. They appear in the calendar as simple, lightweight tasks.

7.  **Succession Planting.** When a crop is harvested or past its prime, option to plan the next crop for that space within the same growing season.

### Saving your garden

- Gardens save on the device automatically; every feature works without an account.

- Once the first plan is ready, Sprig offers an optional account: "Save your garden." Users sign in with an email link or with Google.

- With an account, the garden syncs between devices, and past seasons are kept to look back on next year.

### The task calendar / checklist

- **Task Types:** start indoors, harden off, transplant, direct sow, fertilize and harvest window. No watering tasks.

- **Weather:** frost forecasts and frost dates adjust the plan, and Sprig alerts the user when a frost threatens planted crops.

### Always a work in progress

- The plan can be modified at any time.

- Completed checklist items never change. When a task's ideal date has passed, it moves to today and every task after it shifts by the same amount.

- When it is too late to start a crop from seed, Sprig says so and suggests switching that planting to _from seedling_.

- Mobile first: beds and calendar are designed for a phone screen, with the beds visible alongside the calendar or one tap away.

## Demo Experience

A reviewer with three minutes and no gardening knowledge should leave having seen every major feature. The demo follows the same path as a real first run, on a phone or a laptop:

- **Landing Page:** the name, screenshot and an "Explore the demo" button. No signup.

- **Demo Garden:** opens a pre-filled garden mid-season, with beds planted and tasks scheduled.

- **Change Location:** enter any ZIP code and watch the zone, frost dates and calendar update.

- **Plot Designer:** Explore the tool by dropping in a crop into a bed, add/remove companion plants, etc.

- **Calendar:** see the dated checklist, tick off tasks.

A short guided tour (4 to 5 tooltips) highlights these steps and can be skipped. Demo data lives on the visitor's device and can be reset with one tap, so every visitor starts from the same garden.

## Architecture & Technical Requirements

Sprig is one Next.js app deployed on Vercel. The browser only talks to the Next.js server, and only server code calls external APIs or the database.

Pages are rendered on the server; only interactive parts, like the plot designer, run as client components.

### Key Technologies

- **Next.js App Router**: one codebase for frontend and backend.

- **Local-first storage:** gardens are saved in the browser's IndexedDB first, so users own their data and need no account; an optional account syncs them to the server.

- **Redux Toolkit for garden state:** beds, plantings and tasks live in one store, saved to IndexedDB, with undo and redo in the plot designer.

- **Scheduling runs in the browser:** planting dates and rescheduling are pure TypeScript functions covered by unit tests.

- **The server is a thin proxy:** it calls third-party APIs, keeps API keys private and caches responses.

- **Own crop table for planting dates:** no free API reliably provides vegetable planting times, so a typical values table will need to be created.

- **Frost dates calculated from history:** median last spring frost from 10 to 20 years of Open-Meteo data.

## Revision history

| Date       | Change                          |
| ---------- | ------------------------------- |
| 2026-12-14 | First version added to the repo |

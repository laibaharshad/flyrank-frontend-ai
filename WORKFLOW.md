# FE-03 Workflow Comparison

## Overview

For this assignment, I implemented the same React settings page twice using AI. The goal was to compare a vague prompt with a precise, structured prompt and observe how prompt quality affected the generated code and the amount of review required.

## Round 1 – Vague Prompt

The prompt was simply: "Create a React settings form with validation using Tailwind CSS."

Claude generated a single `SettingsForm.jsx` component containing the entire form and validation logic. While the component worked, the code mixed UI, validation, and state management in one place. The structure was simple but would become difficult to maintain as the project grows.

## Round 2 – Precise Prompt

The second prompt included project requirements, constraints, architecture expectations, accessibility requirements, and a verification step. Claude first produced an implementation plan, then generated a modular project structure with reusable UI components, custom hooks, validation utilities, and separate settings sections. It also reviewed its own solution, identified accessibility considerations, edge cases, and possible future improvements.

## Comparison

The vague prompt produced working code quickly but required significantly more manual review to evaluate structure and maintainability. The precise prompt took longer to generate because of the planning stage, but the resulting code was cleaner, more modular, easier to extend, and better organized. Accessibility was noticeably improved through reusable labeled inputs, ARIA attributes, and better separation of concerns. The review effort shifted from fixing architectural issues to verifying implementation details and edge cases.

## AI Mistake I Caught

During development, I accidentally created the `feature/settings-precise` branch from `main` instead of `feature/settings-vague`, which caused the React project files to be missing. I identified the issue by reviewing the Git branch history and recreated the branch from the correct base before continuing. This reinforced the importance of understanding Git workflows instead of blindly following commands.

## What I Learned

This exercise showed that investing time in writing a detailed prompt reduces the overall development and review effort. Asking the AI to plan, explain its decisions, and verify its own work produced a much higher-quality result than requesting code directly. I also gained a better understanding of modular React architecture, reusable components, validation separation, and Git branching strategies.
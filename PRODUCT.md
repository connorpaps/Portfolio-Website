# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: choose an appropriate web stack later based on the surface and deployment needs

## Users

The primary user is a recruiter who opens the website after following a link from the owner's resume. They are evaluating the owner's work and fit for an opportunity.

## Product Purpose

This is a portfolio website that showcases selected work and makes it easier for recruiters to evaluate the owner's capabilities and experience.

## Operating Context

The primary entry point is a link from the owner's resume. The experience should support a recruiter who is quickly reviewing the portfolio as part of an evaluation process.

## Capabilities and Constraints

- The product must present a portfolio showcase with six case-study entries arranged as two three-card rows and reusable long-form case-study pages.
- The homepage includes Work, About, Resume, and Contact navigation, a three-entry background section, contact information in the footer, and a dedicated Contact page.
- The website should be fast, responsive, visually appealing, and closely match the provided reference portfolio's measured topology, visual language, and interaction grammar while retaining original project identity and content.
- It is a greenfield web project; the implementation stack is delegated and currently implemented as a lightweight React/Vite site for static deployment.
- The recruiter audience and resume-linked entry context are confirmed product facts.

## Evidence on Hand

The repository currently contains six clearly labeled synthetic demo case studies and CSS-built placeholder visual canvases: Orbit Console, Signal Notes, Field Guide, Atlas Workspace, Common Ground, and North Star. No real portfolio content, project evidence, resume copy, testimonials, brand assets, or verified imagery are present yet. Future work must replace the synthetic material and must not present it as real evidence.

## Product Principles

- Make recruiter evaluation fast and clear.
- Lead with selected work and the evidence available to support it.
- Connect the portfolio experience to the resume context without making visitors reconstruct the owner's story.
- Keep product claims grounded in real work and experience.

## Accessibility & Inclusion

No product-specific accessibility requirement has been established yet.

## Open Decisions

- The owner's name, role, experience, and desired opportunities.
- Which projects, case studies, skills, and supporting materials should be included.
- The differentiating positioning or mechanism of the portfolio beyond being a showcase.
- The owner's final identity, contact links, resume destination, and verified case-study content.
- The final deployment target; Vercel-compatible static deployment is currently supported.

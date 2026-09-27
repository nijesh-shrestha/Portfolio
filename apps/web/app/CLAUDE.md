# Portfolio Refactor Plan

## Context
Convert the current multi-page portfolio into a single-page application for better user experience.

## Implementation Steps
1.  **Modify `Navbar`**
    *   Update `navLinks` to use anchor tags (`#projects`, `#playground`, `#skills`, `#about`, `#contact`) instead of routes.
    *   Implement smooth scrolling behavior using CSS (`scroll-behavior: smooth` in `globals.css`).
2.  **Modify `HomePage` (`app/page.tsx`)**
    *   Add `id` attributes to sections: `#projects`, `#playground`, `#skills`, `#about`, `#contact`.
    *   Integrate content from `app/projects/page.tsx` into the `#projects` section.
    *   Integrate content from `app/playground/page.tsx` into the `#playground` section.
    *   Create new sections for `#skills`, `#about`, `#contact`.
3.  **Enhance Styling**
    *   Introduce vibrant accents, potentially using Tailwind CSS gradients or subtle accent color variations in `globals.css`.
4.  **Cleanup**
    *   Remove unused folders: `app/projects`, `app/playground`.

## Verification
*   Verify smooth scrolling works for all navigation links.
*   Check responsive layout.
*   Ensure all sections are visible.

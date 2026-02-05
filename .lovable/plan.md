

## Fix: Testimonial Carousel Profile Picture Flash

### Problem
When the carousel rotates, you briefly see the wrong profile picture (Kevin's photo with Melanie's quote, or vice versa) for about a second before the correct one appears. This is a timing/race condition issue.

### Root Cause
The current code sets `isAnimating` to true (fading out), then after 300ms simultaneously:
- Changes `currentIndex` to the next testimonial
- Sets `isAnimating` to false (fading in)

The problem is that the fade-in animation starts before the browser has fully updated the image source, causing a brief flash of the previous image.

### Solution
Use a separate "displayed testimonial" state that only updates while the content is completely hidden. This ensures:
1. Content fades out completely
2. **While hidden**, swap to the new testimonial data
3. Then fade in with the correct image already loaded

### Technical Changes

**File: `src/components/TestimonialCarousel.tsx`**

1. Add a new state variable `displayedTestimonial` that holds the currently shown testimonial data
2. Update the animation sequence:
   - Set `isAnimating` to true (fade out begins)
   - After 300ms (fade out complete), update `displayedTestimonial` to the new testimonial
   - Add a small delay (50ms) to ensure the DOM has updated
   - Then set `isAnimating` to false (fade in begins)
3. Use `displayedTestimonial` for rendering instead of deriving from `currentIndex`

This ensures the image swap happens only when the content is fully invisible, eliminating the flash.


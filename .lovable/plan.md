

## Recreate Product Showcase Image Using AI

Use the Lovable AI image generation model to create a polished, professional version of the "AI Message Generator" product screenshot.

### Approach

1. **Create an edge function** (`generate-product-image`) that calls the Lovable AI Gateway's image generation model (`google/gemini-3-pro-image-preview` for higher quality) with the current image and a prompt to recreate it as a clean, professional product mockup.

2. **Send the current image** to the AI with an editing instruction like: "Recreate this software UI screenshot as a sharp, professional product showcase image. Make it look like a polished marketing asset with crisp text, clean layout, and high contrast. Keep the exact same UI layout, labels, and content but make everything pixel-perfect and visually refined."

3. **Save the result** as the new `src/assets/product-showcase.png`.

4. If the first result has text artifacts, we can iterate with adjusted prompts or fall back to the CSS enhancement approach.

### Technical Details

- Uses the `google/gemini-3-pro-image-preview` model (higher quality image generation)
- The edge function reads the current image, sends it for AI editing, and returns the enhanced version
- The enhanced image replaces `src/assets/product-showcase.png`
- No changes to `ExampleSection.tsx` needed beyond the image swap

### Risk

AI image models sometimes introduce text artifacts or typos when regenerating UI screenshots. If the result isn't satisfactory, we can:
- Try with a different prompt
- Fall back to CSS-based enhancements (contrast, brightness, drop-shadow filters)


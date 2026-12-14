# How to fill in your website

You only need to edit **one file, `content.js`**. Everything else builds itself from it.

## The quick way: send it to Claude
Send the text and images for one project at a time in your project thread. Claude will put them in and publish the update.

## The do-it-yourself way: on GitHub
1. **Add images.** Open the `images` folder in the repo, choose **Add file → Upload files**, and drag your images in. Use short names with no spaces, such as `thesis-hero.jpg`. JPGs around 2000px wide work best, under 1 MB each.
2. **Edit text.** Open `content.js` and click the pencil icon. Replace everything in `[square brackets]`. Keep the quote marks.
3. **Link images.** Type the file name between the quotes, for example `hero: "images/thesis-hero.jpg"`.
4. **Save.** Click **Commit changes**. The live site updates within a minute or two.

Anything still in [brackets] shows on the site highlighted in blue, so you can spot what's left to fill in.

## What each project page needs
Based on guidance from architecture recruiters, in this order:
1. **Hero image.** Your single strongest view. Most reviewers decide within 10 to 15 seconds.
2. **Summary.** Two or three sentences: what it is, who it's for and the big idea.
3. **Key facts.** Type, year, location, scale, *your* role and the tools you used.
4. **The brief.** The problem.
5. **Design thinking.** Site analysis, concept diagrams and the options you tested (the `process` images).
6. **Resolution.** Plans, sections, elevations and a detail (the `drawings` images).
7. **Images.** Renders, model photos and photographs (the `gallery` images).

## Tips
- Use 4 to 6 projects, with the strongest first rather than in date order. Make your second project different from the first in type or scale.
- Be precise about your role on group or practice work, and get the practice's permission before showing its drawings.
- Never describe yourself as an "architect" until you're ARB-registered.
- Add a CV and a short 10 to 15 page PDF portfolio to the `files` folder, then set `cv:` and `portfolioPdf:` in content.js.

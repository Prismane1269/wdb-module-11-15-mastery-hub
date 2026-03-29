const escapeHtml = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

const list = (items, className = "stack-list") =>
  `<ul class="${className}">${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;

const ordered = (items) =>
  `<ol class="numbered-list">${items.map((item) => `<li>${item}</li>`).join("")}</ol>`;

const paragraphs = (items) => items.map((item) => `<p>${item}</p>`).join("");

const chips = (items) =>
  `<div class="topic-meta">${items.map((item) => `<span class="topic-chip">${item}</span>`).join("")}</div>`;

const comparisonTable = (comparison) => {
  if (!comparison) return "";

  return `
    <div class="table-wrap">
      <table class="compare-table">
        <thead>
          <tr>${comparison.headers.map((header) => `<th>${header}</th>`).join("")}</tr>
        </thead>
        <tbody>
          ${comparison.rows
            .map(
              (row) => `
                <tr>
                  ${row.map((cell) => `<td>${cell}</td>`).join("")}
                </tr>
              `
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;
};

const codeBlock = ({ title, note, code, walkthrough, output }) => `
  <article class="code-block">
    <header>
      <span>${title}</span>
      <span>${note}</span>
    </header>
    <pre><code>${escapeHtml(code)}</code></pre>
    <div class="code-walkthrough">
      ${walkthrough ? list(walkthrough) : ""}
      ${output ? `<p><strong>Expected result:</strong> ${output}</p>` : ""}
    </div>
  </article>
`;

const exampleCard = (example) => `
  <article class="utility-panel">
    <h3>${example.title}</h3>
    ${codeBlock({
      title: example.title,
      note: example.note || "Runnable example",
      code: example.code,
      walkthrough: example.walkthrough,
      output: example.output,
    })}
  </article>
`;

const mistakeCards = (mistakes) =>
  mistakes.length
    ? `
      <section class="mistake-grid">
        ${mistakes
          .map(
            (mistake) => `
              <article class="mistake-card">
                <strong>❌ Mistake:</strong>
                <p>${mistake.wrong}</p>
                <strong>✅ Fix:</strong>
                <p>${mistake.fix}</p>
                <strong>💬 Why:</strong>
                <p>${mistake.why}</p>
              </article>
            `
          )
          .join("")}
      </section>
    `
    : "";

const topicTemplate = (topic) => `
  <details class="topic-accordion searchable" data-search="${[
    topic.label,
    topic.name,
    topic.category,
    ...topic.prerequisites,
  ].join(" ")}">
    <summary>
      <span class="topic-index">${topic.shortLabel}</span>
      <span>
        <span class="topic-title">${topic.label}: ${topic.name}</span>
        <span class="topic-summary">${topic.category} | Prerequisites: ${topic.prerequisites.join(", ")}</span>
      </span>
      <span class="topic-arrow">+</span>
    </summary>
    <div class="topic-body">
      ${chips([
        `Category: ${topic.category}`,
        `Prerequisites: ${topic.prerequisites.join(" • ")}`,
        topic.memoryHook,
      ])}
      <div class="subsection-grid">
        <section class="subsection-card">
          <h4>1. Why This Topic Matters</h4>
          ${list(topic.why)}
        </section>
        <section class="subsection-card">
          <h4>2. Explain Like I&apos;m 5</h4>
          ${paragraphs([topic.eli5])}
        </section>
        <section class="subsection-card">
          <h4>3. Formal Definition</h4>
          ${paragraphs([topic.formal])}
        </section>
        <section class="subsection-card">
          <h4>4. Under the Hood</h4>
          ${ordered(topic.underTheHood)}
        </section>
        <section class="subsection-card">
          <h4>5. Core Terminology</h4>
          ${list(topic.terminology, "term-list")}
        </section>
        <section class="subsection-card">
          <h4>6. In-Depth Foundation</h4>
          ${paragraphs(topic.foundation)}
        </section>
        <section class="subsection-card">
          <h4>7. Syntax and Structure</h4>
          ${topic.syntax ? codeBlock(topic.syntax) : "<p>No special syntax block applies here, so focus on the mental model and usage patterns.</p>"}
        </section>
        <section class="subsection-card">
          <h4>11. Common Mistakes and Gotchas</h4>
          ${mistakeCards(topic.mistakes)}
        </section>
        <section class="subsection-card">
          <h4>12. Debugging Mindset</h4>
          ${ordered(topic.debugging)}
        </section>
        <section class="subsection-card">
          <h4>13. Comparison Table</h4>
          ${comparisonTable(topic.comparison) || "<p>This concept is most useful when contrasted informally with nearby tools or patterns, which is covered in the connection section.</p>"}
        </section>
        <section class="subsection-card">
          <h4>14. How This Connects</h4>
          ${list(topic.connections)}
        </section>
        <section class="subsection-card">
          <h4>15. Best Practices and Pro Tips</h4>
          ${list(topic.bestPractices, "check-list")}
        </section>
        <section class="subsection-card">
          <h4>16. Memory Hook</h4>
          ${paragraphs([topic.memoryHook])}
        </section>
        <section class="subsection-card">
          <h4>17. Practical Usage Scenarios</h4>
          ${list(topic.scenarios)}
        </section>
        <section class="subsection-card">
          <h4>18. Mini Summary</h4>
          ${paragraphs(topic.summary)}
        </section>
        <section class="subsection-card">
          <h4>19. Quick Check Questions</h4>
          ${ordered(topic.quickCheck)}
        </section>
      </div>
      <section class="utility-panel">
        <h3>8-10. Worked Examples</h3>
        <div class="project-grid">
          ${topic.examples.map(exampleCard).join("")}
        </div>
      </section>
    </div>
  </details>
`;

const foundationTopic = {
  shortLabel: "F0",
  label: "Topic 0.0",
  name: "The Browser Pipeline and the HTML-CSS-JS Handshake",
  category: "Fundamental",
  prerequisites: ["None", "Basic file awareness"],
  why: [
    "Pricing Panel, Bootstrap, and JavaScript all sit on top of the same browser pipeline. If you do not understand the pipeline, styling bugs and script bugs feel random.",
    "Real projects constantly require you to reason about which layer is failing: structure, presentation, or behavior.",
    "Without this model, Bootstrap can feel like magic and JavaScript can feel disconnected from the page.",
  ],
  eli5:
    "Think of a webpage like a stage play. HTML is the script that says who is on stage. CSS is the costume and lighting crew. JavaScript is the stage manager who changes things while the play is happening.",
  formal:
    "A browser parses HTML into the DOM, parses CSS into the CSSOM, combines them into a render tree, lays out boxes on the page, paints pixels to the screen, and lets JavaScript read or change that state over time.",
  underTheHood: [
    "The browser requests the HTML document from a file or server.",
    "HTML is parsed into a DOM tree representing the elements and their relationships.",
    "Linked CSS files are downloaded and parsed into a CSSOM describing style rules.",
    "The browser combines DOM + CSSOM into a render tree containing only what needs to be displayed.",
    "Layout calculates sizes and positions. Paint draws visual pixels. Composite layers get stitched together.",
    "JavaScript can inspect the DOM, react to user actions, and trigger layout or paint again when it changes things.",
  ],
  terminology: [
    "<strong>DOM</strong> -> A tree of HTML nodes the browser understands.",
    "<strong>CSSOM</strong> -> The browser&apos;s internal representation of CSS rules.",
    "<strong>Render tree</strong> -> The styled elements that actually need to be drawn.",
    "<strong>Layout</strong> -> The stage where width, height, and position are calculated.",
    "<strong>Paint</strong> -> The stage where pixels are drawn.",
    "<strong>Viewport</strong> -> The visible area of the browser window.",
  ],
  foundation: [
    "This module jumps from authored CSS into framework CSS and then into authored JavaScript. Those are not separate worlds. They are three ways of influencing the same browser output.",
    "When you add Bootstrap, you are not creating a new rendering system. You are loading a very large CSS file and a JavaScript bundle that the browser treats like any other assets.",
    "When you write JavaScript basics in the console, you are learning the language. When you later attach JavaScript to a page, you are using that language to affect the DOM and therefore the rendered screen.",
  ],
  syntax: {
    title: "Minimal page pipeline",
    note: "HTML structure, CSS link, JS link",
    code: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Starter Page</title>
    <link rel="stylesheet" href="app.css">
  </head>
  <body>
    <h1>Hello, browser</h1>
    <script src="app.js"></script>
  </body>
</html>`,
    walkthrough: [
      "`<!doctype html>` tells the browser to use modern HTML rules.",
      "The viewport meta tag makes responsive layouts behave correctly on mobile devices.",
      "The CSS file is loaded so the browser can build the CSSOM before styling the page.",
      "The script tag loads JavaScript so behavior can be added after structure exists.",
    ],
    output: "A valid HTML document that the browser can parse, style, and enhance.",
  },
  examples: [
    {
      title: "Example 1 — Basic structure",
      code: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>One Heading</title>
    <style>
      h1 {
        color: tomato;
      }
    </style>
  </head>
  <body>
    <h1>Hello from HTML and CSS</h1>
  </body>
</html>`,
      walkthrough: [
        "Line 1 enables standards mode so layout rules are predictable.",
        "The inline style block changes how the heading looks without changing the HTML structure.",
        "The `<h1>` is visible because the browser turned the markup into DOM, styled it, and painted it.",
      ],
      output: "A page with one tomato-colored heading.",
    },
    {
      title: "Example 2 — Adding behavior",
      code: `<!doctype html>
<html lang="en">
  <body>
    <button id="ping">Click me</button>
    <script>
      const button = document.querySelector('#ping');
      button.addEventListener('click', () => {
        console.log('The browser ran JavaScript after your click.');
      });
    </script>
  </body>
</html>`,
      note: "Bridge concept used later in the companion project",
      walkthrough: [
        "The button comes from HTML.",
        "JavaScript selects the DOM node and listens for a click.",
        "When the user clicks, the console shows a message. That proves behavior can react to structure.",
      ],
      output: "The page stays visually the same, but clicking logs a message in DevTools.",
    },
    {
      title: "Example 3 — Common failure case",
      code: `<!doctype html>
<html lang="en">
  <head>
    <script>
      const button = document.querySelector('#ping');
      console.log(button);
    </script>
  </head>
  <body>
    <button id="ping">Click me</button>
  </body>
</html>`,
      walkthrough: [
        "The script runs before the `<button>` exists in the DOM.",
        "The selector returns `null`, so later code would fail if it expected a real element.",
        "This is why script order or `defer` matters.",
      ],
      output: "`null` is logged because the browser had not parsed the button yet.",
    },
  ],
  mistakes: [
    {
      wrong: "Thinking Bootstrap replaces HTML and CSS knowledge.",
      fix: "Treat Bootstrap as prewritten CSS classes plus some optional JavaScript behavior.",
      why: "You still need to understand structure, layout, and the cascade to use Bootstrap well.",
    },
    {
      wrong: "Forgetting the viewport meta tag in responsive work.",
      fix: "Always include `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">`.",
      why: "Without it, mobile browsers may scale the page in confusing ways.",
    },
  ],
  debugging: [
    "Check the Elements panel first. Is the HTML you expect actually in the DOM?",
    "If markup exists but looks wrong, inspect computed CSS and source order.",
    "If styling is fine but behavior fails, open the Console and look for JavaScript errors.",
    "Use the Network tab when a stylesheet or script seems not to load at all.",
  ],
  comparison: {
    headers: ["Layer", "Primary job", "Typical failures"],
    rows: [
      ["HTML", "Structure and meaning", "Missing elements, wrong nesting, missing attributes"],
      ["CSS", "Presentation and layout", "Selectors miss, conflicting rules, overflow, spacing bugs"],
      ["JavaScript", "Behavior and dynamic updates", "Reference errors, null elements, incorrect logic"],
    ],
  },
  connections: [
    "Flexbox and media queries operate during layout and paint.",
    "Bootstrap injects lots of CSS classes into the same cascade you already know.",
    "JavaScript basics become useful when you later use them to read input and update the page.",
  ],
  bestPractices: [
    "Keep HTML semantic before you worry about prettiness.",
    "Link CSS in the head so layout and styling are ready as early as possible.",
    "Load JavaScript intentionally using script placement or `defer`.",
    "Use DevTools as your first debugging surface instead of guessing.",
  ],
  memoryHook: "Structure first, style second, behavior third.",
  scenarios: [
    "A navbar looks unstyled because the CSS file path is wrong.",
    "A button exists but the click handler never fires because the script ran too soon.",
    "A page is not responsive because the viewport meta tag is missing.",
  ],
  summary: [
    "All five course sections in this module are different views of the same browser system.",
    "HTML gives structure, CSS changes appearance, and JavaScript changes behavior over time.",
    "Once you understand the pipeline, bugs become traceable instead of mysterious.",
  ],
  quickCheck: [
    "What is the difference between the DOM and the rendered pixels on screen?",
    "Why does a missing viewport meta tag cause responsive confusion on mobile?",
    "If a style is not applying, which browser panel should you open first and why?",
  ],
};

const coreTopics = [
  {
    shortLabel: "1.1",
    label: "Topic 1.1",
    name: "Flexbox for a Pricing Panel Layout",
    category: "Fundamental",
    prerequisites: ["HTML structure", "Box model basics", "The browser pipeline"],
    why: [
      "Flexbox solves one-dimensional layout problems cleanly: rows or columns of related items.",
      "Pricing tables, navbars, feature strips, and card decks often need equal alignment with flexible space.",
      "Without Flexbox, many simple layouts require brittle hacks or too much manual spacing.",
    ],
    eli5:
      "Imagine a lunch table where the teacher can decide whether students sit in a row or a column, how much space goes between them, and whether they line up at the top, middle, or bottom.",
    formal:
      "Flexbox is a CSS layout model in which a parent element becomes a flex container and its direct children become flex items that can be aligned, spaced, resized, and ordered along a main axis and a cross axis.",
    underTheHood: [
      "The browser sees `display: flex` on a parent and switches that element to Flexbox layout rules.",
      "Its direct children become flex items. Grandchildren do not automatically participate unless their own parent is also flex.",
      "The browser chooses a main axis based on `flex-direction` and calculates how items fit.",
      "Available free space is distributed using properties like `justify-content`, `align-items`, and `flex` values.",
      "If a media query changes `flex-direction`, the same content can reflow from column to row or the reverse.",
    ],
    terminology: [
      "<strong>Flex container</strong> -> The parent with `display: flex`.",
      "<strong>Flex item</strong> -> Any direct child inside the flex container.",
      "<strong>Main axis</strong> -> The primary flow direction set by `flex-direction`.",
      "<strong>Cross axis</strong> -> The perpendicular axis to the main axis.",
      "<strong>justify-content</strong> -> Distributes items on the main axis.",
      "<strong>align-items</strong> -> Aligns items on the cross axis.",
    ],
    foundation: [
      "The pricing panel project uses Flexbox twice conceptually. First, the whole panel is centered on the page. Second, the plan cards are rearranged from a vertical stack to a row at wider widths.",
      "Flexbox is strongest when the layout is fundamentally linear. A pricing panel is three plans next to each other, which makes it a perfect fit.",
      "Flexbox does not remove the need for margins, padding, or sizing. It simply gives you smarter rules for how sibling elements share space.",
    ],
    syntax: {
      title: "Flexbox pricing panel skeleton",
      note: "Parent controls layout, children stay simple",
      code: `.panel {
  display: flex;
  flex-direction: column;
  max-width: 960px;
}

.pricing-plan {
  padding: 24px;
}

@media (min-width: 900px) {
  .panel {
    flex-direction: row;
  }
}`,
      walkthrough: [
        "`display: flex` turns `.panel` into the layout controller.",
        "`flex-direction: column` stacks the plans vertically by default, which is a mobile-friendly starting point.",
        "`max-width` stops the layout from stretching endlessly on large screens.",
        "At 900px and above, the media query flips the main axis so the cards sit side by side.",
      ],
      output: "The same markup behaves like one column on small screens and a row of plans on larger screens.",
    },
    examples: [
      {
        title: "Example 1 — Two-plan row",
        code: `<div class="plans">
  <article>Starter</article>
  <article>Pro</article>
</div>

<style>
  .plans {
    display: flex;
    gap: 1rem;
  }

  .plans article {
    flex: 1;
    padding: 1rem;
    border: 1px solid #c8d7ea;
  }
</style>`,
        walkthrough: [
          "The parent becomes a flex container.",
          "The `gap` creates consistent space without manual margins on each card.",
          "`flex: 1` makes the two articles share available width evenly.",
        ],
        output: "Two equally sized panels sit next to each other.",
      },
      {
        title: "Example 2 — Centering the whole panel",
        code: `body {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}

.panel {
  width: min(960px, 100%);
}`,
        walkthrough: [
          "`min-height: 100vh` gives the body at least one full viewport height.",
          "`justify-content: center` centers horizontally on the main axis because the body defaults to a row.",
          "`align-items: center` centers vertically on the cross axis.",
        ],
        output: "The pricing panel appears centered both vertically and horizontally.",
      },
      {
        title: "Example 3 — Wrong axis, wrong result",
        code: `.panel {
  display: flex;
  flex-direction: column;
  justify-content: center;
}`,
        walkthrough: [
          "In a column layout, the main axis is vertical.",
          "So `justify-content: center` centers items vertically inside the column, not horizontally.",
          "If you expected horizontal centering, you actually needed `align-items: center`.",
        ],
        output: "The cards move vertically, not horizontally.",
      },
    ],
    mistakes: [
      {
        wrong: "Using `justify-content` when you mean cross-axis alignment.",
        fix: "Ask yourself what the current main axis is before choosing `justify-content` or `align-items`.",
        why: "Those properties do different jobs depending on `flex-direction`.",
      },
      {
        wrong: "Expecting nested grandchildren to behave like flex items.",
        fix: "Remember that only direct children become flex items.",
        why: "Flexbox works parent-to-direct-child, not through the whole subtree.",
      },
    ],
    debugging: [
      "Turn on the Flexbox overlay in DevTools to see the main axis and free space.",
      "Check which element actually has `display: flex`; many bugs come from styling the wrong parent.",
      "Read `flex-direction` first. It tells you how to interpret the rest of the alignment rules.",
      "Temporarily add borders or backgrounds to every plan so you can see their boxes clearly.",
    ],
    comparison: {
      headers: ["Question", "Flexbox answer", "Grid answer"],
      rows: [
        ["Best for one row or one column?", "Yes, that is Flexbox's sweet spot.", "Possible, but often more than you need."],
        ["Best for two-dimensional layout?", "Can work, but becomes awkward fast.", "Yes, Grid was designed for this."],
        ["Spacing between siblings?", "Use `gap` or flex alignment.", "Use `gap` and track definitions."],
      ],
    },
    connections: [
      "The pricing panel combines Flexbox with media queries for responsive behavior.",
      "Bootstrap's grid solves related layout problems with predefined classes instead of handwritten CSS.",
      "Understanding axes now makes Bootstrap flex utility classes much easier later.",
    ],
    bestPractices: [
      "Start mobile-first with a simple column layout, then enhance for larger screens.",
      "Use `gap` for sibling spacing when possible instead of balancing manual margins.",
      "Keep flex rules on the parent and content styling on the children.",
      "Use meaningful HTML such as `<article>` or `<section>` for each plan.",
    ],
    memoryHook: "Flexbox asks: what is the direction, and where should the spare space go?",
    scenarios: [
      "Centering a sign-up form on a marketing page.",
      "Laying out plan cards, team profiles, or icon-text pairs in a single row.",
      "Building toolbars where buttons need consistent alignment.",
    ],
    summary: [
      "Flexbox is perfect for the pricing panel because the layout is a simple line of sibling cards.",
      "The parent controls direction and alignment. The children stay focused on content.",
      "Once you know the main axis, most Flexbox confusion disappears.",
    ],
    quickCheck: [
      "What changes when `flex-direction` switches from `row` to `column`?",
      "Which property distributes items on the main axis?",
      "Why is a pricing table a strong Flexbox use case instead of a float-based layout?",
    ],
  },
  {
    shortLabel: "1.2",
    label: "Topic 1.2",
    name: "Media Queries and Responsive Layout Strategy",
    category: "Fundamental",
    prerequisites: ["Flexbox basics", "Viewport concept", "CSS selectors"],
    why: [
      "A design that looks good only on your laptop is not a finished web design.",
      "Media queries let you adapt layout, spacing, and typography to screen size and sometimes other device conditions.",
      "Without responsive rules, pricing tables, navbars, and hero sections often become cramped or unreadable on mobile.",
    ],
    eli5:
      "Media queries are like weather rules for your website. When the screen gets small, the website wears a smaller, more practical outfit.",
    formal:
      "A media query is a conditional block of CSS that applies only when specified media features, such as viewport width, match the browser's current environment.",
    underTheHood: [
      "The browser reads your CSS and stores conditional blocks separately.",
      "As the viewport changes, it checks whether each query is currently true.",
      "When a query becomes true, those rules join the cascade and may override earlier ones.",
      "If the query becomes false again, the matching rules stop applying and the browser recalculates layout.",
    ],
    terminology: [
      "<strong>Breakpoint</strong> -> A chosen width where layout changes meaningfully.",
      "<strong>Mobile-first</strong> -> Write base styles for small screens first, then enhance upward.",
      "<strong>`min-width`</strong> -> Apply rules at or above a width.",
      "<strong>`max-width`</strong> -> Apply rules at or below a width.",
      "<strong>Responsive design</strong> -> A design that adapts to different screen contexts.",
    ],
    foundation: [
      "The pricing panel project starts with the mobile version as the default, then switches to a horizontal layout at `min-width: 900px`. That is a classic mobile-first move.",
      "Responsive design is not just about stacking things on mobile. It is about protecting readability, tap targets, spacing, and hierarchy across the entire range of screen sizes.",
      "Media queries should change what needs changing, not every single property. The best responsive CSS is often surprisingly small.",
    ],
    syntax: {
      title: "Basic media query pattern",
      note: "Enhance when the screen gets wider",
      code: `h1 {
  font-size: 2rem;
}

@media (min-width: 768px) {
  h1 {
    font-size: 3rem;
  }
}`,
      walkthrough: [
        "The base rule handles small screens first.",
        "The media query overrides only the property that needs to change at larger widths.",
        "This keeps the CSS easier to reason about than writing two separate versions from scratch.",
      ],
      output: "The heading is smaller on mobile and larger on wider screens.",
    },
    examples: [
      {
        title: "Example 1 — Mobile-first layout swap",
        code: `.panel {
  display: flex;
  flex-direction: column;
}

@media (min-width: 900px) {
  .panel {
    flex-direction: row;
  }
}`,
        walkthrough: [
          "Small screens get a simple vertical stack.",
          "Large screens gain a row layout because there is enough horizontal space.",
          "This is the exact reasoning pattern behind the pricing panel project.",
        ],
        output: "Cards stack first and align horizontally later.",
      },
      {
        title: "Example 2 — Typography tuning",
        code: `body {
  font-size: 16px;
}

@media (min-width: 1200px) {
  body {
    font-size: 18px;
  }
}`,
        walkthrough: [
          "The base font size is comfortable for mobile.",
          "On larger screens, a slightly larger size improves readability at a distance.",
        ],
        output: "Text scales subtly instead of remaining tiny on large displays.",
      },
      {
        title: "Example 3 — Overusing breakpoints",
        code: `@media (max-width: 991px) { ... }
@media (max-width: 980px) { ... }
@media (max-width: 970px) { ... }`,
        walkthrough: [
          "These breakpoints are too close together and usually signal layout confusion.",
          "A better plan is to step back and simplify the component structure first.",
        ],
        output: "The CSS becomes hard to maintain and easy to break.",
      },
    ],
    mistakes: [
      {
        wrong: "Choosing breakpoints based only on device brand names.",
        fix: "Choose breakpoints where the layout actually starts to break.",
        why: "New devices appear constantly. Layout-based breakpoints age better.",
      },
      {
        wrong: "Writing one complete mobile stylesheet and one complete desktop stylesheet.",
        fix: "Use base styles plus targeted overrides.",
        why: "Duplicating everything makes maintenance and debugging harder.",
      },
    ],
    debugging: [
      "Use responsive mode in DevTools and drag slowly until the layout visibly breaks.",
      "Check whether your query uses `min-width` or `max-width`; half of media query bugs are using the wrong condition.",
      "Inspect the element and look at the Styles panel to see which media-query rule is winning.",
      "If text or cards overflow, examine width, padding, and fixed-size images together.",
    ],
    comparison: {
      headers: ["Approach", "Strength", "Weakness"],
      rows: [
        ["Mobile-first `min-width`", "Simple base styles, progressive enhancement", "Requires you to think in layers"],
        ["Desktop-first `max-width`", "Feels natural if you designed on desktop first", "Can lead to too many overrides"],
      ],
    },
    connections: [
      "Media queries make the pricing panel feel finished rather than static.",
      "Bootstrap ships with predefined breakpoints so you often use classes instead of writing your own queries.",
      "Responsive thinking also affects JS-driven UI because inputs, buttons, and alerts must remain usable on touch screens.",
    ],
    bestPractices: [
      "Start with the smallest comfortable layout and scale upward.",
      "Change only what breaks: direction, spacing, font size, or visibility.",
      "Test intermediate widths instead of only one phone size and one desktop size.",
      "Use fluid sizing alongside media queries so the site feels smooth between breakpoints.",
    ],
    memoryHook: "Base styles first. Breakpoints only when the layout asks for help.",
    scenarios: [
      "Turning a three-column pricing table into stacked cards on mobile.",
      "Collapsing a wide navigation into a toggled mobile menu.",
      "Reducing hero text size so it fits naturally on smaller devices.",
    ],
    summary: [
      "Media queries are conditional CSS, not separate pages.",
      "The goal is not to make everything different on every screen. The goal is to keep the experience readable and usable.",
      "Mobile-first `min-width` rules are a clean mental model for beginners and professionals alike.",
    ],
    quickCheck: [
      "Why is mobile-first usually easier to maintain?",
      "What makes a breakpoint a good breakpoint?",
      "When would you change typography in a media query instead of layout?",
    ],
  },
  {
    shortLabel: "1.3",
    label: "Topic 1.3",
    name: "CSS Frameworks and Including Bootstrap Correctly",
    category: "Intermediate",
    prerequisites: ["HTML head structure", "Cascade basics", "Responsive mindset"],
    why: [
      "Frameworks speed up common UI work by shipping prewritten CSS and optional JavaScript behaviors.",
      "Bootstrap is one of the first frameworks many developers meet, so it is a good vehicle for learning the pros and cons of framework thinking.",
      "If you cannot include third-party CSS safely, you will struggle with UI kits, design systems, and library documentation later on.",
    ],
    eli5:
      "Bootstrap is like borrowing a big box of labeled Lego pieces. You still choose what to build, but many of the parts already exist.",
    formal:
      "A CSS framework is a collection of predefined styles, layout systems, components, and utilities that developers can apply through classes instead of authoring every style rule from scratch.",
    underTheHood: [
      "You add a `<link>` tag to include the Bootstrap stylesheet in your page.",
      "The browser downloads and parses thousands of predefined rules and utilities.",
      "When you add classes like `container` or `btn btn-primary`, those rules match your HTML elements.",
      "If Bootstrap JavaScript is included, components like collapsible navbars can also gain behavior.",
      "Your own CSS can still override Bootstrap depending on specificity and source order.",
    ],
    terminology: [
      "<strong>Framework</strong> -> A packaged system of reusable patterns.",
      "<strong>CDN</strong> -> A content delivery network that serves assets from distributed servers.",
      "<strong>Utility class</strong> -> A small, focused class like `mt-3` or `text-center`.",
      "<strong>Component class</strong> -> A higher-level class like `btn`, `alert`, or `navbar`.",
      "<strong>Source order</strong> -> Later CSS can override earlier CSS when specificity is equal.",
    ],
    foundation: [
      "The course correctly frames Bootstrap itself as secondary and the broader idea of third-party CSS as primary. That is the real lesson.",
      "Bootstrap does not make CSS knowledge optional. It changes the way you express CSS decisions: more in HTML classes, less in handwritten selectors.",
      "Good developers know when to lean on framework defaults and when to step outside them with custom CSS.",
    ],
    syntax: {
      title: "Bootstrap quick start via official CDN",
      note: "Pattern used in the companion project",
      code: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Bootstrap Demo</title>
    <link
      href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css"
      rel="stylesheet"
      integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB"
      crossorigin="anonymous">
  </head>
  <body>
    <script
      src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"
      integrity="sha384-FKyoEForCGlyvwx9Hj09JcYn3nv7wiPVlz7YYwJrWVcXK/BmnVDxM+D2scQbITxI"
      crossorigin="anonymous"></script>
  </body>
</html>`,
      walkthrough: [
        "The CSS link must be in the head so Bootstrap classes can style the page.",
        "The `bootstrap.bundle.min.js` file includes Popper and Bootstrap's component JavaScript together.",
        "Integrity and crossorigin help verify you are loading the expected asset from the CDN.",
      ],
      output: "Your page gains access to Bootstrap's layout, utility, and component styles.",
    },
    examples: [
      {
        title: "Example 1 — A Bootstrapped button",
        code: `<button class="btn btn-primary">Save Changes</button>`,
        walkthrough: [
          "`btn` establishes the button component's base styling.",
          "`btn-primary` applies the primary theme variant.",
        ],
        output: "A styled primary button appears without writing custom CSS.",
      },
      {
        title: "Example 2 — Your CSS after Bootstrap",
        code: `<link rel="stylesheet" href="bootstrap.css">
<link rel="stylesheet" href="app.css">`,
        walkthrough: [
          "Bootstrap loads first.",
          "Your custom stylesheet loads second and can override equal-specificity Bootstrap rules.",
        ],
        output: "Custom project styling can safely layer on top of Bootstrap.",
      },
      {
        title: "Example 3 — Missing JS bundle",
        code: `<nav class="navbar navbar-expand-md">
  <button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#navLinks">
    Menu
  </button>
</nav>`,
        walkthrough: [
          "The HTML is correct for a collapsible navbar.",
          "But without Bootstrap's JavaScript bundle, the toggle button will not actually open anything.",
        ],
        output: "The styled button shows up, but the interactive behavior is broken.",
      },
    ],
    mistakes: [
      {
        wrong: "Thinking the framework means you no longer need to understand the cascade.",
        fix: "Keep using DevTools and source order reasoning when styles clash.",
        why: "Bootstrap is still just CSS flowing through the normal cascade.",
      },
      {
        wrong: "Loading custom CSS before Bootstrap.",
        fix: "Load Bootstrap first and your project CSS second.",
        why: "If Bootstrap comes later, it may overwrite the custom styling you expected to keep.",
      },
    ],
    debugging: [
      "Verify that the CDN links actually loaded in the Network tab.",
      "Inspect an element and confirm that the Bootstrap class names exist in the DOM.",
      "If a component looks right but does not behave right, check whether the JavaScript bundle is present.",
      "When custom CSS seems ignored, compare specificity and source order with the Bootstrap rule.",
    ],
    comparison: {
      headers: ["Option", "What you gain", "What you give up"],
      rows: [
        ["Handwritten CSS only", "Maximum control and learning", "Slower setup for common UI"],
        ["Bootstrap", "Fast layout/components, strong docs, shared vocabulary", "Risk of generic visuals if you never customize"],
      ],
    },
    connections: [
      "Bootstrap's grid and utilities sit on top of layout ideas you already practiced with Flexbox and media queries.",
      "Museum of Candy proves that a Bootstrap site does not have to look generic if you add intentional custom CSS.",
      "The companion project uses Bootstrap for shell structure and custom CSS for brand personality.",
    ],
    bestPractices: [
      "Learn the role of the framework before memorizing individual class names.",
      "Use the official docs for the exact version you include.",
      "Layer custom CSS on top to avoid a generic copied look.",
      "Do not fight the framework on every line. Either use it or remove it.",
    ],
    memoryHook: "Bootstrap is borrowed CSS, not magic CSS.",
    scenarios: [
      "Spinning up a quick landing page prototype.",
      "Giving a small team a common vocabulary for spacing and layout.",
      "Building internal tools quickly while reserving custom CSS for branding touchpoints.",
    ],
    summary: [
      "The deeper lesson is not Bootstrap trivia. It is how to evaluate and include third-party CSS safely.",
      "Bootstrap helps you move faster, but it does not replace the need for CSS understanding.",
      "If you know the cascade, breakpoints, and source order, frameworks stop feeling intimidating.",
    ],
    quickCheck: [
      "Why should your custom stylesheet usually come after Bootstrap?",
      "What is the difference between a component class and a utility class?",
      "Why is the framework itself less important than understanding the role of frameworks?",
    ],
  },
  {
    shortLabel: "1.4",
    label: "Topic 1.4",
    name: "Bootstrap Utilities, Grid, Forms, and Navbars",
    category: "Intermediate",
    prerequisites: ["Bootstrap inclusion", "Flexbox basics", "Responsive thinking"],
    why: [
      "This cluster is the practical core of Bootstrap: layout, spacing, components, and responsive behavior.",
      "Utilities and the grid let you create real page structure quickly without authoring new CSS for every small decision.",
      "Forms and navbars are common production UI pieces, so it is useful to see how a framework standardizes them.",
    ],
    eli5:
      "Bootstrap utilities are like labeled stickers you put on elements: center this, add margin here, make this full width, turn this into a row on medium screens.",
    formal:
      "Bootstrap utilities are single-purpose CSS classes, while grid, form, and navbar classes are structured framework patterns that combine predefined layout and component rules with responsive breakpoints.",
    underTheHood: [
      "When you add classes like `container`, `row`, and `col-md-6`, Bootstrap's CSS assigns widths, gutters, and responsive breakpoints.",
      "Utility classes such as `text-center`, `py-4`, or `d-none` map directly to CSS declarations.",
      "Form control classes normalize spacing, borders, and typography for inputs and labels.",
      "Navbar classes define layout, while Bootstrap's JavaScript bundle enables collapse behavior on small screens.",
    ],
    terminology: [
      "<strong>Container</strong> -> A width-limited wrapper that keeps content readable.",
      "<strong>Row</strong> -> The horizontal grouping unit in Bootstrap's grid.",
      "<strong>Column</strong> -> A width-controlled unit inside a row.",
      "<strong>Utility</strong> -> A small class that applies one job, such as spacing or text color.",
      "<strong>Collapse</strong> -> A show/hide behavior used by navbars and accordions.",
    ],
    foundation: [
      "Bootstrap's grid is not a replacement for understanding layout. It is a convenient vocabulary for expressing layout using classes.",
      "Containers center content and control line length. Rows create horizontal bands. Columns divide available width at chosen breakpoints.",
      "Utilities are powerful because they reduce small custom CSS files, but they can also make HTML noisy if used without discipline.",
    ],
    syntax: {
      title: "Canonical responsive grid pattern",
      note: "Container -> row -> columns",
      code: `<div class="container">
  <div class="row g-4">
    <div class="col-12 col-md-6 col-lg-4">Card A</div>
    <div class="col-12 col-md-6 col-lg-4">Card B</div>
    <div class="col-12 col-lg-4">Card C</div>
  </div>
</div>`,
      walkthrough: [
        "`container` centers the content and gives it a readable max width.",
        "`row` creates the grid row and coordinates gutters.",
        "`g-4` adds consistent gap spacing between columns.",
        "Each column spans full width on small screens, half width on medium, and one-third width on large screens.",
      ],
      output: "A clean card layout that adapts across breakpoints without custom CSS.",
    },
    examples: [
      {
        title: "Example 1 — Utility-driven spacing",
        code: `<section class="container py-5 text-center">
  <h2 class="display-5 fw-bold mb-3">Utility classes</h2>
  <p class="lead text-secondary">Fast styling without new selectors.</p>
</section>`,
        walkthrough: [
          "`py-5` adds vertical padding.",
          "`text-center` centers text alignment.",
          "`mb-3` gives the heading bottom margin.",
          "`lead` and `text-secondary` adjust emphasis and tone for the paragraph.",
        ],
        output: "A vertically padded, centered intro block with styled heading and paragraph.",
      },
      {
        title: "Example 2 — Bootstrap form control",
        code: `<label class="form-label" for="email">Email address</label>
<input class="form-control" id="email" type="email" placeholder="name@example.com">`,
        walkthrough: [
          "`form-label` styles the label consistently.",
          "`form-control` gives the input the expected Bootstrap border, padding, and width behavior.",
        ],
        output: "A neatly styled full-width email field appears.",
      },
      {
        title: "Example 3 — Collapsing navbar shell",
        code: `<nav class="navbar navbar-expand-lg bg-body-tertiary">
  <div class="container">
    <a class="navbar-brand" href="#">Brand</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#siteNav">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="siteNav">
      <ul class="navbar-nav ms-auto">
        <li class="nav-item"><a class="nav-link" href="#pricing">Pricing</a></li>
      </ul>
    </div>
  </div>
</nav>`,
        walkthrough: [
          "`navbar-expand-lg` keeps the menu expanded on large screens and collapsed below that.",
          "The toggler button controls the `.collapse` target through `data-bs-*` attributes.",
          "`ms-auto` pushes the nav list to the right in left-to-right layouts.",
        ],
        output: "A responsive navbar shell that collapses on smaller screens.",
      },
    ],
    mistakes: [
      {
        wrong: "Putting columns directly inside a container without a row.",
        fix: "Use the sequence container -> row -> columns.",
        why: "Rows handle gutters and negative margin math for the grid.",
      },
      {
        wrong: "Stacking too many utilities until HTML becomes unreadable.",
        fix: "Use utilities for quick wins, but extract repeated patterns into custom CSS classes when the markup gets noisy.",
        why: "Readability matters for maintenance.",
      },
    ],
    debugging: [
      "Check whether a broken grid item lives inside a proper `.row`.",
      "Use the Layout panel in DevTools to inspect widths and gutters.",
      "When a navbar collapse fails, confirm the `data-bs-target` matches the target `id` exactly.",
      "If a utility seems not to work, verify the class name belongs to your Bootstrap version.",
    ],
    comparison: {
      headers: ["Need", "Bootstrap way", "Handwritten CSS way"],
      rows: [
        ["Center content and limit width", "`container`", "Custom wrapper with width and margin rules"],
        ["Create a responsive multi-column layout", "`row` + `col-*`", "Flexbox or Grid rules in your stylesheet"],
        ["Style a form input", "`form-control`", "Custom input selectors and states"],
      ],
    },
    connections: [
      "The grid reflects layout fundamentals you already saw in Flexbox and media queries.",
      "Museum of Candy uses grid, utilities, typography, and a navbar in a real project context.",
      "The companion project uses Bootstrap for shell structure and custom styling for differentiation.",
    ],
    bestPractices: [
      "Learn the layout vocabulary first: container, row, column, breakpoint.",
      "Keep forms accessible with real labels and matching `for`/`id` pairs.",
      "Use navbars semantically; the framework gives you structure, but you still own accessibility.",
      "Treat utility classes as fast tools, not as an excuse to stop thinking about design.",
    ],
    memoryHook: "Container contains, row arranges, columns divide.",
    scenarios: [
      "Building a marketing page hero with centered content.",
      "Creating a three-card feature section that collapses gracefully on mobile.",
      "Shipping an internal dashboard form in minutes instead of hours.",
    ],
    summary: [
      "Bootstrap's practical power lives in its grid, utilities, forms, and navbars.",
      "These tools let you build functional UI quickly, but they work best when you already understand layout logic.",
      "The right question is not `Can Bootstrap do this?` but `Should I express this with utilities or custom CSS?`",
    ],
    quickCheck: [
      "Why should columns usually sit inside a row?",
      "When does it make sense to replace repeated utilities with a custom class?",
      "What does `navbar-expand-lg` mean in plain English?",
    ],
  },
  {
    shortLabel: "1.5",
    label: "Topic 1.5",
    name: "Museum of Candy and Making Bootstrap Look Custom",
    category: "Intermediate",
    prerequisites: ["Bootstrap layout and components", "Typography awareness", "Custom CSS overrides"],
    why: [
      "Many beginners fear that Bootstrap will make every site look identical. Museum of Candy shows how custom typography, imagery, and spacing can completely change the result.",
      "This project teaches composition: alternating content blocks, strong hero design, scroll-aware navigation, and selective overrides.",
      "Professionals often pair framework scaffolding with custom branding exactly like this.",
    ],
    eli5:
      "Bootstrap gives you the shelves and drawers. Museum of Candy teaches you how to decorate the room so nobody notices the furniture came from the same store.",
    formal:
      "A framework-customized project combines standardized utility and component structure with intentional project-specific typography, color, imagery, and behavior to create a distinct branded interface.",
    underTheHood: [
      "Bootstrap handles layout scaffolding: containers, rows, columns, navbar collapse, and responsive utilities.",
      "Project CSS then overrides font choices, colors, spacing rhythms, and breakpoint-specific display rules.",
      "A tiny script listens to scroll position and toggles a navbar class, changing the appearance once the page moves away from the top.",
      "The final experience feels custom because brand decisions happen at the design layer, not because the framework disappeared.",
    ],
    terminology: [
      "<strong>Custom override</strong> -> Your CSS that changes the framework default.",
      "<strong>Alternating layout</strong> -> Content blocks that swap image/text order for rhythm.",
      "<strong>Fixed-top navbar</strong> -> A navigation bar that stays pinned while the page scrolls.",
      "<strong>Scroll state</strong> -> A visual mode triggered by the user's scroll position.",
    ],
    foundation: [
      "Museum of Candy is a strong teaching example because the course explicitly tries to make something that does not look obviously Bootstrappy.",
      "The repeated heading treatment, candy imagery, and soft palette create identity. The Bootstrap grid simply keeps the structure responsive.",
      "This is the real-world pattern you should remember: use frameworks for boring structural work and reserve creative energy for the distinctive pieces.",
    ],
    syntax: {
      title: "Scroll-aware navbar in vanilla JavaScript",
      note: "Modernized from the course's jQuery pattern",
      code: `const navbar = document.querySelector('#mainNavbar');

const syncNavbar = () => {
  navbar.classList.toggle('scrolled', window.scrollY > navbar.offsetHeight);
};

window.addEventListener('scroll', syncNavbar);
syncNavbar();`,
      walkthrough: [
        "The script grabs the navbar once.",
        "It calculates whether the page has scrolled past the navbar height.",
        "The `.scrolled` class is toggled on or off based on that result.",
        "Calling `syncNavbar()` immediately makes sure the correct state is applied on page load too.",
      ],
      output: "The navbar can visually change when the page is scrolled.",
    },
    examples: [
      {
        title: "Example 1 — Alternating content block",
        code: `<div class="row align-items-center content">
  <div class="col-md-6 order-2 order-md-1">
    <img class="img-fluid" src="milk.png" alt="Milk and candy">
  </div>
  <div class="col-md-6 order-1 order-md-2 text-center">
    <h2>Museum of Candy</h2>
    <p class="lead">Playful copy here.</p>
  </div>
</div>`,
        walkthrough: [
          "On small screens, the text comes first because of the order classes.",
          "On medium and larger screens, the image moves to the left and the text to the right.",
          "This creates visual rhythm without duplicating markup.",
        ],
        output: "An alternating text-image block that stays mobile-friendly.",
      },
      {
        title: "Example 2 — Hiding decorative extras",
        code: `<img class="d-none d-lg-inline" src="icon.png" alt="">`,
        walkthrough: [
          "`d-none` hides the image by default.",
          "`d-lg-inline` shows it only on large screens and above.",
          "This is a practical example of responsive restraint: decoration can disappear when space is tight.",
        ],
        output: "The image appears only on larger screens.",
      },
      {
        title: "Example 3 — Brand override",
        code: `#mainNavbar .nav-link:hover {
  color: #EA1C2C;
}`,
        walkthrough: [
          "Bootstrap already styles nav links, but this selector customizes the hover color for the project brand.",
          "Because the custom CSS file comes after Bootstrap, the override works cleanly.",
        ],
        output: "Hovering a nav link shows the project's accent red.",
      },
    ],
    mistakes: [
      {
        wrong: "Assuming framework defaults are the final design.",
        fix: "Decide what should feel branded and write targeted custom CSS for those areas.",
        why: "Good framework usage is often about customization, not passive acceptance.",
      },
      {
        wrong: "Adding custom CSS everywhere instead of using the grid and utility system you already imported.",
        fix: "Let Bootstrap handle structural repetition and write custom CSS for identity and exceptions.",
        why: "That balance keeps the codebase smaller and easier to reason about.",
      },
    ],
    debugging: [
      "Check whether your custom selectors are specific enough to beat the framework rule.",
      "Inspect the element to confirm the utility classes are still doing the layout work you expect.",
      "If the navbar state never changes on scroll, log the scroll condition in the console and verify the selector found the right element.",
      "If alternating layouts feel wrong on mobile, revisit the breakpoint-specific `order-*` classes.",
    ],
    comparison: {
      headers: ["Strategy", "Result"],
      rows: [
        ["Only Bootstrap defaults", "Fast, functional, but often visually generic"],
        ["Bootstrap + focused custom CSS", "Fast structure plus distinct personality"],
        ["Custom everything", "Maximum control, highest effort"],
      ],
    },
    connections: [
      "Museum of Candy is the practical bridge between framework learning and visual design authorship.",
      "The companion project follows the same pattern: Bootstrap shell, custom visual system, and a small behavior layer.",
      "This topic also previews how JS can be used sparingly to enhance presentation rather than dominate it.",
    ],
    bestPractices: [
      "Use a custom font and color system to break out of the default framework feel.",
      "Hide purely decorative elements on smaller screens when space gets tight.",
      "Alternate sections carefully to create rhythm, not randomness.",
      "Keep enhancement scripts small and focused on one visual job.",
    ],
    memoryHook: "Borrow the scaffolding. Own the personality.",
    scenarios: [
      "A studio site built on Bootstrap but branded with custom typography.",
      "A launch page that needs a reliable responsive grid plus expressive visuals.",
      "A content page where the navbar should shift tone after the hero scrolls away.",
    ],
    summary: [
      "Museum of Candy proves that Bootstrap does not force generic design.",
      "The framework handles structure. Custom CSS handles identity. A tiny script adds polish.",
      "That combination is one of the most practical frontend habits you can build.",
    ],
    quickCheck: [
      "Why does Museum of Candy still count as a Bootstrap project even though it feels custom?",
      "What problem do responsive `order-*` classes solve?",
      "Why is a small scroll-based enhancement a good use of JavaScript here?",
    ],
  },
  {
    shortLabel: "1.6",
    label: "Topic 1.6",
    name: "JavaScript Runtime, the Console, Primitives, Numbers, and NaN",
    category: "Fundamental",
    prerequisites: ["The browser pipeline", "Basic comfort with code text"],
    why: [
      "JavaScript is the behavior language of the web, so this section is the bridge from static pages to programmable interfaces.",
      "Primitives and numbers are core data types. Everything else later depends on handling values correctly.",
      "NaN matters because it teaches that not every arithmetic-looking expression produces a valid numeric answer.",
    ],
    eli5:
      "JavaScript is the set of instructions you give the browser. Numbers and strings are the little pieces of information those instructions work with.",
    formal:
      "JavaScript is a high-level programming language that lets developers define values, evaluate expressions, store results in variables, and control behavior inside browsers and other runtimes. Primitive values are the language's basic indivisible data forms.",
    underTheHood: [
      "When code is entered in the console or loaded from a script, the JavaScript engine parses it.",
      "Expressions are evaluated to produce values.",
      "Primitive values such as numbers and booleans can be stored, combined, or logged.",
      "If an operation does not yield a meaningful number, JavaScript may produce the special numeric value `NaN`.",
    ],
    terminology: [
      "<strong>Console</strong> -> A browser tool for running and inspecting JavaScript.",
      "<strong>Expression</strong> -> Code that produces a value.",
      "<strong>Primitive</strong> -> A basic built-in value type such as number, string, boolean, undefined, null.",
      "<strong>NaN</strong> -> A special number value meaning &quot;not a number&quot;.",
      "<strong>Operator</strong> -> A symbol like `+` or `*` that combines or transforms values.",
    ],
    foundation: [
      "The course wisely slows down here. JavaScript fundamentals are broader than early HTML or CSS content because you are not memorizing tags or properties. You are learning how a programming language thinks.",
      "The browser console is a low-pressure lab. You can type one expression at a time and see what JavaScript believes the answer is.",
      "Numbers in JavaScript include integers, decimals, Infinity, and NaN. So `number` is a category larger than many beginners assume.",
    ],
    syntax: {
      title: "Console-first arithmetic",
      note: "Expressions return values immediately",
      code: `1 + 2;
10 / 2;
3 * 4;
'hello';
NaN;`,
      walkthrough: [
        "Each line is an expression that can be typed directly into the console.",
        "The arithmetic lines evaluate to numbers.",
        "The string line evaluates to a string value.",
        "`NaN` is itself a valid JavaScript value even though it represents an invalid numeric result.",
      ],
      output: "The console prints the value of each expression.",
    },
    examples: [
      {
        title: "Example 1 — Numbers in the console",
        code: `40 + 2;
9 * 9;
7 / 2;`,
        walkthrough: [
          "JavaScript handles standard arithmetic with familiar operators.",
          "Division can produce decimals; JavaScript does not force integer-only output.",
        ],
        output: "42, 81, and 3.5.",
      },
      {
        title: "Example 2 — NaN from impossible arithmetic",
        code: `0 / 0;
Number('abc');`,
        walkthrough: [
          "`0 / 0` is mathematically undefined, so JavaScript returns `NaN`.",
          "Trying to turn a nonnumeric string into a number can also produce `NaN`.",
        ],
        output: "`NaN` and `NaN`.",
      },
      {
        title: "Example 3 — Type confusion warning",
        code: `'5' + 1;
'5' * 2;`,
        walkthrough: [
          "The first line performs string concatenation because one value is a string.",
          "The second line performs numeric coercion because `*` expects numbers.",
          "This inconsistency is why you must stay aware of data types.",
        ],
        output: "`'51'` and `10`.",
      },
    ],
    mistakes: [
      {
        wrong: "Assuming `NaN` means your code crashed.",
        fix: "Treat `NaN` as a clue that some earlier value was not a valid number.",
        why: "It is a result value, not the same thing as a syntax error.",
      },
      {
        wrong: "Forgetting that string values can change how operators behave.",
        fix: "Check the data type before assuming what an operator will do.",
        why: "JavaScript has coercion rules that can surprise you.",
      },
    ],
    debugging: [
      "Use the console to test small expressions in isolation.",
      "If math looks wrong, log the values before the calculation and confirm they are really numbers.",
      "If you see `NaN`, trace backward to the first place the value came from or was converted.",
      "Keep a mental separation between a syntax error, a reference error, and a weird but valid result like `NaN`.",
    ],
    comparison: {
      headers: ["Value", "Meaning", "Common beginner reaction"],
      rows: [
        ["42", "A valid number", "Expected"],
        ["NaN", "A special numeric value meaning invalid number result", "Confusion"],
        ["'42'", "A string, not a number", "Often mistaken for a number"],
      ],
    },
    connections: [
      "Numbers become useful in pricing calculators, seat counters, and interactive totals.",
      "NaN debugging will matter in the companion project when handling form input.",
      "Strings and template literals in the next section combine with numbers constantly.",
    ],
    bestPractices: [
      "Practice in the console before embedding logic in a page.",
      "Treat all user input as suspicious until you confirm its type.",
      "Use small experiments to understand operators instead of trusting memory.",
      "Read weird results as information, not as failure.",
    ],
    memoryHook: "The console is your sandbox; `NaN` is a warning light, not an explosion.",
    scenarios: [
      "Calculating plan totals for a pricing widget.",
      "Converting text input into a number and discovering invalid input.",
      "Testing an expression quickly before putting it in a larger script.",
    ],
    summary: [
      "JavaScript basics begin with values and expressions, not fancy apps.",
      "Numbers are central, but JavaScript's number world includes `NaN`, which teaches valuable debugging habits.",
      "The console is where you make the language feel familiar before you build interfaces with it.",
    ],
    quickCheck: [
      "What is the difference between a syntax error and a `NaN` result?",
      "Why does `'5' + 1` behave differently from `'5' * 2`?",
      "How can the console help you debug arithmetic issues?",
    ],
  },
  {
    shortLabel: "1.7",
    label: "Topic 1.7",
    name: "Variables, let/const/var, Incrementing, Booleans, and Naming",
    category: "Fundamental",
    prerequisites: ["Primitives and expressions", "Numbers and console work"],
    why: [
      "Variables let you store values so you can reuse and update them instead of retyping everything.",
      "`let`, `const`, and `var` represent different ways of declaring variables, and choosing the right one affects code clarity and safety.",
      "Booleans and naming conventions make logic readable long before you learn larger control flow patterns.",
    ],
    eli5:
      "A variable is like putting a label on a box. Instead of saying &quot;the box with 42 in it&quot; every time, you say `score` and everyone knows which box you mean.",
    formal:
      "A variable is a named binding between an identifier and a value. In modern JavaScript, `let` creates a reassignable block-scoped binding and `const` creates a non-reassignable block-scoped binding.",
    underTheHood: [
      "When JavaScript sees a declaration, it reserves a name in memory.",
      "The assigned value is associated with that name.",
      "Using the identifier later retrieves the current value.",
      "Updating a `let` variable changes the value associated with the same identifier.",
      "Trying to reassign a `const` binding throws an error because that binding was marked non-reassignable.",
    ],
    terminology: [
      "<strong>Identifier</strong> -> The variable name you choose.",
      "<strong>Declaration</strong> -> The act of creating a variable.",
      "<strong>Assignment</strong> -> Giving a variable a value.",
      "<strong>Reassignment</strong> -> Changing the stored value later.",
      "<strong>Boolean</strong> -> A value that is either `true` or `false`.",
    ],
    foundation: [
      "Most beginner frustration here comes from mixing up the name of a variable with the value stored in it. The name is a label. The value is the thing inside.",
      "`let` is the default when the value must change. `const` is the default when the binding should stay stable. `var` mostly matters so you can read older code and know why modern code avoids it.",
      "Increment operators like `i++` or `++i` are shorthand. They are not more important than understanding that you are reassigning the variable's value.",
    ],
    syntax: {
      title: "Variable declaration and update",
      note: "Modern JavaScript defaults",
      code: `let score = 0;
score = score + 1;
score += 1;

const minimumAge = 21;

let isMember = true;`,
      walkthrough: [
        "`let score = 0` creates a reassignable binding called `score`.",
        "`score = score + 1` reads the current value, adds one, and stores the new result back.",
        "`score += 1` is shorthand for the same update.",
        "`const minimumAge = 21` creates a binding that should not be reassigned.",
        "`isMember` stores a boolean instead of a number.",
      ],
      output: "`score` becomes 2, `minimumAge` stays 21, and `isMember` is true.",
    },
    examples: [
      {
        title: "Example 1 — Updating a counter",
        code: `let lives = 3;
lives = lives - 1;
console.log(lives);`,
        walkthrough: [
          "The variable starts at 3.",
          "The reassignment stores the new value 2 under the same name.",
          "Logging the variable shows the updated value.",
        ],
        output: "2",
      },
      {
        title: "Example 2 — `const` does not mean secret or special",
        code: `const siteName = 'Marathon Mastery';
console.log(siteName);`,
        walkthrough: [
          "The constant can still be read and used freely.",
          "The only restriction is that the binding should not be reassigned later.",
        ],
        output: "`Marathon Mastery`",
      },
      {
        title: "Example 3 — Pre vs post increment idea",
        code: `let i = 2;
console.log(i++);
console.log(i);

let j = 2;
console.log(++j);
console.log(j);`,
        walkthrough: [
          "`i++` returns the old value first, then increments.",
          "`++j` increments first, then returns the new value.",
          "In beginner code, explicit updates are often easier to read than relying on this subtle difference.",
        ],
        output: "2, 3, 3, 3",
      },
    ],
    mistakes: [
      {
        wrong: "Using `const` for a value you later plan to reassign.",
        fix: "Choose `let` when the binding must change.",
        why: "`const` protects you from accidental reassignment, but only if you use it honestly.",
      },
      {
        wrong: "Naming variables like `x`, `thing`, or `data` when more specific names exist.",
        fix: "Prefer descriptive camelCase names such as `seatCount`, `teamName`, or `isAnnualPlan`.",
        why: "Readable variable names reduce cognitive load and debugging time.",
      },
    ],
    debugging: [
      "If a variable keeps showing the wrong value, log it before and after each update.",
      "Read assignment lines left to right: which name is being updated, and what exact value is on the right side?",
      "If you get an error while changing a `const`, revisit whether the variable should really be `let`.",
      "When boolean names feel confusing, rename them as questions like `isReady`, `hasAccess`, `shouldShowBanner`.",
    ],
    comparison: {
      headers: ["Keyword", "Use it when", "Avoid because"],
      rows: [
        ["let", "The value will change later", "No major issue; this is the normal mutable choice"],
        ["const", "The binding should stay stable", "Only a problem if you actually need reassignment"],
        ["var", "Reading older code", "Function scoping and older behavior make it less clear in modern code"],
      ],
    },
    connections: [
      "Variables are how numbers and strings become reusable in later exercises and projects.",
      "Booleans prepare you for future decision-making sections.",
      "Good naming is essential once JavaScript moves from the console into real files.",
    ],
    bestPractices: [
      "Default to `const`, switch to `let` only when reassignment is real and necessary.",
      "Prefer explicit variable names that describe meaning, not implementation.",
      "Use booleans as yes/no facts and name them that way.",
      "When increment behavior feels unclear, write the longer version first.",
    ],
    memoryHook: "Names are labels, values are contents, and `const` means do not relabel.",
    scenarios: [
      "Tracking the number of seats selected in a form.",
      "Remembering whether a mobile menu is open or closed.",
      "Storing a plan name so it can appear in multiple UI messages.",
    ],
    summary: [
      "Variables let JavaScript remember values across multiple lines of code.",
      "`let` is for changing bindings, `const` is for stable bindings, and `var` is mostly legacy knowledge.",
      "Readable naming and careful reassignment make later programming much easier.",
    ],
    quickCheck: [
      "When should you choose `let` instead of `const`?",
      "Why is `seatCount` a better name than `x`?",
      "What is the subtle difference between `i++` and `++i`?",
    ],
  },
  {
    shortLabel: "1.8",
    label: "Topic 1.8",
    name: "Strings, Indices, Length, and Core String Methods",
    category: "Fundamental",
    prerequisites: ["Variables", "Primitive values", "Console practice"],
    why: [
      "Most real-world apps manipulate text constantly: names, emails, labels, messages, search terms, URLs, and status text.",
      "Strings are everywhere, so learning their basics early unlocks a huge amount of practical JavaScript work.",
      "Indices, length, and methods are the vocabulary you need to transform text safely and predictably.",
    ],
    eli5:
      "A string is a row of letter tiles. You can count how many tiles there are, look at a specific tile by number, or use little tools to clean or reshape the row.",
    formal:
      "A string is a sequence of characters. JavaScript lets you read characters by index, inspect the sequence length, and call string methods that return transformed copies of the original string.",
    underTheHood: [
      "A string value stores characters in order.",
      "Each character can be accessed by a zero-based index, meaning the first character lives at index 0.",
      "The `.length` property reports how many characters are present.",
      "Most string methods do not mutate the original value; they return a new string.",
    ],
    terminology: [
      "<strong>Character</strong> -> A single letter, digit, space, or symbol in a string.",
      "<strong>Index</strong> -> The numeric position of a character, starting from 0.",
      "<strong>Length</strong> -> The total number of characters in the string.",
      "<strong>Method</strong> -> A built-in function attached to a value such as a string.",
      "<strong>Immutable</strong> -> Cannot be changed in place; operations return a new value instead.",
    ],
    foundation: [
      "The zero-based index idea is a major mental shift for beginners. The first character is not 1. It is 0.",
      "If a string has length 5, the last valid index is 4 because indices start counting from zero.",
      "String immutability is important. Calling `toUpperCase()` does not permanently rewrite the original string unless you save the result.",
    ],
    syntax: {
      title: "Core string toolbox",
      note: "Inspect, read, and transform text",
      code: `const city = 'Tokyo';

city.length;        // 5
city[0];            // 'T'
city.toUpperCase(); // 'TOKYO'
'  hello  '.trim(); // 'hello'`,
      walkthrough: [
        "`city.length` reports the number of characters.",
        "`city[0]` reads the first character because indices start at 0.",
        "`toUpperCase()` returns a new uppercase string.",
        "`trim()` removes whitespace from the start and end of a string.",
      ],
      output: "You can inspect text size, grab characters, and create cleaned or transformed copies.",
    },
    examples: [
      {
        title: "Example 1 — Accessing characters",
        code: `const word = 'candy';
console.log(word[0]);
console.log(word[4]);`,
        walkthrough: [
          "Index 0 points to `c`.",
          "Index 4 points to the last character because the string length is 5.",
        ],
        output: "c and y",
      },
      {
        title: "Example 2 — Cleaning user text",
        code: `const rawName = '   marathon mastery   ';
const cleanName = rawName.trim();
console.log(cleanName);`,
        walkthrough: [
          "`trim()` removes extra spaces around the useful content.",
          "The cleaned result is stored in a new variable, which is the safe, normal pattern for strings.",
        ],
        output: "`marathon mastery`",
      },
      {
        title: "Example 3 — Mutability misconception",
        code: `let mood = 'calm';
mood.toUpperCase();
console.log(mood);`,
        walkthrough: [
          "The uppercase method returns a new string but the result is ignored.",
          "The original variable still stores the old value.",
        ],
        output: "`calm`",
      },
    ],
    mistakes: [
      {
        wrong: "Treating the first character as index 1.",
        fix: "Remember that strings are zero-indexed.",
        why: "This is one of the most common off-by-one mistakes in early JavaScript.",
      },
      {
        wrong: "Assuming a string method changes the original variable automatically.",
        fix: "Store the returned string in a variable if you want to keep the transformed version.",
        why: "Strings are immutable in JavaScript.",
      },
    ],
    debugging: [
      "If you get `undefined` when reading a character, compare the index against `.length - 1`.",
      "Log both the original string and the transformed result to confirm immutability behavior.",
      "Use visible markers when debugging spaces, such as `console.log('>' + value + '<')`, to spot hidden whitespace.",
      "If text results look strange, verify whether you are working with the original string or the returned copy.",
    ],
    comparison: {
      headers: ["Operation", "Meaning", "Result type"],
      rows: [
        ["`str.length`", "How many characters?", "Number"],
        ["`str[index]`", "Which character is here?", "String or undefined"],
        ["`str.toUpperCase()`", "Return an uppercase copy", "String"],
      ],
    },
    connections: [
      "String basics feed directly into methods with arguments like `slice`, `replace`, and `indexOf`.",
      "Template literals later combine strings with variables and numbers.",
      "The companion project uses trimming, casing, length, and indexing for its input summaries.",
    ],
    bestPractices: [
      "Treat strings as values you transform into new strings rather than objects you mutate in place.",
      "Use clear variable names such as `rawInput` and `cleanInput` when cleaning text.",
      "Check `.length` before reading positions you are unsure about.",
      "Practice index counting on short words until zero-based access feels natural.",
    ],
    memoryHook: "Strings are character rows: count them with length, reach them with zero-based indices.",
    scenarios: [
      "Reading the first character of a user's name.",
      "Trimming extra spaces from form input.",
      "Uppercasing a label for a badge or heading.",
    ],
    summary: [
      "Strings are one of the most practical data types in all of web development.",
      "Length tells you how much text you have. Indices let you read specific positions. Methods return useful transformed copies.",
      "Once zero-based indexing clicks, a huge chunk of future JavaScript gets easier.",
    ],
    quickCheck: [
      "Why is the first character at index 0 instead of 1?",
      "What does `.length` return for a string?",
      "Why does `mood.toUpperCase()` not permanently change `mood` by itself?",
    ],
  },
  {
    shortLabel: "1.9",
    label: "Topic 1.9",
    name: "String Methods with Arguments, Template Literals, Undefined, Null, and Math.random",
    category: "Intermediate",
    prerequisites: ["String basics", "Variables", "Numbers"],
    why: [
      "These topics turn text handling from passive reading into active text composition and transformation.",
      "Methods like `indexOf`, `slice`, and `replace` appear constantly in practical UI code.",
      "Undefined, null, and random numbers teach you how JavaScript handles absence and unpredictability.",
    ],
    eli5:
      "If strings are letter rows, methods with arguments are like telling the scissors or search tool exactly where to cut, find, or replace. Template literals are how you snap words and values together into one neat sentence.",
    formal:
      "String methods with arguments accept input values that guide how a string is searched or transformed, template literals interpolate expressions into strings using backticks, `undefined` and `null` represent absence in different ways, and `Math.random()` produces a pseudo-random number between 0 and 1.",
    underTheHood: [
      "`indexOf` scans the string from left to right and returns the first matching position or `-1`.",
      "`slice` returns a new substring based on start and optional end positions.",
      "`replace` returns a new string with the first matching segment swapped out.",
      "Template literals evaluate embedded expressions inside `${...}` before producing the final string.",
      "`undefined` usually means &quot;no value was assigned&quot; while `null` usually means &quot;an intentional empty value&quot;.",
      "`Math.random()` returns a decimal from 0 up to but not including 1, so extra arithmetic is needed for useful ranges.",
    ],
    terminology: [
      "<strong>Argument</strong> -> A value you pass into a method or function.",
      "<strong>Interpolation</strong> -> Inserting a value into a string.",
      "<strong>Undefined</strong> -> JavaScript's default missing value.",
      "<strong>Null</strong> -> An explicitly empty value.",
      "<strong>Pseudo-random</strong> -> Random-looking output produced by an algorithm.",
    ],
    foundation: [
      "Methods with arguments are your first taste of values going into other pieces of code. That idea repeats throughout programming.",
      "Template literals are especially important because they make text composition safer and easier to read than manual concatenation.",
      "Undefined versus null matters because good debugging starts with asking whether a value is missing by accident or missing on purpose.",
      "Random number generation is almost never used raw. You usually scale and round it to fit a useful range.",
    ],
    syntax: {
      title: "Core advanced string + value tools",
      note: "Search, cut, replace, interpolate, randomize",
      code: `const word = 'pancake';
word.indexOf('c');      // 3
word.slice(0, 3);       // 'pan'
word.replace('pan', 'cup'); // 'cupcake'

const name = 'Maya';
const message = \`Hello, \${name}!\`;

Math.random();`,
      walkthrough: [
        "`indexOf('c')` finds the first matching position.",
        "`slice(0, 3)` returns the characters from index 0 up to but not including 3.",
        "`replace` returns a new string with a matched segment swapped out.",
        "The template literal inserts the current value of `name` directly into the message.",
        "`Math.random()` gives a decimal between 0 and 1, not a whole number ticket or dice roll yet.",
      ],
      output: "You can search, cut, replace, compose text, and generate random decimals.",
    },
    examples: [
      {
        title: "Example 1 — Promo code message",
        code: `const team = 'Orbit';
const code = 42;
const message = \`Team \${team} unlocked code #\${code}\`;
console.log(message);`,
        walkthrough: [
          "Backticks create the template literal.",
          "`${team}` and `${code}` evaluate to the current variable values.",
          "The final string is easier to read than a chain of `+` concatenations.",
        ],
        output: "`Team Orbit unlocked code #42`",
      },
      {
        title: "Example 2 — Random integer from 1 to 6",
        code: `const randomDecimal = Math.random();
const dieRoll = Math.floor(randomDecimal * 6) + 1;
console.log(dieRoll);`,
        walkthrough: [
          "`Math.random()` gives a decimal from 0 up to 1.",
          "Multiplying by 6 scales the range to just under 6.",
          "`Math.floor()` removes the decimal, producing 0 to 5.",
          "Adding 1 shifts the final range to 1 through 6.",
        ],
        output: "A random whole number from 1 to 6.",
      },
      {
        title: "Example 3 — Undefined vs null",
        code: `let nickname;
console.log(nickname);

const chosenAvatar = null;
console.log(chosenAvatar);`,
        walkthrough: [
          "`nickname` was declared but never assigned, so it is `undefined`.",
          "`chosenAvatar` was explicitly set to `null`, which signals intentional emptiness.",
        ],
        output: "`undefined` and `null`.",
      },
    ],
    mistakes: [
      {
        wrong: "Expecting `indexOf` to return every matching position.",
        fix: "Remember it returns only the first match or `-1`.",
        why: "Its job is simple search, not full text analysis.",
      },
      {
        wrong: "Thinking `Math.random()` directly returns a number in the range you want.",
        fix: "Scale and round it deliberately with multiplication and `Math.floor()`.",
        why: "Raw `Math.random()` only gives a 0-to-1 decimal range.",
      },
    ],
    debugging: [
      "If a slice result looks off by one, check the end index rule: it is exclusive, not inclusive.",
      "If a random number sometimes hits zero unexpectedly, inspect the exact arithmetic and rounding order.",
      "When a value logs as `undefined`, ask whether it was never assigned or misspelled entirely.",
      "For template literals, verify that the string uses backticks instead of single or double quotes.",
    ],
    comparison: {
      headers: ["Concept", "Meaning", "Fast mental model"],
      rows: [
        ["`undefined`", "No value currently assigned", "Missing by default"],
        ["`null`", "Intentionally empty value", "Missing on purpose"],
        ["Template literal", "String with embedded expressions", "Sentence with live slots"],
      ],
    },
    connections: [
      "These tools are exactly what you need for user-facing strings in UI work.",
      "The companion project uses template literals, trim, case transforms, length, and random numbers together.",
      "Math.random also foreshadows later programming topics such as games, simulations, and randomized UI behavior.",
    ],
    bestPractices: [
      "Prefer template literals over messy string concatenation when composing messages.",
      "Use `-1` from `indexOf` as a clear sign that the searched text was not found.",
      "Be explicit about why a value is absent: accidental `undefined` and intentional `null` communicate different things.",
      "Write the range math for random numbers on paper once so the pattern becomes second nature.",
    ],
    memoryHook: "Search, slice, replace, interpolate, randomize.",
    scenarios: [
      "Generating personalized plan summaries in a form result panel.",
      "Cutting a preview snippet from a longer string.",
      "Creating a random promo or ticket number in a simple interface.",
    ],
    summary: [
      "Methods with arguments let you search and reshape text precisely.",
      "Template literals make dynamic messaging readable and professional.",
      "Undefined, null, and random numbers teach you how JavaScript handles absence and non-deterministic values.",
    ],
    quickCheck: [
      "What does `indexOf` return when nothing matches?",
      "Why does `slice(0, 3)` not include the character at index 3?",
      "How do `undefined` and `null` differ conceptually?",
    ],
  },
];

const reinforcementTopics = [
  {
    shortLabel: "R1",
    label: "Reinforcement 3.1",
    name: "The CSS Box Model and Sizing Intuition",
    category: "Fundamental",
    prerequisites: ["Basic CSS selectors"],
    why: [
      "Flexbox and Bootstrap layouts only make sense if you understand content, padding, border, and margin.",
      "Overflow and broken responsive layouts are often box model problems wearing a different mask.",
    ],
    eli5: "Every element is a box with stuff inside, some cushion around the stuff, a border, and breathing room outside.",
    formal:
      "The CSS box model describes how an element's content box, padding, border, and margin contribute to its rendered size and spacing.",
    underTheHood: [
      "The browser calculates content dimensions.",
      "Padding adds inner space around content.",
      "Border adds visible edge thickness.",
      "Margin adds outer space between this box and its neighbors.",
    ],
    terminology: [
      "<strong>Content box</strong> -> The raw width and height area for content.",
      "<strong>Padding</strong> -> Inner space between content and border.",
      "<strong>Margin</strong> -> Outer separation from nearby boxes.",
      "<strong>Border-box</strong> -> A sizing mode where padding and border are included in the final width/height.",
    ],
    foundation: [
      "Bootstrap defaults to a `border-box` model because it is easier to reason about for responsive design.",
      "If a column unexpectedly overflows, always check padding plus width together.",
    ],
    syntax: {
      title: "Box model sketch",
      note: "How the browser measures a box",
      code: `.card {
  width: 300px;
  padding: 16px;
  border: 1px solid #ccd5e3;
  margin: 24px;
}`,
      walkthrough: [
        "The browser starts with the width.",
        "Padding and border may increase the rendered footprint depending on box-sizing.",
        "Margin sits outside the element and affects separation, not internal content space.",
      ],
      output: "A spaced card box with internal padding and external margin.",
    },
    examples: [
      {
        title: "Example 1 — Border-box reset",
        code: `*,
*::before,
*::after {
  box-sizing: border-box;
}`,
        walkthrough: [
          "This makes widths easier to predict across a whole project.",
        ],
        output: "Padding no longer secretly expands declared widths.",
      },
      {
        title: "Example 2 — Visual box model",
        code: `┌──────────── margin ────────────┐
│  ┌──────── border ───────────┐ │
│  │  ┌───── padding ───────┐ │ │
│  │  │      content        │ │ │
│  │  └─────────────────────┘ │ │
│  └──────────────────────────┘ │
└───────────────────────────────┘`,
        walkthrough: [
          "Read from the middle outward: content, padding, border, margin.",
        ],
        output: "A quick mental diagram of box layers.",
      },
      {
        title: "Example 3 — Hidden overflow cause",
        code: `.column {
  width: 50%;
  padding: 24px;
}`,
        walkthrough: [
          "With content-box sizing, padding can push the column wider than expected.",
        ],
        output: "Columns may wrap or overflow unexpectedly.",
      },
    ],
    mistakes: [
      {
        wrong: "Treating margin like internal spacing.",
        fix: "Use padding for inside space and margin for outside separation.",
        why: "The two layers affect layout differently.",
      },
    ],
    debugging: [
      "Inspect the box model diagram in DevTools.",
      "Temporarily remove padding and margins one at a time to isolate overflow.",
    ],
    comparison: {
      headers: ["Layer", "Inside or outside?", "Typical purpose"],
      rows: [
        ["Padding", "Inside", "Comfort around content"],
        ["Margin", "Outside", "Space between siblings"],
      ],
    },
    connections: [
      "Pricing cards and Bootstrap columns both rely on predictable box sizing.",
      "Understanding this makes responsive width bugs much easier to explain.",
    ],
    bestPractices: [
      "Adopt `border-box` globally.",
      "Use padding for touch comfort inside buttons and cards.",
      "Use margin sparingly when `gap` can solve sibling spacing better.",
    ],
    memoryHook: "Padding cushions, margin separates.",
    scenarios: [
      "A button feels cramped because it lacks padding.",
      "A two-column section breaks because widths and padding add up unexpectedly.",
    ],
    summary: [
      "The box model explains most everyday spacing issues in CSS.",
      "Once you know the four layers, layout bugs become measurable instead of mysterious.",
    ],
    quickCheck: [
      "Which layer is outside the border?",
      "Why is `border-box` often friendlier for responsive design?",
    ],
  },
  {
    shortLabel: "R2",
    label: "Reinforcement 3.2",
    name: "The Cascade, Specificity, and Class Stacking",
    category: "Fundamental",
    prerequisites: ["Basic selectors"],
    why: [
      "Bootstrap plus custom CSS only works if you know which rule wins.",
      "Many 'Bootstrap is broken' problems are actually cascade or specificity problems.",
    ],
    eli5:
      "If two people give the same element different clothing instructions, the browser uses a rulebook to decide which instruction wins.",
    formal:
      "The CSS cascade resolves conflicts between matching rules using origin, importance, specificity, and source order.",
    underTheHood: [
      "The browser collects every CSS rule that matches an element.",
      "It compares specificity and source order.",
      "The winning rule supplies the final property value.",
    ],
    terminology: [
      "<strong>Cascade</strong> -> The conflict-resolution system for CSS.",
      "<strong>Specificity</strong> -> A score-like measure of selector strength.",
      "<strong>Source order</strong> -> Later matching rules can win when specificity ties.",
      "<strong>Class stacking</strong> -> Applying many classes to one element so multiple rules combine.",
    ],
    foundation: [
      "Bootstrap encourages class stacking heavily. That is powerful, but only if you understand how class-based rules combine.",
      "Your custom stylesheet usually comes after Bootstrap so equal-specificity rules can override framework defaults.",
    ],
    syntax: {
      title: "Same element, multiple classes",
      note: "Class stacking is normal in Bootstrap",
      code: `<button class="btn btn-primary px-4 shadow-sm">Buy now</button>`,
      walkthrough: [
        "`btn` gives the base component styles.",
        "`btn-primary` adds a color variant.",
        "`px-4` adds horizontal padding.",
        "`shadow-sm` adds a small shadow utility.",
      ],
      output: "One button styled by several cooperative classes.",
    },
    examples: [
      {
        title: "Example 1 — Source order override",
        code: `.btn-primary {
  background: blue;
}

.btn-primary {
  background: tomato;
}`,
        walkthrough: [
          "The second rule wins because specificity ties and it appears later.",
        ],
        output: "The button background becomes tomato.",
      },
      {
        title: "Example 2 — Custom stylesheet after framework",
        code: `<link rel="stylesheet" href="bootstrap.css">
<link rel="stylesheet" href="app.css">`,
        walkthrough: [
          "When the selectors tie, the later stylesheet can win.",
        ],
        output: "Project-specific visual overrides become easier.",
      },
      {
        title: "Example 3 — Over-specific selector trap",
        code: `nav#mainNavbar ul li a.nav-link {
  color: #ea1c2c;
}`,
        walkthrough: [
          "This will probably win, but it is harder to maintain than necessary.",
          "Use the lightest selector that does the job cleanly.",
        ],
        output: "The style wins, but future overrides become more annoying.",
      },
    ],
    mistakes: [
      {
        wrong: "Adding `!important` before understanding the conflict.",
        fix: "Inspect specificity and source order first.",
        why: "Important flags solve symptoms and often create future problems.",
      },
    ],
    debugging: [
      "Open the Styles panel and look for crossed-out declarations.",
      "Ask which selector is stronger and which file loaded later.",
      "Reduce overly specific selectors when overrides become painful.",
    ],
    comparison: null,
    connections: [
      "Bootstrap customization depends on cascade literacy.",
      "Pricing panel custom CSS is simple partly because no framework rules compete there.",
    ],
    bestPractices: [
      "Prefer readable selectors over specificity arms races.",
      "Load framework CSS first and project CSS second.",
      "Use utilities intentionally, not as random decoration.",
    ],
    memoryHook: "Matching rules compete; the cascade decides.",
    scenarios: [
      "A custom navbar color refuses to apply because a framework selector is winning.",
      "A utility class overrides a handwritten margin unexpectedly.",
    ],
    summary: [
      "The cascade is the real boss of CSS.",
      "Once you can read specificity and source order, framework overrides feel predictable.",
    ],
    quickCheck: [
      "What should you inspect before reaching for `!important`?",
      "Why does stylesheet order matter when specificity ties?",
    ],
  },
  {
    shortLabel: "R3",
    label: "Reinforcement 3.3",
    name: "Values, Expressions, and Assignment",
    category: "Fundamental",
    prerequisites: ["Basic JavaScript console work"],
    why: [
      "This is the quiet foundation behind all JavaScript basics.",
      "Many beginner mistakes come from not seeing the difference between a value, an expression, and an assignment statement.",
    ],
    eli5:
      "A value is the thing, an expression is how you figure out the thing, and assignment is putting the thing into a labeled box.",
    formal:
      "A value is a piece of data, an expression is code that evaluates to a value, and assignment stores a value under an identifier.",
    underTheHood: [
      "Expressions are evaluated first.",
      "The resulting value can then be assigned to a variable.",
      "Later expressions can use that variable's current value.",
    ],
    terminology: [
      "<strong>Value</strong> -> Data such as `42`, `'hi'`, or `true`.",
      "<strong>Expression</strong> -> Code that produces a value, such as `40 + 2`.",
      "<strong>Assignment</strong> -> Putting a value into a variable binding.",
    ],
    foundation: [
      "Read `score = score + 1` as: take the current value of `score`, add one, and store the result back into `score`.",
      "The equals sign in programming means assignment here, not a math claim of permanent equality.",
    ],
    syntax: {
      title: "Expression to assignment flow",
      note: "Evaluate first, store second",
      code: `let total = 40 + 2;`,
      walkthrough: [
        "`40 + 2` is the expression.",
        "Its value is 42.",
        "That value gets assigned to `total`.",
      ],
      output: "`total` stores 42.",
    },
    examples: [
      {
        title: "Example 1 — Direct value",
        code: `let count = 5;`,
        walkthrough: ["The value 5 is assigned directly."],
        output: "`count` is 5",
      },
      {
        title: "Example 2 — Computed value",
        code: `let subtotal = 20 * 3;`,
        walkthrough: ["The expression `20 * 3` is evaluated before assignment."],
        output: "`subtotal` is 60",
      },
      {
        title: "Example 3 — Self-reassignment",
        code: `let score = 10;
score = score + 5;`,
        walkthrough: ["The right side reads the old score, then stores a new score."],
        output: "`score` becomes 15",
      },
    ],
    mistakes: [
      {
        wrong: "Reading `score = score + 5` like impossible math.",
        fix: "Read the equals sign here as 'store' or 'assign'.",
        why: "Programming assignment is not the same as a mathematical equality statement.",
      },
    ],
    debugging: [
      "Log both the expression inputs and the stored result.",
      "If reassignment looks wrong, read the line aloud in slow motion.",
    ],
    comparison: null,
    connections: [
      "This model powers variable updates, template literals, and random number scaling.",
    ],
    bestPractices: [
      "Break complicated expressions into smaller named steps while learning.",
      "Use the console to confirm what each expression evaluates to.",
    ],
    memoryHook: "Compute, then store.",
    scenarios: [
      "Calculating totals from seat counts.",
      "Updating a promo counter after user interaction.",
    ],
    summary: [
      "Expressions produce values. Assignment stores them. That idea repeats forever in programming.",
    ],
    quickCheck: [
      "Which part of `let total = 40 + 2;` is the expression?",
      "Why is assignment not the same as mathematical equality?",
    ],
  },
  {
    shortLabel: "R4",
    label: "Reinforcement 3.4",
    name: "The Tiny DOM Bridge You Need for a Static Interactive Project",
    category: "Intermediate",
    prerequisites: ["Browser pipeline", "JavaScript basics"],
    why: [
      "The transcript teaches language fundamentals, but the companion project needs a small bridge into the DOM so those fundamentals can affect the page.",
      "This bridge is intentionally tiny: selecting elements, listening for form submit, and writing text back into the page.",
    ],
    eli5:
      "If JavaScript is the brain and HTML is the body, the DOM is the nervous system that lets the brain talk to the body.",
    formal:
      "The DOM bridge is the set of browser APIs that let JavaScript query HTML elements, listen for user events, and update content or attributes on the page.",
    underTheHood: [
      "JavaScript asks the DOM for a reference to an element using a selector.",
      "An event listener waits for a user action such as a click or submit.",
      "When the event fires, the callback runs.",
      "The callback reads input values and writes updated text or classes back to DOM nodes.",
    ],
    terminology: [
      "<strong>Selector</strong> -> A query string that identifies DOM elements.",
      "<strong>Event</strong> -> Something that happens, such as a click or submit.",
      "<strong>Callback</strong> -> A function that runs when the event happens.",
      "<strong>textContent</strong> -> The plain text inside an element.",
    ],
    foundation: [
      "This is not a full DOM module. It is a tiny preview so your JavaScript basics can become visible on the screen.",
      "The companion project keeps this bridge small on purpose so the spotlight stays on strings, numbers, variables, and template literals.",
    ],
    syntax: {
      title: "Minimal submit handler",
      note: "Read values, compute, write result",
      code: `const form = document.querySelector('#profileForm');
const output = document.querySelector('#result');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = document.querySelector('#name').value.trim();
  output.textContent = \`Hello, \${name}\`;
});`,
      walkthrough: [
        "The code selects the form and output area once.",
        "The submit listener prevents the browser's default page reload.",
        "The handler reads the input value, trims it, and writes a new string into the output area.",
      ],
      output: "Submitting the form updates text on the page without a full reload.",
    },
    examples: [
      {
        title: "Example 1 — Button click",
        code: `const button = document.querySelector('#demoButton');
button.addEventListener('click', () => {
  console.log('Clicked');
});`,
        walkthrough: ["A selected element receives an event listener and reacts on click."],
        output: "Clicking logs a message.",
      },
      {
        title: "Example 2 — Writing text back",
        code: `const badge = document.querySelector('#badge');
badge.textContent = 'Ready';`,
        walkthrough: ["The DOM node stays the same, but its visible text changes."],
        output: "The page now displays `Ready`.",
      },
      {
        title: "Example 3 — Null selector bug",
        code: `const missing = document.querySelector('#doesNotExist');
console.log(missing.textContent);`,
        walkthrough: ["The selector returns `null`, so reading `textContent` throws an error."],
        output: "A runtime error in the console.",
      },
    ],
    mistakes: [
      {
        wrong: "Selecting the wrong element or a selector that matches nothing.",
        fix: "Log the selected node and confirm it is not `null` before using it.",
        why: "DOM work fails fast when the element reference is missing.",
      },
    ],
    debugging: [
      "Console log the selected elements before attaching listeners.",
      "Check the event actually fires by logging inside the callback first.",
      "If the page reloads on submit, confirm `event.preventDefault()` is being called.",
    ],
    comparison: null,
    connections: [
      "This bridge lets the companion project display string and number transformations live.",
      "Later DOM and event modules will expand this idea in a much deeper way.",
    ],
    bestPractices: [
      "Keep DOM glue thin and logic separate when possible.",
      "Use `id` selectors for small teaching demos to reduce confusion.",
      "Always guard against missing elements while debugging.",
    ],
    memoryHook: "Select, listen, read, write.",
    scenarios: [
      "Reading a plan form and showing a summary card.",
      "Toggling a navbar style on scroll.",
    ],
    summary: [
      "You only need a small DOM bridge to turn JavaScript basics into visible UI behavior.",
      "The companion project uses that bridge carefully so the main learning still centers on module 11 to 15 concepts.",
    ],
    quickCheck: [
      "What does `querySelector` return if nothing matches?",
      "Why is `preventDefault()` useful for simple teaching demos?",
    ],
  },
];

const phase0Html = `
  <article class="utility-panel searchable" data-search="module overview learning goals skills technologies tags difficulty">
    <h3>A. Module Overview</h3>
    <div class="prose">
      <p>This transcript bundle covers five connected sections of the bootcamp: <strong>11 - Pricing Panel Project</strong>, <strong>12 - CSS Frameworks Bootstrap</strong>, <strong>13 - OPTIONAL Museum Of Candy Project</strong>, <strong>14 - JavaScript Basics!</strong>, and <strong>15 - JavaScript Strings and More</strong>.</p>
      <p>Together, they form a clean bridge from authored CSS layouts into framework-assisted UI and then into first-principles JavaScript. The teaching intent is to move you from <em>styling static pages</em> toward <em>building responsive interfaces and reasoning about data in code</em>.</p>
      <div class="callout is-accent">
        <strong>Major learning goals</strong>
        <p>Build a responsive pricing layout, understand the role of CSS frameworks, practice Bootstrap in both isolated and project settings, learn the core JavaScript value model, and gain fluency with string operations that show up constantly in real apps.</p>
      </div>
    </div>
  </article>

  <article class="utility-panel searchable" data-search="syllabus outline topics subtopics prerequisites bootstrap javascript strings">
    <h3>B. Structured Topic Extraction</h3>
    <div class="diagram-box">
      <pre class="ascii-diagram">📚 MODULE SYLLABUS: Responsive Layouts, Bootstrap, and JavaScript Foundations
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Pricing Panel Project
   1.1 Flexbox layout for stacked and side-by-side pricing plans
   1.2 Centering with display:flex, justify-content, align-items, min-height
   1.3 Visual styling patterns: borders, uppercase labels, spacing, hover states
   1.4 Responsive switching with media queries
   1.5 🔧 Missing foundation: axis thinking, box sizing, browser rendering pipeline

2. CSS Frameworks Bootstrap
   2.1 What a CSS framework is and why teams use one
   2.2 Including third-party CSS and JS safely
   2.3 Containers and layout wrappers
   2.4 Buttons, button groups, badges, alerts
   2.5 Typography and utility classes
   2.6 Grid system fundamentals: rows, columns, breakpoints, gutters
   2.7 Responsive grid utilities
   2.8 Forms and navbars
   2.9 Icons and mixed utility patterns
   2.10 🔧 Missing foundation: cascade, specificity, class stacking

3. Museum Of Candy Project
   3.1 Using Bootstrap without looking generic
   3.2 Hero composition and repeated display typography
   3.3 Responsive alternating content blocks
   3.4 Custom CSS overrides on top of Bootstrap
   3.5 Scroll-aware navbar state changes
   3.6 🔧 Missing foundation: design rhythm, responsive ordering classes

4. JavaScript Basics
   4.1 Why JavaScript matters in the browser
   4.2 The console as a practice lab
   4.3 Primitives and numbers
   4.4 NaN and invalid numeric results
   4.5 Variables with let
   4.6 Updating variables and increment operators
   4.7 const vs var
   4.8 Booleans
   4.9 Naming conventions and camelCase
   4.10 🔧 Missing foundation: expressions, assignment, value tracking

5. JavaScript Strings and More
   5.1 Creating strings with quotes
   5.2 Indices and zero-based access
   5.3 Length property
   5.4 Core string methods: trim, casing
   5.5 Methods with arguments: indexOf, slice, replace
   5.6 Template literals
   5.7 Undefined and null
   5.8 Random numbers and the Math object
   5.9 🔧 Missing foundation: immutability, interpolation, range math

🏷️ Tags: HTML, CSS, Flexbox, media queries, Bootstrap, responsive design, utilities, grid, forms, navbars, JavaScript, console, numbers, NaN, variables, booleans, strings, template literals, Math
📊 Difficulty Progression: Beginner → Solid beginner → Early intermediate
⏱️ Estimated Mastery Time: 32-40 focused hours</pre>
    </div>
  </article>

  <article class="utility-panel searchable" data-search="dependency map flexbox bootstrap javascript strings">
    <h3>C. Dependency Map</h3>
    <div class="diagram-box">
      <pre class="ascii-diagram">[Browser Pipeline]
        ↓
[Box Model + Responsive Viewport] ──→ [Flexbox Pricing Panel] ──→ [Media Queries]
        ↓                                    ↓
[Cascade + Source Order] ───────────────→ [Bootstrap Inclusion]
                                                ↓
                                    [Grid + Utilities + Components]
                                                ↓
                                   [Museum of Candy Customization]

[Values + Expressions] ──→ [Numbers + NaN] ──→ [Variables + Booleans]
        ↓                                           ↓
        └──────────────────────────────→ [Strings + Methods]
                                                    ↓
                                   [Template Literals + Undefined + Null]
                                                    ↓
                                  [Math.random + Dynamic UI Messaging]
                                                    ↓
                               [Companion Project Input/Output Features]</pre>
    </div>
  </article>

  <div class="two-col">
    <article class="utility-panel searchable" data-search="knowledge gaps assumptions beginner confusion">
      <h3>D. Knowledge Gap Detection</h3>
      ${list([
        "The transcript assumes you already understand the browser pipeline, but the Bootstrap and JavaScript sections feel easier once HTML, CSS, and JavaScript are reconnected conceptually.",
        "The course uses Flexbox and Bootstrap layout vocabulary quickly. Beginners usually need a slower explanation of axes, breakpoints, containers, rows, and columns.",
        "String methods are taught as isolated tools, but learners often need the deeper idea that strings are immutable and methods return new values.",
        "The transcript does not pause long enough on the difference between expression results, assignment, and later reassignment.",
        "Museum of Candy uses jQuery for a tiny scroll effect, but the deeper lesson is just DOM event wiring and class toggling.",
      ])}
    </article>

    <article class="utility-panel searchable" data-search="mastery roadmap order learning plan real world mapping">
      <h3>E. Mastery Roadmap</h3>
      ${ordered([
        "Rebuild the browser mental model so CSS frameworks and JavaScript share the same mental map.",
        "Lock in responsive layout thinking through Flexbox + media queries before touching framework abstractions.",
        "Learn Bootstrap as a productivity layer, not as a replacement for CSS understanding.",
        "Practice framework customization with Museum of Candy so you do not mistake utility classes for actual design skill.",
        "Move into JavaScript values, variables, and strings slowly, treating the console as your lab.",
        "Finish by connecting those language basics to a small interactive project, even if that requires a tiny DOM bridge preview.",
      ])}
    </article>
  </div>

  <div class="callout is-teal searchable" data-search="transcript size split learning plan lessons">
    <strong>Learning plan note</strong>
    <p>The transcript file is large, but its structure is clean. Rather than splitting it further, the hub treats it as one curated cluster made of five logical lessons: responsive CSS project work, Bootstrap fundamentals, Bootstrap project application, JavaScript value basics, and JavaScript string basics.</p>
  </div>
`;

const phase1Html = `
  <article class="utility-panel searchable" data-search="deep teaching mode teaching template phase 1">
    <h3>Deep Teaching Mode</h3>
    <p class="section-copy">Each topic below follows the same expanded teaching pattern: why it matters, dead-simple analogy, formal definition, under-the-hood explanation, terminology, foundations, syntax, examples, mistakes, debugging, comparisons, connections, best practices, memory hooks, and quick checks. Open them one by one and move in order.</p>
  </article>
  ${topicTemplate(foundationTopic)}
  ${coreTopics.map(topicTemplate).join("")}
`;

const phase2Html = `
  <article class="utility-panel searchable" data-search="concept checks guided practice active recall mastery criteria">
    <h3>Interactive Learning Mode</h3>
    <p>Use these four learning loops after the deep teaching topics. They are ordered by cluster so your recall work mirrors the course progression.</p>
  </article>

  <div class="project-grid">
    <article class="task-card searchable" data-search="css layout flexbox media queries concept check">
      <h3>Cluster 1: Pricing Panel and Responsive CSS</h3>
      ${ordered([
        "Explain the difference between the main axis and the cross axis in your own words.",
        "Predict what happens when `flex-direction` changes from `column` to `row`.",
        "Describe one good reason to start the pricing panel in a column layout first.",
      ])}
      <div class="quiz-block">
        <h3>Quick quiz</h3>
        <p>Which property aligns flex items on the cross axis?</p>
        <div class="quiz-options">
          <button class="quiz-option" type="button" data-feedback="justify-content handles the main axis, not the cross axis.">justify-content</button>
          <button class="quiz-option" type="button" data-correct="true" data-feedback="Correct. align-items is the cross-axis alignment property on the flex container.">align-items</button>
          <button class="quiz-option" type="button" data-feedback="gap adds space between siblings but does not align them.">gap</button>
        </div>
        <div class="quiz-feedback"></div>
      </div>
      <div class="hint-box">
        <summary>Guided practice</summary>
        ${list([
          "Easy: Build a two-card pricing strip with `display:flex` and `gap`.",
          "Medium: Add a `min-width` media query that flips the direction at 800px.",
          "Harder: Add a featured middle plan with a stronger button state and make all three cards feel balanced.",
          "Debugging drill: One card is wider because of extra padding. Find the exact reason using DevTools.",
          "What-if drill: What changes if you switch the layout to CSS Grid instead?",
        ])}
      </div>
      <p><strong>Mastery means:</strong> you can create, explain, and debug a responsive linear card layout without copying a template.</p>
    </article>

    <article class="task-card searchable" data-search="bootstrap concept check grid utilities forms navbars">
      <h3>Cluster 2: Bootstrap Fundamentals</h3>
      ${ordered([
        "What problem does a framework solve that plain CSS does not solve by itself?",
        "Why does source order matter when customizing Bootstrap?",
        "What is the canonical sequence for Bootstrap layout markup?",
      ])}
      <div class="quiz-block">
        <h3>Quick quiz</h3>
        <p>Which structure is correct for a Bootstrap grid?</p>
        <div class="quiz-options">
          <button class="quiz-option" type="button" data-feedback="Columns should usually live inside a row, not directly in a container.">container → columns</button>
          <button class="quiz-option" type="button" data-correct="true" data-feedback="Correct. Container holds the row, and the row holds the columns.">container → row → columns</button>
          <button class="quiz-option" type="button" data-feedback="Rows should not wrap containers inside them for normal page layout.">row → container → columns</button>
        </div>
        <div class="quiz-feedback"></div>
      </div>
      ${list([
        "Easy: Recreate a centered hero using only Bootstrap container, spacing, and text utilities.",
        "Medium: Build a three-column feature section that collapses gracefully on mobile.",
        "Harder: Add a responsive navbar with a toggler and confirm it works with the JS bundle loaded.",
        "Debugging drill: A navbar toggler appears but does nothing. Trace whether the issue is HTML, CSS, or JS bundle loading.",
        "What-if drill: Which utilities would you remove first if the HTML gets too noisy?",
      ])}
      <p><strong>Mastery means:</strong> you can decide when Bootstrap speeds you up and when custom CSS should take over.</p>
    </article>

    <article class="task-card searchable" data-search="museum of candy project practice branding overrides">
      <h3>Cluster 3: Museum of Candy Application</h3>
      ${ordered([
        "Name three things that make Museum of Candy feel custom instead of generic.",
        "Why are the alternating order classes useful on responsive sections?",
        "What is the visual job of the scroll-aware navbar?",
      ])}
      <div class="quiz-block">
        <h3>Quick quiz</h3>
        <p>What is the strongest design lesson from Museum of Candy?</p>
        <div class="quiz-options">
          <button class="quiz-option" type="button" data-feedback="The framework matters, but the larger lesson is design authorship on top of the framework.">Bootstrap alone is enough for unique design</button>
          <button class="quiz-option" type="button" data-correct="true" data-feedback="Correct. Structure can come from the framework while identity comes from custom typography, imagery, spacing, and overrides.">Use framework structure and custom identity together</button>
          <button class="quiz-option" type="button" data-feedback="Skipping CSS would remove the project's custom voice.">Never use custom CSS with frameworks</button>
        </div>
        <div class="quiz-feedback"></div>
      </div>
      ${list([
        "Easy: Change a Bootstrap navbar's brand color and hover state with custom CSS.",
        "Medium: Build one alternating content row with an image and text block.",
        "Harder: Add a scroll listener that toggles a class when the page leaves the hero area.",
        "Debugging drill: The alternating order works on desktop but not on mobile. Check the breakpoint-specific classes.",
        "What-if drill: How would the design feel if you removed all decorative imagery? Which typographic choices would need to get stronger?",
      ])}
      <p><strong>Mastery means:</strong> you can use a framework for speed without surrendering design intent.</p>
    </article>

    <article class="task-card searchable" data-search="javascript strings active recall variables random numbers">
      <h3>Cluster 4: JavaScript Basics and Strings</h3>
      ${ordered([
        "Explain `NaN` without using the phrase 'not a number'.",
        "What is the difference between a variable name and the value stored in it?",
        "How would you explain template literals to a beginner who already understands strings?",
      ])}
      <div class="quiz-block">
        <h3>Quick quiz</h3>
        <p>What does <code>indexOf</code> return when nothing is found?</p>
        <div class="quiz-options">
          <button class="quiz-option" type="button" data-feedback="A zero would incorrectly imply the match is at the first position.">0</button>
          <button class="quiz-option" type="button" data-correct="true" data-feedback="Correct. -1 is the 'not found' signal for indexOf.">-1</button>
          <button class="quiz-option" type="button" data-feedback="undefined is not what indexOf uses here.">undefined</button>
        </div>
        <div class="quiz-feedback"></div>
      </div>
      ${list([
        "Easy: Store a name in a variable and log an uppercase version.",
        "Medium: Build a sentence with a template literal using a name and plan price.",
        "Harder: Generate a random integer from 1 to 10 and embed it into a promo message.",
        "Debugging drill: A value becomes `NaN`. Trace back to the first invalid numeric conversion.",
        "What-if drill: What changes if you forget to save the result of `trim()` or `toUpperCase()`?",
      ])}
      <p><strong>Mastery means:</strong> you can predict string and number behavior before you run the code, then confirm that prediction in the console.</p>
    </article>
  </div>

  <article class="utility-panel searchable" data-search="active recall flashcards reflection">
    <h3>Reflection and Active Recall Prompts</h3>
    ${list([
      "Without looking, sketch the pricing panel layout logic from memory: body centering, panel flex rules, and the single media query switch.",
      "Without looking, name the Bootstrap container → row → columns hierarchy and describe why each layer exists.",
      "Without looking, write one example each of `let`, `const`, `trim()`, `indexOf()`, and a template literal.",
      "Ask yourself: what still feels memorized instead of understood? That is the exact place to revisit in Phase 1.",
    ])}
  </article>
`;

const phase3Html = `
  <article class="utility-panel searchable" data-search="absolute fundamentals reinforcement missing foundations">
    <h3>Absolute Fundamentals Reinforcement</h3>
    <p>The transcript moves quickly because it assumes earlier course knowledge. These reinforcement topics intentionally slow the pace back down wherever the module leaned on unstated basics.</p>
  </article>
  ${reinforcementTopics.map(topicTemplate).join("")}
`;

const phase4Html = `
  <div class="project-grid">
    <article class="task-card searchable" data-search="real world flexbox pricing panel use cases">
      <h3>1. Real-world use cases of each concept</h3>
      ${list([
        "<strong>Flexbox + media queries</strong> -> pricing tables, navbars, onboarding cards, feature strips, authentication panels.",
        "<strong>Bootstrap layout and utilities</strong> -> prototypes, admin tools, marketing pages, dashboards, quick MVPs.",
        "<strong>Museum of Candy-style customization</strong> -> branded campaign pages, product launches, event microsites.",
        "<strong>Numbers, strings, and template literals</strong> -> form summaries, promo messages, counters, calculated totals, personalized UI copy.",
      ])}
    </article>

    <article class="task-card searchable" data-search="professional patterns architecture decisions">
      <h3>2. Common implementation patterns</h3>
      ${ordered([
        "Use framework classes for page skeletons and repeated utility needs.",
        "Add a small custom stylesheet for brand voice, custom spacing rhythms, and exceptions.",
        "Keep JavaScript logic focused on input → transform → output loops.",
        "Use progressive enhancement: a page should remain readable even if a small JS effect fails.",
      ])}
    </article>

    <article class="task-card searchable" data-search="bugs issues debugging real development">
      <h3>3. Common bugs in practice</h3>
      ${list([
        "Responsive cards overflow because images or padding are not constrained.",
        "Bootstrap navbars look correct but do not toggle because the JS bundle is missing or the target ID is wrong.",
        "String methods appear to 'do nothing' because the returned value was not saved.",
        "Totals become `NaN` because user input arrives as text and was not converted safely.",
      ])}
    </article>
  </div>

  <article class="utility-panel searchable" data-search="implementation drills code reading refactoring build this feature identify wrong">
    <h3>4. Practical drills</h3>
    <div class="level-grid">
      <div class="task-card">
        <h3>Mini exercise</h3>
        <p>Recreate a featured pricing card with a stronger button state and a badge that says &quot;Most popular&quot;.</p>
      </div>
      <div class="task-card">
        <h3>Bug-fix drill</h3>
        <p>A form input styled with <code>form-control</code> loses custom border color. Find the competing Bootstrap rule and override it responsibly.</p>
      </div>
      <div class="task-card">
        <h3>Code-reading drill</h3>
        <p>Read a snippet that uses <code>trim()</code>, <code>toUpperCase()</code>, <code>slice()</code>, and a template literal. Explain the result line by line before running it.</p>
      </div>
      <div class="task-card">
        <h3>Refactor drill</h3>
        <p>Take a messy element with ten Bootstrap utility classes and decide which repeated utility pattern deserves a custom class.</p>
      </div>
      <div class="task-card">
        <h3>Build-this-feature</h3>
        <p>Create a quote request summary that echoes back a team name, selected tier, and seat count using a template literal.</p>
      </div>
      <div class="task-card">
        <h3>Identify what&apos;s wrong</h3>
        <p>A random promo generator sometimes returns 0 even though the desired range is 1-10. Explain the arithmetic bug.</p>
      </div>
    </div>
  </article>
`;

const phase5Html = `
  <article class="utility-panel searchable" data-search="mastery task system levels foundation applied combined debugging output explain it back">
    <h3>Mastery Task System</h3>
    <p>These levels move from basic understanding to explanation, debugging, and project assembly. Work in order. If a level feels shaky, loop back rather than forcing progress.</p>
  </article>

  <div class="project-grid">
    <article class="task-card searchable" data-search="level 1 foundation tasks">
      <h3>Level 1 — Foundation Tasks</h3>
      ${list([
        "Write one sentence explaining Flexbox to a classmate.",
        "Create three variables: a number, a string, and a boolean.",
        "Use `trim()`, `toUpperCase()`, and `.length` on one sample string.",
      ])}
      <div class="hint-box">
        <summary>Expected approach</summary>
        <p>Keep everything console-sized. The goal is clarity, not complexity.</p>
      </div>
    </article>

    <article class="task-card searchable" data-search="level 2 applied tasks">
      <h3>Level 2 — Applied Tasks</h3>
      ${list([
        "Build a two-column pricing layout that becomes one column on mobile.",
        "Create a Bootstrap hero section with a container, spacing utilities, and a primary CTA button.",
        "Compose a template literal sentence using a plan name and price.",
      ])}
    </article>

    <article class="task-card searchable" data-search="level 3 combined tasks">
      <h3>Level 3 — Combined Tasks</h3>
      ${list([
        "Create a responsive section using Bootstrap grid plus a custom accent heading style.",
        "Build a small result panel that shows a cleaned-up user name and generated promo code.",
      ])}
    </article>

    <article class="task-card searchable" data-search="level 4 debugging repair tasks bug">
      <h3>Level 4 — Debugging & Repair</h3>
      ${codeBlock({
        title: "Find the bug — Pricing layout",
        note: "Two issues are hiding here",
        code: `.panel {
  display: flex;
  flex-direction: row;
}

@media (min-width: 900px) {
  .panel {
    flex-direction: column;
  }
}`,
        walkthrough: [
          "Bug 1: The mobile-first direction is reversed. Base styles should be column, not row, for the intended design.",
          "Bug 2: The media query should switch to `row`, not back to `column`.",
          "Fixed answer: base `column`, large-screen override `row`.",
        ],
      })}
      ${codeBlock({
        title: "Find the bug — JavaScript total",
        note: "One subtle type issue",
        code: `let seatCount = '3';
let price = 40;
let total = seatCount + price;
console.log(total);`,
        walkthrough: [
          "Bug: `seatCount` is a string, so `+` concatenates instead of adds.",
          "Fix: convert first, for example `let total = Number(seatCount) + price;`.",
        ],
      })}
    </article>

    <article class="task-card searchable" data-search="level 5 predict output tasks">
      <h3>Level 5 — Predict the Output</h3>
      ${codeBlock({
        title: "Predict this",
        note: "Do not run it first",
        code: `const city = 'Rome';
console.log(city.length);
console.log(city[1]);
console.log(city.slice(1, 3));`,
        walkthrough: [
          "Length is 4 because Rome has four characters.",
          "Index 1 is `o` because indexing starts at zero.",
          "Slice from 1 up to 3 gives `om`.",
        ],
        output: "4, o, om",
      })}
    </article>

    <article class="task-card searchable" data-search="level 6 practical feature tasks">
      <h3>Level 6 — Practical Feature Tasks</h3>
      ${list([
        "Add a 'featured plan' toggle that changes button styling and badge text.",
        "Build a summary alert that says `Team Orbit selected the Pro Sprint for 4 seats.` using a template literal.",
      ])}
    </article>

    <article class="task-card searchable" data-search="level 7 mini projects">
      <h3>Level 7 — Mini Projects</h3>
      ${list([
        "A pricing calculator with three plans and a random bonus code.",
        "A Bootstrap event microsite with alternating content sections and a scroll-aware navbar.",
      ])}
    </article>

    <article class="task-card searchable" data-search="level 8 teach it back explain it back">
      <h3>Level 8 — Teach It Back</h3>
      <p><strong>Prompt:</strong> Explain template literals to a 10-year-old without using the words <code>interpolation</code>, <code>expression</code>, or <code>backtick</code>.</p>
      <div class="hint-box">
        <summary>Model answer</summary>
        <p>It is a way to make one sentence that has little slots inside it. You can put names, numbers, or other pieces of information into those slots so the sentence builds itself for you.</p>
      </div>
    </article>

    <article class="task-card searchable" data-search="level 9 mastery challenge">
      <h3>Level 9 — Mastery Challenge</h3>
      <p>Build a one-page launch site that uses a responsive custom pricing panel, Bootstrap layout utilities, a scroll-aware navbar, and a string-powered summary tool that validates a team name and generates a promo message. That is exactly what the companion project demonstrates.</p>
    </article>
  </div>
`;

const projectFileTree = `📁 module-11-15-mastery-hub/
├── 📄 index.html
├── 📄 README.md
├── 📁 assets/
│   ├── 📁 css/
│   │   ├── 📄 reset.css
│   │   ├── 📄 variables.css
│   │   ├── 📄 layout.css
│   │   ├── 📄 components.css
│   │   └── 📄 responsive.css
│   └── 📁 js/
│       ├── 📄 app.js
│       └── 📁 content/
│           └── 📄 mastery-data.js
└── 📁 projects/
    └── 📁 marathon-mastery-site/
        ├── 📄 index.html
        └── 📁 assets/
            ├── 📁 css/
            └── 📁 js/`;

const phase6Html = `
  <article class="utility-panel searchable" data-search="project recommendation project ideas concept feature mapping">
    <h3>A. Project Recommendation</h3>
    <div class="project-grid">
      <div class="task-card">
        <h3>Idea 1 — SaaS Pricing Studio</h3>
        <p>A polished pricing-first landing page with Bootstrap layout and a custom Flexbox pricing section.</p>
      </div>
      <div class="task-card">
        <h3>Idea 2 — Candy Event Microsite</h3>
        <p>A Museum of Candy-inspired brand site emphasizing typography, imagery, and responsive sections.</p>
      </div>
      <div class="task-card">
        <h3>Idea 3 — Marathon Mastery Site</h3>
        <p>A workshop microsite that combines responsive marketing design, a pricing panel, Bootstrap shell structure, and a JavaScript string/number lab.</p>
      </div>
    </div>
    <div class="callout is-accent">
      <strong>Recommended pick: Marathon Mastery Site</strong>
      <p>It uses the widest meaningful spread of concepts from the module: responsive CSS, Bootstrap, custom design overrides, numbers, strings, template literals, random numbers, and a small DOM bridge.</p>
    </div>
    ${comparisonTable({
      headers: ["Concept from transcript", "How it appears in the website"],
      rows: [
        ["Flexbox pricing panel", "Custom ticket tier strip with featured middle plan"],
        ["Media queries", "Hero, pricing section, and lab layout adapt across viewports"],
        ["Bootstrap grid and utilities", "Page shell, nav, spacing, alerts, badges, forms"],
        ["Museum of Candy lesson", "Custom branding layered over framework structure"],
        ["Variables + numbers", "Seat counts and totals in the lab"],
        ["Strings + template literals", "Personalized summary messages and promo code output"],
        ["Math.random", "Random bonus code generation"],
      ],
    })}
  </article>

  <div class="two-col">
    <article class="utility-panel searchable" data-search="planning target users features mvp stretch goals">
      <h3>B. Project Planning</h3>
      ${list([
        "<strong>Project concept</strong> -> A one-page workshop launch site for a fictional frontend sprint called Marathon Mastery.",
        "<strong>Target users</strong> -> Beginners who want a clear event pitch plus a quick interactive preview of what they will learn.",
        "<strong>MVP features</strong> -> hero, agenda/benefits, custom pricing panel, Bootstrap utility showcase, interactive summary lab, CTA footer.",
        "<strong>Advanced features</strong> -> animated scroll-aware navbar, plan badge states, input validation messaging, keyboard-friendly form UX.",
        "<strong>Stretch goals</strong> -> downloadable ticket summary, localStorage persistence, theme switcher.",
      ])}
    </article>

    <article class="utility-panel searchable" data-search="design system color typography spacing breakpoints">
      <h3>C. Design System</h3>
      ${list([
        "<strong>Primary</strong> -> #ff6b3d",
        "<strong>Secondary</strong> -> #11325c",
        "<strong>Accent</strong> -> #12b5a4",
        "<strong>Background</strong> -> #fff7ef",
        "<strong>Text</strong> -> #182335",
        "<strong>Headings</strong> -> Fraunces, 600-700",
        "<strong>Body</strong> -> Manrope, 400-800",
        "<strong>Code</strong> -> JetBrains Mono",
        "<strong>Spacing scale</strong> -> 4, 8, 12, 16, 24, 32, 48, 72",
        "<strong>Breakpoints</strong> -> 576px, 768px, 992px, 1200px",
      ])}
    </article>
  </div>

  <article class="utility-panel searchable" data-search="sitemap user flow wireframe file structure">
    <h3>D-E. Visual Planning and File Structure</h3>
    <div class="diagram-box">
      <pre class="ascii-diagram">Sitemap
┌─ Home / Hero
├─ Why this sprint
├─ Ticket tiers
├─ Bootstrap utility shelf
├─ String + number lab
├─ FAQ
└─ Final CTA

User flow
[Land on hero] → [Scan value prop] → [Compare pricing] → [Try interactive lab]
        ↓                                    ↓
   [Explore benefits]                  [Click primary CTA]
        ↓                                    ↓
         └──────────────→ [Commit / inquire]</pre>
    </div>
    <div class="diagram-box">
      <pre class="ascii-diagram">${projectFileTree}</pre>
    </div>
  </article>

  <article class="utility-panel searchable" data-search="implementation plan build guidance professionalization portfolio">
    <h3>F-I. Implementation, Professionalization, and Portfolio Framing</h3>
    ${ordered([
      "Set up the semantic shell and Bootstrap import first so layout primitives exist early.",
      "Build the hero and benefits sections next to establish the visual language.",
      "Implement the pricing panel with custom Flexbox CSS so the module's core layout lesson remains visible.",
      "Add the interactive lab using small DOM glue plus numbers, strings, template literals, and random numbers.",
      "Polish with accessibility passes: labels, focus states, readable contrast, reduced-motion-safe transitions, and logical heading order.",
      "Frame the project on a resume as a responsive marketing microsite with custom pricing UI and JavaScript-driven personalization.",
    ])}
  </article>
`;

const phase7Html = `
  <article class="utility-panel searchable" data-search="phase 7 build execution walkthrough testing deployment">
    <h3>Build Execution Mode Summary</h3>
    <p>The companion project is fully built in <strong>./projects/marathon-mastery-site/</strong>. Use the notes below as a code walkthrough map while you inspect the actual files.</p>
  </article>

  <div class="project-grid">
    <article class="task-card searchable" data-search="file index html concepts">
      <h3>📄 index.html</h3>
      ${list([
        "Concepts demonstrated: Bootstrap shell setup, semantic sections, navbar, hero, pricing panel markup, forms, alerts, badges.",
        "Why it matters: this file shows how structural HTML and framework classes cooperate.",
        "How to test: resize the viewport, open the navbar on mobile, tab through the interactive lab.",
      ])}
    </article>
    <article class="task-card searchable" data-search="file custom css concepts">
      <h3>📄 companion CSS files</h3>
      ${list([
        "Concepts demonstrated: custom property design system, layout tuning, pricing Flexbox overrides, Museum-of-Candy-style visual customization.",
        "Why it matters: this is where the project stops feeling generic and starts feeling authored.",
        "How to test: compare hero, pricing panel, and utility shelf at mobile and desktop sizes.",
      ])}
    </article>
    <article class="task-card searchable" data-search="file javascript concepts">
      <h3>📄 main.js</h3>
      ${list([
        "Concepts demonstrated: variables, string methods, template literals, random numbers, NaN checks, and a tiny DOM bridge.",
        "Why it matters: this is the first place the JavaScript fundamentals become visible in the UI.",
        "How to test: submit the lab form with clean input, spaced input, and invalid numeric input.",
      ])}
    </article>
  </div>

  <article class="utility-panel searchable" data-search="testing bugs fix">
    <h3>Testing and likely bugs</h3>
    ${list([
      "If the navbar toggler appears but does not open, confirm the Bootstrap JS bundle loads.",
      "If the plan total looks like text concatenation, inspect where string input was converted to a number.",
      "If the promo message includes extra spaces, revisit `trim()` in the form handler.",
      "If the pricing cards feel cramped on mobile, revisit the companion project's custom media query and gap rules.",
    ])}
  </article>
`;

const phase8Html = `
  <article class="utility-panel searchable" data-search="cheat sheet recap syntax debugging common mistakes">
    <h3>Ultra Recap and Cheat Sheets</h3>
  </article>

  <div class="two-col">
    <article class="utility-panel searchable" data-search="fundamentals cheat sheet">
      <h3>Fundamentals Cheat Sheet</h3>
      ${list([
        "Flexbox = one-dimensional layout. Main axis follows `flex-direction`.",
        "Media queries = conditional CSS. Mobile-first usually means base styles + `min-width` overrides.",
        "Bootstrap = prewritten CSS and optional JS, not a replacement for CSS understanding.",
        "Variables = named bindings to values. `let` changes, `const` stays stable.",
        "Strings are immutable. Methods return new strings.",
      ])}
    </article>
    <article class="utility-panel searchable" data-search="syntax cheat sheet">
      <h3>Syntax Cheat Sheet</h3>
      ${codeBlock({
        title: "Core patterns",
        note: "Fast reference",
        code: `.panel { display: flex; flex-direction: column; }
@media (min-width: 900px) { .panel { flex-direction: row; } }

<div class="container"><div class="row"><div class="col-md-6"></div></div></div>

let score = 0;
score += 1;

const msg = \`Hello, \${name}\`;
Math.floor(Math.random() * 10) + 1;`,
        walkthrough: [
          "Pricing panel direction switch.",
          "Bootstrap layout skeleton.",
          "Variable update shorthand.",
          "Template literal interpolation.",
          "Random integer pattern.",
        ],
      })}
    </article>
  </div>

  <article class="utility-panel searchable" data-search="common mistakes debugging mindset real world usage summary">
    <h3>Debugging and common mistakes cheat sheet</h3>
    ${list([
      "Crossed-out CSS rules in DevTools mean the cascade picked a different winner.",
      "If a Bootstrap component looks fine but does not move, check the JS bundle next.",
      "If a string method 'did nothing', you probably forgot to store the returned value.",
      "If a total becomes `NaN`, trace the first place text input was used like a number.",
      "Think like a developer: inspect, isolate, predict, test, and only then change code.",
    ])}
  </article>
`;

const phase9Html = `
  <article class="utility-panel searchable" data-search="final mastery assessment rubric self assessment checklist">
    <h3>Final Mastery Assessment</h3>
    <p>The counts below meet the requested categories. Use the question banks first, then open the expectations when you are ready to grade yourself.</p>
  </article>

  <div class="project-grid">
    <article class="question-card searchable" data-search="20 conceptual questions">
      <h3>Conceptual questions (20)</h3>
      ${ordered([
        "What problem does Flexbox solve especially well?",
        "What is the difference between the main axis and cross axis?",
        "Why is mobile-first CSS often easier to maintain?",
        "What role does Bootstrap play in a project?",
        "Why is a framework not a substitute for CSS knowledge?",
        "What is a Bootstrap container for?",
        "What is the grid sequence in Bootstrap?",
        "Why are utility classes powerful?",
        "How can Bootstrap look custom instead of generic?",
        "What does the console help you do in JavaScript?",
        "What is a primitive value?",
        "Why can `NaN` still be considered a number value?",
        "What is a variable?",
        "When do you use `let` instead of `const`?",
        "What is a boolean?",
        "Why are strings immutable?",
        "What does `.length` tell you?",
        "What does `indexOf` return when nothing is found?",
        "Why are template literals usually nicer than string concatenation?",
        "How do `undefined` and `null` differ?",
      ])}
    </article>

    <article class="question-card searchable" data-search="10 practical coding questions">
      <h3>Practical coding questions (10)</h3>
      ${ordered([
        "Write a media query that flips a flex layout from column to row at 900px.",
        "Create a Bootstrap button using component classes.",
        "Create a responsive two-column Bootstrap grid item.",
        "Declare a mutable variable and update it twice.",
        "Declare an immutable variable for a plan name.",
        "Log the uppercase form of a string.",
        "Use `slice()` to get the first three characters of a string.",
        "Write a template literal greeting using a variable called `teamName`.",
        "Generate a random integer from 1 to 5.",
        "Write a line that trims an input string before storing it.",
      ])}
    </article>

    <article class="question-card searchable" data-search="5 debugging challenges">
      <h3>Debugging challenges (5)</h3>
      ${ordered([
        "A pricing panel is horizontal on mobile and vertical on desktop even though the design wants the opposite.",
        "A Bootstrap navbar toggler is visible but does not open the menu.",
        "A button hover color override never applies.",
        "A total prints `310` instead of 13 when seats = '3' and bonus = 10.",
        "A string stays lowercase even after calling `toUpperCase()`.",
      ])}
    </article>

    <article class="question-card searchable" data-search="architecture design questions 5">
      <h3>Architecture / design questions (5)</h3>
      ${ordered([
        "When should you use framework classes versus custom CSS?",
        "How would you organize a small static project's CSS files for maintainability?",
        "Why should decorative images sometimes disappear on small screens?",
        "How would you keep an interactive form accessible?",
        "What parts of a pricing page should still work if JavaScript fails?",
      ])}
    </article>

    <article class="question-card searchable" data-search="difference questions 5">
      <h3>Explain the difference (5)</h3>
      ${ordered([
        "Flexbox vs Bootstrap grid",
        "let vs const vs var",
        "undefined vs null",
        "index vs length",
        "source order vs specificity",
      ])}
    </article>

    <article class="question-card searchable" data-search="scenario based questions 5">
      <h3>Scenario questions (5)</h3>
      ${ordered([
        "You need a launch page in one afternoon. Why might Bootstrap be a good fit?",
        "A site feels generic after adopting Bootstrap. What would you change first?",
        "A form field returns text but your total needs arithmetic. What is your first safety step?",
        "A mobile pricing page feels cramped. Which layout levers do you inspect first?",
        "A template literal message shows the wrong plan name. What should you inspect?",
      ])}
    </article>

    <article class="question-card searchable" data-search="optimization performance 3">
      <h3>Optimization and performance challenges (3)</h3>
      ${ordered([
        "Reduce layout thrash in a scroll-based navbar effect.",
        "Decide which decorative assets to hide on smaller screens for performance and clarity.",
        "Explain why loading only the needed JS behavior matters on a static page.",
      ])}
    </article>

    <article class="question-card searchable" data-search="final comprehensive project challenge">
      <h3>Final comprehensive challenge</h3>
      <p>Build a responsive workshop microsite with a custom pricing panel, Bootstrap shell structure, a branded hero, and a string-driven summary tool that gracefully handles invalid numeric input.</p>
    </article>
  </div>

  <article class="utility-panel searchable" data-search="answer expectations rubric beginner intermediate master">
    <h3>Answer expectations and rubric</h3>
    ${list([
      "<strong>Beginner-level answer</strong> -> repeats surface definitions, may miss edge cases, and needs prompting to debug.",
      "<strong>Intermediate-level answer</strong> -> explains the why, can write small examples, and can trace common bugs independently.",
      "<strong>Master-level answer</strong> -> connects concepts, predicts edge cases, justifies design decisions, and communicates clearly to others.",
      "<strong>Grading rubric</strong> -> 1 = vague, 3 = usable but partial, 5 = accurate, connected, and independently applicable.",
    ])}
  </article>

  <article class="utility-panel searchable" data-search="self assessment checklist">
    <h3>Self-assessment checklist</h3>
    ${list([
      "Rate 1-5: I can explain Flexbox to a non-programmer.",
      "Rate 1-5: I can build a responsive pricing section without copying course code.",
      "Rate 1-5: I can include and customize Bootstrap responsibly.",
      "Rate 1-5: I can explain variables, booleans, strings, and template literals clearly.",
      "Rate 1-5: I can debug `NaN`, string immutability mistakes, and missing Bootstrap JS issues.",
      "Target: score 4+ before moving on.",
    ])}
  </article>
`;

const phase10Html = `
  <article class="utility-panel searchable" data-search="expert insights next steps performance accessibility security testing deployment">
    <h3>Expert Insights and Next Steps</h3>
    <div class="two-col">
      <div class="task-card">
        <h3>Professional insights</h3>
        ${list([
          "Performance: keep enhancement scripts lean and avoid unnecessary scroll work. If a navbar effect only needs a class toggle, keep it that small.",
          "Accessibility: every form control still needs a real label even inside Bootstrap markup.",
          "SEO: semantic headings and meaningful copy matter more than decorative utility stacks.",
          "Security: never trust numeric or text input just because it came from your own form.",
          "Testing: use DevTools responsive mode plus keyboard navigation as part of your standard QA loop.",
        ])}
      </div>
      <div class="task-card">
        <h3>Where to go next</h3>
        ${ordered([
          "Decision making and conditionals in JavaScript",
          "Arrays and loops so string and number work can scale beyond single values",
          "DOM manipulation and events in depth",
          "Async data work with APIs",
          "A larger project where Bootstrap is replaced or complemented by a custom design system",
        ])}
      </div>
    </div>
  </article>
`;

export const masteryData = {
  heroLede:
    "This deliverable transforms 46 lessons from sections 11 to 15 into a structured learning system: transcript analysis, deep teaching, drills, mastery tasks, project architecture, a finished companion build, and assessment loops that push you beyond passive course watching.",
  highlights: [
    { label: "Sections", value: "5 linked sections" },
    { label: "Lessons", value: "46 lessons" },
    { label: "Topics", value: "24+ extracted concepts" },
    { label: "Deliverables", value: "Hub + companion project" },
  ],
  phases: [
    {
      id: "phase-0",
      navTitle: "Phase 0",
      navHint: "Analysis and extraction",
      eyebrow: "Phase 0 — Transcript analysis",
      title: "Curriculum extraction before teaching",
      lede:
        "Before we teach, we map the module's goals, lessons, assumptions, and missing foundations so the rest of the learning path stays coherent.",
      summary: [
        { label: "Focus", value: "Syllabus, dependencies, gaps" },
        { label: "Transcript scope", value: "Sections 11-15" },
        { label: "Difficulty", value: "Beginner to early intermediate" },
      ],
      html: phase0Html,
    },
    {
      id: "phase-1",
      navTitle: "Phase 1",
      navHint: "Deep teaching mode",
      eyebrow: "Phase 1 — Expanded teaching",
      title: "Teach the module better than the course",
      lede:
        "These topic modules slow the transcript down, fill the gaps, and explain every important idea from zero to practical use.",
      summary: [
        { label: "Deep dives", value: "10 major topics" },
        { label: "Teaching pattern", value: "Why, how, syntax, examples, debugging" },
        { label: "Goal", value: "Conceptual + practical fluency" },
      ],
      html: phase1Html,
    },
    {
      id: "phase-2",
      navTitle: "Phase 2",
      navHint: "Checks and guided practice",
      eyebrow: "Phase 2 — Interactive learning",
      title: "Turn passive reading into active recall",
      lede:
        "Concept checks, guided exercises, and reflection loops help you prove understanding while the topics are still fresh.",
      summary: [
        { label: "Clusters", value: "4 practice loops" },
        { label: "Style", value: "Quiz + drills + reflection" },
        { label: "Outcome", value: "Immediate comprehension checks" },
      ],
      html: phase2Html,
    },
    {
      id: "phase-3",
      navTitle: "Phase 3",
      navHint: "Fundamentals reinforcement",
      eyebrow: "Phase 3 — Backfill the missing basics",
      title: "Reinforce the unstated foundations",
      lede:
        "Wherever the transcript leaned on prior knowledge, these reinforcements slow down and re-teach the underlying mental models.",
      summary: [
        { label: "Reinforcements", value: "4 missing-foundation modules" },
        { label: "Primary themes", value: "Box model, cascade, assignment, DOM bridge" },
        { label: "Goal", value: "No fragile understanding" },
      ],
      html: phase3Html,
    },
    {
      id: "phase-4",
      navTitle: "Phase 4",
      navHint: "Practical application",
      eyebrow: "Phase 4 — Real-world application",
      title: "See how the concepts behave in real work",
      lede:
        "This phase ties the ideas to professional usage patterns, common bugs, and practical drills that feel like real frontend tasks.",
      summary: [
        { label: "Lens", value: "Professional workflow" },
        { label: "Includes", value: "Drills, bug cases, refactors" },
        { label: "Outcome", value: "Stronger implementation judgment" },
      ],
      html: phase4Html,
    },
    {
      id: "phase-5",
      navTitle: "Phase 5",
      navHint: "Task ladder",
      eyebrow: "Phase 5 — Mastery task system",
      title: "Climb from tiny drills to a full challenge",
      lede:
        "These levels give you a concrete progression from first-principles practice to a full project challenge that combines the entire module.",
      summary: [
        { label: "Levels", value: "9 progression levels" },
        { label: "Includes", value: "Debugging, prediction, teach-back" },
        { label: "Target", value: "Independent problem solving" },
      ],
      html: phase5Html,
    },
    {
      id: "phase-6",
      navTitle: "Phase 6",
      navHint: "Project architecture",
      eyebrow: "Phase 6 — Modern website planning",
      title: "Plan a portfolio-worthy project from the module",
      lede:
        "The selected project uses the module's concepts meaningfully instead of forcing them in. This is the architecture blueprint for the companion build.",
      summary: [
        { label: "Recommended project", value: "Marathon Mastery Site" },
        { label: "Goal", value: "Responsive, polished, concept-rich" },
        { label: "Structure", value: "Hub + companion project" },
      ],
      html: phase6Html,
    },
    {
      id: "phase-7",
      navTitle: "Phase 7",
      navHint: "Build execution",
      eyebrow: "Phase 7 — AI agent build mode",
      title: "Connect the teaching plan to the finished build",
      lede:
        "This walkthrough explains how the actual companion project implements the planned features and which concepts each file demonstrates.",
      summary: [
        { label: "Companion path", value: "./projects/marathon-mastery-site/" },
        { label: "Implementation style", value: "Bootstrap + custom CSS + vanilla JS" },
        { label: "Testing lens", value: "Responsiveness, accessibility, polish" },
      ],
      html: phase7Html,
    },
    {
      id: "phase-8",
      navTitle: "Phase 8",
      navHint: "Cheat sheets",
      eyebrow: "Phase 8 — Ultra recap",
      title: "Compress the module into high-signal reference sheets",
      lede:
        "When you want the fast version, this phase gives you the condensed memory hooks, syntax patterns, and debugging reminders.",
      summary: [
        { label: "Mode", value: "High-density reference" },
        { label: "Best for", value: "Review before practice" },
        { label: "Includes", value: "Syntax + debugging cheat sheets" },
      ],
      html: phase8Html,
    },
    {
      id: "phase-9",
      navTitle: "Phase 9",
      navHint: "Assessment",
      eyebrow: "Phase 9 — Final mastery assessment",
      title: "Stress-test what you actually know",
      lede:
        "Use the question banks and rubric here to see whether you can explain, implement, debug, and design with these concepts independently.",
      summary: [
        { label: "Question groups", value: "8 categories" },
        { label: "Rubric", value: "Beginner → master" },
        { label: "Goal", value: "Honest self-evaluation" },
      ],
      html: phase9Html,
    },
    {
      id: "phase-10",
      navTitle: "Phase 10",
      navHint: "Expert insights",
      eyebrow: "Phase 10 — Professional next steps",
      title: "Finish with professional perspective",
      lede:
        "This phase turns the module outward: performance, accessibility, security, testing, and the next learning steps that naturally follow.",
      summary: [
        { label: "Angle", value: "Professional practice" },
        { label: "Topics", value: "Perf, a11y, security, testing" },
        { label: "Next move", value: "Continue into core JS decision making and DOM work" },
      ],
      html: phase10Html,
    },
  ],
};

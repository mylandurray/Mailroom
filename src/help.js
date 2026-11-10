// The user guide shown on the Help tab. Keep it short and in step with the app; README.md is
// for developers. Use the words on the screen in <em>.
const ISSUES = "https://github.com/mylandurray/Mailroom/issues";

const tip = (html) => `<p class="tip"><strong>Tip:</strong> ${html}</p>`;
const warn = (html) => `<p class="callout">${html}</p>`;

const groups = [
  [
    "Start here",
    [
      [
        "basics",
        "How it works",
        `<ol class="steps">
          <li>Click <em>Choose a spreadsheet</em> at the top (or <em>Load sample addresses</em> to try it out).</li>
          <li>Under <em>Address lines</em>, pick a column for each line. Pick two to join them, e.g. first and last name.</li>
          <li>Choose a <em>Layout Preset</em> above the preview: labels, an envelope, or your own design.</li>
          <li>Click <em>Download PDF</em> and print it.</li>
        </ol>
        ${warn(`<strong>Print at “Actual size” / 100%</strong>, not “Fit to page”, or nothing will line up.`)}
        <p>Everything stays in your browser. Nothing is uploaded.</p>`,
      ],
    ],
  ],
  [
    "How to…",
    [
      [
        "lines",
        "Address lines",
        `<ul>
          <li><em>Spreadsheet preview</em> shows the first rows, so you can see what each column holds.</li>
          <li>The size list beside a line (<em>Auto</em>) makes just that line bigger or smaller.</li>
          <li>Tick <em>↘</em> to print a line on its own in the bottom-right corner, e.g. a size or route code.</li>
          <li><em>Save as preset…</em> remembers your choices. A spreadsheet with the same headings uses it automatically next time.</li>
        </ul>`,
      ],
      [
        "envelopes",
        "Envelopes",
        `<p>Choose C5 or C4 as the <em>Layout Preset</em>. Under <em>Envelope extras</em> you can add a
        ceadúnas (printed top right) and a return address (printed top left). Print one test
        envelope first to check which way they feed.</p>`,
      ],
      [
        "designs",
        "Your own design",
        `<p>Choose <em>Your own design</em>, then upload a PDF or image (a letter, mailer or badge).
        Add text boxes, drag them into place, and pick the columns for each. You get one copy per
        row. Use <em>Save project</em> to reuse the design later.</p>`,
      ],
      [
        "label-sheets",
        "Other label sheets",
        `<p>Choose <em>+ New label preset…</em> at the bottom of the <em>Layout Preset</em> list.
        Pick your sheet from the common list, or enter the sizes from the packet, then save.</p>`,
      ],
    ],
  ],
  [
    "Problems",
    [
      [
        "alignment",
        "The print doesn't line up",
        `<p>Print again at <strong>Actual size / 100%</strong>. If everything is shifted by the same
        amount, adjust the printer's margin or registration settings.</p>
        ${tip(`Test on plain paper held against a label sheet before using real labels.`)}`,
      ],
      [
        "troubleshooting",
        "Common problems",
        `<ul>
          <li><strong>Download is greyed out:</strong> load a spreadsheet and pick at least one column.</li>
          <li><strong>Columns look wrong:</strong> check <em>Worksheet</em> and <em>First row is headings</em>.</li>
          <li><strong>An address is orange:</strong> it's too long. Shorten it or choose a smaller <em>Text size</em>.</li>
          <li><strong>Someone else's settings show up:</strong> click <em>Forget saved settings</em>.</li>
        </ul>
        <p>Still stuck? <a href="${ISSUES}" target="_blank" rel="noopener">Report it on GitHub</a>.</p>`,
      ],
    ],
  ],
];

export const helpTemplate = `
<div class="help">
  <nav class="card help-nav" aria-label="Help topics">
    <h2>Help</h2>
    ${groups
      .map(
        ([group, sections]) =>
          `<h3>${group}</h3><ul>${sections
            .map(([id, title]) => `<li><a href="#help-${id}">${title}</a></li>`)
            .join("")}</ul>`,
      )
      .join("")}
  </nav>
  <div class="help-body">
    ${groups
      .flatMap(([, sections]) => sections)
      .map(
        ([id, title, body]) =>
          `<section class="card" id="help-${id}"><h2>${title}</h2>${body}</section>`,
      )
      .join("")}
  </div>
</div>`;

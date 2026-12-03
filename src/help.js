// The user guide shown on the Help tab. Keep it short and in step with the app; README.md is
// for developers. Use the words on the screen in <em>.
const ISSUES = "https://github.com/mylandurray/Mailroom/issues";

export const helpTemplate = `
<div class="help">
  <section class="card help-start" id="help-basics">
    <h2>How it works</h2>
    <ol class="steps">
      <li>Click <em>Choose a spreadsheet</em> (or <em>Load sample addresses</em> to try it).</li>
      <li>Under <em>Address lines</em>, pick a column per line — pick two to join them (e.g. first and last name).</li>
      <li>Choose a <em>Layout Preset</em> above the preview: labels, an envelope, or your own design.</li>
      <li>Click <em>Download PDF</em> and print it.</li>
    </ol>
    <p class="callout"><strong>Print at “Actual size” / 100%</strong>, not “Fit to page”, or nothing will line up. Everything stays in your browser — nothing is uploaded.</p>
  </section>
  <section class="card" id="help-options">
    <h2>Formats &amp; options</h2>
    <ul>
      <li id="help-lines"><strong>Address lines:</strong> <em>Spreadsheet preview</em> shows sample rows. Use the <em>Auto</em> size list to resize one line, tick <em>↘</em> to place a line in the bottom-right corner, and <em>Save as preset…</em> to auto-apply choices when headings match.</li>
      <li id="help-envelopes"><strong>Envelopes:</strong> Pick C5 or C4, then add a ceadúnas (top right) or return address (top left) under <em>Envelope extras</em>. Test one envelope first to check feed direction.</li>
      <li id="help-label-sheets"><strong>Other label sheets:</strong> Pick <em>+ New label preset…</em> at the bottom of <em>Layout Preset</em> to start from a common sheet or enter packet dimensions.</li>
      <li id="help-designs"><strong>Your own design:</strong> Upload a PDF or image, add and drag text boxes, pick columns for each, and use <em>Save project</em> to reuse it later.</li>
    </ul>
  </section>
  <section class="card" id="help-troubleshooting">
    <h2>Troubleshooting</h2>
    <ul>
      <li id="help-alignment"><strong>Print doesn't line up:</strong> Print at <strong>Actual size / 100%</strong>. If shifted evenly, adjust your printer's margin or registration settings. Test on plain paper held against a label sheet first.</li>
      <li><strong>Download is greyed out:</strong> Load a spreadsheet and pick at least one column.</li>
      <li><strong>Columns look wrong:</strong> Check <em>Worksheet</em> and <em>First row is headings</em>.</li>
      <li><strong>An address is orange:</strong> It's too long — shorten it or pick a smaller <em>Text size</em>.</li>
      <li><strong>Someone else's settings show up:</strong> Click <em>Forget saved settings</em>.</li>
    </ul>
    <p class="help-foot">Still stuck? <a href="${ISSUES}" target="_blank" rel="noopener">Report it on GitHub</a>.</p>
  </section>
</div>`;

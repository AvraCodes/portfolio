/** One real finding, from the page to the report. The markup is from the test shop's sign-up page. */
export function Trail() {
  return (
    <ol className="trail" data-reveal="rows">
      <li>
        <p className="label"><span>01</span>The page</p>
        <div className="trail-art" aria-hidden="true"><i /><i /><p><b>✓</b>Send me product updates</p></div>
        <p>Chromium opens the sign-up page, as a visitor would.</p>
      </li>
      <li>
        <p className="label"><span>02</span>The evidence</p>
        <div className="trail-art"><code>&lt;input type=&quot;checkbox&quot; name=&quot;marketing&quot; <mark>checked</mark>&gt;</code></div>
        <p>The box is ticked before anyone has touched it.</p>
      </li>
      <li>
        <p className="label"><span>03</span>The rule</p>
        <div className="trail-art"><strong>Act<br />s.6(1)</strong></div>
        <p>Consent has to be a clear action by the visitor.</p>
      </li>
      <li>
        <p className="label"><span>04</span>The finding</p>
        <div className="trail-art"><em>−15</em></div>
        <p>Critical. Leave the box empty and let visitors tick it themselves.</p>
      </li>
    </ol>
  );
}

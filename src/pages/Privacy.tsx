/** What the visit counter (Cloudflare Web Analytics) records. Keep it true if the site starts using anything else. */
export function Privacy() {
  return (
    <main className="wrap page">
      <h1>Privacy</h1>
      <p className="privacy-intro">No cookies, no ads and no accounts.</p>
      <div className="privacy">
        <div>
          <h2>What gets counted</h2>
          <p>
            This site uses Cloudflare Web Analytics to count visits and see which pages are popular.
            It records the page you viewed, the site you came from, your country, your browser and
            device type, and how fast the page loaded.
          </p>
        </div>
        <div>
          <h2>What doesn’t</h2>
          <p>It doesn’t use cookies, and it doesn’t follow you to other websites.</p>
        </div>
        <div>
          <h2>Who else is involved</h2>
          <p>
            The site is hosted on Vercel, and its photos load from ImageKit. Like any web service,
            they and Cloudflare see your IP address when your browser loads something from them.
          </p>
        </div>
        <div>
          <h2>Questions</h2>
          <p>
            Email <a href="mailto:d.arj.guy01@gmail.com">d.arj.guy01@gmail.com</a> and I’ll answer.
          </p>
        </div>
      </div>
    </main>
  )
}

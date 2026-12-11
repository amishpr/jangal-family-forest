import { BRAND } from '../brand'
import { Footer, SiteHeader } from './parts'
import { link } from './links'

// The landing page at /about/ (LANDING.md, mockup A with the comparison from mockup C): what Jangal
// is, for search and for anyone who wants to know before they start. Plain HTML, rendered at build
// time like the privacy page. Its screenshots are WebP copies of the light ones in docs/, written to
// public/about/ by `npm run screens -- about`.

type ShotProps = { name: string; alt: string; first?: boolean; phone?: boolean }

/** A screenshot at two sizes: the browser picks the one the screen needs */
function Shot({ name, alt, first, phone }: ShotProps) {
  const [w, h] = phone ? [780, 1280] : [1440, 900]
  const src = (width: number) => link(`about/${name}-${width}.webp`)
  return (
    <figure className={phone ? 'shot phone' : 'shot'}>
      <img
        src={src(w / 2)}
        srcSet={`${src(w / 2)} ${w / 2}w, ${src(w)} ${w}w`}
        sizes={phone ? '300px' : '(max-width: 860px) calc(100vw - 48px), 640px'}
        width={w}
        height={h}
        alt={alt}
        loading={first ? undefined : 'lazy'}
        fetchPriority={first ? 'high' : undefined}
        decoding="async"
      />
    </figure>
  )
}

const TITLES: [string, string][] = [
  ['Kaka', "father's younger brother"],
  ['Foi', "father's sister"],
  ['Mama', "mother's brother"],
  ['Masi', "mother's sister"],
  ['Chacha', "father's younger brother, in Hindi"],
  ['Bua', "father's sister, in Hindi"],
]

// Checked on each company's own help pages (LANDING.md). Check again before changing the date.
const CHECKED = 'November 2026'
const COMPARE: [string, string, string, string, string][] = [
  ['Building a tree', 'Free, with no set limit', 'Free with an account', 'Free up to 250 people', 'Free'],
  ['Account', 'Not needed', 'Needed', 'Needed', 'Needed'],
  ['Where your tree is kept', 'In your browser, on your device', "On Ancestry's servers", "On MyHeritage's servers", 'In one shared tree for everyone'],
  ['Who can change it', 'Only you. Relatives send answers you review.', 'You, and people you invite', 'You, and people you invite', 'Anyone with an account, for people who have died'],
  ['Historical records and hints', 'Not included', 'Yes, mostly with a subscription', 'Yes, mostly with a subscription', 'Yes, free'],
  ['DNA tests', 'Not included', 'Yes, a paid kit', 'Yes, a paid kit', 'No'],
]

const FAQ: [string, string][] = [
  ['Is Jangal free?', "Yes. There's no paid plan, no subscription and no ads."],
  ['Do I need an account?', 'No. Open the site and start building. Your tree is saved in this browser.'],
  [
    'Where is my family tree saved?',
    "In your browser's own storage, on this device. Nothing is sent to a server. Download a backup from Share now and then, and keep it somewhere safe.",
  ],
  ['Does it work on my phone?', 'Yes, in any modern browser. You can add it to your home screen like an app, and it keeps working offline.'],
  [
    'Can I import my tree from Ancestry, FamilySearch or MyHeritage?',
    "Yes. Download a GEDCOM file there and import it here. Spreadsheets work too, and there's a template to fill in.",
  ],
  ['How do my relatives see the tree?', 'Share a family page: one file that opens on any phone or computer, even offline. Or print a poster.'],
  [
    'Can I use my own language for family titles?',
    'Yes. Gujarati and Hindi are built in, and you can add any language: build it step by step, or fill in a spreadsheet template. Every word can be changed, and anyone can have a title of their own.',
  ],
  [
    'Does Jangal search historical records or DNA?',
    'No. Jangal is for building and sharing the tree you know. FamilySearch and Ancestry are built for records research, and Jangal imports what you find there.',
  ],
]

export function About() {
  const start = link()
  const sample = link('?sample')
  return (
    <>
      <SiteHeader current="about" />
      <main id="main" className="about">
        <section className="hero">
          <div>
            <p className="eyebrow">Free · Private · Made for big families</p>
            <h1>A free family tree maker that stays on your device</h1>
            <p className="lede">
              {BRAND.word} builds your family tree right in your browser. Add parents, partners, children and siblings, see how
              anyone is related in plain words, and share a page or a poster with the family. There's no account, no
              subscription, and nothing is uploaded.
            </p>
            <p className="ctas">
              <a className="chunky go big" href={start}>
                Start your tree
              </a>
              <a className="chunky big" href={sample}>
                Explore a sample family
              </a>
            </p>
            <ul className="trust" aria-label="In short">
              <li>Free</li>
              <li>No account</li>
              <li>Nothing uploaded</li>
              <li>Works offline</li>
              <li>Family titles in any language</li>
            </ul>
          </div>
          <Shot
            name="relate"
            first
            alt="Jangal showing the Kapoor family tree. The path from Ranbir to his cousin Kareena is lit, and a panel says Kareena is his first cousin, through his father Rishi and his uncle Randhir."
          />
        </section>

        <section className="band" aria-labelledby="tour-h">
          <h2 id="tour-h">Everything you need to map your family</h2>
          <p className="sec-lede">
            {BRAND.word} is made for the family you already know: the cousins, the in-laws, the second marriages and the
            grandmother everyone calls Ba.
          </p>

          <div className="feature">
            <div>
              <h3>Build it where you look</h3>
              <p>
                Every person on the tree has buttons to add a parent, partner, child or sibling. A small card asks for a name, and
                the new person appears in place, already labeled with how they're related to you.
              </p>
              <ul>
                <li>Adoption, step and foster children, divorce and remarriage</li>
                <li>Dates as exact or as rough as you know them, like "1946"</li>
                <li>Undo for every change, 200 steps back</li>
              </ul>
            </div>
            <Shot
              name="build"
              alt="Hovering over Rishi Kapoor lights up his parents, his wife Neetu and his children, with buttons around his tile to add a parent, partner, child or sibling."
            />
          </div>

          <div className="feature flip">
            <div>
              <h3>See how anyone is related</h3>
              <p>
                Is she your cousin, your second cousin, or your cousin once removed? Pick any two people and {BRAND.word} answers in
                plain words, like "first cousin once removed" or "uncle by marriage", with every step in between lit up on the tree.
              </p>
            </div>
            <div className="relate">
              <ol className="chain" aria-label="How Ranbir is related to Kareena">
                <li>Ranbir</li>
                <li>his father Rishi</li>
                <li>Rishi's brother Randhir</li>
                <li>Randhir's daughter Kareena</li>
              </ol>
              <p className="answer">
                Kareena is Ranbir's <b>first cousin</b>
              </p>
            </div>
          </div>

          <div className="feature">
            <div>
              <h3>Your family's own words, in any language</h3>
              <p>
                Nobody in your family says "paternal aunt". They say Foi, or Bua, or Tía. Switch the tree to your family's words,
                and every tile and card uses them, down to which grandmother is Ba and which is Nani.
              </p>
              <ul>
                <li>Gujarati and Hindi come built in, with the usual choices for each relationship</li>
                <li>Add any other language: build it step by step, or fill in a spreadsheet template</li>
                <li>62 relationships to name, from father to your husband's younger brother's wife</li>
                <li>Change, add or reorder any word, or give one person a title of their own, like Moti Ba</li>
                <li>Your words travel with every backup and family page</li>
              </ul>
              <ul className="words" aria-label="Some of the family titles">
                {TITLES.map(([word, who]) => (
                  <li key={word}>
                    <b>{word}</b>
                    <span>{who}</span>
                  </li>
                ))}
                <li className="yours">
                  <b>+ Your language</b>
                  <span>any words you like</span>
                </li>
              </ul>
            </div>
            <Shot name="titles" alt="The Family titles sheet set to Gujarati, with a word for each relationship: Pappa, Ba, Bhai, Ben, Bhabhi, Jijaji and more." />
          </div>

          <div className="feature flip">
            <div>
              <h3>Three ways to see it</h3>
              <p>
                The tree, a timeline of lifespans by generation with "Watch the family grow", and a fan chart of anyone's ancestors.
                The timeline and the fan chart print on clean pages, or save as a PDF.
              </p>
            </div>
            <Shot name="timeline" alt="The timeline: a bar for each person's lifespan, grouped by generation, with a marker at today." />
          </div>

          <div className="feature">
            <div>
              <h3>Ask the family to fill in their part</h3>
              <p>
                Send a cousin a link from their card. They check their details, add photos and add their own children on their
                phone, then send back a small file. You see every change before it joins the tree.
              </p>
            </div>
            <Shot name="fill-in" phone alt="The fill-in page on a phone, greeting Kareena, with her photo and her name already filled in." />
          </div>

          <div className="feature flip">
            <div>
              <h3>Share it, print it, keep it</h3>
              <p>
                Make a family page that opens on any phone, even offline, and can hide the details of people who are living. Print a
                poster up to 24 by 36 inches, save a picture, or keep a backup and a spreadsheet.
              </p>
            </div>
            <Shot name="share" alt="The Share sheet, offering a page for family, a poster PDF, a backup file and a spreadsheet." />
          </div>
        </section>

        <section className="band" aria-labelledby="compare-h">
          <h2 id="compare-h">How {BRAND.word} compares</h2>
          <p className="sec-lede">
            The big family history sites are built for research: records, hints and DNA. {BRAND.word} is built for the family
            you already know.
          </p>
          {/* On a phone the table scrolls sideways in its box, so the box takes keyboard focus */}
          <div className="cmp-wrap" role="region" aria-labelledby="compare-h" tabIndex={0}>
            <table className="cmp">
              <caption>Checked {CHECKED} on each site's own help pages. Plans change, so check before you choose.</caption>
              <thead>
                <tr>
                  <td />
                  <th scope="col" className="us">
                    {BRAND.word}
                  </th>
                  <th scope="col">Ancestry</th>
                  <th scope="col">MyHeritage</th>
                  <th scope="col">FamilySearch</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE.map(([what, us, ...them]) => (
                  <tr key={what}>
                    <th scope="row">{what}</th>
                    <td className="us">{us}</td>
                    {them.map((t, i) => (
                      <td key={i}>{t}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="fair">
            <div>
              <h3>When the others are the better choice</h3>
              <p>
                If you're looking for census records, immigration papers or DNA matches, use Ancestry, MyHeritage or
                FamilySearch. They're built for that research, and {BRAND.word} isn't.
              </p>
            </div>
            <div>
              <h3>Use them together</h3>
              <ul>
                <li>Download a GEDCOM file from any of them, and import it into {BRAND.word}.</li>
                <li>Keep a private copy here, with your family's own words for each relative.</li>
                <li>Share it as a page or a poster, without anyone making an account.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="band" aria-labelledby="private-h">
          <h2 id="private-h">Private by design</h2>
          <p className="sec-lede">Your family's names, birthdays and photos aren't anyone else's business. {BRAND.word} never sees them.</p>
          <div className="cards3">
            <div className="card">
              <h3>No account</h3>
              <p>Open the site and start. No email, no password, no sign-in.</p>
            </div>
            <div className="card">
              <h3>Saved in your browser</h3>
              <p>Your tree is kept on this device, and a backup file is one click away.</p>
            </div>
            <div className="card">
              <h3>Nothing uploaded</h3>
              <p>
                No servers hold your tree, and there's no tracking. <a href={link('privacy/')}>Read the privacy page</a>.
              </p>
            </div>
          </div>
        </section>

        <section className="band" aria-labelledby="import-h">
          <h2 id="import-h">Bring the tree you already have</h2>
          <p className="sec-lede">
            Import a GEDCOM file from Ancestry, FamilySearch or MyHeritage, a spreadsheet, or a family page someone sent you. You
            see what's in it before anything changes, and you can combine two trees into one.
          </p>
        </section>

        <section className="band" aria-labelledby="faq-h">
          <h2 id="faq-h">Questions</h2>
          <div className="faq">
            {FAQ.map(([q, a], i) => (
              <details key={q} open={i === 0}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
            <details>
              <summary>What does {BRAND.word} mean?</summary>
              <p>
                {BRAND.word} (<span lang="gu">{BRAND.script}</span>) is Gujarati and Hindi for forest. It's the old joke about Indian
                families: we don't have a family tree, we have a family forest.
              </p>
            </details>
          </div>
        </section>

        <section className="final" aria-labelledby="final-h">
          <h2 id="final-h">Start your family forest</h2>
          <p>It takes a minute to add yourself and your parents. Everything stays on your device.</p>
          <p className="ctas">
            <a className="chunky big" href={start}>
              Start your tree
            </a>
            <a className="chunky big ghost" href={sample}>
              Explore a sample family
            </a>
          </p>
        </section>
      </main>
      <Footer />
    </>
  )
}

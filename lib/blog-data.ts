export type BlogCategory = "Guide" | "Explainer" | "Data";

export interface BlogPost {
  slug: string;
  // "fr" for a guide written natively in Québec French; it marks the post's structured data inLanguage
  // fr-CA. Omit for English posts.
  lang?: "en" | "fr";
  title: string;
  metaDescription: string;
  publishedAt: string; // YYYY-MM-DD
  // Set when a post is refreshed (new data, new prices). Feeds dateModified in the post's JSON-LD and
  // the sitemap's lastModified, so search and AI crawlers see the post as current. Omit on a new post.
  updatedAt?: string; // YYYY-MM-DD
  excerpt: string;
  contentHtml: string;
  category: BlogCategory;
  // Set true for a paid venue-spotlight post. Renders a visible "Sponsored" label --
  // this is close to a legal disclosure requirement once one of these is actually
  // sold, not just a style choice, so it's on by default rather than opt-in.
  sponsored?: boolean;
  // Region slug(s) this post is actually about, e.g. ["kelowna"]. Omit entirely only
  // for a genuinely region-agnostic post (how this site's verification works, etc).
  // Until 2026-10-02 every post rendered under every region's /[region]/blog/[slug]
  // -- a Kelowna-specific post with real Kelowna venue names was reachable (and
  // sitemap-submitted, and declared canonical) at 97 different region URLs
  // simultaneously, a duplicate-content problem that let Google pick an arbitrary
  // non-Kelowna URL as the "winning" copy instead of the real one, and almost
  // certainly suppressed all 97 copies' ranking relative to a single canonical page.
  regions?: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-we-verify-every-special",
    category: "Explainer",
    title: "How We Actually Verify Every Special on This Site",
    metaDescription:
      "Most Kelowna deals sites are copy-pasted lists nobody's checked in years. Here's exactly how we confirm a special is real before it goes live.",
    publishedAt: "2026-06-12",
    updatedAt: "2026-10-31",
    excerpt:
      "Every special on this site has to survive one rule: if we can't point to where it came from, it doesn't get published. Here's how that actually works.",
    contentHtml: `
<p>There are a handful of local food-deals sites out there, and most of them share the same problem: someone built a list once, maybe two years ago, and nobody's touched it since. Restaurants close, happy hours get cancelled, prices go up -- the list doesn't know. You show up for $5 wings and pay $9.</p>
<p>We built this site around one non-negotiable rule: <strong>a special only gets published if we can point to the exact place it came from.</strong> Not "we're pretty sure," not "it was probably still running." An actual source.</p>
<h2>Where the data comes from</h2>
<p>Every listing on this site traces back to one of three sources:</p>
<ul>
<li><strong>The venue's own website</strong>, scraped daily and re-checked against what was there the day before. If nothing changed, we don't touch the listing. If something did, we re-extract it.</li>
<li><strong>A visitor submission</strong> -- a photo of a chalkboard, a menu, a sign -- that a person actually took at the venue.</li>
<li><strong>Public event listings</strong> for things like live music and trivia nights, cross-checked against the venue itself where possible.</li>
</ul>
<h2>The rule that stops us from making things up</h2>
<p>Whatever the source, the system extracting the special has to quote the exact words that prove it -- a real price, a real discount, a real day. If it can't find that verbatim text, the item gets dropped. Not published with a caveat. Dropped entirely.</p>
<p>That sounds strict, and it is. It means this site will always have gaps -- venues we know run specials but haven't been able to confirm the exact terms of. We'd rather show you fewer things and have them be right than show you everything and have half of it be wrong.</p>
<h2>What happens when something changes</h2>
<p>When a venue updates or drops a special, the old one doesn't just vanish -- it moves to that venue's "Previously Featured" list, so you can see what used to run there. Every listing also shows when it was last checked, right on the card. If it says "stale," that's the site telling you on itself: this hasn't been re-confirmed recently, treat it with a grain of salt.</p>
<h2>You can help keep it honest</h2>
<p>If you spot something wrong -- a special that's ended, a price that's changed -- there's a "Report incorrect" link on every single card. If you spot something we're <em>missing</em>, you can <a href="/submit">submit it</a> with a photo, and it goes through the same verification process before it goes live.</p>
<p>That's the whole system. No magic, no guessing -- just a hard rule about evidence, applied consistently, every single day.</p>
`,
  },
  {
    slug: "real-kelowna-happy-hour-guide",
    category: "Guide",
    regions: ["kelowna"],
    title: "The Real Kelowna Happy Hour Guide",
    metaDescription:
      "A happy hour guide for Kelowna built from specials we've actually confirmed are still running -- not a list from 2022.",
    publishedAt: "2026-06-20",
    updatedAt: "2026-10-31",
    excerpt:
      "Forget the lists that haven't been updated since before the pandemic. Here's what's actually on right now, verified against each venue directly.",
    contentHtml: `
<p>Search "Kelowna happy hour" and you'll find the same three articles everyone else finds -- dated, vague, and missing half the venues that actually run one. Here's what we've confirmed is real, verified against each venue's own current pricing.</p>
<h2>Creekside Pub &amp; Grill (Lakeshore Road)</h2>
<p>Creekside runs the most consistent happy hour rotation we've tracked in Kelowna -- a different special most days of the week, from $5 domestic bottles and $5.50 craft sleeves to discounted wings, fish and chips and burgers, plus a Sunday appy menu. If you only bookmark one happy hour page this year, make it theirs; it changes often enough that checking day-of actually matters.</p>
<h2>BNA Brewing Co. &amp; Eatery (Ellis St)</h2>
<p>BNA's "Super Save Hour" runs $5 beers and $10 small plates, and the daily happy hour menu adds $9.99 cocktails and $6.99 wine -- a genuinely full happy hour menu, not just a beer discount. They also run a Friday "Late Nite Power Hour" with $4.99 highballs.</p>
<h2>Kelly O'Bryan's &amp; Carlos O'Bryan's (Bernard Ave)</h2>
<p>Their "Power Hour" gets you single highballs and shots for $3.50 and domestic draft sleeves for $4 -- among the lowest confirmed prices on this list -- on top of a rotating weekly food-and-drink lineup. Check their venue page for the day and time.</p>
<h2>Gulfstream (Airport Way)</h2>
<p>Run by the Four Points by Sheraton, Gulfstream's happy hour includes $5 house-liquor highballs, $13 chili chicken, and $15 margherita pizza -- solid food options if you actually want to eat, not just drink.</p>
<h2>Earls, Moxies, JOEY, Cactus Club</h2>
<p>Yes, the chains run happy hour too -- most following the familiar cheap-drinks, discounted-apps formula in the mid-afternoon or early evening, and often again late at night. Hours differ by chain and location (Earls, for example, runs 3-6pm), so check the individual venue pages for exact times and items, since chain menus rotate seasonally.</p>
<h2>The honest caveat</h2>
<p>Happy hour timing is the single most common thing venues change without warning. Every card on this site shows when it was last verified -- if a listing says "checked today," trust it; if it's been a couple weeks, it's still probably right, but we'd rather you know than assume.</p>
<p>See the <a href="/">full, current list</a> filtered by day and category -- this post is a snapshot, the site itself is always current.</p>
`,
  },
  {
    slug: "best-wing-nights-kelowna",
    category: "Guide",
    regions: ["kelowna"],
    title: "Kelowna Wing Nights 2026: Prices by Day",
    metaDescription:
      "21 Kelowna area wing nights by day, checked December 2026: 75 cent wings on Wednesday, $10 a pound on Tuesday, plus half price deals and terms.",
    publishedAt: "2026-07-03",
    updatedAt: "2026-12-14",
    excerpt:
      "21 Kelowna area wing nights sorted by day, each with its price and conditions.",
    contentHtml: `
<p>Quick answer: Wednesday is Kelowna's biggest wing night, with 11 of the 21 venues on this list running a deal. The Canadian Brewhouse chain lists 69 cent wings that day, and Whiski-Jack's Pub has 75 cent wings after 4 PM. Tuesday and Monday have half price options, and Thursday has $10 to $12 deals and half price wings at Bar One.</p>
<p>Last verified December 14, 2026, against venue and chain websites. Chain offers can differ by location, so confirm before you go.</p>
<h2>Wing nights at a glance</h2>
<table><thead><tr><th>Day</th><th>Venue</th><th>Deal</th><th>Terms</th></tr></thead><tbody>
<tr><td>Monday</td><td><a href="/kelowna/venues/131">Montana's BBQ &amp; Bar</a></td><td>Half price</td><td>Dine-in, 8-piece orders, drink purchase required</td></tr>
<tr><td>Monday</td><td><a href="/kelowna/venues/39">Turtle Jack's</a></td><td>1 lb for $13.99</td><td>18 oz Canadian or Coors Light $6, participating locations</td></tr>
<tr><td>Tuesday</td><td><a href="/kelowna/venues/338">Kelowna Beer Institute</a></td><td>$10 a pound</td><td></td></tr>
<tr><td>Tuesday</td><td><a href="/kelowna/venues/132">Original Joe's Pandosy</a></td><td>Half price</td><td>After 2 PM</td></tr>
<tr><td>Tuesday</td><td><a href="/kelowna/venues/8985">Original Joe's West Kelowna</a></td><td>Half price</td><td>After 2 PM</td></tr>
<tr><td>Wednesday</td><td><a href="/kelowna/venues/135">The Canadian Brewhouse</a></td><td>69 cents a wing</td><td>Chain-wide offer: all day, dine-in, drink purchase required</td></tr>
<tr><td>Wednesday</td><td><a href="/kelowna/venues/38">Whiski-Jack's Pub</a></td><td>75 cents a wing</td><td>After 4 PM, dine-in</td></tr>
<tr><td>Wednesday</td><td><a href="/kelowna/venues/1501">Kettle Valley Public</a></td><td>$15 wings</td><td></td></tr>
<tr><td>Wednesday</td><td><a href="/kelowna/venues/35">Leopold's Tavern</a></td><td>Half price</td><td>2 PM to close, dine-in, drink required, one order per person</td></tr>
<tr><td>Wednesday</td><td><a href="/kelowna/venues/2">O'Flannigan's</a></td><td>89 cents a wing</td><td>From 4 PM, ten per order</td></tr>
<tr><td>Wednesday</td><td><a href="/kelowna/venues/1033">DICE Kitchen + Bar</a></td><td>$10.95</td><td>After 3 PM</td></tr>
<tr><td>Wednesday</td><td><a href="/kelowna/venues/36">Creekside Pub &amp; Grill</a></td><td>$5 off a pound</td><td>Dine-in, drink purchase required</td></tr>
<tr><td>Wednesday</td><td><a href="/kelowna/venues/9129">Curious Cafe</a></td><td>$15 wings</td><td>$4 off on Wednesdays</td></tr>
<tr><td>Wednesday</td><td><a href="/kelowna/venues/9130">DunnEnzies Mission</a></td><td>Half price</td><td></td></tr>
<tr><td>Wednesday</td><td><a href="/kelowna/venues/5">WINGS Rutland</a></td><td>$12 wing special</td><td>One flavour, drink purchase required</td></tr>
<tr><td>Wednesday</td><td><a href="/kelowna/venues/45">Turtle Bay Pub</a></td><td>$12 an order</td><td>After 4 PM, dine-in, drink required</td></tr>
<tr><td>Thursday</td><td><a href="/kelowna/venues/9081">Bar One</a></td><td>50% off</td><td>Dine-in, 4 PM to close, $6 house draft</td></tr>
<tr><td>Thursday</td><td><a href="/kelowna/venues/9087">Neighbour's Pub</a></td><td>$10 wings</td><td></td></tr>
<tr><td>Thursday</td><td><a href="/kelowna/venues/9135">Table Nineteen</a></td><td>1 lb for $12</td><td>Dine-in</td></tr>
<tr><td>Thursday</td><td><a href="/kelowna/venues/17">Freddy's Brewpub</a></td><td>$10 wings</td><td>After 3 PM</td></tr>
<tr><td>Saturday</td><td><a href="/kelowna/venues/9081">Bar One</a></td><td>50% off</td><td>Dine-in, 4 PM to close, $6 house draft</td></tr>
<tr><td>Sunday</td><td><a href="/kelowna/venues/1501">Kettle Valley Public</a></td><td>$15 wings</td><td></td></tr>
<tr><td>Sunday</td><td><a href="/kelowna/venues/9068">Copper Brewing Co.</a></td><td>$10 wings</td><td>From 3 PM</td></tr>
<tr><td>Sunday</td><td><a href="/kelowna/venues/17">Freddy's Brewpub</a></td><td>$10 wings</td><td>After 3 PM</td></tr>
<tr><td>Sunday</td><td><a href="/kelowna/venues/5">WINGS Rutland</a></td><td>$12 wing special</td><td>One flavour, drink purchase required</td></tr>
</tbody></table>
<h2>Monday wing deals</h2>
<p>See everything on <a href="/kelowna/monday">Monday in Kelowna</a>.</p>
<ul>
<li><strong><a href="/kelowna/venues/131">Montana's BBQ &amp; Bar (1500 Banks Rd)</a></strong>: Half price. Dine-in, 8-piece orders, drink purchase required.</li>
<li><strong><a href="/kelowna/venues/39">Turtle Jack's (2569 Dobbin Rd, West Kelowna)</a></strong>: 1 lb for $13.99. 18 oz Canadian or Coors Light $6, participating locations.</li>
</ul>
<h2>Tuesday wing deals</h2>
<p>See everything on <a href="/kelowna/tuesday">Tuesday in Kelowna</a>.</p>
<ul>
<li><strong><a href="/kelowna/venues/338">Kelowna Beer Institute (1346 Water St)</a></strong>: $10 a pound.</li>
<li><strong><a href="/kelowna/venues/132">Original Joe's Pandosy (2728 Pandosy St)</a></strong>: Half price. After 2 PM.</li>
<li><strong><a href="/kelowna/venues/8985">Original Joe's West Kelowna (3000 Louie Dr)</a></strong>: Half price. After 2 PM.</li>
</ul>
<h2>Wednesday wing deals</h2>
<p>See everything on <a href="/kelowna/wednesday">Wednesday in Kelowna</a>.</p>
<ul>
<li><strong><a href="/kelowna/venues/135">The Canadian Brewhouse (3030 Pandosy St)</a></strong>: 69 cents a wing. Chain-wide offer: all day, dine-in, drink purchase required.</li>
<li><strong><a href="/kelowna/venues/38">Whiski-Jack's Pub (2442 Drought Rd, West Kelowna)</a></strong>: 75 cents a wing. After 4 PM, dine-in.</li>
<li><strong><a href="/kelowna/venues/1501">Kettle Valley Public (5305 Main St)</a></strong>: $15 wings.</li>
<li><strong><a href="/kelowna/venues/35">Leopold's Tavern (279 Bernard Ave)</a></strong>: Half price. 2 PM to close, dine-in, drink required, one order per person.</li>
<li><strong><a href="/kelowna/venues/2">O'Flannigan's (319 Queensway)</a></strong>: 89 cents a wing. From 4 PM, ten per order.</li>
<li><strong><a href="/kelowna/venues/1033">DICE Kitchen + Bar (1585 Springfield Rd)</a></strong>: $10.95. After 3 PM.</li>
<li><strong><a href="/kelowna/venues/36">Creekside Pub &amp; Grill (3929 Lakeshore Rd)</a></strong>: $5 off a pound. Dine-in, drink purchase required.</li>
<li><strong><a href="/kelowna/venues/9129">Curious Cafe (1423 Ellis St)</a></strong>: $15 wings. $4 off on Wednesdays.</li>
<li><strong><a href="/kelowna/venues/9130">DunnEnzies Mission (4638 Lakeshore Rd)</a></strong>: Half price.</li>
<li><strong><a href="/kelowna/venues/5">WINGS Rutland (590 Hwy 33 W)</a></strong>: $12 wing special. One flavour, drink purchase required.</li>
<li><strong><a href="/kelowna/venues/45">Turtle Bay Pub (2850 Woodsdale Rd, Lake Country)</a></strong>: $12 an order. After 4 PM, dine-in, drink required.</li>
</ul>
<h2>Thursday wing deals</h2>
<p>See everything on <a href="/kelowna/thursday">Thursday in Kelowna</a>.</p>
<ul>
<li><strong><a href="/kelowna/venues/9081">Bar One (2130 Harvey Ave)</a></strong>: 50% off. Dine-in, 4 PM to close, $6 house draft.</li>
<li><strong><a href="/kelowna/venues/9087">Neighbour's Pub (3099 Shannon Lake Rd, West Kelowna)</a></strong>: $10 wings.</li>
<li><strong><a href="/kelowna/venues/9135">Table Nineteen (3200 Via Centrale)</a></strong>: 1 lb for $12. Dine-in.</li>
<li><strong><a href="/kelowna/venues/17">Freddy's Brewpub (948 McCurdy Rd)</a></strong>: $10 wings. After 3 PM.</li>
</ul>
<h2>Saturday wing deals</h2>
<p>See everything on <a href="/kelowna/saturday">Saturday in Kelowna</a>.</p>
<ul>
<li><strong><a href="/kelowna/venues/9081">Bar One (2130 Harvey Ave)</a></strong>: 50% off. Dine-in, 4 PM to close, $6 house draft.</li>
</ul>
<h2>Sunday wing deals</h2>
<p>See everything on <a href="/kelowna/sunday">Sunday in Kelowna</a>.</p>
<ul>
<li><strong><a href="/kelowna/venues/1501">Kettle Valley Public (5305 Main St)</a></strong>: $15 wings.</li>
<li><strong><a href="/kelowna/venues/9068">Copper Brewing Co. (1851 Kirschner Rd)</a></strong>: $10 wings. From 3 PM.</li>
<li><strong><a href="/kelowna/venues/17">Freddy's Brewpub (948 McCurdy Rd)</a></strong>: $10 wings. After 3 PM.</li>
<li><strong><a href="/kelowna/venues/5">WINGS Rutland (590 Hwy 33 W)</a></strong>: $12 wing special. One flavour, drink purchase required.</li>
</ul>
<h2>What's not on this list</h2>
<p>We could not confirm a current wing deal on the venue's own site for Cutwater Brewing, The Modest Butcher, Room 272, Smitty's West Kelowna, Whiski-Jack's Pins &amp; Pints, Tonics Pub, McCulloch Station Pub or Packing House Pub. Some may still run one. Sammy J's lists $14 wings during its daily happy hour, 3-6 PM and 9 PM to close, dine-in. We found no confirmed Friday wing night.</p>
<h2>Questions people ask</h2>
<h3>What night is wing night in Kelowna?</h3>
<p>Wednesday has the most choice: 11 venues on this list run a wing deal that day, including Whiski-Jack's Pub, O'Flannigan's and Creekside Pub.</p>
<h3>Where are the cheapest wings in Kelowna?</h3>
<p>The lowest per-wing price we found is 69 cents on Wednesdays, listed by The Canadian Brewhouse chain for dine-in, with a drink purchase. Confirm with the 3030 Pandosy Street location. Whiski-Jack's Pub in West Kelowna posts 75 cent wings on Wednesdays after 4 PM.</p>
<h3>Where is wing night on Tuesday?</h3>
<p>Kelowna Beer Institute on Water Street sells a pound for $10, and both Original Joe's locations listed here run half price wings after 2 PM.</p>
<h3>Is there a wing night on Thursday?</h3>
<p>Yes. Bar One has half price wings from 4 PM, Table Nineteen sells a pound for $12, and Neighbour's Pub and Freddy's Brewpub list $10 wings.</p>
<h3>How do I know these deals are current?</h3>
<p>We checked venue and chain websites on December 14, 2026. A venue page can lag behind the menu, so call if it matters.</p>
<p>Today's deals are on the <a href="/kelowna">Kelowna page</a>. Know one we missed? <a href="/kelowna/submit">Send it in</a>.</p>
`,
  },
  {
    slug: "cheap-eats-kelowna-under-10",
    category: "Guide",
    regions: ["kelowna"],
    title: "Cheap Eats in Kelowna: Where $10 Still Buys You Something Real",
    metaDescription:
      "Confirmed Kelowna food and drink specials under $10 -- real prices from real venues, not a generic 'budget dining' listicle.",
    publishedAt: "2026-07-18",
    updatedAt: "2026-10-31",
    excerpt:
      "We filtered every verified special on this site down to $10 or less. Here's what held up and what's actually worth the trip.",
    contentHtml: `
<p>"Budget dining guide" posts are usually just restaurant names with no prices attached, because nobody actually checked. We did the opposite: we filtered our full database down to specials confirmed at $10 or under, and kept only the ones we can point to a real source for.</p>
<h2>Under $5</h2>
<p><strong>Whiski-Jack's Pub</strong> (West Kelowna) -- 75 cent wings, Wednesdays.<br>
<strong>Erica Jane</strong> -- $2 oysters, Thursdays, alongside sociable plates and rotating live music.<br>
<strong>Kelly O'Bryan's</strong> -- $3.50 Power Hour singles and shots.<br>
<strong>The Canadian Brewhouse</strong> (Pandosy St) -- $3.99 birria, beef or chicken tacos.<br>
<strong>Friends Pub</strong> (West Kelowna) -- $4.25 pilsner.</p>
<h2>$5-$10</h2>
<p>This is where most of Kelowna's happy hour drink specials cluster: $5 house highballs at Gulfstream; $5 Longboard lager or Sunset Soda at Cactus Club (both locations); $5 beers during BNA Brewing's Super Save Hour; $5 domestic bottles at Creekside across multiple weekday specials; $4.99 highballs at BNA's Friday late-night hour; and $4.99 bar drinks at Montana's on Monday.</p>
<p>On the food side: Boomers' $5/lb wings, Leopold's Tavern's $5 late-night menu, and Montana's Tuesday $5 tacos (with a beverage purchase) all confirmed under the $10 line.</p>
<h2>What this list doesn't include</h2>
<p>Notably absent: anything we found mentioned online but couldn't confirm against a real source. Several venues are reported by patrons to run drink or food specials in this price range, but we couldn't verify the exact number, so they're not on this list. Whiski-Jack's also runs $5 drink specials and Friends Pub has $10 wings, if you'd like to look beyond the under-$5 list. If you've got a photo of a board we're missing, <a href="/submit">send it our way</a> and we'll add it properly.</p>
<p>This snapshot will age -- that's the nature of a list like this. The <a href="/">live site</a> re-checks these daily.</p>
`,
  },
  {
    slug: "kelowna-west-kelowna-peachland-deals",
    category: "Data",
    regions: ["kelowna"],
    title: "Kelowna vs. West Kelowna vs. Peachland: Verified Deals",
    metaDescription:
      "An honest look at food and drink special coverage across Kelowna, West Kelowna, Peachland, and Lake Country -- including where the gaps still are.",
    publishedAt: "2026-08-02",
    updatedAt: "2026-10-31",
    excerpt:
      "We track specials across four Okanagan communities, but the coverage isn't even yet -- and pretending otherwise would go against the whole point of this site.",
    contentHtml: `
<p>Most local guides act like a region is one uniform blob. It isn't, and pretending otherwise defeats the purpose of a site built around accuracy. So here's an honest breakdown of where our coverage actually stands across the four communities we track.</p>
<h2>Kelowna proper: the deep end</h2>
<p>The bulk of what's on this site -- dozens of venues and well over a hundred verified specials -- is in Kelowna itself, concentrated around Bernard Avenue, Harvey Avenue, and the downtown waterfront strip on Water Street. If you're looking for the widest selection on a given night, this is where it is, simply because it's where the density of pubs and restaurants is highest.</p>
<h2>West Kelowna: thinner, but real</h2>
<p>We track venues like Turtle Jack's, Sammy J's, Friends Pub, and 19 Okanagan Grill + Bar out here, but confirmed specials are sparser than across the bridge -- partly because fewer of these venues publish specials on their own websites in a way we can verify, and partly because we simply haven't gotten as many visitor submissions from this side yet.</p>
<h2>Peachland: mostly untapped</h2>
<p>Peachland has real venues on our books -- Jac's On The Beach, Edgewater Inn, Gasthaus on the Lake -- but verified special data here is thin. Gasthaus on the Lake is the one place here where we can point to a solid set of confirmed specials right now.</p>
<h2>Lake Country / Winfield: the frontier</h2>
<p>The smallest slice of what we track. Turtle Bay Pub and Woody's Pub are on the list, but we don't have confirmed specials for either one yet.</p>
<h2>Why the gap exists, and how it closes</h2>
<p>It's not that West Kelowna, Peachland, and Lake Country run fewer deals -- it's that we haven't verified as many yet. Independent venues outside Kelowna's downtown core are less likely to list specials on a website we can scrape automatically, which means the fastest way to close this gap is exactly the kind of thing this site was built for: someone who's actually there sending in a photo of the board.</p>
<p>If you're in West Kelowna, Peachland, or Lake Country and you know a spot with a standing deal that isn't on here yet, <a href="/submit">tell us</a> -- that's genuinely the fastest way this list gets more even.</p>
`,
  },
  {
    slug: "trivia-karaoke-nights-kelowna",
    category: "Guide",
    regions: ["kelowna"],
    title: "Trivia and Karaoke Nights in Kelowna: What's Actually Running",
    metaDescription:
      "Every trivia and karaoke night we've confirmed in Kelowna, sorted by day of the week -- pulled straight from our verified events database.",
    publishedAt: "2026-10-01",
    updatedAt: "2026-10-31",
    excerpt:
      "Wednesday is the trivia night, Tuesday the karaoke night. Here's every trivia and karaoke night we've confirmed in Kelowna, sorted by day.",
    contentHtml: `
<p>Searching "trivia night Kelowna" or "karaoke Kelowna" mostly turns up venue-discovery pages that don't tell you which night anything actually runs. We pulled every trivia and karaoke night we've verified against each venue directly, sorted by day of the week.</p>
<h2>Trivia nights</h2>
<p><strong>Monday</strong> -- The Office Brewery, 6:30pm.</p>
<p><strong>Wednesday -- the busiest trivia night in town</strong><br>
97 Street Pub, 7pm.<br>
Cutwater Brewing's "Epic Trivia Night," 7pm.<br>
Original Joe's Kelowna, 7pm.</p>
<p><strong>Thursday</strong> -- The Canadian Brewhouse Kelowna, 9pm.</p>
<p><strong>Friday</strong> -- Creekside Pub &amp; Grill's "Friday Night Trivia," 8pm.</p>
<h2>Karaoke nights</h2>
<p><strong>Monday</strong> -- O'Flannigan's "Karaoke Madness," 8:30pm.</p>
<p><strong>Tuesday</strong><br>
Kelly O'Bryan's &amp; Carlos O'Bryan's, 8pm.<br>
Edgewater Inn Bar &amp; Grill, 7pm.</p>
<p><strong>Wednesday</strong><br>
Dakoda's Sports Bar &amp; Grill's "Wings and Karaoke Night" -- an all-day deal running 11am to 11pm, not a set evening start time; Dakoda's own site frames it as wings-and-karaoke for the whole Wednesday, 18 flavors included.</p>
<p><strong>Thursday</strong> -- King Taps Kelowna Lakeside, "Thursday Karaoke with Walter Wilcox," 8pm.</p>
<p><strong>Saturday</strong> -- Creekside Pub &amp; Grill, 8:30pm.</p>
<h2>The pattern worth noticing</h2>
<p>Wednesday is the night for trivia -- three confirmed trivia nights in the same city, the same evening, so if you want options without a long drive, that's the night to build around. Tuesday is the karaoke night with the most choice, with Kelly O'Bryan's &amp; Carlos O'Bryan's and Edgewater Inn both running one.</p>
<p>This is a snapshot of a database that changes as venues update their own listings. See the live, always-current <a href="/kelowna/events/trivia">trivia night page</a> and <a href="/kelowna/events/karaoke">karaoke page</a> -- both filterable by day, both re-checked against each venue's own source.</p>
`,
  },
  {
    slug: "happy-hours-kelowna-2026",
    category: "Guide",
    regions: ["kelowna"],
    title: "Kelowna Happy Hours 2026: Every Confirmed Spot",
    metaDescription:
      "Kelowna happy hours 2026: 21 confirmed spots with real prices, from $3.50 highballs. Checked October 31, 2026, by neighbourhood.",
    publishedAt: "2026-10-29",
    updatedAt: "2026-12-14",
    excerpt:
      "The lowest confirmed Kelowna happy hour drink price on October 31, 2026 is $3.50, and 13 venues run a second window after 8 PM.",
    contentHtml: `
<p>Quick answer: most Kelowna happy hours run 2 to 5&nbsp;PM or 3 to 6&nbsp;PM, and 13 venues in our data add a second window after 8&nbsp;PM. Confirmed prices start at $3.50 for a highball. The North End brewery district and downtown (Water Street and Bernard Avenue) hold the most spots. This guide covers 21 venues TodaysTab re-checked in the last 45 days.</p>
<p>Last verified October 31, 2026. We re-check every special on this list monthly.</p>

<table>
<thead>
<tr><th>Venue</th><th>Deal</th><th>Days and times</th><th>Price</th><th>Neighbourhood</th></tr>
</thead>
<tbody>
<tr><td><a href="/kelowna/venues/22">Kelly O'Bryan's &amp; Carlos O'Bryan's</a></td><td>Power Hour single highballs and select shots</td><td>Tue and Sun, 8 to 9&nbsp;PM</td><td>$3.50</td><td>Downtown (Bernard Ave)</td></tr>
<tr><td><a href="/kelowna/venues/132">Original Joe's Kelowna</a></td><td>Blonde lager, house wine, well highballs</td><td>Daily, 4 to 5&nbsp;PM and 8 to 9&nbsp;PM</td><td>From $3.75</td><td>Pandosy</td></tr>
<tr><td><a href="/kelowna/venues/150">Pretty Not Bad</a></td><td>House wine, house beer, single highball</td><td>Daily, 4 to 5&nbsp;PM</td><td>About $3.88</td><td>North End</td></tr>
<tr><td><a href="/kelowna/venues/135">The Canadian Brewhouse</a></td><td>315&nbsp;ml Bud Light stein, appetizers</td><td>Mon to Sat, 2 to 6&nbsp;PM and from 9&nbsp;PM</td><td>$3.99</td><td>Pandosy</td></tr>
<tr><td><a href="/kelowna/venues/31">BNA Brewing Co. &amp; Eatery</a></td><td>BNA Lite and XPA</td><td>Daily, 4 to 6&nbsp;PM</td><td>$5.49</td><td>North End</td></tr>
<tr><td><a href="/kelowna/venues/155">The Office Brewery</a></td><td>16&nbsp;oz draught beer</td><td>Mon to Fri, 2 to 5&nbsp;PM</td><td>$5.00</td><td>North End</td></tr>
<tr><td><a href="/kelowna/venues/17">Freddy's Brewpub</a></td><td>14&nbsp;oz No Pants Pilsner</td><td>Sun and Tue to Sat, 3 to 6&nbsp;PM</td><td>$5.00</td><td>Rutland</td></tr>
<tr><td><a href="/kelowna/venues/158">Rustic Reel Brewing Company</a></td><td>5&nbsp;oz house wine, single highball</td><td>Sun and Wed to Sat, 3 to 5&nbsp;PM</td><td>$5.00</td><td>North End</td></tr>
<tr><td><a href="/kelowna/venues/3">Earls Kelowna</a></td><td>Oysters on the half shell</td><td>Daily, 3 to 6&nbsp;PM</td><td>$3.50</td><td>Downtown (Bernard Ave)</td></tr>
</tbody>
</table>

<p>Kelowna became Canada's first UNESCO Creative City of Gastronomy in 2025, according to <a href="https://www.tourismkelowna.com/explore/city-of-gastronomy/">Tourism Kelowna</a> and the <a href="https://www.kelowna.ca/node/571888">City of Kelowna</a>. According to TodaysTab's checks on October 31, 2026, 76 of the 119 active venues in our Kelowna database have at least one special with a stated day or time window, confidence of 0.7 or higher, and a verification date within 45 days. Of those, 59 run a happy hour. Of the 50 with a stated afternoon window, 17 use 2 to 5&nbsp;PM as their main window and 11 use 3 to 6&nbsp;PM. As of October 31, 2026, 13 venues in our data run a happy hour that starts at 8&nbsp;PM or later, and the lowest confirmed drink price is $3.50, at Kelly O'Bryan's on Tuesdays and Sundays.</p>

<h2>North End brewery district</h2>
<p>Ellis Street, Clement Avenue and Vaughan Avenue north of downtown form the city's densest cluster of breweries and brewpubs, all within a few blocks of each other.</p>
<p><strong><a href="/kelowna/venues/31">BNA Brewing Co. &amp; Eatery (1250 Ellis St)</a></strong> runs the longest daily menu on this list. From 4 to 6&nbsp;PM every day: $5.49 BNA Lite and XPA, $5.99 other BNA beer, $6.99 for a 5&nbsp;oz glass of wine, $9.99 for an Old Fashioned, Negroni or Moscow Mule, $13 buffalo wings and $6 bang bang shrimp tacos. A Super Save Hour from 5 to 6&nbsp;PM adds $5 beers and $10 small plates. On Fridays from 9&nbsp;PM, single highballs and rotating shots are $4.99 and double highballs are $8.99.</p>
<p><strong><a href="/kelowna/venues/150">Pretty Not Bad (740 Clement Ave)</a></strong> keeps a one-hour window, 4 to 5&nbsp;PM daily, with a flat price on a 5&nbsp;oz house red or white, a 12&nbsp;oz house lager, hazy or sour, and a 1&nbsp;oz single highball: about $3.88 as recorded on October 27, 2026, though the restaurant's OpenTable page has listed $3.33, so confirm before you go. A $12 smash burger is on the same hour.</p>
<p><strong><a href="/kelowna/venues/155">The Office Brewery (890 Clement Ave)</a></strong> runs 2 to 5&nbsp;PM Monday to Friday: $5 for a 16&nbsp;oz draught beer, $7 for a 20&nbsp;oz, $7 for a 6&nbsp;oz glass of rotating VQA wine and $10 for a Spicy Pineapple Margarita. Mondays and Tuesdays also have half-price bottles of wine, with no time window stated.</p>
<p><strong><a href="/kelowna/venues/158">Rustic Reel Brewing Company (760 Vaughan Ave)</a></strong> is a taproom with a 3 to 5&nbsp;PM happy hour on Sunday and Wednesday to Saturday. A 16&nbsp;oz craft beer is $7, a 5&nbsp;oz house wine and a 1&nbsp;oz single highball are $5 each, a pitcher is $15 and a basket of potatoes, cauliflower or chips is $4.</p>

<h2>Downtown: Water Street, Bernard Avenue and the waterfront</h2>
<p>The walkable core between Okanagan Lake and Bernard Avenue has the most variety, from chain restaurants to late-night taverns.</p>
<p><strong><a href="/kelowna/venues/338">Kelowna Beer Institute (1346 Water St)</a></strong> takes $2 off cocktails, craft beer and glasses of wine from 3 to 6&nbsp;PM Monday to Friday. Cask Thursday pours a 16&nbsp;oz cask beer for $6 from 4 to 9&nbsp;PM. Sundays and Mondays have a $20 pitcher of beer and half-price bottles of wine, with no time window stated.</p>
<p><strong><a href="/kelowna/venues/26">OAK + CRU Social Kitchen &amp; Wine Bar (1310 Water St)</a></strong> runs 3 to 5&nbsp;PM daily: $12 for an Aperol spritz, Old Fashioned, margarita or Negroni, $9 for a 5&nbsp;oz barrel-to-tap wine and $1 off every beer tap.</p>
<p><strong><a href="/kelowna/venues/139">Match Eatery &amp; Public House (1300 Water St)</a></strong> runs 3 to 5:30&nbsp;PM daily with $2 off a 16&nbsp;oz craft beer, $1 off well highballs and a $6.95 car hop slider. Wednesday is half-price wine in any size, excluding bubbles.</p>
<p><strong><a href="/kelowna/venues/37">Skinny Duke's Glorious Emporium (1481 Water St)</a></strong> has a 5 to 6&nbsp;PM window daily: $5.99 for Coors Original on tap or a Miller High Life, $9.99 for an Aperol Spritz, Old Fashioned, Negroni or Moscow Mule, and $7.99 for a 5&nbsp;oz Hester Creek Pinot Gris.</p>
<p><strong><a href="/kelowna/venues/3">Earls Kelowna (211 Bernard Ave)</a></strong> runs 3 to 6&nbsp;PM daily. Oysters on the half shell are $3.50 on the happy hour menu according to TodaysTab's October 27 check, so confirm the unit with the restaurant. Fries are $5, and Rascal wine, sangria and the nitro espresso martini are half price.</p>
<p><strong><a href="/kelowna/venues/22">Kelly O'Bryan's &amp; Carlos O'Bryan's (262 Bernard Ave)</a></strong> has a daily 2 to 5&nbsp;PM window and a Power Hour on Tuesdays and Sundays. From 2 to 5&nbsp;PM: $6.25 single highballs and 16&nbsp;oz domestic draft, $7.75 for a 9&nbsp;oz house wine, $8.75 for a 20&nbsp;oz Irish pint and $9.25 for double highballs. On Tuesdays and Sundays, from 8 to 9&nbsp;PM, the Power Hour drops single highballs and select shots to $3.50 and domestic sleeves to $4 (per our October 27 check; the pub's site also lists a late-night happy hour from 9&nbsp;PM to close daily).</p>
<p><strong><a href="/kelowna/venues/35">Leopold's Tavern (279 Bernard Ave)</a></strong> owns the latest window on the list. According to TodaysTab's October 27 check, from 11&nbsp;PM daily, a 20&nbsp;oz pint of Leo's Lager and a Leo's Island Iced Tea are $5 each, and a Smash Burger Jr. is $5.</p>
<p><strong><a href="/kelowna/venues/433">Room 272 (Bernard Ave, no street number listed)</a></strong> runs happy hour all day on Sundays, and its site lists happy hour Thursday to Monday. On Mondays, 3 to 5&nbsp;PM brings a $10 Aperol Spritz, Old Fashioned or classic margarita, $15 fish and chips and $5 mixed fries, and a second window runs 10 to 11&nbsp;PM.</p>
<p><strong><a href="/kelowna/venues/33">Erica Jane (1187 Sunset Dr)</a></strong> lists a 2 to 5&nbsp;PM happy hour every day, plus 9 to 11&nbsp;PM Monday to Wednesday and 11&nbsp;AM to 11&nbsp;PM on Mondays. Thursday from 6 to 9&nbsp;PM, oysters are $2. These times are from TodaysTab's October check, and we have no confirmed prices for its regular happy hour.</p>

<h2>Pandosy, Lakeshore and the Lower Mission</h2>
<p>South of downtown, Pandosy Street and Lakeshore Road lead toward the Mission, with a mix of neighbourhood restaurants and lake-side pubs.</p>
<p><strong><a href="/kelowna/venues/135">The Canadian Brewhouse (3030 Pandosy St)</a></strong> runs Monday to Saturday, 2 to 6&nbsp;PM and again from 9&nbsp;PM. A 315&nbsp;ml Bud Light stein is $3.99, highballs and Fireball are $4.99, a 6&nbsp;oz house wine is $5.99 and an espresso martini is $9.99. Tuesday tacos are $3.99 each.</p>
<p><strong><a href="/kelowna/venues/132">Original Joe's Kelowna (2728 Pandosy St)</a></strong> runs a Power Hour twice daily, 4 to 5&nbsp;PM and 8 to 9&nbsp;PM, with blonde lager, house wine and well highballs from $3.75. Tuesday adds half-price wings after 2&nbsp;PM.</p>
<p><strong><a href="/kelowna/venues/19">Hotel Eldorado Kelowna (500 Cook Rd, on the lake south of KLO Rd)</a></strong> lists a 3 to 5&nbsp;PM daily happy hour in TodaysTab's October checks, and the hotel's own site links a happy hour menu, so confirm before you go. In that check, a 12&nbsp;oz Miller High Life is $6, White Claw is $5, Heirloom red or white wine is $6, a Le Cinq Sink Rose is $9 and a sangria pitcher is $25.</p>
<p><strong><a href="/kelowna/venues/36">Creekside Pub &amp; Grill (3929 Lakeshore Rd)</a></strong> rotates a different deal each day, with no times stated. Sunday has $9.50 double Caesars and $6 house wine. Monday and Tuesday have $5 domestic bottles and $5.50 craft sleeves. Wednesday has $5 bottles and $5 off a pound of wings. Saturday has $5 off bottles of wine and double Long Islands for about $9.</p>

<h2>Rutland</h2>
<p>Inland and east of Highway 97, these pubs serve a neighbourhood that rarely appears on downtown lists.</p>
<p><strong><a href="/kelowna/venues/17">Freddy's Brewpub (948 McCurdy Rd)</a></strong> lists a 3 to 6&nbsp;PM happy hour Sunday and Tuesday to Saturday in TodaysTab's October checks (its own website does not show one, so call ahead): $5 for a 14&nbsp;oz No Pants Pilsner, $6 for a 5&nbsp;oz house wine, $5.50 for a 1&nbsp;oz highball, $7.50 for a Caesar and $8 for a single smashburger. Wings are $10 on Sundays and Thursdays after 3&nbsp;PM.</p>
<p><strong><a href="/kelowna/venues/280">Packing House Pub (663 Finns Rd)</a></strong> lists happy hour specials every day from 3 to 5&nbsp;PM on its website. It does not list prices there, so ask when you arrive.</p>

<h2>West Kelowna</h2>
<p>Across the William R. Bennett Bridge, the Highway 97 and Main Street corridors hold several pubs with steady afternoon windows.</p>
<p><strong><a href="/kelowna/venues/82">Whiski-Jack's Pins &amp; Pints (525 BC-97 #620)</a></strong> lists a 2 to 5&nbsp;PM daily happy hour in TodaysTab's October check (the venue's site says only that drinks are on special every day): $1 off 16&nbsp;oz draft, $2 off double highballs, a $5 flat top beef taco, a $9 hot honey pizza and $7 garlic parm fries.</p>
<p><strong><a href="/kelowna/venues/40">Sammy J's Grill &amp; Bar (190-525 Hwy 97)</a></strong> lists a 3 to 6&nbsp;PM daily happy hour in TodaysTab's October check, with a 14&nbsp;oz Sammy's Lager for $5 and an 18&nbsp;oz pint for $6. Wednesdays take $5 off wings.</p>

<h2>What's not on this list</h2>
<p>Competitor guides name several places we cannot confirm. Table Nineteen and Shore Line Brewing appear on other lists but are not in our database, so we have no verified data on them. Red Bird Brewing is in our database with no confirmed special. Baxter's Bar &amp; Grill, The Landing Kitchen + Bar and Wildling are tracked, but their specials were last verified more than 45 days ago, so we left them out. Social 242 Lounge and Grill and Mickie's Pub have closed permanently, and some older guides still list them.</p>

<h2>Frequently asked questions</h2>
<h3>What time is happy hour in Kelowna?</h3>
<p>Most Kelowna happy hours run 2 to 5&nbsp;PM or 3 to 6&nbsp;PM. According to TodaysTab's checks on October 31, 2026, 2 to 5&nbsp;PM is the most common main window, used by 17 of the 50 venues with a stated afternoon window. Thirteen venues also run a second window starting at 8&nbsp;PM or later.</p>
<h3>Where is the cheapest happy hour in Kelowna?</h3>
<p>The lowest confirmed drink price is $3.50. Kelly O'Bryan's at 262 Bernard Ave charges it for single highballs and select shots from 8 to 9&nbsp;PM on Tuesdays and Sundays. Original Joe's follows at $3.75 from 4 to 5&nbsp;PM.</p>
<h3>Which Kelowna bars have a late-night happy hour?</h3>
<p>Thirteen venues start a happy hour at 8&nbsp;PM or later, including BNA Brewing on Fridays from 9&nbsp;PM, The Canadian Brewhouse from 9&nbsp;PM Monday to Saturday and Leopold's Tavern from 11&nbsp;PM daily, where a pint of Leo's Lager is $5.</p>
<h3>Is there a happy hour in Kelowna on Sundays?</h3>
<p>Yes. On Sundays, BNA Brewing runs 4 to 6&nbsp;PM, Hotel Eldorado runs 3 to 5&nbsp;PM, Rustic Reel runs 3 to 5&nbsp;PM, Freddy's Brewpub runs 3 to 6&nbsp;PM, Erica Jane runs 2 to 5&nbsp;PM, and Room 272 runs happy hour all day. Creekside Pub has $9.50 double Caesars on Sundays.</p>
<h3>Which Kelowna happy hour has the best food deals?</h3>
<p>Earls Kelowna at 211 Bernard Ave lists oysters on the half shell at $3.50 from 3 to 6&nbsp;PM daily in TodaysTab's October 27 check. BNA Brewing has $6 bang bang shrimp tacos and $9 truffle fries from 4 to 6&nbsp;PM daily, and Whiski-Jack's Pins &amp; Pints has a $5 beef taco from 2 to 5&nbsp;PM.</p>
<h3>How do I know these Kelowna happy hour deals are current?</h3>
<p>Every special on this list has a confidence score of 0.7 or higher and was re-verified within the 45 days before October 31, 2026. We recheck monthly, drop closed venues, and list only prices we have confirmed. The live Kelowna page always shows today's deals, so use it for same-day plans.</p>

<h2>Plan your night with TodaysTab</h2>
<p>This post is a snapshot from October 31, 2026. The live <a href="/kelowna">Kelowna deals page</a> is always current. See what is on tonight with the <a href="/kelowna/friday">Friday</a>, <a href="/kelowna/thursday">Thursday</a> and <a href="/kelowna/sunday">Sunday</a> pages. Run a venue that is missing or out of date? <a href="/kelowna/submit">Submit a special</a>. Read how we check each deal in <a href="/kelowna/blog/how-we-verify-every-special">how we verify every special</a>, or browse the <a href="/kelowna/blog">Kelowna blog</a>, including our guides to <a href="/kelowna/blog/best-wing-nights-kelowna">wing nights</a>, <a href="/kelowna/blog/cheap-eats-kelowna-under-10">cheap eats under $10</a> and <a href="/kelowna/blog/trivia-karaoke-nights-kelowna">trivia and karaoke nights</a>.</p>
`,
  },
  {
    slug: "happy-hours-penticton-2026",
    category: "Guide",
    regions: ["penticton"],
    title: "Penticton Happy Hours 2026: 21 Spots With Deals",
    metaDescription:
      "21 Penticton spots with happy hour deals in our October 2026 checks, from $5 beers at Highway 97 Brewery to $2 oysters at Orolo. Call ahead to confirm.",
    publishedAt: "2026-10-29",
    updatedAt: "2026-10-31",
    excerpt:
      "Penticton has 21 spots with happy hour deals in our October 2026 checks, and the most common window is 2 to 5 PM with $5 beer at three of them.",
    contentHtml: `
<p>Quick answer: Penticton happy hour most often runs 2 to 5&nbsp;PM, and this list covers 21 venues with a special in our October checks. Beer starts at $5 (Highway 97 Brewery, Yellow Dog Brewing, Local Public Eatery) and a single highball at The Black Antler is $4. Downtown, around Martin Street, has the most spots.</p>
<p>Last verified October 31, 2026. Where a venue's own site and our records differ, or a venue publishes no times or prices, we say so, and you should call ahead. We re-check the list monthly.</p>

<h2>Penticton happy hours at a glance</h2>
<table>
<thead><tr><th>Venue</th><th>Deal</th><th>Days and times</th><th>Price</th><th>Neighbourhood</th></tr></thead>
<tbody>
<tr><td><a href="/penticton/venues/235">Highway 97 Brewery</a></td><td>Sleeves</td><td>Mon-Fri, 2 to 5&nbsp;PM</td><td>$5</td><td>Downtown</td></tr>
<tr><td><a href="/penticton/venues/228">Yellow Dog Brewing</a></td><td>El Perro pints</td><td>Daily, 2 to 5&nbsp;PM</td><td>$5</td><td>Downtown</td></tr>
<tr><td><a href="/penticton/venues/223">The Black Antler</a></td><td>Single highball</td><td>Mon-Fri, 2 to 5&nbsp;PM</td><td>$4</td><td>Downtown</td></tr>
<tr><td><a href="/penticton/venues/234">Orolo Restaurant at Time Winery</a></td><td>Oysters</td><td>Daily, 4 to 5&nbsp;PM</td><td>$2 each</td><td>Downtown</td></tr>
<tr><td><a href="/penticton/venues/227">Local Public Eatery</a></td><td>House lager (0.35&nbsp;L)</td><td>Daily, 2 to 5&nbsp;PM; also from 8 or 9&nbsp;PM</td><td>$5</td><td>West of downtown</td></tr>
<tr><td><a href="/penticton/venues/231">Palmer Kitchen + Spirits</a></td><td>Local craft beer, vodka Caesar</td><td>Daily, 4:30 to 7:30&nbsp;PM (unconfirmed)</td><td>$6.50</td><td>West of downtown</td></tr>
<tr><td><a href="/penticton/venues/232">BNA Brewing</a></td><td>Super Save Happy Hour beer</td><td>Daily, 4 to 6&nbsp;PM</td><td>$5.49</td><td>Downtown</td></tr>
<tr><td><a href="/penticton/venues/236">Salty's Beach House</a></td><td>Well highballs</td><td>Daily, 2 to 5&nbsp;PM</td><td>$6</td><td>Lakeshore</td></tr>
<tr><td><a href="/penticton/venues/314">Barley Mill Brew Pub &amp; Bistro</a></td><td>Double highballs</td><td>Tuesday</td><td>$9</td><td>Skaha Lake</td></tr>
</tbody>
</table>

<p>Penticton sits between Okanagan Lake and Skaha Lake, and Statistics Canada's 2021 Census counted <a href="https://www.penticton.ca/node/33998">36,885 residents, up 9.3 per cent in five years</a>, according to the City of Penticton. According to TodaysTab's checks on October 31, 2026, we track 56 active venues in the Penticton region and 30 of them have a current special that meets our rules (confidence of 0.7 or higher, re-checked within 45 days, with a stated day or time). Of the 12 venues in the city with a stated happy hour window, 5 run 2 to 5&nbsp;PM, the most common window (Kin &amp; Folk is left out of that count because its own website and our records disagree). The lowest confirmed drink price is $4, at Local Public Eatery (a cold tea shot) and at The Black Antler (a single highball and a Sunday mimosa or Caesar). In our records only Local Public Eatery has a window that starts at 8&nbsp;PM or later; Kin &amp; Folk and Sociale on Lakeshore list late windows on their own websites.</p>

<h2>Downtown: Martin Street, Winnipeg Street and Main Street</h2>
<p>Downtown is the walkable core, with most bars within a few blocks of Martin Street and Winnipeg Street.</p>
<p><strong><a href="/penticton/venues/232">BNA Brewing (218 Martin St)</a></strong> runs its Super Save Happy Hour daily from 4 to 6&nbsp;PM, according to BNA's menu as of October 30 (BNA opens at 4&nbsp;PM, so this is its first two hours): BNA beer at $5.49, other BNA beer at $5.99, white wine at $6.99, and Moscow Mules and Silly Sodas at $9.99. Mocktails are $5.99. Bowling lanes reserve from 5&nbsp;PM; call ahead to ask about bowling deals.</p>
<p><strong><a href="/penticton/venues/234">Orolo Restaurant at Time Winery (361 Martin St)</a></strong> has a one-hour happy hour daily from 4 to 5&nbsp;PM, according to its happy hour menu as of October 30. Oysters are $2 each, local draft is $6, wine is $9 (including the Evolve Chardonnay) and the Chronos Merlot is $13. Food includes tallow fries at $8, a burger at $18 and steak bites at $23. Tuesday is Steak Date Night and Thursday is Bone-in Steak, both wine-with-dinner deals rather than part of the happy hour. Orolo is closed Thursday, November 26 for a private event.</p>
<p><strong><a href="/penticton/venues/233">The Hub on Martin (260 Martin St)</a></strong> rotates deals by day, according to TodaysTab's October 28 check (its website does not list them, so call 250-490-0304 to confirm). Sunday: Molson Canadian or Coors Light at $6. Monday: a double Paralyzer at $9. Tuesday: jugs at $18 and sleeves at $6. Wednesday: pilsner jugs at $18, double highballs at $8 and wing night at $6.95. Thursday to Saturday: Long Islands at $9.</p>
<p><strong><a href="/penticton/venues/238">The Pasta Factory (236 Martin St)</a></strong> is open Tuesday to Saturday, 3 to 9&nbsp;PM, and closed Sunday and Monday. Our records show a 3 to 5&nbsp;PM happy hour with draft pints at $7, sangria jugs at $15 and a 6&nbsp;oz NY steak sandwich at $15, so call 250-492-6088 to confirm. Wednesday (4 to 8&nbsp;PM) adds an 8&nbsp;oz flatiron steak dinner at $25.</p>
<p><strong><a href="/penticton/venues/223">The Black Antler (215 Winnipeg St)</a></strong> has the most unusual offer in town: free wings (one pound per person, while supplies last) with any regular-priced drink over $9, Monday to Friday, 2 to 5&nbsp;PM, dine in only. In our records the same window has house red or white at $6, a single highball at $4, a martini at $7, a Buck N' Beer at $16 and a 20&nbsp;oz Antler Lager, amber or sour at $6. Thursday is $2 off cocktails, and Sunday mimosas and Caesars are $4.</p>
<p><strong><a href="/penticton/venues/354">The Forest (#104-215 Winnipeg St)</a></strong> calls its happy hour Enchanted Hour: Thursdays and Fridays, 4 to 6&nbsp;PM, a free Forest Margherita flatbread with any drink purchase of $9 or more. Hours vary by day, so call ahead to confirm.</p>
<p><strong><a href="/penticton/venues/320">Pizzeria Tratto (256 Westminster Ave)</a></strong> opens for dinner at 5&nbsp;PM. On Mondays and Tuesdays, Bottleshock gives you a free pizza when you buy a bottle of wine. On Wednesdays, Full Sleeve Wednesday is a 2-for-1 on beers with any pizza.</p>
<p><strong><a href="/penticton/venues/224">Kin &amp; Folk (557 Main St)</a></strong> runs happy hour daily from 3 to 5&nbsp;PM and again from 9&nbsp;PM to close, according to its website; call 778-531-6170 to confirm. Prices in our records: Low Life at $5, Folk Lager at $6, Dan Dan fries at $12 and beef potstickers at $16. Wednesdays are half-price wine bottles.</p>
<p><strong><a href="/penticton/venues/235">Highway 97 Brewery (200 Ellis St)</a></strong> pours $5 sleeves Monday to Friday from 2 to 5&nbsp;PM, according to our October 23 check. Thirsty Thursday has $6 pints from 5&nbsp;PM. Wing Wednesday is wings at $9.97 and pitchers at $19.97, and Friday is a beef dip at $19.97.</p>
<p><strong><a href="/penticton/venues/228">Yellow Dog Brewing (169 Estabrook Ave)</a></strong> is in the heart of downtown. Its website was offline when we checked, so call before you go. In our records, from 2 to 5&nbsp;PM daily: El Perro pints at $5, general pints at $6, cocktails at $7, a pound of wings at $10, hot dogs and fries at $5 each, and a small pizza or the Chase burger and beer at $15.</p>

<h2>Lakeshore: the Okanagan Lake beachfront</h2>
<p>Lakeshore Drive West runs along the north beach, with patios facing the water.</p>
<p><strong><a href="/penticton/venues/236">Salty's Beach House (1000 Lakeshore Dr W)</a></strong> has a 2 to 5&nbsp;PM happy hour, according to our October 30 check (it may be limited to inside seating), with Parallel 49 beer at $8, Neighbourhood Passion Fruit Wheat Ale at $8.50, well highballs at $6 and The Captain's Wife at $12.</p>
<p><strong><a href="/penticton/venues/230">Sociale on Lakeshore (950 Lakeshore Dr W)</a></strong> calls its offer Tappy Hour: tapas and beer-on-tap specials from 3 to 5&nbsp;PM and from 9&nbsp;PM to close, according to its website. The restaurant is closed Mondays, so expect Tappy Hour Tuesday to Sunday. We have no confirmed prices.</p>
<p><strong><a href="/penticton/venues/312">The Barking Parrot (21 Lakeshore Dr W)</a></strong> announced Burger Fridays starting October 23: $2 burgers with any drink of $5 or more, 4:30 to 6:30&nbsp;PM (per the venue's announcement; not shown on its website). It is at the Penticton Lakeside Resort on the downtown waterfront and is open daily from noon to 2&nbsp;AM. Call 250-493-9753 to confirm.</p>

<h2>West of downtown: Eckhardt, Burnaby and Vernon Avenues and Vees Drive</h2>
<p>These bars sit along Eckhardt Avenue West, Burnaby Avenue West, Vernon Avenue and Vees Drive, roughly 1 to 1.5&nbsp;km west and southwest of Martin Street. The Cherry Lane shopping centre at 2111 Main Street is about 3&nbsp;km south.</p>
<p><strong><a href="/penticton/venues/227">Local Public Eatery (1070 Eckhardt Ave W)</a></strong> has the biggest food menu of any happy hour here. From 2 to 5&nbsp;PM daily: house lager (0.35&nbsp;L) at $5, draft at $6, wine $2 off, a cold tea shot at $4, rail highballs at $5.25 and an Old Fashioned at $10. Food: a fish taco at $5, hot wings at $12 and the LOCAL burger with fries at $14. A second window starts at 8&nbsp;PM Sunday to Thursday and 9&nbsp;PM Friday and Saturday (the restaurant's page also shows 10&nbsp;PM for weekends, so call 250-493-3388 to confirm).</p>
<p><strong><a href="/penticton/venues/315">Bar One (939 Burnaby Ave W)</a></strong> has a deal every day, dine in only. Sunday Caesars are $5 all day, Tuesday tacos are $4 each and Coronas are $5.25 from 4&nbsp;PM, and Wednesday takes $1 off 8&nbsp;oz glasses of wine and $5 off bottles. Thursday is 50% off wings with a $6 house draft, according to Bar One's Penticton page. Our records also list $6 house draft on Friday and Saturday, half-price wings on Saturday from 4&nbsp;PM and $7.50 double highballs on Friday, so call to confirm those.</p>
<p><strong><a href="/penticton/venues/231">Palmer Kitchen + Spirits (903 Vernon Ave)</a></strong> in the Four Points by Sheraton lists a happy hour menu on its website; our records show a daily 4:30 to 7:30&nbsp;PM window, which the restaurant has not confirmed: local craft beer and vodka Caesars at $6.50, house red or white at $9.50, crispy calamari at $12.80, fried chicken wings at $14 and truffle parmesan fries at $10.40. The restaurant's website shows a happy hour menu without times, so call 778-476-9202 to confirm.</p>
<p><strong><a href="/penticton/venues/225">Match Eatery &amp; Public House (553 Vees Dr #201)</a></strong> at Cascades Casino lists a 3 to 9&nbsp;PM daily window in our October 15 check, on craft beer, wine, highballs and Free Spirited cocktails (call (778) 476-8555 to confirm), plus a Car Hop slider at $6.95. Monday is fish and chips at $15, and Friday is chicken parmigiana at $19.99. We do not have confirmed drink prices.</p>

<h2>Skaha Lake and South Penticton</h2>
<p><strong><a href="/penticton/venues/314">Barley Mill Brew Pub &amp; Bistro (2460 Skaha Lake Rd)</a></strong> has a different deal almost every day. Monday: a buck off 9&nbsp;oz wine. Tuesday: double highballs at $9. Wednesday: tequila shooters at $5.50 and half-price wings from 3&nbsp;PM. Thursday: $5 off bottles and jugs of Barley Brew beer and $12.99 flatbreads. Friday: $5 off bottles and jugs plus $5.50 shooters. Sunday: $5 off jugs and a buck off Caesars.</p>

<h2>Just outside Penticton</h2>
<p><strong><a href="/penticton/venues/246">Naramata Pub &amp; Grill (985 Robinson Avenue, Naramata)</a></strong> posts its weekly specials on Facebook; our October 29 check found a Thursday family-style pasta night at $18 and a Friday and Saturday 2 Can Dine with a bottle of wine at $85.99. Summer hours were closed Monday and Tuesday, so check before you go.</p>
<p><strong><a href="/penticton/venues/316">Giant's Head Brewing (13224 Victoria Rd N, Summerland)</a></strong> has Wing Wednesday at $8.99 from 4&nbsp;PM, a Thursday burger and beer at $25, and a Senior Sunday menu for guests 55 and older (our records show a 12&nbsp;oz beer at $6).</p>
<p><strong><a href="/penticton/venues/339">Okanagan Falls Hotel Bar &amp; Grill (1045 Main St, Okanagan Falls)</a></strong> has, according to our October 26 check, burger and beer at $24 on Sundays and Thursdays, fish and chips at $13 on Mondays, wing night at $12 from 5&nbsp;PM on Wednesdays.</p>

<h2>What's not on this list</h2>
<p>These venues are in our database or on competitor lists, but we cannot confirm a current happy hour to our standard.</p>
<p>Dragonboat Pub (3895 Lakeside Rd) and Earls Kitchen + Bar (1848 Main St) have specials in our records, but our confidence score for them is 0.5 or lower. Abandoned Rail Brewing (1220 Davenport Ave) scores 0.4 or lower. Patio Burger (796 Lakeshore Dr) says on its website that it is closed for the season and expects to reopen in April 2027. Cannery Brewing (198 Ellis St), The Hooded Merganser (21 Lakeshore Dr W) and Tin Whistle Brewing (1475 Fairview Rd) have no confirmed special on file. Neighbourhood Brewing (187 Westminster Ave W), Boston Pizza (1900 Main St) and White Spot (1770 Main St) each have a single food special and no drink happy hour. If you know what any of them runs, send a photo of the board through <a href="/penticton/submit">our submit page</a>.</p>

<h2>Frequently asked questions</h2>
<h3>What time is happy hour in Penticton?</h3>
<p>Most Penticton happy hours run 2 to 5&nbsp;PM. Of 12 venues with a stated window in TodaysTab's data on October 31, 2026, 5 use it, including Highway 97 Brewery, Local Public Eatery and The Black Antler. Others differ: Orolo is 4 to 5&nbsp;PM, BNA is 4 to 6&nbsp;PM and Match runs 3 to 9&nbsp;PM.</p>
<h3>Where is the cheapest beer in Penticton during happy hour?</h3>
<p>Three Penticton venues pour a $5 beer: Highway 97 Brewery (sleeves, Monday to Friday, 2 to 5&nbsp;PM), Yellow Dog Brewing (El Perro pints, daily, 2 to 5&nbsp;PM) and Local Public Eatery (0.35&nbsp;L house lager, daily, 2 to 5&nbsp;PM). BNA Brewing is next at $5.49 from 4 to 6&nbsp;PM.</p>
<h3>Which Penticton bars have a late-night happy hour?</h3>
<p>In our confirmed data, only Local Public Eatery (1070 Eckhardt Ave W) has a window that starts at 8&nbsp;PM or later: from 8&nbsp;PM Sunday to Thursday and from 9&nbsp;PM Friday and Saturday, with a $5 house lager. Match Eatery runs until 9&nbsp;PM, and Kin &amp; Folk and Sociale list late windows on their own sites.</p>
<h3>Is there a Penticton happy hour on Sundays?</h3>
<p>Yes. Local Public Eatery runs its 2 to 5&nbsp;PM happy hour daily, so Sunday is covered. The Black Antler has $4 mimosas and Caesars, Bar One has $5 Caesars, The Hub on Martin sells Molson Canadian or Coors Light at $6, and Barley Mill takes $5 off jugs of its own beer.</p>
<h3>Where can I get free food with a drink in Penticton?</h3>
<p>The Black Antler gives free wings with any regular-priced drink over $9, Monday to Friday, 2 to 5&nbsp;PM, dine in only. The Forest gives a free Margherita flatbread with a drink of $9 or more on Thursdays and Fridays, 4 to 6&nbsp;PM. Pizzeria Tratto gives a free pizza with a bottle of wine on Mondays and Tuesdays.</p>
<h3>How do I know these Penticton happy hour deals are current?</h3>
<p>Every special on this list has a confidence score of 0.7 or higher and was re-checked within 45 days of October 31, 2026. We re-check the list monthly, and every venue page shows a last-verified date. Where a venue's own website does not show a deal, this guide says so. Our method is written up in <a href="/penticton/blog/how-we-verify-every-special">how we verify every special</a>.</p>

<h2>Check tonight's specials and see the sibling guides</h2>
<p>This post is a snapshot from October 31, 2026. The live <a href="/penticton">Penticton specials page</a> is always current, and you can browse by day: <a href="/penticton/wednesday">Wednesday</a>, <a href="/penticton/friday">Friday</a> and <a href="/penticton/sunday">Sunday</a>. If a deal has changed, tell us on the <a href="/penticton/submit">submit page</a>. More reading is in the <a href="/penticton/blog">Penticton blog</a>, and the same method is used in our guides for <a href="/kelowna/blog/happy-hours-kelowna-2026">Kelowna</a> and <a href="/edmonton/blog/happy-hours-edmonton-2026">Edmonton</a>.</p>
`,
  },
  {
    slug: "happy-hours-revelstoke-golden-2026",
    category: "Guide",
    regions: ["revelstoke-golden"],
    title: "Revelstoke & Golden Happy Hours 2026: Confirmed Spots",
    metaDescription:
      "Happy hours in Revelstoke and Golden BC: 3 confirmed venues, drinks from $6, daily 2-6 PM windows plus a 9 PM to close round in Golden. Verified Oct 31, 2026.",
    publishedAt: "2026-10-29",
    updatedAt: "2026-10-31",
    excerpt:
      "TodaysTab confirmed current happy hour specials at 3 of 14 tracked venues in Revelstoke and Golden, with drinks from $6 at Rockford Bar | Grill.",
    contentHtml: `
<p>Quick answer: Happy hour in Revelstoke and Golden runs between 2 and 6&nbsp;PM daily at the three spots TodaysTab has confirmed, with drinks from $6, and one Golden restaurant adds a second round from 9&nbsp;PM to close. Revelstoke Mountain Resort has the most deals. Only 3 of the 14 venues we track have a current confirmed special.</p>

<p>Last verified October 31, 2026. We re-check every special on this list monthly.</p>

<table>
<thead>
<tr><th>Venue</th><th>Deal</th><th>Days and times</th><th>Price</th><th>Neighbourhood</th></tr>
</thead>
<tbody>
<tr><td><a href="/revelstoke-golden/venues/3158">Rockford Bar | Grill</a></td><td>Craft pints, vodka soda (1&nbsp;oz), feature cocktails (1&nbsp;oz); dine in only</td><td>Daily, 3-6&nbsp;PM</td><td>$6 each</td><td>Revelstoke Mountain Resort</td></tr>
<tr><td><a href="/revelstoke-golden/venues/3158">Rockford Bar | Grill</a></td><td>Vegetable dumplings, Governor Tso's chicken; dine in only</td><td>Daily, 3-6&nbsp;PM</td><td>$7 each</td><td>Revelstoke Mountain Resort</td></tr>
<tr><td><a href="/revelstoke-golden/venues/3164">Raven + Pine Mountain Eatery</a></td><td>Draft beer (16&nbsp;oz) and house wine (6&nbsp;oz)</td><td>Daily, 2-5&nbsp;PM and 9&nbsp;PM to close</td><td>$7 each</td><td>Golden, Trans-Canada Highway</td></tr>
<tr><td><a href="/revelstoke-golden/venues/3164">Raven + Pine Mountain Eatery</a></td><td>Wagyu beef gyoza, tempura prawn roll, Southern Heat chicken bites</td><td>Daily, 2-5&nbsp;PM and 9&nbsp;PM to close</td><td>$12 each</td><td>Golden, Trans-Canada Highway</td></tr>
<tr><td><a href="/revelstoke-golden/venues/3164">Raven + Pine Mountain Eatery</a></td><td>The Raven Burger</td><td>Daily, 2-5&nbsp;PM and 9&nbsp;PM to close</td><td>$19</td><td>Golden, Trans-Canada Highway</td></tr>
<tr><td><a href="/revelstoke-golden/venues/3151">SEOUL STREET</a></td><td>Original edamame</td><td>Daily, 4-6&nbsp;PM</td><td>$5</td><td>Downtown Revelstoke</td></tr>
<tr><td><a href="/revelstoke-golden/venues/3151">SEOUL STREET</a></td><td>Original fries</td><td>Daily, 4-6&nbsp;PM</td><td>$6</td><td>Downtown Revelstoke</td></tr>
</tbody>
</table>

<p>Revelstoke and Golden are about 150&nbsp;km apart on Highway 1, and they have very different drinking scenes. Statistics Canada's <a href="https://www12.statcan.gc.ca/census-recensement/2021/dp-pd/prof/index.cfm?Lang=E">2021 Census</a> counted 8,275 people in Revelstoke and about 4,000 in Golden, so both are small towns where a bar's specials often live on a chalkboard or an Instagram story rather than a website. That is why this guide is short. According to TodaysTab's checks on October 31, 2026, we track 14 venues across the two towns and 3 of them have a current, confirmed special with a stated day or time window.</p>

<p>The numbers behind that, as of October 31, 2026: the lowest confirmed price on a drink is $6, at Rockford Bar | Grill (craft pints, vodka soda and feature cocktails). The lowest price on any item in our records is $5, for original edamame at SEOUL STREET. One venue of the 3, Raven + Pine Mountain Eatery, runs a late-night window (9&nbsp;PM to close). The three afternoon happy hours start between 2 and 4&nbsp;PM and finish by 6&nbsp;PM; Raven + Pine adds its late round from 9&nbsp;PM to close.</p>

<h2>Revelstoke Mountain Resort</h2>

<p>The resort village on Camozzi Road and Coursier Avenue sits at the base of the ski hill, a short drive from downtown. It is the busiest spot for specials in this region, and the most seasonal: it is lively in ski season and quieter in the shoulder months.</p>

<p><strong><a href="/revelstoke-golden/venues/3158">Rockford Bar | Grill (2950 Camozzi Rd)</a></strong> has the longest list of confirmed deals in the region. Happy hour runs 3-6&nbsp;PM every day, dine in only. Craft pints are $6, a vodka soda (1&nbsp;oz) is $6 and feature cocktails (1&nbsp;oz) are $6. Vegetable dumplings and Governor Tso's chicken are $7 each.</p>

<p>Rockford also runs a different drink feature each day, confirmed on October 29, 2026. Sunday is Caesars and mimosas (1&nbsp;oz) at $6. Monday is Double Happiness (16&nbsp;oz) at $6, house wine at $6 for 6&nbsp;oz or $9 for 9&nbsp;oz. Tuesday takes $2 off all local draft. Wednesday is half-price bottles of wine. Thursday is a Peach Mango Bellini (1&nbsp;oz) at $7. Friday takes $2 off a 2&nbsp;oz Moscow Mule. Saturday has white sangria (1&nbsp;oz) at $7.50 and a 40&nbsp;cl Stella at $8. Our data does not state a time window for the daily features, so ask your server whether they overlap with the 3-6&nbsp;PM happy hour.</p>

<h2>Downtown Revelstoke</h2>

<p>Downtown Revelstoke is a walkable grid around First Street and MacKenzie Avenue, with the old-town pubs and most of the independent restaurants. Distances between venues are a few minutes on foot.</p>

<p><strong><a href="/revelstoke-golden/venues/3151">SEOUL STREET (314 1 St W)</a></strong> is a Korean-themed pub and restaurant. According to our records as of October 28, 2026, happy hour runs 4-6&nbsp;PM daily, and every item we have is food: original edamame $5, street edamame $7, original fries $6, street fries $10 and crispy chicken wontons $10. We could not find a happy hour posted on the venue's website, so call to confirm, and we have no drink prices. Check <a href="https://seoul-street.ca">seoul-street.ca</a> or their Instagram for the current menu. This is the cheapest snack in our records for the region.</p>

<h2>Golden: Trans-Canada Highway</h2>

<p>Golden's bars cluster downtown along 8th and 9th Avenue North, but the one venue with confirmed, priced specials sits on the highway. According to <a href="https://www.tourismgolden.com/dining/pubs-bars">Tourism Golden</a>, daily specials and happy hours are common at local pubs, though most do not publish times.</p>

<p><strong><a href="/revelstoke-golden/venues/3164">Raven + Pine Mountain Eatery (1049 Trans-Canada Hwy)</a></strong> is inside the Prestige Golden Hotel and runs two windows every day, 2-5&nbsp;PM and 9&nbsp;PM to close, with the same menu in both. Prices below are from the venue's menu as recorded on October 23, 2026, so check before you go. The hotel's own <a href="https://www.prestigehotelsandresorts.com/locations/golden/dining">dining page</a> lists the same two windows. Drinks: draft beer (16&nbsp;oz, Steamworks and Whitetooth Brewing) $7, house Stone Road wine (6&nbsp;oz) $7, a 2&nbsp;oz cocktail (Canadian Caesar, mojito or mule) $10, and a 1.5&nbsp;oz warmer (B52, Monte Cristo or blueberry tea) $9.</p>

<p>Food in both windows: wagyu beef gyoza $12, tempura prawn roll $12, Southern Heat chicken bites $12, The Raven Burger $19, rigatoni bolognese $20, teriyaki ember bowl $20 and Fireside Frites (6&nbsp;oz sirloin with fries) $29. It is the only place in either town where we have confirmed a late-night happy hour.</p>

<h2>What's not on this list</h2>

<p>These venues are in our database, but we do not have a current confirmed special with a day or time window, so we do not list a deal for them. <a href="/revelstoke-golden/venues/3160">Riverhouse Tavern (506 8 Ave N)</a> in Golden is the closest call: the Golden chamber of commerce lists it and reviews mention Taco Tuesday, but we could not confirm current hours, times or prices, so call ahead. We have left it out of the deals above. <a href="/revelstoke-golden/venues/3156">The Den (1701 Coursier Ave #4104)</a>, on Coursier Avenue near Revelstoke Mountain Resort, ran a burger promotion in October that has ended, and we have no current confirmed special for it.</p>

<p>Also tracked without a confirmed special: <a href="/revelstoke-golden/venues/3153">Craft Bierhaus (107 2 St E)</a>, <a href="/revelstoke-golden/venues/3154">River City Pub &amp; Patio (112 1 St E)</a>, <a href="/revelstoke-golden/venues/3157">The Last Drop Pub (200 3 St W)</a> and <a href="/revelstoke-golden/venues/3152">The Village Idiot Bar and Grill (306 MacKenzie Ave)</a> in Revelstoke, plus <a href="/revelstoke-golden/venues/3159">Rockwater Grill and Bar (429 9 Ave N)</a>, <a href="/revelstoke-golden/venues/3163">Stolen Bell Distillery (616 8 Ave N)</a>, <a href="/revelstoke-golden/venues/3161">The Golden Taps (505 9 Ave N)</a>, <a href="/revelstoke-golden/venues/3162">The Wolf's Den (1105 9 St S)</a> and <a href="/revelstoke-golden/venues/3165">Whitetooth Brewing Company (623 8 Ave N)</a> in Golden.</p>

<p>Some other lists name additional pubs in both towns that we could not confirm as current, so we leave them off rather than guess. If you know a current deal at any pub in either town, the submit link below takes a minute.</p>

<h2>Frequently asked questions</h2>

<h3>What time is happy hour in Revelstoke?</h3>
<p>Among the Revelstoke venues TodaysTab has confirmed, Rockford Bar | Grill at the resort runs happy hour from 3 to 6&nbsp;PM daily, dine in only, and SEOUL STREET downtown runs 4 to 6&nbsp;PM daily for snacks. Both were checked in late October 2026. Windows can change with the season, so confirm before a ski-day detour.</p>

<h3>Where is the cheapest drink in Revelstoke and Golden?</h3>
<p>The lowest confirmed drink price in either town is $6, at Rockford Bar | Grill (2950 Camozzi Rd): craft pints, a 1&nbsp;oz vodka soda and 1&nbsp;oz feature cocktails, 3 to 6&nbsp;PM daily, dine in only. In Golden, Raven + Pine Mountain Eatery charges $7 for a 16&nbsp;oz draft beer or a 6&nbsp;oz glass of house wine during happy hour.</p>

<h3>Is there a late-night happy hour in Golden?</h3>
<p>Yes, at one place we have confirmed. Raven + Pine Mountain Eatery (1049 Trans-Canada Hwy) repeats its happy hour from 9&nbsp;PM to close daily, according to its own website, with $7 draft beer, $7 house wine, a $10 cocktail and the same food specials as the afternoon window, as of October 23, 2026. No other venue in either town has a confirmed late window.</p>

<h3>Does Rockford have a happy hour on weekends?</h3>
<p>Yes. Rockford Bar | Grill's 3 to 6&nbsp;PM happy hour runs every day, dine in only, so it includes Saturday and Sunday. It also lists a daily feature: Caesars and mimosas (1&nbsp;oz) for $6 on Sunday, and white sangria (1&nbsp;oz) at $7.50 or a 40&nbsp;cl Stella at $8 on Saturday.</p>

<h3>What is the cheapest food special in Revelstoke?</h3>
<p>SEOUL STREET (314 1 St W) has the lowest food prices in our records for the region: original edamame is $5 and original fries are $6, both during its 4 to 6&nbsp;PM daily happy hour. At Rockford, vegetable dumplings and Governor Tso's chicken are $7 each from 3 to 6&nbsp;PM.</p>

<h3>How do I know these deals are current?</h3>
<p>Each special on this page was checked against a venue source, and the newest check was October 29, 2026, and the oldest was October 23, 2026 for Raven + Pine Mountain Eatery. We only list specials with a stated day or time window and high confidence, and we re-check monthly. Prices change, so the live page for the region is always the current version.</p>

<h2>Check what is on today</h2>

<p>This guide is a snapshot as of October 31, 2026. The live <a href="/revelstoke-golden">Revelstoke and Golden specials page</a> shows what is running right now, and you can browse by day: <a href="/revelstoke-golden/friday">Friday</a>, <a href="/revelstoke-golden/saturday">Saturday</a> and <a href="/revelstoke-golden/tuesday">Tuesday</a>. Know a deal we missed or one that has changed? <a href="/revelstoke-golden/submit">Submit it here</a>. See the <a href="/revelstoke-golden/blog">region blog</a> for other guides and <a href="/revelstoke-golden/blog/how-we-verify-every-special">how we verify every special</a>. If you are driving through the Okanagan, compare with our <a href="/penticton/blog/happy-hours-penticton-2026">Penticton happy hour guide</a> or <a href="/kelowna/blog/happy-hours-kelowna-2026">Kelowna happy hour guide</a>.</p>
`,
  },
  {
    slug: "happy-hours-kitchener-waterloo-cambridge-2026",
    category: "Guide",
    regions: ["kitchener-waterloo-cambridge"],
    title: "Kitchener-Waterloo Happy Hours 2026: 26 Confirmed Spots",
    metaDescription:
      "Every confirmed happy hour in Kitchener, Waterloo and Cambridge: 26 venues, beers from $1.25, cocktails at $12, and 2-5 PM windows. Checked October 31, 2026.",
    publishedAt: "2026-10-29",
    updatedAt: "2026-10-31",
    excerpt:
      "Of 132 venues TodaysTab tracks in Kitchener-Waterloo-Cambridge, 26 are listed here with a confirmed special, and the lowest confirmed beer price is $1.25.",
    contentHtml: `
<p>Quick answer: Kitchener-Waterloo-Cambridge happy hours mostly run 2 to 5&nbsp;PM or 4 to 6&nbsp;PM, with many pubs adding a second window from 9&nbsp;PM. Confirmed prices run from $1.25 beers to $12 cocktails. Uptown Waterloo's King Street is the densest strip. This guide lists 26 venues with a special TodaysTab has confirmed.</p>

<p>Last verified October 31, 2026. We re-check every special on this list monthly.</p>

<table>
<thead><tr><th>Venue</th><th>Deal</th><th>Days and times</th><th>Price</th><th>Neighbourhood</th></tr></thead>
<tbody>
<tr><td><a href="/kitchener-waterloo-cambridge/venues/6589">Dallas Night Club</a></td><td>Dollar Beer Fridays</td><td>Fridays, all night</td><td>$1.25</td><td>Downtown Kitchener</td></tr>
<tr><td><a href="/kitchener-waterloo-cambridge/venues/6571">The Pub On King</a></td><td>6&nbsp;oz beers</td><td>Tuesdays after 8&nbsp;PM</td><td>$1.25</td><td>Uptown Waterloo</td></tr>
<tr><td><a href="/kitchener-waterloo-cambridge/venues/6605">The Canadian Brewhouse</a></td><td>Stein of Bud Light</td><td>Mon-Sat 2-6&nbsp;PM and from 9&nbsp;PM</td><td>$3.99</td><td>Kingsway Drive, Kitchener</td></tr>
<tr><td><a href="/kitchener-waterloo-cambridge/venues/6542">The Three Idiots</a></td><td>341&nbsp;ml domestic bottle</td><td>After 9&nbsp;PM, closed Tuesdays</td><td>$4.49</td><td>King Street East, Kitchener</td></tr>
<tr><td><a href="/kitchener-waterloo-cambridge/venues/6552">The Duke of Wellington</a></td><td>Duke's Lager pints</td><td>Sunday to Thursday</td><td>$5</td><td>Uptown Waterloo</td></tr>
<tr><td><a href="/kitchener-waterloo-cambridge/venues/6558">Piper Arms</a></td><td>20&nbsp;oz domestic pint</td><td>Daily 11&nbsp;AM-4&nbsp;PM and after 9&nbsp;PM</td><td>$5</td><td>King Street East, Kitchener</td></tr>
<tr><td><a href="/kitchener-waterloo-cambridge/venues/6569">Bobby O'Brien's</a></td><td>16&nbsp;oz Canadian and Coors Light draught</td><td>Daily 2-5&nbsp;PM</td><td>$5.50</td><td>Downtown Kitchener</td></tr>
<tr><td><a href="/kitchener-waterloo-cambridge/venues/6561">Browns Socialhouse Cambridge</a></td><td>Social Lager, 385&nbsp;ml</td><td>Daily 2-5&nbsp;PM and from 9&nbsp;PM</td><td>$5.75</td><td>Hespeler Road, Cambridge</td></tr>
<tr><td><a href="/kitchener-waterloo-cambridge/venues/2353">Malt &amp; Barley Public House</a></td><td>All pints and glasses of wine</td><td>Daily 2-5&nbsp;PM and 9-10&nbsp;PM</td><td>$6</td><td>Fischer-Hallman Road, Kitchener</td></tr>
</tbody>
</table>

<p>Statistics Canada counted <a href="https://www12.statcan.gc.ca/census-recensement/2021/as-sa/fogs-spg/page.cfm?lang=E&amp;topic=1&amp;dguid=2021S0503541">575,847 people in the Kitchener-Cambridge-Waterloo census metropolitan area</a> in the 2021 Census, spread across three cities with three different bar scenes. According to TodaysTab's checks on October 31, 2026, we track 132 active venues, and 26 of them are listed here with a confirmed special and a stated day or time window. Among the venues listed, the most common window is 2 to 5&nbsp;PM, at 8 venues, followed by 4 to 6&nbsp;PM at 4. Eleven of them run a deal that starts at 8&nbsp;PM or later. The lowest confirmed beer price is $1.25, shared by Dallas Night Club on Fridays and The Pub On King on Tuesdays after 8&nbsp;PM.</p>

<h2>Uptown Waterloo</h2>

<p>Uptown is the King Street core of Waterloo, where pubs and cocktail rooms sit within a few blocks of each other. Most weekday deals here are daily rotations, so check the day before you go.</p>

<p><strong><a href="/kitchener-waterloo-cambridge/venues/6571">The Pub On King (77 King St N)</a></strong> rotates a deal each night. Mondays have $5 domestic pints and $15.50 pitchers. Tuesdays have $15.50 domestic pitchers and $9 Don Julio and Hennessy shots, and after 8&nbsp;PM, 6&nbsp;oz beers at $1.25 and 6&nbsp;oz Cottage Springs at $2.25. Wednesdays have $8.50 schooners and half-price wine bottles. Thursdays after 8&nbsp;PM have 12&nbsp;oz beers at $2.25 and Cottage Springs at $4.50. Saturdays before 11&nbsp;PM have sangria mini pitchers at $9.50.</p>

<p><strong><a href="/kitchener-waterloo-cambridge/venues/6552">The Duke of Wellington (100 King St S)</a></strong> posts rotating daily drink specials, so call ahead for current prices. In TodaysTab's data, Duke's Lager pints are $5 from Sunday to Thursday. Sunday adds a $10 Caesar, Monday has $5 Moosehead pints, Tuesday has $6.50 Irish pints, Wednesday has $10 wings and $5 6&nbsp;oz Two Oceans wine, and Thursday has $5.50 Cowbell pints.</p>

<p><strong><a href="/kitchener-waterloo-cambridge/venues/1048">LaLa Social House (181 King St S)</a></strong> runs a social hour Tuesday to Saturday, 4 to 6&nbsp;PM; according to the venue's social hour menu, Peroni draft is $9 and Peroni 0.0% is $7. <strong><a href="/kitchener-waterloo-cambridge/venues/6618">Lower Lounge at Lala (181 King St S Lower Level)</a></strong> has the same hours, and the same menu lists draft Peroni at $9, Peroni 0.0% at $7 and Collective Arts Ransack the Universe at $9.</p>

<p><strong><a href="/kitchener-waterloo-cambridge/venues/2358">Proof Kitchen + Lounge (110 Erb St W)</a></strong> prices all signature cocktails at $12 from Monday to Friday, 4 to 6&nbsp;PM. Tuesday margaritas are $12, and Wednesday has half-price bottles of select wines.</p>

<p><strong><a href="/kitchener-waterloo-cambridge/venues/2362">Ethel's Lounge (114 King St N)</a></strong> has run a Wing Ding Wednesday wings deal (BBQ wings in your choice of sauce for $11 after 4&nbsp;PM with a drink, in TodaysTab's data), so call ahead to confirm the price.</p>

<h2>Northfield Drive, Waterloo</h2>

<p>Northfield Drive East is the chain-restaurant stretch in north Waterloo, with two chain venues that run daily happy hours.</p>

<p><strong><a href="/kitchener-waterloo-cambridge/venues/6646">The Keg Steakhouse + Bar (42 Northfield Dr E)</a></strong> runs happy hour in the bar and lounge, dine-in only: Monday to Friday 4 to 6&nbsp;PM, Saturday and Sunday 3 to 5&nbsp;PM, and nightly from 9&nbsp;PM. We have no confirmed prices for it.</p>

<p><strong><a href="/kitchener-waterloo-cambridge/venues/6556">Browns Socialhouse Waterloo (255 Northfield Dr E)</a></strong> runs social hour daily 2 to 5&nbsp;PM and from 9&nbsp;PM. Prices in TodaysTab's data: Social Lager (385&nbsp;ml) at $5.75, Social Ale at $6.25, 1&nbsp;oz social cocktails at $6, 6&nbsp;oz wine at $7.50 and half-price wine bottles.</p>

<h2>Downtown Kitchener</h2>

<p>Downtown Kitchener centres on King Street West, with one stop just north on Victoria Street North. Deals here lean toward day-specific pub specials and a few late-night options.</p>

<p><strong><a href="/kitchener-waterloo-cambridge/venues/6569">Bobby O'Brien's (125 King St W)</a></strong> pours 16&nbsp;oz Canadian or Coors Light draught at $5.50 daily from 2 to 5&nbsp;PM, with wings at $1 each, according to its own site. TodaysTab's data also lists $5.25 Molson pints on Mondays, $9.29 Molson schooners on Wednesdays, $5 off bottles of wine and 10 wings for $10 after 5&nbsp;PM on Thursdays, and $2 off domestic pitchers on Sundays, which the venue's page does not show, so call ahead.</p>

<p><strong><a href="/kitchener-waterloo-cambridge/venues/2352">Don Julio Tacos &amp; Tequila Bar (147A King St W)</a></strong> starts its deals at 4:30&nbsp;PM, according to its drink menu as recorded by TodaysTab: $2 off Dos Equis and Madri on tap on Sundays, $10.25 margaritas on Wednesdays, and $2 off tequila and mezcal shots on Thursdays.</p>

<p><strong><a href="/kitchener-waterloo-cambridge/venues/2351">TWH Social Bar &amp; Bistro (1 King St W)</a></strong> runs Wine Wednesday: 50% off selected bottles and half-price 9&nbsp;oz glasses.</p>

<p><strong><a href="/kitchener-waterloo-cambridge/venues/1045">PUBLIC Kitchen &amp; Bar (300 Victoria St N, just north of downtown)</a></strong> serves a tapas and beverage happy hour Tuesday to Saturday, 4 to 6&nbsp;PM, with selections from $8, dine-in only.</p>

<p><strong><a href="/kitchener-waterloo-cambridge/venues/6589">Dallas Night Club (312 King St W)</a></strong> sells beers for $1.25 all night on Fridays, the lowest confirmed beer price on this list.</p>

<h2>Kitchener Beyond the Core</h2>

<p>These venues sit along King Street East, Victoria Street North, Fairway Road and Kingsway Drive, and most are easier to reach by car.</p>

<p><strong><a href="/kitchener-waterloo-cambridge/venues/2353">Malt &amp; Barley Public House (1187 Fischer-Hallman Rd)</a></strong> lists a daily 2 to 5&nbsp;PM and 9 to 10&nbsp;PM happy hour, with all pints and glasses of wine at $6 in TodaysTab's data, so confirm prices with the pub. Wednesday is half-price wings, dine-in only.</p>

<p><strong><a href="/kitchener-waterloo-cambridge/venues/6562">Borealis Grille &amp; Bar (4336 King St E)</a></strong> advertises a weekday 2 to 5&nbsp;PM happy hour with $6 drinks on its company site (cocktails, draft beer, wine and kombucha); confirm it applies to the Kitchener location at 519-219-9007.</p>

<p><strong><a href="/kitchener-waterloo-cambridge/venues/6558">Piper Arms (4391 King St E)</a></strong> lists daily pint and late-night specials, so call ahead to confirm. In TodaysTab's data, a 20&nbsp;oz domestic pint is $5 daily from 11&nbsp;AM to 4&nbsp;PM, and after 9&nbsp;PM it offers $5 domestic pints, $5 bar rails, 99-cent wings, half-price appetizers and $6 house wine.</p>

<p><strong><a href="/kitchener-waterloo-cambridge/venues/6542">The Three Idiots (2979 King St E)</a></strong> has a 1 to 5&nbsp;PM happy hour (call for prices) and, after 9&nbsp;PM, 341&nbsp;ml domestic bottles at $4.49 and imported or premium bottles at $6.49 in TodaysTab's data. Sunday to Friday have rotating drink deals; call (226) 647-0638 for current prices. The pub is closed on Tuesdays.</p>

<p><strong><a href="/kitchener-waterloo-cambridge/venues/6605">The Canadian Brewhouse (2960 Kingsway Dr, Unit P004)</a></strong> runs Monday to Saturday 2 to 6&nbsp;PM and again from 9&nbsp;PM: Bud Light steins at $3.99, Stella Artois steins at $5.49, 6&nbsp;oz house wine at $5.99, highballs and Fireball shots at $4.99, and tacos at $3.99.</p>

<p><strong><a href="/kitchener-waterloo-cambridge/venues/6559">Moxies Kitchener (385 Fairway Rd S)</a></strong> runs dine-in happy hour daily 2 to 5&nbsp;PM and again from 9 to 11&nbsp;PM on Sunday and Monday or 9&nbsp;PM to midnight Tuesday to Saturday. In TodaysTab's data, 6&nbsp;oz wine is from $5, 16&nbsp;oz Big Life beer at $5, house highballs at $5 and half-price wine bottles.</p>

<p><strong><a href="/kitchener-waterloo-cambridge/venues/6549">Jack Astor's Bar &amp; Grill (2960 Kingsway Dr, Unit 15A)</a></strong> starts select beers, wines and cocktails at $6 daily from 2 to 5&nbsp;PM, with half-price 750&nbsp;ml wine bottles all day Monday and Tuesday.</p>

<p><strong><a href="/kitchener-waterloo-cambridge/venues/2355">Chicago Pub &amp; Billiards (725 Ottawa St S)</a></strong> posts a drink for every day: $5 Caesars and $6 Kronenbourg on Sunday, $6 Heineken pints Monday, $4.50 tequila shots Tuesday, $5 Corona Wednesday, $6 Guinness Thursday, $9.99 espresso martinis Friday and $6 Hazy Days Saturday.</p>

<p><strong><a href="/kitchener-waterloo-cambridge/venues/6567">Whale &amp; Ale British Pub (1120 Victoria St N, Unit 2)</a></strong> has $6 Caesars on Sundays and half-price wings with a beverage on Tuesdays.</p>

<h2>Cambridge</h2>

<p>These Cambridge spots sit on or just off Hespeler Road, with the Keg on Pinebush Road a few minutes north.</p>

<p><strong><a href="/kitchener-waterloo-cambridge/venues/6561">Browns Socialhouse Cambridge (355 Hespeler Rd)</a></strong> runs social hour daily 2 to 5&nbsp;PM and from 9&nbsp;PM. Prices in TodaysTab's data: Social Lager (385&nbsp;ml) at $5.75, Social Ale at $6.25, 6&nbsp;oz wine at $7.50, 1&nbsp;oz social cocktails at $6 and half-price wine bottles.</p>

<p><strong><a href="/kitchener-waterloo-cambridge/venues/871">State &amp; Main Kitchen and Bar (375 Hespeler Rd, Unit 2)</a></strong> runs dine-in happy hour daily 2 to 5&nbsp;PM and 9&nbsp;PM to close, with snacks and drinks from $5. Mondays take $2 off margaritas, Wednesdays have half-price wings after 2&nbsp;PM, Thursdays have half-price wine bottles, and Saturdays take $2 off sangria.</p>

<p><strong><a href="/kitchener-waterloo-cambridge/venues/6645">The Keg Steakhouse + Bar (44 Pinebush Rd)</a></strong> runs happy hour in the bar and lounge from opening until 6&nbsp;PM on weekdays, from opening until 5&nbsp;PM on weekends, and nightly from 9&nbsp;PM, dine-in only. We have no confirmed prices.</p>

<p><strong><a href="/kitchener-waterloo-cambridge/venues/2369">Blackshop Restaurant &amp; Wine Bar (595 Hespeler Rd)</a></strong> serves Sunday endless brunch from 10&nbsp;AM to 3&nbsp;PM at $48 per adult and $27 under 10, with one mimosa or Caesar included per adult.</p>

<h2>What's not on this list</h2>

<p>The Hop House and White Rabbit entries at 47 King St N in Uptown Waterloo disagree across listings, including whether they open on Mondays and Tuesdays, so we left them out until we can re-confirm. Our records for The Black Badger (55 Water St N, Cambridge), The Aging Oak (3 Queen St E, Cambridge), Gator's Tail (970 Franklin Blvd, Cambridge), The Rabbid Fox (123 Pioneer Dr, Kitchener), Graffiti Market (137 Glasgow St, Kitchener) and Howl At The Moon (1271 Victoria St N, Kitchener) hold deals, but we could not confirm independently that each is currently operating, so they are held back.</p>

<p>The Fiddle and Firkin (707 King St E, Cambridge) is also out: its listed specials name the Swan, the Frog and Firkin on Yonge, which are other pubs, so we do not treat them as Cambridge deals. Competitor lists also name Abe Erb, Morty's Pub, Grand Trunk Saloon and Loloan Lobby Bar. We have no current confirmed schedule for any of them, and Beertown in Waterloo and Cambridge has no confirmed special either.</p>

<h2>Frequently asked questions</h2>

<h3>What time is happy hour in Kitchener-Waterloo?</h3>
<p>The most common window in TodaysTab's October 31, 2026 data is 2 to 5&nbsp;PM, used by 8 of the venues listed here, including Bobby O'Brien's and Malt &amp; Barley. Four more run 4 to 6&nbsp;PM, such as Proof Kitchen + Lounge and LaLa Social House. Several chains add a second window from 9&nbsp;PM.</p>

<h3>Where is the cheapest beer in Kitchener-Waterloo?</h3>
<p>The lowest confirmed beer price is $1.25. Dallas Night Club (312 King St W, Kitchener) sells $1.25 beers all night on Fridays, and The Pub On King (77 King St N, Waterloo) sells 6&nbsp;oz beers at $1.25 on Tuesdays after 8&nbsp;PM. For a larger pour, The Canadian Brewhouse has Bud Light steins at $3.99.</p>

<h3>Which bars have late-night happy hour in Waterloo Region?</h3>
<p>Eleven of the venues listed here have a deal starting at 8&nbsp;PM or later. Piper Arms (4391 King St E) offers $5 domestic pints and 99-cent wings after 9&nbsp;PM, Browns Socialhouse runs its menu from 9&nbsp;PM, and The Pub On King starts Tuesday and Thursday deals after 8&nbsp;PM.</p>

<h3>Is there a happy hour in Uptown Waterloo?</h3>
<p>Yes. Proof Kitchen + Lounge (110 Erb St W) prices signature cocktails at $12 from 4 to 6&nbsp;PM on weekdays, LaLa Social House (181 King St S) pours Peroni at $9 from 4 to 6&nbsp;PM Tuesday to Saturday, and The Duke of Wellington (100 King St S) has $5 Duke's Lager from Sunday to Thursday.</p>

<h3>Which Kitchener-Waterloo happy hours are on Sundays?</h3>
<p>According to TodaysTab's data, Sunday deals include $5 Duke's Lager and a $10 Caesar at The Duke of Wellington, $2 off domestic pitchers at Bobby O'Brien's, $2 off Dos Equis and Madri on tap at Don Julio from 4:30&nbsp;PM, $6 Caesars at Whale &amp; Ale, and the Keg Waterloo's 3 to 5&nbsp;PM weekend happy hour.</p>

<h3>Is there a happy hour in Cambridge, Ontario?</h3>
<p>Yes. Browns Socialhouse (355 Hespeler Rd) and State &amp; Main (375 Hespeler Rd, Unit 2) both run daily happy hours from 2 to 5&nbsp;PM and again from 9&nbsp;PM. Browns sells Social Lager at $5.75, and State &amp; Main lists snacks and drinks from $5.</p>

<h3>How do I know these deals are current?</h3>
<p>Every special published on this list has a TodaysTab verification date within the last 45 days, as of October 31, 2026, and a confidence score of 0.7 or higher. We re-check the list monthly, and our <a href="/kitchener-waterloo-cambridge/blog/how-we-verify-every-special">verification process</a> is public.</p>

<h2>Find tonight's deals</h2>

<p>This guide is a snapshot. For what is running now, open <a href="/kitchener-waterloo-cambridge">today's specials in Kitchener-Waterloo-Cambridge</a> or filter by day: <a href="/kitchener-waterloo-cambridge/wednesday">Wednesday</a>, <a href="/kitchener-waterloo-cambridge/thursday">Thursday</a> and <a href="/kitchener-waterloo-cambridge/friday">Friday</a>. Know a special we missed? <a href="/kitchener-waterloo-cambridge/submit">Submit it here</a>. More reading: the <a href="/kitchener-waterloo-cambridge/blog">region blog index</a>, <a href="/kitchener-waterloo-cambridge/blog/how-we-verify-every-special">how we verify every special</a>, and our sibling guides for <a href="/kelowna/blog/happy-hours-kelowna-2026">Kelowna</a>, <a href="/penticton/blog/happy-hours-penticton-2026">Penticton</a> and <a href="/edmonton/blog/happy-hours-edmonton-2026">Edmonton</a>.</p>
`,
  },
  {
    slug: "happy-hours-edmonton-2026",
    category: "Guide",
    regions: ["edmonton"],
    title: "Edmonton Happy Hours 2026: 27 Spots With Deals",
    metaDescription:
      "27 Edmonton happy hour spots from our October 2026 checks, from $3.99 sleeves at 1st RND to Whyte Avenue and ICE District deals, with days and times.",
    publishedAt: "2026-10-29",
    updatedAt: "2026-10-31",
    excerpt:
      "The most common Edmonton happy hour window is 2-5 PM (about a dozen venues), and a 12 oz sleeve of draught is $3.99 at 1st RND, per TodaysTab's October 31, 2026 checks.",
    contentHtml: `
<p>Quick answer: Edmonton happy hours most often run 2-5&nbsp;PM or 2-6&nbsp;PM. A 12&nbsp;oz sleeve of draught is $3.99 at 1st RND and a 20&nbsp;oz pint is $4.75 at The Black Dog Freehouse, with shorter power hours as low as $2.99 at The Pint Whyte. Old Strathcona (Whyte Avenue) has the most spots. TodaysTab tracks about 95 Edmonton venues with current, dated deals.</p>

<p>Last verified October 31, 2026. We re-check every special on this list monthly.</p>

<table>
<thead>
<tr><th>Venue</th><th>Deal</th><th>Days and times</th><th>Price</th><th>Neighbourhood</th></tr>
</thead>
<tbody>
<tr><td><a href="/edmonton/venues/742">The Black Dog Freehouse</a></td><td>20&nbsp;oz draught pints, well highballs, shots</td><td>Mon-Sat 2-7&nbsp;PM; Sunday specials</td><td>$4.75 pints, $4 highballs</td><td>Old Strathcona</td></tr>
<tr><td><a href="/edmonton/venues/7268">1st RND</a></td><td>Sliders, fish tacos, 12&nbsp;oz house draught</td><td>Mon-Sat 2-6&nbsp;PM and 9&nbsp;PM-close</td><td>$3.99 each</td><td>Oliver (Wihkwentowin)</td></tr>
<tr><td><a href="/edmonton/venues/7344">The Pint Whyte</a></td><td>Highballs, wine, domestic taps</td><td>Tue-Sat 3-7&nbsp;PM; all day Sunday</td><td>$5</td><td>Old Strathcona</td></tr>
<tr><td><a href="/edmonton/venues/7198">The Bell in Scona Brewery</a></td><td>14&nbsp;oz draft, house wine, food from $5.45</td><td>Daily 2-5&nbsp;PM; all day Sunday</td><td>$5 draft</td><td>Old Strathcona</td></tr>
<tr><td><a href="/edmonton/venues/7341">Sugarbowl</a></td><td>Select house and rotating taps</td><td>Daily 3-6&nbsp;PM</td><td>$8</td><td>Garneau</td></tr>
<tr><td><a href="/edmonton/venues/740">O'Byrne's Irish Pub (ICE District)</a></td><td>Hi-balls, house pints, Jameson</td><td>2-7&nbsp;PM (call to confirm)</td><td>$5</td><td>ICE District</td></tr>
<tr><td><a href="/edmonton/venues/3023">Woodwork</a></td><td>Draft beer, feature wine, classic cocktails</td><td>Mon-Fri 2-5&nbsp;PM</td><td>$8 draft, $14 cocktails</td><td>Downtown</td></tr>
<tr><td><a href="/edmonton/venues/7366">Bodega Whyte Avenue</a></td><td>Half-price feature wine, beer, cocktails</td><td>Tue-Sun 2-5&nbsp;PM</td><td>Half price</td><td>Old Strathcona</td></tr>
</tbody>
</table>

<p>In June 2016 Alberta changed the rules that shape these deals: the Alberta Gaming, Liquor and Cannabis commission <a href="https://www.aglc.ca/news/responsible-liquor-service-focus-happy-hours-policy-change">removed the 8&nbsp;PM limit on happy hours</a>, so a bar can discount at any time it is open, as long as prices stay above the provincial minimum. According to TodaysTab's checks on October 31, 2026, we track 228 active Edmonton venues, 110 have live specials, and about 95 of those pass our test (confidence of 0.7 or higher, re-checked within 45 days, with a stated day or time). The most common happy hour window is 2-5&nbsp;PM (about a dozen venues), then 2-6&nbsp;PM (about eight). About 23 venues run a happy hour that starts at 9&nbsp;PM or later, and about 39 have a Sunday happy hour or Sunday drink special.</p>

<h2>Old Strathcona (Whyte Avenue)</h2>

<p>The densest strip in the city: 82 Avenue between 101 and 106 Street, plus 104 Street and 80 Avenue just south. Most bars here run daily windows that start at 2&nbsp;PM.</p>

<p><strong><a href="/edmonton/venues/742">The Black Dog Freehouse (10425 Whyte Ave NW)</a></strong> runs Monday to Saturday 2-7&nbsp;PM with 20&nbsp;oz draught pints at $4.75, $5 domestic bottles, and $4 shots and well highballs. Sunday pints and caesars are $5.25. Late-night specials follow from 7&nbsp;PM to 2&nbsp;AM.</p>

<p><strong><a href="/edmonton/venues/7346">The Buckingham (10439 Whyte Avenue)</a></strong> has a different special each day from 3&nbsp;PM to 2&nbsp;AM: $4.50 well highballs Monday and Wednesday, $5.25 tequila and margaritas Tuesday, 50% off burgers Thursday, $10 all-you-can-eat corn dogs Monday.</p>

<p><strong><a href="/edmonton/venues/7219">O'Byrne's Irish Pub (10616 Whyte Ave NW)</a></strong> runs a Tuesday happy hour from 2 to 7&nbsp;PM with $8 Guinness family pints. It posts other weekday features, including house pints and half-price wine bottles on Thursday and shots on Friday, so check its page. Closed Mondays.</p>

<p><strong><a href="/edmonton/venues/739">Hudsons Canada's Pub (10307 82 Ave NW)</a></strong> starts its Monday and Tuesday deals at 6&nbsp;PM: $6.75 Alexander Keith's on Monday, $6 rotating taps on Tuesday. Wednesday is 50% off wings with a drink purchase.</p>

<p><strong><a href="/edmonton/venues/2183">Blowers &amp; Grafton (10550 82 Ave NW)</a></strong> posts a daily feature instead of a window: $1 off 20&nbsp;oz house lager Monday, $5 off any pizza Monday, $15 for half a dozen oysters Thursday, half-price wine bottles Thursday.</p>

<p><strong><a href="/edmonton/venues/7366">Bodega Whyte Avenue (10314 82 Ave NW)</a></strong> takes half off feature wine, beer and cocktails from 2 to 5&nbsp;PM Tuesday to Sunday, according to TodaysTab's data; call ahead, because the venue's hours header says it opens at 4&nbsp;PM. Wednesday adds half-price wine from 5 to 9&nbsp;PM.</p>

<p><strong><a href="/edmonton/venues/7198">The Bell in Scona Brewery (10416 80 Ave NW)</a></strong> charges $5 for 14&nbsp;oz drafts and 5&nbsp;oz house wine from 2 to 5&nbsp;PM daily, with beer towers at $37. Sunday is all-day happy hour, and Monday rotating taps are $5.</p>

<p><strong><a href="/edmonton/venues/7344">The Pint Whyte (8032 104 Street NW, at 80 Avenue just south of Whyte Avenue)</a></strong> charges $5 for highballs, wine and domestic taps Tuesday to Saturday from 3 to 7&nbsp;PM and all day Sunday. Tuesday has $2.25 8&nbsp;oz mini beers, and Friday and Saturday have a $2.99 power hour from 9 to 10&nbsp;PM.</p>

<p><strong><a href="/edmonton/venues/741">The Next Act Pub (8224 104 Street NW)</a></strong> starts a "Curtain Call" window at 9&nbsp;PM Sunday to Thursday: $1 off all draft, $3 off fail pails, and six late-night snacks for $8.</p>

<p><strong><a href="/edmonton/venues/7345">Boxer Albertan Kitchen &amp; Bar (10315 83 Ave NW)</a></strong> runs happy hour in the afternoon until 5:30&nbsp;PM Sunday to Thursday and until 5&nbsp;PM Friday and Saturday (opening times vary, so call ahead). According to the venue's happy hour menu, items include $11 classic cocktails, 20% off pizza, 20% off draft beer and wine and $6 bread and butter, so check the menu for the exact list.</p>

<h2>Garneau and Ritchie</h2>

<p>South of the river but off the main strip: a university-side tap house and a Ritchie brewery with weekday afternoons.</p>

<p><strong><a href="/edmonton/venues/7341">Sugarbowl (10922 88 Avenue NW)</a></strong> sets all select house and rotating taps at $8 from 3 to 6&nbsp;PM daily.</p>

<p><strong><a href="/edmonton/venues/2192">Campio Brewing Co. Ritchie (9570 76 Ave NW)</a></strong> runs Monday to Friday 3-6&nbsp;PM: $6.50 for 16&nbsp;oz beer, a $13 sampler of six 4&nbsp;oz pours, $7 wine, and $6 canned gin cocktails.</p>

<h2>Downtown and ICE District</h2>

<p>Rogers Place anchors the north end. Bars here lean on afternoon windows and late-night menus.</p>

<p><strong><a href="/edmonton/venues/7268">1st RND (104 Avenue at 112 Street, on the Oliver side of downtown)</a></strong> runs its "3 Star Happy Hour" Monday to Saturday 2-6&nbsp;PM and again from 9&nbsp;PM to close: $3.99 sliders, fish tacos and 12&nbsp;oz sleeves of house draught. Wednesday wings are half price after 6&nbsp;PM.</p>

<p><strong><a href="/edmonton/venues/3023">Woodwork (10132 100 Street NW)</a></strong> serves Monday to Friday 2-5&nbsp;PM: $8 draft, $12 feature wine, $14 shaken or stirred classic cocktails, and $8 hickory frites.</p>

<p><strong><a href="/edmonton/venues/7200">Bar Henry (10220 103 Ave NW)</a></strong> holds an aperitivo hour from 3 to 5&nbsp;PM Wednesday to Saturday, with $13 cocktails and wine by the glass and snacks from $7.</p>

<p><strong><a href="/edmonton/venues/3027">Black Pearl Seafood Bar (10132 104 Street NW)</a></strong> starts a late-night happy hour at 8&nbsp;PM daily: $6 prosecco, $12 king crab mushroom caps. Tuesday adds a $99 cold seafood tower, and Wednesday wine bottles are half price.</p>

<p><strong><a href="/edmonton/venues/740">O'Byrne's Irish Pub, ICE District (10235 101 Street NW)</a></strong> lists $5 hi-balls, house pints and Jameson from 2 to 7&nbsp;PM, with $8 Guinness family pints on Tuesday; call ahead to confirm.</p>

<p><strong><a href="/edmonton/venues/747">The Canadian Icehouse (10332 103 Street NW)</a></strong> posts a different special each day (check its daily specials page for the current list): $4.99 Jameson shots Sunday, $6.99 margaritas Tuesday, $10.99 tankards of any draught Thursday.</p>

<p><strong><a href="/edmonton/venues/7201">The Sherlock Holmes Pub Downtown (10012 101A Ave)</a></strong> says happy hour "starts at just $3" Monday to Saturday 2-6&nbsp;PM and from 11&nbsp;AM on Sunday. Tuesday is half-price dry ribs or wings.</p>

<p><strong><a href="/edmonton/venues/3021">Campio Brewing Co. (10257 105 Street NW)</a></strong> runs Monday to Thursday 3-6&nbsp;PM: $6.50 for 16&nbsp;oz beer, $7 wine, $13 for six 4&nbsp;oz samples, and $13 wings.</p>

<h2>124 Street and Oliver</h2>

<p>Galleries, wine bars and small restaurants. Windows here are shorter, often one or two hours.</p>

<p><strong><a href="/edmonton/venues/751">Bodega 124 Street (12417 Stony Plain Rd)</a></strong> runs half-price feature wine, beer and cocktails Tuesday to Saturday 4-5&nbsp;PM, and half-price wine by the bottle and glass on Wednesday from 4 to 9&nbsp;PM.</p>

<p><strong><a href="/edmonton/venues/7218">Three Vikings (10713 124 Street)</a></strong> takes 25% off all wine on Tuesdays 2-5&nbsp;PM in our confirmed data (check for other days), with a $5 cheese and olive plate. Daily pint features run $6.75 to $8.75.</p>

<p><strong><a href="/edmonton/venues/7267">Clementine (11957 Jasper Avenue NW)</a></strong> holds a 5-6&nbsp;PM window Tuesday to Saturday: $8 pilsner (16&nbsp;oz), $14 shaken or stirred cocktails, and $2 off feature wine pours.</p>

<p><strong><a href="/edmonton/venues/7354">Slow Pour Beer Bar (10416 122 St NW)</a></strong> has Sunday $7 Pilsner Urquell and $10 negronis, Friday 4-6&nbsp;PM pints of rotating cask ale (the venue's page lists $6 and $7, so check on arrival) and Wednesday $20 off bottles of wine. It opens at 5&nbsp;PM on Sunday, Wednesday and Thursday and is closed Monday and Tuesday.</p>

<h2>West and south Edmonton</h2>

<p>Suburban and mall locations with long, consistent windows.</p>

<p><strong><a href="/edmonton/venues/7223">Brewco Craft Kitchen &amp; Brewery (8882 170 Street NW, West Edmonton Mall)</a></strong> takes $3 off 16&nbsp;oz house draft and house wine daily 3-5&nbsp;PM and from 9&nbsp;PM to close, with starters from $2 for popcorn.</p>

<p><strong><a href="/edmonton/venues/7277">The Canadian Brewhouse, Lewis Estates (1320 Webber Greens Dr NW)</a></strong> runs Monday to Saturday 2-6&nbsp;PM: $3.99 Bud Light steins, $4.99 highballs and Fireball, $5.99 house wine.</p>

<p><strong><a href="/edmonton/venues/7199">Flame &amp; Barrel (1237 Windermere Way SW)</a></strong> lists a happy hour, 3-5&nbsp;PM according to our data, plus a late happy hour from 8:30&nbsp;PM to close, with $5.50 domestic draft, $6 house wine, $5 highballs and a $9 small cheese pizza; check the venue's happy hour menu for days and any evening window.</p>

<h2>What's not on this list</h2>

<p>Of the 110 Edmonton venues with live specials, 83 are not described above. We kept this list to the 27 spots with the clearest prices and windows. Others, such as <a href="/edmonton/venues/7348">The Public Exchange (10909 Jasper Ave)</a>, <a href="/edmonton/venues/2187">The Common</a> and the other Canadian Brewhouse locations, are confirmed but only partly covered here. The Common's data shows weekly features such as $5.50 Tuesday margaritas, with no 3-6&nbsp;PM window like the one competitor lists give. Beer Revolution closed in September 2025. Tavern on Whyte and El Cortez appear on older roundups, and we hold no confirmed specials for them. Malt &amp; Mortar (10416 82 Avenue), which older lists still recommend, is shown as closed on listings and in 2024 news. The Mash (10402 Whyte Ave NW) appears in our data, but it is not on the chain's own current location list, so we left it out.</p>

<h2>Frequently asked questions</h2>

<h3>What time is happy hour in Edmonton?</h3>
<p>The most common window in TodaysTab's October 31, 2026 data is 2-5&nbsp;PM, shared by about a dozen venues, followed by 2-6&nbsp;PM at about eight. The Black Dog Freehouse and O'Byrne's run 2-7&nbsp;PM, the longest windows on our list. Many Edmonton venues also run a second window from 9&nbsp;PM to close.</p>

<h3>Where is the cheapest happy hour in Edmonton?</h3>
<p>1st RND (104 Avenue at 112 Street) charges $3.99 for a 12&nbsp;oz sleeve of house draught, sliders and fish tacos, Monday to Saturday 2-6&nbsp;PM. For a 20&nbsp;oz pint, The Black Dog Freehouse is lowest at $4.75 from 2 to 7&nbsp;PM. Shorter windows go lower: The Pint Whyte has $2.25 mini beers on Tuesdays and a $2.99 power hour on Friday and Saturday from 9 to 10&nbsp;PM.</p>

<h3>Which Edmonton bars have a late-night happy hour?</h3>
<p>About 23 venues in our data start a happy hour at 9&nbsp;PM or later. Examples are 1st RND (9&nbsp;PM to close, Monday to Saturday), <a href="/edmonton/venues/741">The Next Act Pub (8224 104 Street NW)</a> (Sunday to Thursday), <a href="/edmonton/venues/7349">The Banquet (10332 103 Street NW, Unit 210)</a>, and <a href="/edmonton/venues/7211">JOEY Bell Tower (10310 101 Street NW)</a> (per JOEY's happy hour menu). <a href="/edmonton/venues/3027">Black Pearl Seafood Bar</a> starts at 8&nbsp;PM daily.</p>

<h3>Is there a happy hour on Sunday in Edmonton?</h3>
<p>Yes. About 39 venues in our data have a Sunday happy hour or drink special. The Pint Whyte (all day, $5 highballs, wine and domestic taps), The Bell in Scona Brewery (all day, $5 drafts), The Buckingham (3&nbsp;PM to 2&nbsp;AM) and The Sherlock Holmes Pub Downtown (from 11&nbsp;AM) all run one.</p>

<h3>Which Edmonton neighbourhood has the most happy hours?</h3>
<p>Old Strathcona, around Whyte Avenue (82 Avenue). Ten of the 27 venues on this list sit within a few blocks of it, from The Black Dog at 10425 Whyte Ave to The Pint Whyte on 104 Street. Downtown and the ICE District follow, with eight venues in that section of this guide.</p>

<h3>Can bars discount drinks after 8 PM in Alberta?</h3>
<p>Yes. The Alberta Gaming, Liquor and Cannabis commission removed the 8&nbsp;PM limit on happy hours, so bars can discount at any time they are open if prices meet the minimum drink price. Edmonton bars such as <a href="/edmonton/venues/7268">1st RND</a>, <a href="/edmonton/venues/7223">Brewco</a> and <a href="/edmonton/venues/3027">Black Pearl</a> now advertise late-night windows.</p>

<h3>How do I know these Edmonton deals are current?</h3>
<p>Every special on this list was re-checked in the 45 days before October 31, 2026, has a confidence score of 0.7 or higher, and states a day or time. We re-check the list monthly. Our method is described in <a href="/edmonton/blog/how-we-verify-every-special">how we verify every special</a>.</p>

<h2>More Edmonton deals</h2>

<p>This guide is a snapshot from October 31, 2026. The live <a href="/edmonton">Edmonton deals page</a> is always current, and you can <a href="/edmonton/submit">submit a deal or correction</a>. Browse by day: <a href="/edmonton/friday">Friday</a>, <a href="/edmonton/sunday">Sunday</a> and <a href="/edmonton/tuesday">Tuesday</a>. See all posts on the <a href="/edmonton/blog">Edmonton blog</a>, or compare with our guides to <a href="/kelowna/blog/happy-hours-kelowna-2026">Kelowna</a> and <a href="/penticton/blog/happy-hours-penticton-2026">Penticton</a> happy hours.</p>
`,
  },
  {
    slug: "happy-hours-ottawa",
    category: "Guide",
    regions: ["ottawa"],
    title: "Ottawa Happy Hours 2026: 21 Spots With Deals",
    metaDescription:
      "21 Ottawa happy hour spots in our October 2026 checks, from $5 beer at JOEY to $2 oysters in ByWard Market. Includes 5 à 7 deals. Call ahead to confirm.",
    publishedAt: "2026-10-31",
    excerpt:
      "Ottawa has 21 spots with happy hour deals in our October 2026 checks, and the two most common windows, 2 to 5 PM and 3 to 6 PM, tie at 11 venues each.",
    contentHtml: `
<p>Quick answer: Ottawa happy hour most often runs 2 to 5&nbsp;PM or 3 to 6&nbsp;PM on weekdays, and locals call the after-work version "5 to 7" (5 à 7). Beer or highballs start at $5 at JOEY Rideau and JOEY Lansdowne, and most downtown deals sit at $6 to $7. This guide covers 21 venues, with ByWard Market and downtown the biggest group.</p>
<p>Last verified October 31, 2026. Where a venue's own site and our records differ, or a venue publishes no times or prices, we say so, and you should call ahead. We re-check the list monthly.</p>

<h2>Ottawa happy hours at a glance</h2>
<table>
<thead><tr><th>Venue</th><th>Deal</th><th>Days and times</th><th>Price</th><th>Neighbourhood</th></tr></thead>
<tbody>
<tr><td><a href="/ottawa/venues/1021">Grey's Social Eatery</a></td><td>Draught, highballs, 5&nbsp;oz wine</td><td>Tue-Sun, 4 to 6&nbsp;PM</td><td>$6</td><td>ByWard Market</td></tr>
<tr><td><a href="/ottawa/venues/2085">Somewhere Dine Bar</a></td><td>Oysters</td><td>Daily, 4:30 to 6&nbsp;PM</td><td>$2</td><td>ByWard Market</td></tr>
<tr><td><a href="/ottawa/venues/4716">JOEY Rideau</a></td><td>Highballs, Muskoka lager (14&nbsp;oz)</td><td>Daily, 3 to 6&nbsp;PM</td><td>$5</td><td>Downtown</td></tr>
<tr><td><a href="/ottawa/venues/2111">Browns Socialhouse Centretown</a></td><td>Social Lager (385&nbsp;ml)</td><td>Daily, 2 to 5&nbsp;PM</td><td>$5.75</td><td>Centretown</td></tr>
<tr><td><a href="/ottawa/venues/2122">Mati</a></td><td>Oysters (minimum 3)</td><td>Wed-Fri, 3 to 5&nbsp;PM</td><td>$3 each</td><td>Little Italy</td></tr>
<tr><td><a href="/ottawa/venues/2099">Banditos</a></td><td>Draft, sangria, tequila</td><td>Mon-Fri, 4 to 6&nbsp;PM</td><td>$6 to $8</td><td>The Glebe</td></tr>
<tr><td><a href="/ottawa/venues/7612">10Fourteen</a></td><td>Draft beer, wine</td><td>Daily, 5 to 7&nbsp;PM</td><td>$6 draft, $8 wine</td><td>Hintonburg</td></tr>
<tr><td><a href="/ottawa/venues/7639">The Barley Mow Westboro</a></td><td>Bar rail, 5&nbsp;oz house wine</td><td>Mon-Fri, 2 to 5&nbsp;PM</td><td>$6</td><td>Westboro</td></tr>
<tr><td><a href="/ottawa/venues/7549">The Black Pug</a></td><td>Pug Lager, Pug Lite, IPA, Old Style</td><td>Mon-Fri, 2 to 5&nbsp;PM</td><td>$6</td><td>East end</td></tr>
</tbody>
</table>

<p>The City of Ottawa dates the ByWard Market to May 1, 1827 and is marking its 200th anniversary in 2027, according to the <a href="https://ottawa.ca/en/business/economic-development-services/ottawa-200-celebrations/byward-market-200th-2027">City of Ottawa</a>. According to TodaysTab's checks on October 31, 2026, we track 230 active venues in the Ottawa region and 67 of them have a current special that meets our rules (confidence of 0.7 or higher, re-checked within 45 days, with a stated day or time). Of the 41 venues with a stated happy hour window, 11 run 2 to 5&nbsp;PM and 11 run 3 to 6&nbsp;PM, while only 1, 10Fourteen, runs a literal 5 to 7&nbsp;PM window. The lowest drink price among the venues in this guide is $5, for beer or highballs at JOEY Rideau and JOEY Lansdowne. Eleven venues list a happy hour that starts at 9&nbsp;PM or later.</p>

<h2>ByWard Market and downtown</h2>
<p>The Market is the walkable core, with most bars within a few blocks of George, York and Murray Streets, and Rideau Street runs along its south edge.</p>
<p><strong><a href="/ottawa/venues/1021">Grey's Social Eatery (2 ByWard Market Square)</a></strong> runs happy hour daily from 4 to 6&nbsp;PM and again from 10&nbsp;PM until late, according to its own site, and it is open Tuesday to Sunday. Our records list $6 Landshark and Goose Island IPA draught, $6 highballs, $6 five-ounce wine, $5 fish tacos and $5 honey butter chicken sliders. Wednesdays add half-price bottles of wine.</p>
<p><strong><a href="/ottawa/venues/2085">Somewhere Dine Bar (110 Murray Street)</a></strong> serves $2 oysters and half-price appetizers daily from 4:30 to 6&nbsp;PM, according to its own site, which also lists $12 cocktails.</p>
<p><strong><a href="/ottawa/venues/2083">The Clarendon (11 George Street)</a></strong> lists a daily 3 to 5:30&nbsp;PM happy hour on its own site, without prices. According to TodaysTab's October check it has $7 draft beer, $7 house wine, $9 sangria, $5 fries and $15 pizzas. Call to confirm before you go.</p>
<p><strong><a href="/ottawa/venues/2086">The Grand Pizzeria &amp; Bar ByWard (74 George Street)</a></strong> runs Monday to Friday, 3 to 6&nbsp;PM and from 9&nbsp;PM to close, according to its own site: $6 beer pints, $6 wine, $9 Aperol Spritz, $9 Bellinis, $20 sangria pitchers and half-price pizzas with a drink. The site says there is no happy hour on civic holidays, school holidays or long weekends.</p>
<p><strong><a href="/ottawa/venues/4818">Luxe Bistro (47 York Street)</a></strong> lists a daily 2 to 6&nbsp;PM happy hour with $6 beer, according to TodaysTab's October check. Our records also show it running all day Thursday and late on Friday and Saturday from about 10&nbsp;PM. We could not match these windows to the venue's own site, which lists limited and inconsistent hours, so call first.</p>
<p><strong><a href="/ottawa/venues/4716">JOEY Rideau (50 Rideau Street)</a></strong> runs a daily 3 to 6&nbsp;PM happy hour and a late-night one from 9&nbsp;PM to close Sunday to Thursday, according to TodaysTab's October check: $5 vodka or gin highballs (1&nbsp;oz), $5 Muskoka lager (14&nbsp;oz), house wine by the glass and $5 fries.</p>

<h2>Centretown and Elgin Street</h2>
<p>Elgin Street is Centretown's bar strip.</p>
<p><strong><a href="/ottawa/venues/2111">Browns Socialhouse Centretown (160 Elgin Street)</a></strong> runs daily from 2 to 5&nbsp;PM and from 9&nbsp;PM to close, according to its own site. According to TodaysTab's October check it has Social Lager (385&nbsp;ml) $5.75, Social Ale $6.25, a six-ounce wine $7.50 and half-price bottles of wine.</p>
<p><strong><a href="/ottawa/venues/7551">Manor Lounge (292 Elgin Street)</a></strong> lists a daily 4 to 6&nbsp;PM happy hour, plus after 9&nbsp;PM and all day Sunday according to the venue's menu: $6 draft, $6 six-ounce wine, $10 two-ounce cocktails and $9 mocktails.</p>
<p><strong><a href="/ottawa/venues/2114">Prohibition Public House (337 Somerset Street West)</a></strong> posts "Happy hour weekdays 5-6 PM" on its own site. Our records add $6 Prohibition Pilsner, $10 house wine, $10 sangria, a $12 lime margarita and 40% off appetizers.</p>

<h2>Little Italy and Preston Street</h2>
<p>Preston Street is the old Italian strip just southwest of Centretown, now mostly restaurants.</p>
<p><strong><a href="/ottawa/venues/2122">Mati (428 Preston Street)</a></strong> holds its Aperitivo Hour Wednesday to Friday from 3 to 5&nbsp;PM, according to its own site. Our records list East Coast oysters at $3 each (minimum three), shrimp cocktail at $5 a piece, and Negronis, Aperol Spritz and wine by the glass at $12.</p>

<h2>The Glebe and Lansdowne</h2>
<p>Bank Street through the Glebe holds the neighbourhood's pubs, and Lansdowne sits at its southern edge by the canal.</p>
<p><strong><a href="/ottawa/venues/2099">Banditos (683 Bank Street)</a></strong> runs weekdays from 4 to 6&nbsp;PM, according to its own site. Our records list a $12 lime margarita, $7 Banditos Brew draft, $8 sangria, $6 El Jimador tequila and $6 fries.</p>
<p><strong><a href="/ottawa/venues/7646">Erling's Variety (225 Strathcona Avenue)</a></strong> runs Tuesday to Saturday from 4 to 5:30&nbsp;PM, according to TodaysTab's October check: $2 oysters, a $6 500&nbsp;ml Bavaria, an $8 house glass and a $6 focaccia with honey butter. Its own site lists no happy hour, so call first.</p>
<p><strong><a href="/ottawa/venues/7550">JOEY Lansdowne (825 Exhibition Way)</a></strong> (lounge, bar and patio only) runs daily from 3 to 6&nbsp;PM and Sunday to Thursday from 9&nbsp;PM to close, according to TodaysTab's October check: $5 highballs, $5 Muskoka lager, house wine by the glass and $5 fries.</p>

<h2>Westboro, Hintonburg and Wellington West</h2>
<p>Richmond Road through Westboro and Wellington Street West through Hintonburg are the west-end strips.</p>
<p><strong><a href="/ottawa/venues/7612">10Fourteen (1014 Wellington Street West)</a></strong> runs a daily 5 to 7&nbsp;PM happy hour, according to its own site: $6 draft, $8 wine and 20% off charcuterie. Our records also list $6 draft from 10&nbsp;PM on Thursdays.</p>
<p><strong><a href="/ottawa/venues/2123">The Hintonburg Public House (1020 Wellington Street West)</a></strong> lists a daily 4 to 6&nbsp;PM happy hour with $8 select draft, wine and bar rail drinks, according to TodaysTab's October check. Its own site does not mention it, so call ahead.</p>
<p><strong><a href="/ottawa/venues/7602">Pubblico Eatery (1331 Wellington Street West)</a></strong> runs daily from 3 to 6&nbsp;PM, according to its own site: $6 beer, wine and bar rail drinks, with $8 Guinness pints on Mondays.</p>
<p><strong><a href="/ottawa/venues/7639">The Barley Mow Westboro (399 Richmond Road)</a></strong> runs Monday to Friday from 2 to 5&nbsp;PM at all locations, according to the chain's site: $6 bar rail and five-ounce house wine, $6 large 1000 Islands beer and $15 select appetizers.</p>
<p><strong><a href="/ottawa/venues/7641">Clocktower Brew Pub Westboro (418 Richmond Road)</a></strong> runs Sunday to Thursday, 2 to 5&nbsp;PM and 9&nbsp;PM to close, dine-in only, according to the chain's site. According to TodaysTab's October check it has $7.50 craft pints, $6 house wine and $6 rail shots.</p>
<p><strong><a href="/ottawa/venues/7659">The Grand Pizzeria &amp; Bar Westboro Beach (745 Kichi Zībī Mīkan)</a></strong> runs Monday to Friday from 3 to 5&nbsp;PM and from 9&nbsp;PM to close, according to its own site, with $6 beer cans, $6 wine, $9 Aperol Spritz and $20 sangria pitchers.</p>

<h2>East end and Orleans</h2>
<p>East of the core, two pubs post weekday afternoon deals.</p>
<p><strong><a href="/ottawa/venues/7549">The Black Pug (1785 Kilborn Avenue)</a></strong> serves $6 Pug Lager, Pug Lite, Whiprsnpr IPA and Old Style Monday to Friday from 2 to 5&nbsp;PM, according to its own site, which also lists $6 house wine, bar rail and mozzarella sticks.</p>
<p><strong><a href="/ottawa/venues/1031">Corner Bar &amp; Grill (1779 Tenth Line Road)</a></strong> in Orleans runs daily from 3 to 6&nbsp;PM and from 9&nbsp;PM to close, dine-in only, according to its own site. According to TodaysTab's October check it has $6 for a 16&nbsp;oz Pub Lite, $7 for a 20&nbsp;oz Amsterdam Blonde, a $12 Old Fashioned and $9 wings after 9&nbsp;PM.</p>

<h2>What's not on this list</h2>
<p>Competing lists conflict with each other on prices and hours. 613today's happy hour page, dated April 14, 2026, names Sidedoor, The Gilmour, Montgomery Scotch Lounge and Aiāna Restaurant Collective, and we have no confirmed special for any of them. The apt613 "best 5 à 7" page was published November 1, 2016 and carries no update date, so we did not use its prices. CRAFT Beer Market on Bank Street is in our records, but only with low-confidence data, so we leave it out.</p>
<p>The Shore Club (11 Colonel By Drive) and Social Restaurant + Lounge (537 Sussex Drive) both advertise a happy hour, but the Shore Club's site gives no days or times and our price source is a bar menu dated February 2025, and Social's site did not show its Social Hour when we checked. Metropolitain Brasserie (700 Sussex Drive) lists $1 oysters on Thursdays but no happy hour on its site. Al's Steakhouse (327 Elgin Street) lists a Monday to Friday 3 to 6&nbsp;PM happy hour in our records, but the menu behind it is labelled Summer 2024. Ask the venue before you go. Gatineau, across the river in Quebec, is a separate TodaysTab region and is not covered here.</p>

<h2>Frequently asked questions</h2>
<h3>What time is happy hour in Ottawa?</h3>
<p>Most Ottawa happy hours run on weekdays in the afternoon. According to TodaysTab's checks on October 31, 2026, the two most common windows are 2 to 5&nbsp;PM and 3 to 6&nbsp;PM, tied at 11 venues each. Many places repeat the deal late at night, often from 9 or 10&nbsp;PM until close.</p>
<h3>What does 5 à 7 mean in Ottawa?</h3>
<p>"5 à 7" (5 to 7) is the French-Canadian name for the after-work drink, from 5 to 7&nbsp;PM. Ottawa uses it alongside "happy hour". In our records only 10Fourteen (1014 Wellington Street West) runs a literal daily 5 to 7&nbsp;PM window, with $6 draft and $8 wine. Most other venues start at 2, 3 or 4&nbsp;PM.</p>
<h3>Where is the cheapest happy hour in Ottawa?</h3>
<p>Among the venues in this guide, the lowest drink price is $5, for Muskoka lager (14&nbsp;oz) and vodka or gin highballs at JOEY Rideau (50 Rideau Street) and JOEY Lansdowne (825 Exhibition Way). Many others charge $6, including Grey's Social Eatery, Pubblico Eatery, The Black Pug and Prohibition Public House for a pilsner. Oysters are cheapest at $2 at Somewhere Dine Bar.</p>
<h3>Is there a late-night happy hour in Ottawa?</h3>
<p>Yes. According to TodaysTab's October check, 11 venues list a happy hour window starting at 9&nbsp;PM or later. Examples are JOEY Rideau and JOEY Lansdowne (Sunday to Thursday, 9&nbsp;PM to close), Clocktower Brew Pub Westboro (Sunday to Thursday), Corner Bar &amp; Grill and Browns Socialhouse (daily), and The Grand ByWard on weekdays from 9&nbsp;PM. Grey's Social Eatery restarts at 10&nbsp;PM.</p>
<h3>Is there a happy hour on weekends in Ottawa?</h3>
<p>Fewer venues run weekend deals. Grey's Social Eatery (Tuesday to Sunday), Somewhere Dine Bar, The Clarendon, Browns Socialhouse, Manor Lounge and both JOEY locations list happy hour on Saturdays and Sundays in our records. Banditos, Prohibition Public House, The Barley Mow and The Black Pug run Monday to Friday only, so check the day before you go.</p>
<h3>Is happy hour legal in Ontario?</h3>
<p>Yes. The AGCO lifted its ban on the terms "Happy Hour" and "Cheap Drinks" in the Liquor Advertising Guidelines effective May 6, 2019, according to its <a href="https://www.agco.ca/en/news/info-bulletin-no-56-regulatory-modernization-and-burden-reduction-changes-ontarios-beverage">Info Bulletin No. 56</a>. Licensees must still keep their pricing and promotions responsible in nature. Check the AGCO site for the current guidelines.</p>

<h2>More Ottawa deals and nearby guides</h2>
<p>This guide is a snapshot from October 31, 2026. The live <a href="/ottawa">Ottawa deals page</a> is always current, and you can <a href="/ottawa/submit">submit a deal or correction</a>. Browse by day: <a href="/ottawa/wednesday">Wednesday</a>, <a href="/ottawa/thursday">Thursday</a> and <a href="/ottawa/friday">Friday</a>. See all posts on the <a href="/ottawa/blog">Ottawa blog</a> and <a href="/ottawa/blog/how-we-verify-every-special">how we verify every special</a>. Compare with our guides to <a href="/kelowna/blog/happy-hours-kelowna-2026">Kelowna</a>, <a href="/edmonton/blog/happy-hours-edmonton-2026">Edmonton</a>, <a href="/calgary/blog/happy-hours-calgary">Calgary</a>, <a href="/halifax/blog/happy-hours-halifax">Halifax</a>, <a href="/hamilton/blog/happy-hours-hamilton">Hamilton</a> and <a href="/barrie-simcoe-county/blog/happy-hours-barrie">Barrie</a>.</p>
`,
  },
  {
    slug: "happy-hours-calgary",
    category: "Guide",
    regions: ["calgary"],
    title: "Calgary Happy Hours 2026: 24 Spots With Deals",
    metaDescription:
      "24 Calgary happy hour spots in our October 2026 checks, from a $3 craft beer at Tool Shed to a $4.50 lager at Bank and Baron. Call ahead to confirm.",
    publishedAt: "2026-10-31",
    excerpt:
      "Calgary happy hour most often runs 2 to 5 PM, used by 47 venues in TodaysTab's October 31, 2026 data, with a 5 oz beer from $3.",
    contentHtml: `
<p>Quick answer: Calgary happy hour most often runs 2 to 5&nbsp;PM, and 47 venues in our October 31, 2026 data use that window. The cheapest pour with a stated window is a 5&nbsp;oz beer at $3 at Tool Shed Beer &amp; BBQ, and The Bank and Baron lists a $4.50 lager. Start with Downtown and the Beltline, where this guide lists the most of its 24 spots.</p>
<p>Last verified October 31, 2026. Where a venue's own site and our records differ, or a venue publishes no times or prices, we say so, and you should call ahead. We re-check the list monthly.</p>

<h2>Calgary happy hours at a glance</h2>
<table>
<thead><tr><th>Venue</th><th>Deal</th><th>Days and times</th><th>Price</th><th>Neighbourhood</th></tr></thead>
<tbody>
<tr><td><a href="/calgary/venues/3235">Tool Shed Beer &amp; BBQ</a></td><td>Core beer, 5&nbsp;oz</td><td>Daily, 2 to 5&nbsp;PM</td><td>$3</td><td>30 St NE</td></tr>
<tr><td><a href="/calgary-sw/venues/3387">Comery Block Barbecue</a></td><td>South Block draught, half-price whiskey</td><td>Mon-Fri, 3 to 6&nbsp;PM</td><td>$2 off draught</td><td>17 Ave SW</td></tr>
<tr><td><a href="/calgary/venues/2076">The Bank and Baron P.U.B.</a></td><td>2515 lager draught</td><td>Daily, 3 to 6&nbsp;PM</td><td>$4.50</td><td>Downtown</td></tr>
<tr><td><a href="/calgary-ne/venues/668">The Workbench Bar &amp; Grill</a></td><td>Domestic beer</td><td>Daily, 4 to 7&nbsp;PM</td><td>$4.99</td><td>Memorial Dr E</td></tr>
<tr><td><a href="/calgary-se/venues/701">Original Joe's (Quarry Park)</a></td><td>OJ's draught, 14&nbsp;oz</td><td>Daily, 2 to 5&nbsp;PM</td><td>$5</td><td>Quarry Park</td></tr>
<tr><td><a href="/calgary/venues/2068">Brix + Barrel</a></td><td>House lager, 14&nbsp;oz</td><td>Mon-Fri, 2 to 5&nbsp;PM</td><td>$6.50</td><td>Downtown</td></tr>
<tr><td><a href="/calgary/venues/3135">Native Tongues Taqueria (Victoria Park)</a></td><td>Classic lime margarita</td><td>Mon-Fri, 2 to 4&nbsp;PM</td><td>$6.50</td><td>Beltline</td></tr>
<tr><td><a href="/calgary/venues/646">Blanco Cantina (Kensington)</a></td><td>Margaritas</td><td>Daily, 2 to 5&nbsp;PM</td><td>$7.50</td><td>Kensington</td></tr>
<tr><td><a href="/calgary/venues/3142">King Eddy</a></td><td>Food and drinks</td><td>Mon-Sat, 2 to 6&nbsp;PM</td><td>$10 and under</td><td>East Village</td></tr>
</tbody>
</table>

<p>Alberta removed its 8&nbsp;PM cutoff for drink specials in June 2016, <a href="https://globalnews.ca/news/2740056/alberta-gaming-and-liquor-commission-allows-all-day-happy-hours/">Global News reported</a>. Alberta still sets minimum drink prices, so specials are discounts rather than free drinks. The <a href="https://www.aglc.ca">AGLC</a> raised the minimums in June 2026 and the province ordered that reversed within two weeks, so check the AGLC for current figures. According to TodaysTab's checks on October 31, 2026, we track 520 active Calgary-area venues and 234 listings have a current special that meets our rules (confidence 0.7 or higher, checked within 45 days). Some venues are listed twice, so that is a count of listings. Among venues with a happy hour listing and a stated start and end, the most common window is 2 to 5&nbsp;PM at 47 venues, ahead of 3 to 6&nbsp;PM at 32. Another 32 have a window that starts at 9&nbsp;PM or later, many of them chain late-night menus. The cheapest pour with a stated window is a 5&nbsp;oz Tool Shed core beer at $3.</p>
<p>The other Calgary lists we found are dated: Daily Hive's roundup ran in March 2022 with eight venues, and Curiocity's is a map. This guide adds exact prices, days and windows, a check date, and a section on what we could not confirm.</p>

<h2>Downtown: Stephen Avenue and 4 Avenue SW</h2>
<p>The office core has the most weekday 2 to 6&nbsp;PM deals, mostly on 8 Avenue and 4 Avenue SW.</p>
<p><strong><a href="/calgary/venues/2076">The Bank and Baron P.U.B. (125 8th Ave SW)</a></strong> lists a daily 3 to 6&nbsp;PM happy hour, dine in only, in our records, so call to confirm: 2515 lager draught at $4.50, highballs at $5, 5&nbsp;oz house red or white at $6 and steak bites at $13.</p>
<p><strong><a href="/calgary/venues/2068">Brix + Barrel (351 4 Ave SW)</a></strong> lists a happy hour, but times differ by source: our October 23 check says Monday to Friday, 2 to 5&nbsp;PM, and Visit Calgary says 3 to 5&nbsp;PM. In our records the 14&nbsp;oz house lager and well highballs are $6.50, with $3 off shareables. Its site lists half-price wine bottles all day Thursday and Friday. Call to confirm.</p>
<p><strong><a href="/calgary-sw/venues/3292">The Imperial Tap (503 4 Ave SW)</a></strong> has Monday to Friday, 2 to 5&nbsp;PM deals in our records: 16&nbsp;oz drafts, 6&nbsp;oz house wine and 1&nbsp;oz highballs at $6. Pizza bombs and Chinatown dumplings are $2 each (two-piece minimum) on its menu. Call to confirm.</p>
<p><strong><a href="/calgary/venues/3305">The Wednesday Room (118 8 Ave SW #100)</a></strong> lists a 2 to 5&nbsp;PM Shining Hour on its own site without days. OpenTable says Tuesday to Friday and Visit Calgary says daily, so call. In our records: Get Lucky lager at $8, classic cocktails at $12.50 and 5&nbsp;oz house wine at $9.</p>
<p><strong><a href="/calgary-sw/venues/3386">Fonda Fora (630 4 Ave SW)</a></strong> lists a daily 2 to 5&nbsp;PM happy hour on its own site, dine in only. In our records: corn lager at $7, a 2&nbsp;oz margarita at $10 and three quesadillas at $10.</p>

<h2>Beltline: 10, 11 and 12 Avenue SW</h2>
<p>South of the CPR tracks, the Beltline packs bars and restaurants along 10 Avenue, 11 Avenue and 12 Avenue SW.</p>
<p><strong><a href="/calgary/venues/3135">Native Tongues Taqueria (Victoria Park) (235 12 Ave SW)</a></strong> runs Monday to Friday, 2 to 4&nbsp;PM, according to its own site, with a late happy hour from 9&nbsp;PM Sunday to Thursday. In our records: classic lime margarita at $6.50, 14&nbsp;oz Mexican lagers at $4.25 and a frijoles taco at $3.99.</p>
<p><strong><a href="/calgary-sw/venues/3287">Last Best Brewing &amp; Distilling (607 11 Ave SW)</a></strong> has Monday to Thursday, 3 to 6&nbsp;PM deals in our records, plus a later window from 9&nbsp;PM: 16&nbsp;oz draft at $5.50, a 2&nbsp;oz gin martini at $10 and pork potstickers at $8.</p>
<p><strong><a href="/calgary-sw/venues/3332">National (341 10 Ave SW)</a></strong> serves Tuesday to Friday, 2 to 5&nbsp;PM: 16&nbsp;oz draft at $6, 5&nbsp;oz house wine at $8, a 5&nbsp;oz signature cocktail at $10.</p>
<p><strong><a href="/calgary-sw/venues/3272">Fleetwood Lounge (524 10 Ave SW)</a></strong> runs Classic Hour daily until 6&nbsp;PM and all day Sunday, with no start time in our records: beer at $7, 6&nbsp;oz wine at $10 and cocktails at $10.</p>

<h2>17 Avenue SW: the bar strip</h2>
<p>17 Avenue SW is Calgary's main bar street, and it has the latest windows in this guide.</p>
<p><strong><a href="/calgary-sw/venues/3211">Lonely Mouth Bar (528 17 Ave SW)</a></strong> takes 50% off cocktails, beer and wine daily from 2 to 5&nbsp;PM. Sunday to Thursday after 9&nbsp;PM, cocktails start at $10, and Friday and Saturday 10&nbsp;PM to 1&nbsp;AM, Japanese highballs are $7.</p>
<p><strong><a href="/calgary-sw/venues/3033">Porch (730 17 Ave SW)</a></strong> has a daily 2 to 5&nbsp;PM happy hour on its own site, with prices in a menu PDF. Double cheeseburger and veggie sliders are $7. Our records show 16&nbsp;oz drafts at $6.50 and 1&nbsp;oz well highballs at $6.</p>
<p><strong><a href="/calgary-sw/venues/3387">Comery Block Barbecue (638 17 Ave SW)</a></strong> runs Monday to Friday, 3 to 6&nbsp;PM: South Block draught is $2 off, all whiskey is half price and whiskey cocktails are $4 off, according to its site. Half-pound meats are half off after 10&nbsp;PM while they last.</p>
<p><strong><a href="/calgary-sw/venues/3377">Watchman's Pub &amp; Eatery (1109 17 Ave SW #100)</a></strong> runs 3 to 6&nbsp;PM with well hi-balls at $5, domestic cans at $6 and dry ribs at $10. Its Midnight Madness, 12 to 2&nbsp;AM, has Jagermeister and well hi-balls at $5 and domestic cans at $6.</p>

<h2>Kensington and Hillhurst: Kensington Road and 10 Street NW</h2>
<p>Kensington is the business district inside Hillhurst and Sunnyside, and it holds a few of the better whisky and taco deals.</p>
<p><strong><a href="/calgary/venues/2047">Hayden Block Smoke &amp; Whiskey (1136 Kensington Rd NW)</a></strong> has all whiskey at half price, whiskey cocktails $4 off and South Block draught $2 off, Monday to Friday, 3 to 6&nbsp;PM. Meats are half off after 10&nbsp;PM, Monday to Friday.</p>
<p><strong><a href="/calgary/venues/646">Blanco Cantina (Kensington) (1140 Kensington Rd NW)</a></strong> runs 2 to 5&nbsp;PM daily: margaritas at $7.50, all tequila half price including top shelf, and classic tacos at $4.</p>

<h2>East Village and Inglewood: 9 Avenue SE</h2>
<p>East Village sits just east of downtown on the Bow River, and Inglewood runs along 9 Avenue SE past the Elbow River.</p>
<p><strong><a href="/calgary/venues/3142">King Eddy (438 9 Ave SE)</a></strong> runs happy hour food and drink specials from 2 to 6&nbsp;PM, according to its event pages, and our records say everything is $10 and under. Hours change on event days, so check its calendar.</p>
<p><strong><a href="/calgary/venues/3330">Charbar (618 Confluence Way SE)</a></strong> takes 50% off draft beer, wine by the glass and highballs, Monday, Tuesday, Thursday and Friday, 2 to 5&nbsp;PM, per its menu page.</p>
<p><strong><a href="/calgary/venues/3307">Magpie (535 8 Ave SE #107)</a></strong> opens at 5&nbsp;PM Sunday and Tuesday to Saturday and is closed Monday, per its site, so the 5 to 7&nbsp;PM happy hour in our records does not run Mondays. Prices in our records: 2&nbsp;oz cocktails at $12, 8&nbsp;oz house wine at $12 and three vegan wings at $7.</p>
<p><strong><a href="/calgary-se/venues/2140">Dirty Duck Pub (1336 9 Ave SE)</a></strong> lists a happy hour but publishes no current times or prices online, and its specials page dates from 2022. Our records say 4 to 7&nbsp;PM daily. Call first.</p>
<p><strong><a href="/calgary/venues/2061">Vegan Street (1413 9 Ave SE)</a></strong> runs a daily 3 to 5&nbsp;PM happy hour, according to its site: $6 draft, house wine and prosecco, $4 off sharing plates and fries, and $10 double margaritas. Thursday is an all-day happy hour. A directory lists Tuesday to Sunday hours, so call first.</p>

<h2>NW, SE and NE highlights</h2>
<p>Outside the centre, taprooms and pubs carry the cheapest prices.</p>
<p><strong><a href="/calgary-nw/venues/3425">Charcut University District (4150 University Ave NW)</a></strong> takes 50% off wine, beer, cocktails, zero-proof drinks and salumeria, Tuesday to Friday, 2 to 5&nbsp;PM.</p>
<p><strong><a href="/calgary-se/venues/701">Original Joe's Restaurant &amp; Bar (Quarry Park) (163 Quarry Park Blvd SE #1009)</a></strong> serves 14&nbsp;oz OJ's draught (blonde lager or red ale) and 5&nbsp;oz house wine at $5, daily, 2 to 5&nbsp;PM, in our records, with a late window from 9&nbsp;PM to close.</p>
<p><strong><a href="/calgary/venues/3235">Tool Shed Beer &amp; BBQ (801 30 St NE #9)</a></strong> has the cheapest craft pour: 5&nbsp;oz core beer at $3 and small batch at $3.25, daily, 2 to 5&nbsp;PM. The taproom closes for some private events, so check before you go.</p>
<p><strong><a href="/calgary-ne/venues/668">The Workbench Bar &amp; Grill (5269 Memorial Drive East)</a></strong> does not publish its happy hour online, so call 403-248-1330 to confirm. Our records say 4 to 7&nbsp;PM daily: domestic beer at $4.99, domestic pints at $5.99, shooters and highballs at $3.99 and appetizers at $5.99.</p>

<h2>What's not on this list</h2>
<p>Competitor lists name Calcutta Cricket Club and Home and Away (both from Daily Hive's 2022 roundup), Broken City and Catch, and we do not track any of them, so we cannot confirm a deal or whether they are open. We track Cleaver on 17th and Big Fish &amp; Open Range in Renfrew, with no current special for either. Venues that publish a happy hour without prices, such as Bizarre Gastro Pub and Lulu Bar, are omitted rather than guessed.</p>

<h2>Frequently asked questions</h2>
<h3>What time is happy hour in Calgary?</h3>
<p>The most common window is 2 to 5&nbsp;PM, which 47 venues in TodaysTab's October 31, 2026 data use. The next most common is 3 to 6&nbsp;PM at 32 venues. Some bars run a second window from 9&nbsp;PM to close, so check each venue's days.</p>
<h3>Where is the cheapest happy hour in Calgary?</h3>
<p>Tool Shed Beer &amp; BBQ (801 30 St NE) has 5&nbsp;oz core beer at $3, daily from 2 to 5&nbsp;PM. The Bank and Baron lists a $4.50 lager from 3 to 6&nbsp;PM, and Comery Block Barbecue takes $2 off South Block draught, Monday to Friday, 3 to 6&nbsp;PM.</p>
<h3>Is there a happy hour after 8 PM in Calgary?</h3>
<p>Yes. Alberta dropped its 8&nbsp;PM cutoff in June 2016, per Global News. Lonely Mouth Bar has cocktails from $10 after 9&nbsp;PM Sunday to Thursday, and Watchman's Pub &amp; Eatery runs Midnight Madness from 12 to 2&nbsp;AM with $5 well hi-balls.</p>
<h3>Are there minimum prices for drinks in Alberta?</h3>
<p>Yes. Alberta sets minimum drink prices, so specials are discounts rather than free drinks. Global News reported in 2016 that the 8&nbsp;PM cutoff was removed. The AGLC raised the minimums in June 2026 and the province ordered that reversed within two weeks, so check aglc.ca for current figures.</p>
<h3>Which Calgary bars have happy hour on weekends?</h3>
<p>King Eddy lists happy hour specials from 2 to 6&nbsp;PM, though hours change on event days. Lonely Mouth Bar, Porch, Blanco Cantina, Tool Shed Beer &amp; BBQ and Vegan Street list daily windows.</p>
<h3>Where can I find happy hour on 17 Avenue SW?</h3>
<p>Lonely Mouth Bar (528 17 Ave SW) takes 50% off cocktails, beer and wine from 2 to 5&nbsp;PM daily. Porch (730 17 Ave SW) has a daily 2 to 5&nbsp;PM window, and Comery Block Barbecue (638 17 Ave SW) takes $2 off South Block draught on weekdays from 3 to 6&nbsp;PM.</p>
<h3>How do I know these Calgary deals are current?</h3>
<p>Each deal here had confidence of 0.7 or higher and was re-checked within 45 days of October 31, 2026. Where a venue's own site and our records differ, we say so above. Open the live region pages for today's specials, and call ahead when a venue publishes no times or prices.</p>

<h2>More Calgary specials and nearby guides</h2>
<p>This guide is a snapshot from October 31, 2026. The live pages are current: <a href="/calgary">Calgary</a>, <a href="/calgary-sw">Calgary SW</a>, <a href="/calgary-nw">Calgary NW</a>, <a href="/calgary-se">Calgary SE</a> and <a href="/calgary-ne">Calgary NE</a>. Browse by day: <a href="/calgary/thursday">Thursday</a>, <a href="/calgary/friday">Friday</a> and <a href="/calgary/saturday">Saturday</a>. Know a deal we missed? <a href="/calgary/submit">Submit it here</a>. See the <a href="/calgary/blog">Calgary blog</a> and <a href="/calgary/blog/how-we-verify-every-special">how we verify every special</a>. Compare with our guides to <a href="/edmonton/blog/happy-hours-edmonton-2026">Edmonton</a>, <a href="/kelowna/blog/happy-hours-kelowna-2026">Kelowna</a>, <a href="/ottawa/blog/happy-hours-ottawa">Ottawa</a>, <a href="/halifax/blog/happy-hours-halifax">Halifax</a>, <a href="/hamilton/blog/happy-hours-hamilton">Hamilton</a> and <a href="/barrie-simcoe-county/blog/happy-hours-barrie">Barrie</a>.</p>
`,
  },
  {
    slug: "happy-hours-hamilton",
    category: "Guide",
    regions: ["hamilton"],
    title: "Hamilton Happy Hours 2026: 24 Spots With Deals",
    metaDescription:
      "Hamilton happy hours 2026: 24 spots with deals, from $4.99 beer to $8 pints daily at The Judge. Days, times and prices, checked October 31, 2026.",
    publishedAt: "2026-10-31",
    excerpt:
      "As of October 31, 2026, TodaysTab tracks current specials at 44 Hamilton venues, and 2 to 5 PM is the most common happy hour window.",
    contentHtml: `
<p>Quick answer: The most common Hamilton happy hour window is 2 to 5&nbsp;PM, with pints from $5 to $9. The downtown Hess Village and Augusta Street area has the most choice, including $8 pints daily from 3 to 6&nbsp;PM at The Judge (eat in only). As of October 31, 2026, TodaysTab tracks current specials at 44 Hamilton venues and lists 24 here.</p><p>Last verified October 31, 2026. Where a venue's own site and our records differ, or a venue publishes no times or prices, we say so, and you should call ahead. We re-check the list monthly.</p><table><thead><tr><th>Venue</th><th>Deal</th><th>Days and times</th><th>Price</th><th>Neighbourhood</th></tr></thead><tbody><tr><td><a href="/hamilton/venues/6759">The Judge</a></td><td>Pints and 25% off shareables (eat in only)</td><td>Daily, 3-6&nbsp;PM</td><td>$8 pints</td><td>Hess Village / Augusta St</td></tr><tr><td><a href="/hamilton/venues/2261">Plank Restobar (Augusta)</a></td><td>Appy Hour: poke spoons and classic cocktails (dine in)</td><td>Mon-Fri, 2-5&nbsp;PM</td><td>$10 poke spoons and cocktails</td><td>Hess Village / Augusta St</td></tr><tr><td><a href="/hamilton/venues/6763">B-Side Social</a></td><td>Cocktails, 18&nbsp;oz draught, oysters</td><td>Daily, 4-6&nbsp;PM</td><td>$10 cocktails, $7 Budweiser, $2 oysters</td><td>Hess Village / Augusta St</td></tr><tr><td><a href="/hamilton/venues/6770">radius on Hess</a></td><td>Food items and cocktails</td><td>Daily, 3-5&nbsp;PM</td><td>$15 items and cocktails</td><td>Hess Village / Augusta St</td></tr><tr><td><a href="/hamilton/venues/2241">The James Public Eatery</a></td><td>18&nbsp;oz Social Lager draught</td><td>Sun-Thu, until 5&nbsp;PM</td><td>$5 lager</td><td>James Street North</td></tr><tr><td><a href="/hamilton/venues/6827">Malarkey</a></td><td>Lager, house wine, draft cocktails (call ahead)</td><td>5-7&nbsp;PM, Wed-Sat hours listed</td><td>$6 lager, $10 cocktails</td><td>Ottawa Street North</td></tr><tr><td><a href="/hamilton/venues/6778">Ottawa Street Local Pub and Venue</a></td><td>$2 off all pints</td><td>Mon-Fri, 3-6&nbsp;PM</td><td>$2 off</td><td>Ottawa Street North</td></tr><tr><td><a href="/hamilton/venues/6801">Déjà Vu Bar and Karaoke</a></td><td>Beer</td><td>Tue-Sun, 6-8&nbsp;PM</td><td>$4.99</td><td>Concession Street (Mountain)</td></tr><tr><td><a href="/hamilton/venues/2253">Brewer's Blackbird Brewery &amp; Kitchen</a></td><td>Barstool pints</td><td>Daily, 2-5&nbsp;PM</td><td>$5 pints</td><td>Ancaster</td></tr><tr><td><a href="/hamilton/venues/6773">Turtle Jack's Upper James</a></td><td>Draught, wine, margarita, shareables</td><td>Daily, 2-5&nbsp;PM and 8&nbsp;PM to close</td><td>$7 draught (October check)</td><td>Upper James (Mountain)</td></tr></tbody></table><p>Hamilton is bigger than its downtown. The City of Hamilton was incorporated on January 1, 2001 as the successor to six former municipalities: Ancaster, Dundas, Flamborough, Glanbrook, Hamilton and Stoney Creek (<a href="https://www.hamilton.ca/sites/default/files/2022-06/01-219-OfficeConsolidation06.15.2022.pdf">the City of Hamilton Act, 1999, as recited in the city's parks by-law 01-219</a>), so Ancaster, Dundas and Stoney Creek are covered below. According to TodaysTab's checks on October 31, 2026, 44 of the 139 active venues we track in Hamilton have a special with a stated day or time window, confidence of 0.7 or higher and a check within the last 45 days. The most common timed happy hour is 2 to 5&nbsp;PM, used by at least 6 venues. Five venues run a late-night window: The James Public Eatery, The Keg on Upper James, Turtle Jack's and both Ye Olde Squire pubs. The lowest confirmed beer price is $4.75 for domestic bottles on Fridays at Wingporium. Search results for Hamilton happy hour are mostly restaurant directory pages such as OpenTable's list; this guide adds days, times, prices and a check date for each venue.</p><h2>Hess Village and Augusta Street</h2><p>Downtown's pub strip: Hess Street South between Main Street West and King Street West is the city's best-known entertainment district, and Augusta Street, a short walk away, has a run of pubs.</p><p><strong><a href="/hamilton/venues/6759">The Judge (25 Augusta St)</a></strong> runs happy hour daily from 3 to 6&nbsp;PM with $8 pints and 25% off shareables, eat in only.</p><p><strong><a href="/hamilton/venues/2261">Plank Restobar (Augusta) (18 Augusta St)</a></strong> runs Appy Hour Monday to Friday, 2 to 5&nbsp;PM, with $10 poke spoons and $10 classic cocktails listed, dine in only. Check the Appy Hour menu for pint prices.</p><p><strong><a href="/hamilton/venues/6763">B-Side Social (17 Augusta St)</a></strong> has a daily 4 to 6&nbsp;PM menu: signature cocktails at $10, 18&nbsp;oz Budweiser or Bud Light draught at $7, Guinness at $9, half-price wine bottles and oysters of the day at $2 each.</p><p><strong><a href="/hamilton/venues/6770">radius on Hess (18 Hess St S)</a></strong> lists a daily 3 to 5&nbsp;PM happy hour menu of 10 food items at $15 each, with $15 cocktails and a 9&nbsp;oz pour of wine for the 6&nbsp;oz price. Tuesdays add $6 spritzes and craft beer, and Thursdays add $12 martinis.</p><h2>James Street North</h2><p>A restaurant and arts street running north from King Street toward the harbour, with taprooms and bars along it.</p><p><strong><a href="/hamilton/venues/2241">The James Public Eatery (229 James St N)</a></strong> runs a drink happy hour Sunday to Thursday until 5&nbsp;PM: 18&nbsp;oz Social Lager at $5, Budweiser or Bud Light at $6, a 20&nbsp;oz Guinness at $9 and 5&nbsp;oz Jackson-Triggs wine at $6. Shareables are 25% off after 9&nbsp;PM until the kitchen closes.</p><p><strong><a href="/hamilton/venues/6811">FARSIDE (288 James St N)</a></strong> has a daily 6 to 8&nbsp;PM drink special: $6 pints of lager, $6 pints of Purple seltzer and $9 Paper Planes.</p><h2>Downtown and Corktown: York Boulevard and Young Street</h2><p>Wing nights in the downtown core and in Corktown, the historic Irish neighbourhood east of James Street.</p><p><strong><a href="/hamilton/venues/6760">Iron Cow Public House (101 York Blvd)</a></strong> is inside the TD Coliseum complex and has Tuesday wing night from 5&nbsp;PM: 1&nbsp;lb of chicken wings for $10 with any beverage.</p><p><strong><a href="/hamilton/venues/6765">The Corktown Irish Pub (175 Young St)</a></strong> sells a 1&nbsp;lb wing special for $9.95 on Thursdays and a haddock fish and chips special for $15.49 on Fridays from 6:30 to 8:30&nbsp;PM.</p><h2>Locke Street</h2><p>A walkable stretch of restaurants and pubs on Locke Street South, west of downtown.</p><p><strong><a href="/hamilton/venues/6768">Ye Olde Squire, Downtown Hamilton (Locke St.) (225 Locke St S)</a></strong> runs happy hour daily from 2 to 5&nbsp;PM and again from 8&nbsp;PM to close, with pints, cocktails and shareables; the site lists no prices. Wednesdays are half-price bottles of wine, dine in only, and Sundays are buy one, get one 50% off one-piece fish and chips.</p><p><strong><a href="/hamilton/venues/6852">Bardō Locke St. (258 Locke St S)</a></strong> is better for wine than beer: half-price bottles of wine on Wednesdays from 11&nbsp;AM to close.</p><h2>Ottawa Street North</h2><p>A shopping street in the east end of the lower city, with a bar and a pub that run daily deals.</p><p><strong><a href="/hamilton/venues/6827">Malarkey (300 Ottawa Street North)</a></strong> lists a 5 to 7&nbsp;PM happy hour in TodaysTab's October check: Malarkey Lager and Light at $6, house red and white wine at $6 and draft cocktails at $10. The bar's site lists Wednesday to Saturday hours only, so call ahead.</p><p><strong><a href="/hamilton/venues/6778">Ottawa Street Local Pub and Venue (226 Ottawa Street North)</a></strong> takes $2 off all pints Monday to Friday from 3 to 6&nbsp;PM. Wing day is Monday and Thursday at $9.99 a pound, and Wednesdays are half off bottles of wine.</p><h2>East End: Barton, Cannon and Main Street East</h2><p>Neighbourhood taverns and bars with the lowest prices on this list.</p><p><strong><a href="/hamilton/venues/6766">Bernie's Tavern (1103 Cannon St E)</a></strong> sets a different deal each day: Sunday domestic beer buckets at $25 and $6 Caesars and mimosas, Monday 1&nbsp;lb of wings at $10, Tuesday $5 tacos, $5 Sol and $5 tequila, Friday fish fry at $18 with a $6 Fairweather High Grade draft, Saturday tavern cocktails at $10.95.</p><p><strong><a href="/hamilton/venues/6821">East End Social Bar &amp; Grill (1342 Main St E)</a></strong> runs happy hour daily from 11&nbsp;AM to 6&nbsp;PM: Molson bottles at $5, select tall boys at $5.75, domestic mini jugs at $9 and bar shots at $4.50.</p><p><strong><a href="/hamilton/venues/6819">Wingporium at the Prince Eddy (737 Barton St E)</a></strong> has domestic bottles at $4.75 on Fridays, a pound of wings with a beverage for $12 on Tuesdays and Killbeggan shots at $4.25 all day Saturday.</p><h2>North End: Burlington Street East</h2><p>The industrial strip near the harbour, north of downtown.</p><p><strong><a href="/hamilton/venues/6793">Collective Arts Hamilton (207 Burlington St E)</a></strong> lists happy hour Monday to Thursday from 4 to 6&nbsp;PM at its Burlington Street East taproom. It does not publish items or prices, so call to confirm.</p><h2>Hamilton Mountain</h2><p>Chain restaurants along Upper James Street and neighbourhood bars on Concession Street, above the escarpment.</p><p><strong><a href="/hamilton/venues/6773">Turtle Jack's Upper James (1180 Upper James St)</a></strong> runs happy hour daily from 2 to 5&nbsp;PM and again from 8&nbsp;PM to close. TodaysTab's October check lists Canadian or Coors Light draught at $7, Heineken at $8, house wine at $6, a Perfect Margarita at $6 and a classic burger at $15; see the venue's menu for current prices.</p><p><strong><a href="/hamilton/venues/6857">The Keg Steakhouse + Bar - Hamilton Mountain (1170 Upper James Street)</a></strong> lists happy hour in the bar and lounge (dine in) Monday to Friday from 4 to 5:30&nbsp;PM, Saturday and Sunday from 3 to 5&nbsp;PM, and every night from 9&nbsp;PM to close. Prices are on the location's page at thekeg.com.</p><p><strong><a href="/hamilton/venues/6780">Ye Olde Squire - Hamilton Mountain (Upper James) (1508 Upper James St)</a></strong> runs happy hour daily from 2 to 5&nbsp;PM and from 8&nbsp;PM to close with pints, cocktails and shareables. The venue site lists no prices; TodaysTab's October check recorded $2 off wine, prosecco, domestic beer, house rail and beer cocktails. Mondays are $10 for 1&nbsp;lb of wings.</p><p><strong><a href="/hamilton/venues/6801">Déjà Vu Bar and Karaoke (445 Concession St)</a></strong> sells beer for $4.99 from 6 to 8&nbsp;PM, Tuesday to Sunday (closed Mondays). Tuesday trivia cocktails are $9.99 and Thursday shots are $3.99.</p><h2>Ancaster</h2><p>A former town now part of the City of Hamilton, with pubs along Wilson Street.</p><p><strong><a href="/hamilton/venues/2253">Brewer's Blackbird Brewery &amp; Kitchen (375 Wilson Street E)</a></strong> has a barstool happy hour every day from 2 to 5&nbsp;PM: $5 pints and $1 an ounce for Chateau des Charmes wine. On Sundays a margherita pizza and a litre of beer is $25.</p><p><strong><a href="/hamilton/venues/1016">Brassie Pub (73 Wilson St W)</a></strong> lists a different deal most days: Monday $6 well drinks, Tuesday $6 Corona, Wednesday $7 domestic pints and half-price wings (dine in only), Thursday half-price appetizers (dine in only).</p><h2>Dundas and Stoney Creek</h2><p>Two more former towns, now parts of the city: Dundas west of downtown, and Stoney Creek on the east side.</p><p><strong><a href="/hamilton/venues/6795">Barrel Heart Brewing (104 King St W Unit 1, Dundas)</a></strong> lists half-priced wine by the glass on Wednesdays from 4 to 7&nbsp;PM, per TodaysTab's October check; call to confirm.</p><p><strong><a href="/hamilton/venues/6860">The Innsville Restaurant (1143 Hamilton Regional Road 8, Stoney Creek)</a></strong> takes bar rail shots and domestic pints down to $6 Monday to Friday from 2 to 5&nbsp;PM. Tuesday tall boys are $6.75 in the pub and Wednesday wines are $5.50 a glass in the pub, per TodaysTab's October check.</p><h2>What's not on this list</h2><p>We track The Ship (23 Augusta Street), The Grand Hamilton (69 Augusta Street), Doors Pub (56 Hess Street South) and 11:11 (150 James Street South) with no confirmed deal, so they are not listed. Handsome Dave's Neighbourhood Bar (61 Young Street) advertised half-price wings on Thursdays in a September 3 post, and we could not re-confirm it. Prime Steak + Raw Bar has a happy hour in our data, but it is in Burlington, outside the city, so we left it out.</p><h2>Frequently asked questions</h2><h3>What time is happy hour in Hamilton?</h3><p>The most common window is 2 to 5&nbsp;PM, used by at least 6 venues in TodaysTab's records as of October 31, 2026, including Plank Restobar, Turtle Jack's and Brewer's Blackbird. Others run 3 to 6&nbsp;PM (The Judge), 4 to 6&nbsp;PM (B-Side Social), 5 to 7&nbsp;PM (Malarkey, call ahead) and 6 to 8&nbsp;PM (Farside).</p><h3>Where is the cheapest beer in Hamilton?</h3><p>Wingporium at 737 Barton Street East lists domestic bottles at $4.75 on Fridays, and Déjà Vu at 445 Concession Street sells beer for $4.99 from 6 to 8&nbsp;PM, Tuesday to Sunday. For a pint, Brewer's Blackbird in Ancaster charges $5 daily from 2 to 5&nbsp;PM at the barstools.</p><h3>Which Hamilton bars have late-night happy hour?</h3><p>Five venues run a late window: The James Public Eatery (25% off shareables after 9&nbsp;PM, Sunday to Thursday), The Keg on Upper James (9&nbsp;PM to close daily), Turtle Jack's and both Ye Olde Squire pubs, on Locke Street and Upper James (8&nbsp;PM to close daily).</p><h3>Is there a happy hour in Hamilton on Sunday?</h3><p>Yes. The Judge runs $8 pints from 3 to 6&nbsp;PM on Sundays (eat in only), The James Public Eatery sells $5 Social Lager until 5&nbsp;PM, and Bernie's Tavern has $25 domestic beer buckets. Plank Restobar's happy hour is Monday to Friday only, so it does not run on Sundays.</p><h3>Is happy hour legal in Ontario?</h3><p>Yes. The AGCO removed its ban on the terms "Happy Hour" and "Cheap Drinks" in 2019. Its guidelines still prohibit "2 for 1 drinks" and "every 3rd drink is $2" promotions, and require that <a href="https://www.agco.ca/en/alcohol/appendix-2-registrars-guidelines-advertising-and-promotion/pricing-and-promotion-liquor">drink prices and promotions be responsible in nature</a>. Bars therefore discount by price or time.</p><h3>Are Ancaster, Dundas and Stoney Creek part of Hamilton?</h3><p>Yes. Ancaster, Dundas, Flamborough, Glanbrook and Stoney Creek merged with the old City of Hamilton on January 1, 2001. This guide includes Brewer's Blackbird and Brassie Pub in Ancaster, Barrel Heart in Dundas and The Innsville in Stoney Creek. Burlington is a separate city and is not included.</p><h2>More Hamilton deals and nearby guides</h2><p>This guide is a snapshot from October 31, 2026; the live <a href="/hamilton">Hamilton page</a> is always current. See what is on tonight with the <a href="/hamilton/wednesday">Wednesday</a>, <a href="/hamilton/thursday">Thursday</a> and <a href="/hamilton/friday">Friday</a> pages, read <a href="/hamilton/blog/how-we-verify-every-special">how we verify every special</a>, browse the <a href="/hamilton/blog">Hamilton blog</a>, or tell us about a missing deal on the <a href="/hamilton/submit">submit page</a>. Other TodaysTab happy hour guides: <a href="/kelowna/blog/happy-hours-kelowna-2026">Kelowna</a>, <a href="/edmonton/blog/happy-hours-edmonton-2026">Edmonton</a>, <a href="/calgary/blog/happy-hours-calgary">Calgary</a>, <a href="/ottawa/blog/happy-hours-ottawa">Ottawa</a>, <a href="/halifax/blog/happy-hours-halifax">Halifax</a> and <a href="/barrie-simcoe-county/blog/happy-hours-barrie">Barrie</a>.</p>
`,
  },
  {
    slug: "happy-hours-halifax",
    category: "Guide",
    regions: ["halifax"],
    title: "Halifax Happy Hours 2026: 27 Spots With Deals",
    metaDescription:
      "Halifax happy hour 2026: 27 spots with deals by neighbourhood, from $1.25 beers to $12 cocktails. Days, times and prices checked October 31.",
    publishedAt: "2026-10-31",
    excerpt:
      "Halifax happy hour most often runs 4-6 PM, and Little Fish Wine Bar lists oysters at $1.50 each daily from 4 to 5 PM.",
    contentHtml: `
<p>Quick answer: Halifax happy hour most often runs 4-6&nbsp;PM, a window that 7 of the 31 venues with a happy-hour deal in TodaysTab's data use as of October 31, 2026. Listed prices start at $1.25 beers on one student night and $1.50 oysters, and reach $12 cocktails. Downtown, around Argyle, Grafton and Barrington streets, has the most deals. This guide covers 27 venues.</p>
<p>Last verified October 31, 2026. Where a venue's own site and our records differ, or a venue publishes no times or prices, we say so, and you should call ahead. We re-check the list monthly.</p>
<table><thead><tr><th>Venue</th><th>Deal</th><th>Days and times</th><th>Price</th><th>Neighbourhood</th></tr></thead><tbody>
<tr><td><a href="/halifax/venues/7991">Highwayman</a></td><td>Oysters, minimum order of six</td><td>Mon-Sat, 4-5&nbsp;PM</td><td>$3 each</td><td>Downtown (Barrington Street)</td></tr>
<tr><td><a href="/halifax/venues/7981">HUX Bar &amp; Bistro</a></td><td>Classic cocktails and draught beer</td><td>Tue-Sun, 4-6&nbsp;PM</td><td>$10 and $6</td><td>Downtown (Barrington Street)</td></tr>
<tr><td><a href="/halifax/venues/7993">Bar Sofia</a></td><td>Regular or spicy margaritas</td><td>Daily, 4-6&nbsp;PM</td><td>$8</td><td>Waterfront (Queen's Marque)</td></tr>
<tr><td><a href="/halifax/venues/7989">Seaport Social</a></td><td>Draught beer and house wine, dine-in only</td><td>Daily, 4-6&nbsp;PM</td><td>$5 and $6</td><td>Downtown South (Hollis Street)</td></tr>
<tr><td><a href="/halifax/venues/7977">The Duke's Public House</a></td><td>Cocktails and appetizers</td><td>Daily, 4-6&nbsp;PM</td><td>$2 off, 20% off</td><td>North End (Gottingen Street)</td></tr>
<tr><td><a href="/halifax/venues/7978">The Loose Cannon</a></td><td>Domestic bottles and highballs</td><td>Daily, 4-7&nbsp;PM</td><td>$4.50</td><td>Downtown (Argyle Street)</td></tr>
<tr><td><a href="/halifax/venues/8029">Little Fish Wine Bar</a></td><td>Oysters, drink purchase required</td><td>Daily, 4-5&nbsp;PM</td><td>$1.50 each</td><td>Downtown (Argyle Street)</td></tr>
<tr><td><a href="/halifax/venues/8065">Café Lunette</a></td><td>Wine, cocktails and bar bites</td><td>Daily, 3-6&nbsp;PM</td><td>$10 each</td><td>Waterfront (Lower Water Street)</td></tr>
</tbody></table>
<p>Halifax Regional Municipality counted 439,819 residents in the 2021 census, up 9.1% from 2016, according to <a href="https://www12.statcan.gc.ca/census-recensement/2021/as-sa/fogs-spg/page.cfm?lang=E&amp;topic=1&amp;dguid=2021A00051209034">Statistics Canada</a>. According to TodaysTab's checks on October 31, 2026, we track 153 active venues in the Halifax area. 41 have at least one verified special with a stated day or time window, and 31 of those carry a happy-hour deal. The most common stated window is 4-6&nbsp;PM (7 venues). Five venues run drink specials from 9&nbsp;PM or later. Friday has happy-hour deals at 29 of those 31 venues, Monday at 22.</p>
<h2>Downtown: Argyle, Grafton and Granville</h2><p>The densest strip of pubs on the peninsula, close to the waterfront and the Grand Parade.</p>
<p><strong><a href="/halifax/venues/8048">Bitter End Martini Bar &amp; Restaurant (1572 Argyle Street)</a></strong> runs Monday and Friday to Sunday, 4-7&nbsp;PM (the bar is closed Tuesday to Thursday), with domestic draught at $5.99 and craft draught at $6.99, per its site.</p>
<p><strong><a href="/halifax/venues/7978">The Loose Cannon (1566 Argyle Street)</a></strong> runs daily 4-7&nbsp;PM: domestic bottles and highballs $4.50, imported bottles $5.50, 1&nbsp;oz cocktails $5, 20&nbsp;oz domestic draught $6.50, imported $7.50. Wine is $2 off a glass and $10 off a bottle. The bar's site does not list these, so call ahead at 902-407-8797.</p>
<p><strong><a href="/halifax/venues/7994">The Stubborn Goat Gastropub (1580 Argyle Street)</a></strong> has a Sunday to Thursday 2-5&nbsp;PM happy hour: well shots $5, house wine $6, local draught $7 and 20% off appetizers. On Wednesdays in that window, a 20&nbsp;oz Killick lager with 1&nbsp;lb of wings is $20. Later brewery nights are $7 pints: Nine Locks Thursday from 7&nbsp;PM, Propeller Friday and Garrison Saturday from 8&nbsp;PM. The venue's site lists no happy hour, so treat this as TodaysTab's October data.</p>
<p><strong><a href="/halifax/venues/8029">Little Fish Wine Bar (1740 Argyle Street)</a></strong> has oysters at $1.50 each daily 4-5&nbsp;PM with a drink purchase, per TodaysTab's October 24 check. Its site links an Oyster Happy Hour page, but we could not read a price or time there, so confirm by phone at 902-422-4421.</p>
<p><strong><a href="/halifax/venues/7984">Bearly's House of Blues &amp; Ribs (1579 Grafton Street)</a></strong> rotates by night, per TodaysTab's October 24 check: Monday 6-8&nbsp;PM Bear Brew $5.75, then Oland draught $6.50 until close; Tuesday from 7&nbsp;PM Oland Export draught $6.50; Wednesday and Thursday from 7&nbsp;PM $6 for draught or well shots; Friday 4-7&nbsp;PM $5 off wine bottles; weekends until 5&nbsp;PM Caesars or mimosas $7; Sunday from 7&nbsp;PM $2 off wine and whiskey.</p>
<p><strong><a href="/halifax/venues/8037">Niche Lounge (1645 Granville Street)</a></strong> lists, Tuesday to Saturday from 4&nbsp;PM and Sunday from 1&nbsp;PM (closed Mondays), well shots $5.50, 8&nbsp;oz house wine $8, 20&nbsp;oz draught $6.25 and select 2&nbsp;oz cocktails $12, plus half-price select appetizers 4-6:30&nbsp;PM. Its own site shows only $7 Good Robot 473&nbsp;ml cans, so call to confirm the rest.</p>
<p><strong><a href="/halifax/venues/7979">Roxbury Urban Dive Bar (1743 Grafton Street)</a></strong> advertises Thursday student nights and late-night drink specials. The prices come from TodaysTab's October 24 check of its banners: Thursday $3.50 drinks, $1.25 beers and a $1 pizza slice, and Friday and Saturday from 10&nbsp;PM $2.50 drinks with a $5 cover before 11&nbsp;PM. Its site shows no prices, so confirm before you go.</p>
<p><strong><a href="/halifax/venues/5524">The Dome (1739 Grafton Street)</a></strong> runs Friday and Saturday 10&nbsp;PM to 3:30&nbsp;AM with $2.50 singles, $5 doubles and $11 mini pitchers, per TodaysTab's October check.</p>
<p><strong><a href="/halifax/venues/5527">Pacifico (5171 George Street)</a></strong> lists happy hour Friday and Saturday 4-8&nbsp;PM and 11&nbsp;PM to 2&nbsp;AM. Its site also mentions Thursday, but its posted hours show only Friday and Saturday, so call ahead. It publishes no prices we could read.</p>
<h2>Downtown: Barrington Street, Market Street and Hollis Street</h2><p>Barrington is the cocktail and oyster street, with several kitchens that open at 4&nbsp;PM.</p>
<p><strong><a href="/halifax/venues/7991">Highwayman (1673 Barrington Street)</a></strong> runs 4-5&nbsp;PM Monday to Saturday in our data (its site says daily): oysters $3 each with a minimum of six, Americano or Aperol Spritz $10, Tom Collins or Mojito $12, cava $12 a glass or $50 a bottle, and $35 snack or seafood platters. The site lists the hour but not these prices.</p>
<p><strong><a href="/halifax/venues/7981">HUX Bar &amp; Bistro (1533 Barrington Street)</a></strong> serves $10 classic cocktails and $6 draught beer 4-6&nbsp;PM, Tuesday to Sunday by its posted hours (its header says every day, so confirm on Mondays). Its site lists late-night hours of 11&nbsp;PM to 2&nbsp;AM on Friday and Saturday.</p>
<p><strong><a href="/halifax/venues/8081">Barrington Steakhouse &amp; Oyster Bar (1662 Barrington Street)</a></strong> has "Tip and Sip" Monday to Saturday 4-6&nbsp;PM: six oysters and a glass of bubbly for $25, according to TodaysTab's October 27 check. The site mentions the promo without times or price, so call 902-407-5001.</p>
<p><strong><a href="/halifax/venues/5563">LevelBar (1725 Market Street)</a></strong>, in the Prince George Hotel, lists daily 4:30-6:30&nbsp;PM: 16&nbsp;oz local tap $6.50, sangria $8, 6&nbsp;oz wines $8, mussels and fries $12, nachos $14, wings $13, per TodaysTab's October 28 check. The hotel's page does not show the menu, so call ahead.</p>
<p><strong><a href="/halifax/venues/7989">Seaport Social (1181 Hollis Street)</a></strong>, in the Westin Nova Scotian, lists a daily 4-6&nbsp;PM happy hour, dine-in only, with $5 draught and $6 house wine, per its OpenTable listing and TodaysTab's October 24 check.</p>
<h2>Waterfront: Lower Water Street</h2><p>Queen's Marque and the boardwalk sit at the foot of the downtown grid, with patios when the weather allows.</p>
<p><strong><a href="/halifax/venues/7993">Bar Sofia (1709 Lower Water Street)</a></strong> runs $8 regular or spicy margaritas daily 4-6&nbsp;PM, and its site shows the same. On Tuesdays margaritas are $8 all day and tacos are $12 for three or $4.50 each, per TodaysTab's October 28 check.</p>
<p><strong><a href="/halifax/venues/8065">Café Lunette (1741 Lower Water Street)</a></strong> lists daily 3-6&nbsp;PM: $10 wine, $10 cocktails, $10 bar bites and a $10 flute with frites, plus $6 frites until 5&nbsp;PM, per TodaysTab's October 27 check. Wednesdays are 50% off bottles from the wine list.</p>
<p><strong><a href="/halifax/venues/8025">Peacock Wine Bar (1715 Lower Water Street)</a></strong> runs happy hour Tuesday to Saturday, from opening at 4&nbsp;PM until 6&nbsp;PM (closed Sunday and Monday), with local wines and cocktail specials. Burnside Toller Lite is $6 and Stillwell Stilly Pils is $7, per TodaysTab's October 25 check.</p>
<p><strong><a href="/halifax/venues/2292">Salt + Ash Beach House (1741 Lower Water Street)</a></strong> lists $12 signature cocktails, $7 glasses of wine, $1 off Nova Scotia craft beer and $6 bar rail drinks on its site. The site gives different times in different places (2-5&nbsp;PM and from 9&nbsp;PM to close daily; 2-6&nbsp;PM with $5 beers; or Tuesday to Friday from 9&nbsp;PM and Saturday and Sunday 2-5&nbsp;PM), so call 902-334-5999 to confirm.</p>
<h2>Spring Garden Road</h2><p>The shopping street near Victoria Park, with two pubs that mix late nights and weekday discounts.</p>
<p><strong><a href="/halifax/venues/8022">Kai Brady's | Fancy Dive Bar (5679 Spring Garden Road)</a></strong> sells $6 pints of Pabst from 9&nbsp;PM to close daily, per TodaysTab's October 29 check; its site lists no specials.</p>
<p><strong><a href="/halifax/venues/1472">Your Father's Moustache (5686 Spring Garden Road)</a></strong> runs Monday to Friday 4-6&nbsp;PM discounts on domestic bottles, shots and Nine Locks, with no amounts posted, and Nine Locks pints are $7 all day Sunday, per TodaysTab's October 23 check. Call ahead.</p>
<h2>North End: Gottingen Street and Agricola Street</h2><p>North of Citadel Hill, Gottingen and Agricola are the independent-bar streets, with a distillery and a taproom among them.</p>
<p><strong><a href="/halifax/venues/7977">The Duke's Public House (2057 Gottingen Street)</a></strong> runs $2 off cocktails and 20% off appetizers daily 4-6&nbsp;PM, and its site shows the deal.</p>
<p><strong><a href="/halifax/venues/7980">Backlot HFX (2103 Gottingen Street)</a></strong> has happy hour daily 6-9&nbsp;PM with two free pool tables. It posts no prices.</p>
<p><strong><a href="/halifax/venues/8003">Propeller Brewing Company Gottingen Tap Room (2015 Gottingen Street)</a></strong> takes $1 off pints Monday to Friday 3-5&nbsp;PM, and $1 off growlers on Wednesdays, per TodaysTab's October 29 check.</p>
<p><strong><a href="/halifax/venues/8079">Compass Distillers (2533 Agricola Street)</a></strong> lists $10 cocktails 5-7&nbsp;PM Sunday and Tuesday to Saturday, including an Old Fashioned, Gin &amp; Tonic, Moscow Mule and Daiquiri. We last checked on October 9 and the site does not show the deal, so call 902-446-0234.</p>
<p><strong><a href="/halifax/venues/8026">Eliot &amp; Vine (2305 Clifton Street)</a></strong> (at Cunard) runs happy hour Tuesday to Sunday, 4-5:30&nbsp;PM, with buck-a-shuck oysters (limit eight, with a menu item) per its site. TodaysTab's October check also lists $7 wine and $7 beer. It is closed Mondays.</p>
<h2>Bedford and Dartmouth</h2><p>Our data is thin across the harbour: one Dartmouth pub and one Bedford taproom have verified weekly deals.</p>
<p><strong><a href="/halifax/venues/8012">Propeller Brewing Company Bedford Tap Room (1225 Bedford Highway, Bedford)</a></strong> takes $1 off pints Monday to Friday 3-5&nbsp;PM, and sells $6 pints of cerveza and black stout all day Sunday, per TodaysTab's October 27 check. Call ahead.</p>
<p><strong><a href="/halifax/venues/1484">Battery Park Beer Bar &amp; Eatery (62 Ochterloney Street, Dartmouth)</a></strong> sells $10 wings every Sunday from open to close with any beverage. We last checked on September 29 and the pub's site does not list it, so confirm before you go.</p>
<h2>What's not on this list</h2>
<p>The <a href="https://tasteofnovascotia.com/?p=27275">Taste of Nova Scotia happy hour guide</a> was published October 22, 2026 and lists 16 venues by weekly schedule, but does not say when each deal was last checked. The venues from it that we cannot confirm this month include Agricola Street Brasserie, Bramoso Pizzeria and Beer Bar, Harbour City Bar &amp; Grill, Morris East, Obladee Wine Bar, Primal Kitchen, SHUCK Seafood + Raw Bar, Tempo Food + Drink and The Press Gang. We track Lot Six Bar &amp; Restaurant, The Split Crow Pub and Durty Nelly's Irish Pub, but none has a current verified happy-hour window in our data. Brooklyn Warehouse, which that guide also lists, closed on March 29, 2025, per Global News. We add the checked date, the day-by-day window and the posted price.</p>
<h2>Frequently asked questions</h2>
<h3>What time is happy hour in Halifax?</h3><p>Most Halifax happy hours run 4-6&nbsp;PM, the stated window at 7 venues in TodaysTab's October 31, 2026 data. Others differ: Highwayman runs 4-5&nbsp;PM, Propeller takes $1 off pints 3-5&nbsp;PM on weekdays, Salt + Ash starts at 2&nbsp;PM, and The Loose Cannon runs until 7&nbsp;PM.</p>
<h3>Where is the cheapest happy hour in Halifax?</h3><p>On price per drink, Roxbury lists $1.25 beers on Thursdays, and Roxbury and The Dome list $2.50 drinks on Friday and Saturday nights from 10&nbsp;PM. For an early evening, The Loose Cannon sells $4.50 domestic bottles and highballs daily 4-7&nbsp;PM. Roxbury's deal is in our October data only, so call ahead.</p>
<h3>Which Halifax bars have late-night happy hour?</h3><p>Five venues run specials from 9&nbsp;PM or later: Kai Brady's with $6 Pabst pints from 9&nbsp;PM, Salt + Ash (its site lists a window from 9&nbsp;PM), Roxbury on Friday and Saturday from 10&nbsp;PM, The Dome 10&nbsp;PM to 3:30&nbsp;AM on those nights, and Pacifico 11&nbsp;PM to 2&nbsp;AM on Friday and Saturday.</p>
<h3>Where can I get cheap oysters at happy hour in Halifax?</h3><p>Little Fish Wine Bar lists $1.50 oysters daily 4-5&nbsp;PM with a drink purchase, so call to confirm. Highwayman charges $3 each with a minimum of six, 4-5&nbsp;PM Monday to Saturday. Barrington Steakhouse offers six oysters and a glass of bubbly for $25, Monday to Saturday 4-6&nbsp;PM. All three oyster prices come from our October checks, and only Barrington Steakhouse's site mentions its promo.</p>
<h3>Is there a happy hour on Sunday in Halifax?</h3><p>Yes. 25 of the 31 happy-hour venues in our data have a deal on Sundays. Examples: Bar Sofia margaritas $8 and Duke's cocktails $2 off, both 4-6&nbsp;PM, Bearly's $7 Caesars and mimosas until 5&nbsp;PM, and Compass Distillers $10 cocktails 5-7&nbsp;PM. Our data lists no Sunday deal at Highwayman or Barrington Steakhouse.</p>
<h3>How do I know these Halifax deals are current?</h3><p>TodaysTab lists a special only if it has a stated day or time window, a confidence score of 0.7 or higher and a check within 45 days of October 31, 2026. Competing lists rarely show when each deal was last checked. Where a venue's own site disagrees with our record, this page says so, and you should call ahead.</p>
<h2>More Halifax deals and other city guides</h2>
<p>This post is a snapshot, and the live <a href="/halifax">Halifax page</a> is current. See <a href="/halifax/friday">Friday</a>, <a href="/halifax/thursday">Thursday</a> and <a href="/halifax/sunday">Sunday</a> deals, browse the <a href="/halifax/blog">Halifax blog</a>, read <a href="/halifax/blog/how-we-verify-every-special">how we verify every special</a>, or <a href="/halifax/submit">submit a venue or correction</a>. Other guides: <a href="/kelowna/blog/happy-hours-kelowna-2026">Kelowna</a>, <a href="/edmonton/blog/happy-hours-edmonton-2026">Edmonton</a>, <a href="/calgary/blog/happy-hours-calgary">Calgary</a>, <a href="/ottawa/blog/happy-hours-ottawa">Ottawa</a>, <a href="/hamilton/blog/happy-hours-hamilton">Hamilton</a> and <a href="/barrie-simcoe-county/blog/happy-hours-barrie">Barrie</a>.</p>
`,
  },
  {
    slug: "happy-hours-barrie",
    category: "Guide",
    regions: ["barrie-simcoe-county"],
    title: "Barrie Happy Hours 2026: 21 Spots With Deals",
    metaDescription:
      "Barrie happy hours 2026: 21 Barrie and Simcoe County spots with deals by area, from a $3.50 beer to 70 cent wings, with days, times and prices.",
    publishedAt: "2026-10-31",
    updatedAt: "2026-10-31",
    excerpt:
      "TodaysTab checked 21 Barrie and Simcoe County venues on October 31, 2026, and the lowest confirmed drink is a $3.50 Pabst Blue Ribbon on Saturdays at Lockeroom.",
    contentHtml: `
<p>Quick answer: Barrie happy hours mostly run 2 to 5&nbsp;PM, with drinks from $3.50 to $7 and tacos, wings and apps at $3.99 to $12. The south end around Park Place has the most chain restaurants, downtown Dunlop Street has the pubs. As of October 31, 2026, TodaysTab lists 21 Barrie and Simcoe County spots with a checked deal.</p>
<p>Last verified October 31, 2026. Where a venue's own site and our records differ, or a venue publishes no times or prices, we say so, and you should call ahead. We re-check the list monthly.</p>
<table>
<thead><tr><th>Venue</th><th>Deal</th><th>Days and times</th><th>Price</th><th>Neighbourhood</th></tr></thead>
<tbody>
<tr><td><a href="/barrie-simcoe-county/venues/4517">The Canadian Brewhouse</a></td><td>Stein of Bud Light, tacos, chips and queso</td><td>Mon-Sat 2-6&nbsp;PM, plus 9&nbsp;PM to close</td><td>$3.99</td><td>Park Place</td></tr>
<tr><td><a href="/barrie-simcoe-county/venues/1573">McReilly's Public House</a></td><td>1&nbsp;oz bar rail or 16&nbsp;oz beer</td><td>Mon-Thu 3-7&nbsp;PM</td><td>$5</td><td>Downtown</td></tr>
<tr><td><a href="/barrie-simcoe-county/venues/4524">Tequilazzo</a></td><td>Tacos, tequila shots, domestic beer</td><td>Daily 12-4&nbsp;PM</td><td>$5</td><td>North end</td></tr>
<tr><td><a href="/barrie-simcoe-county/venues/4535">Perfect SZN</a></td><td>Wings and boneless (beverage required)</td><td>Mon and Thu</td><td>$0.99</td><td>Anne Street North</td></tr>
<tr><td><a href="/barrie-simcoe-county/venues/4510">Lockeroom</a></td><td>Pabst Blue Ribbon</td><td>Saturday</td><td>$3.50</td><td>North end</td></tr>
<tr><td><a href="/barrie-simcoe-county/venues/4533">British Arms Pub</a></td><td>10 wings (beverage required)</td><td>Tue and Thu 11&nbsp;AM-1&nbsp;AM</td><td>$12</td><td>Downtown</td></tr>
<tr><td><a href="/barrie-simcoe-county/venues/1086">The Social Bar &amp; Lounge</a></td><td>Coors Light 20&nbsp;oz, house drink 16&nbsp;oz</td><td>Mon-Fri 2-5&nbsp;PM</td><td>$5 to $6.50</td><td>Orillia</td></tr>
<tr><td><a href="/barrie-simcoe-county/venues/4608">ATLAS Steak + Fish</a></td><td>Cocktails and house wine</td><td>Wed-Sun 4-5&nbsp;PM and 9-10&nbsp;PM</td><td>$9.50</td><td>Rama</td></tr>
</tbody>
</table>
<p>Ontario lets bars change drink prices by time of day, within <a href="https://www.agco.ca/en/alcohol/appendix-2-registrars-guidelines-advertising-and-promotion/pricing-and-promotion-liquor">Alcohol and Gaming Commission of Ontario limits</a>. According to TodaysTab's checks on October 31, 2026, we track 116 active venues across Barrie and Simcoe County and 31 have a recent, confident special with a stated day or time. The most common happy hour window is 2 to 5&nbsp;PM, at four venues. Among the venues listed here, four run a window from 9&nbsp;PM: The Canadian Brewhouse, Moxies, The Keg and ATLAS. The lowest drink price we have confirmed is a $3.50 Pabst Blue Ribbon on Saturdays at Lockeroom. What is running today is on the <a href="/barrie-simcoe-county">Barrie and Simcoe County specials page</a>.</p>

<h2>Downtown Barrie</h2>
<p>Dunlop Street East is Barrie's downtown pub strip, near Kempenfelt Bay. <a href="https://www.tourismbarrie.com/eat/downtown-barrie">Tourism Barrie's downtown dining list</a> lists the pubs below.</p>
<p><strong><a href="/barrie-simcoe-county/venues/4533">British Arms Pub (29 Dunlop St E)</a></strong> lists Tuesday and Thursday wing day on its own site, so call to confirm the price. According to TodaysTab's October check, 10 wings are $12 from 11&nbsp;AM to 1&nbsp;AM, Friday brings two haddock and fish dinners for $28, and Saturday bottomless mimosas are $24 from 11&nbsp;AM to 2&nbsp;PM. Wings and dinners need a drink purchase and no takeout.</p>
<p><strong><a href="/barrie-simcoe-county/venues/1573">McReilly's Public House (82 Dunlop St E)</a></strong> runs the "Steal of the Deal" Monday to Thursday, 3 to 7&nbsp;PM, according to TodaysTab's October check: $5 for a 1&nbsp;oz bar rail pour, $5 for a 16&nbsp;oz McReilly's Lager or Sleeman, and $10 for food such as fried pickles or a cheeseburger. The pub's own site does not show this deal, so call before you go.</p>
<p><strong><a href="/barrie-simcoe-county/venues/1570">Donaleigh's Irish Public House (28 Dunlop St E)</a></strong> has $30 bottles of wine every Thursday, according to TodaysTab's October check. The pub's site lists menus but not this deal, so call (705) 252-7733 to confirm.</p>

<h2>North end and west side: Anne Street, Cundles Road, Bayfield Street and Cedar Pointe</h2>
<p>Tourism Barrie files Lockeroom, One Eyed Jack and Tequilazzo under its North End dining list.</p>
<p><strong><a href="/barrie-simcoe-county/venues/4535">Perfect SZN (353 Anne St N)</a></strong> lists $0.99 wings and boneless in orders of 10 with a beverage on its site. According to TodaysTab's October check that runs Monday and Thursday, with $7 domestic pints those days, $6 tall cans on Tuesday, $7 Keith's pints and $6.50 house wine on Wednesday, $6 Corona and Modelo on Friday, a $9 Stella Artois chalice on Saturday, and happy hour all day Sunday with $6.50 Caesars and $7 craft pints. Call to confirm.</p>
<p><strong><a href="/barrie-simcoe-county/venues/4510">Lockeroom (201 Cundles Rd E)</a></strong> posts a weekly list that matches our records. Friday: $25 buckets of four cans. Saturday: $4.50 Old Style Pilsner, $3.50 Pabst Blue Ribbon and a $13 rib dinner. Sunday: $4 Caesars and the $13 rib dinner. Thursday: a $6 burger with featured tall cans. The site shows a Wednesday hot dog at $5 in its list and $4 in its banner, so check.</p>
<p><strong><a href="/barrie-simcoe-county/venues/4513">One Eyed Jack Restaurant &amp; Bar (165 Wellington St W)</a></strong> pours $5.50 20&nbsp;oz pints (local craft and selected domestic) daily from 11&nbsp;AM to 5&nbsp;PM, with half-price wings on Monday, $12 wings and fries on Thursday and a $20 rib and wing combo on Friday. The chain's specials page does not name a location, and another page on the site lists a daily 2 to 4&nbsp;PM happy hour, so ask the Barrie staff which applies.</p>
<p><strong><a href="/barrie-simcoe-county/venues/4524">Tequilazzo (15 Cedar Pointe Dr, Unit 18)</a></strong> runs a daily happy hour from 12 to 4&nbsp;PM, according to TodaysTab's October check: $5 meat tacos, $5 tequila shots, $5 domestic beer, $6 margaritas, $9.90 wings and a $25 bucket of five beers. Its specials page is an image we could not read, so call (705) 558-4065.</p>
<p><strong><a href="/barrie-simcoe-county/venues/4529">The Iron Skillet (534 Bayfield St, Unit C)</a></strong> offers half-price apps with a beverage on weekdays from 2:30 to 5&nbsp;PM, plus $6 margaritas on Monday, according to TodaysTab's October check. Its site shows no prices for these, so treat them as unconfirmed.</p>
<p><strong><a href="/barrie-simcoe-county/venues/4583">Symposium Cafe Restaurant (307 Cundles Rd E)</a></strong> lists $7 martinis and mules on Wednesday and 50 per cent off select pitchers on Saturday on its company-wide specials page. TodaysTab's October check also records half-off pitchers on Monday. Most specials need a beverage purchase.</p>

<h2>Yonge Street, Anne Street South and Bayview Drive</h2>
<p>Tourism Barrie describes its <a href="https://www.tourismbarrie.com/eat/south-end">South End dining area</a> as just south of Essa Road, with casual and family-friendly restaurants. It lists Barnstormer and Tiff's there. Cheer's is on Bayview Drive.</p>
<p><strong><a href="/barrie-simcoe-county/venues/1575">Barnstormer Brewing &amp; Distilling (384 Yonge St)</a></strong> runs Hoppy Hour daily from 3 to 5&nbsp;PM with half-price appetizers, $7 pints and $6 wine, according to TodaysTab's October check. Sunday adds half-price wings and $5 Caesars. The brewery's site lists hours but not these deals.</p>
<p><strong><a href="/barrie-simcoe-county/venues/4536">Cheer's Bar &amp; Grill (220 Bayview Dr)</a></strong> has $6 signature Caesars all day Sunday and a $8 9&nbsp;oz glass of wine on Wednesday. Both match the bar's own site, which also lists wings at 70 cents each on Monday and Thursday, dine-in only.</p>
<p><strong><a href="/barrie-simcoe-county/venues/4522">Tiff's Restaurant &amp; Sports Bar (29 Anne St S)</a></strong> lists a Sunday Caesar or screwdriver at $5.75, Tuesday wings and fries for $14.95 (in house only) and a Wednesday domestic bottle and burger for $19.95, according to TodaysTab's October check. The bar's site shows no prices for these, so call (705) 727-9060.</p>

<h2>Park Place and Mapleview: the chain restaurant cluster</h2>
<p>Park Place Boulevard and Mapleview Drive hold the biggest group of chains. All six below are listed on Tourism Barrie's South End dining page, Moxies in the main list and the rest under More Dining.</p>
<p><strong><a href="/barrie-simcoe-county/venues/4517">The Canadian Brewhouse (125 Park Pl Blvd)</a></strong> runs happy hour Monday to Saturday 2 to 6&nbsp;PM and again from 9&nbsp;PM to close, with prices starting at $3.99. That is according to the chain's company-wide happy hour page and TodaysTab's October check, whose Barrie records match it: a 315&nbsp;mL stein of Bud Light $3.99, a 530&nbsp;mL tankard $7.99, 6&nbsp;oz house wine $5.99, highballs $4.99 and tacos $3.99.</p>
<p><strong><a href="/barrie-simcoe-county/venues/4609">The Keg Steakhouse + Bar (110 Concert Way, Unit 1)</a></strong> lists happy hour Monday to Friday, 4 to 6&nbsp;PM and from 9&nbsp;PM to close, in the bar and lounge. We found no prices on the site, so we quote none.</p>
<p><strong><a href="/barrie-simcoe-county/venues/4527">Milestones (150 Park Place Blvd)</a></strong> lists happy hour on its Barrie page as daily 3 to 6&nbsp;PM and 9&nbsp;PM to close (to 10&nbsp;PM Monday to Thursday, 11&nbsp;PM Friday and Saturday, none Sunday). The page shows no prices.</p>
<p><strong><a href="/barrie-simcoe-county/venues/4525">Moxies Barrie Park Place (139 Park Place Blvd)</a></strong> runs happy hour daily from 2 to 5&nbsp;PM and from 9&nbsp;PM to close, dine-in only, according to TodaysTab's October check. Moxies lists this location as newly opened in 2026, and we found no prices.</p>
<p><strong><a href="/barrie-simcoe-county/venues/4523">Scaddabush Italian Kitchen &amp; Bar (129 Park Pl Blvd)</a></strong> runs weekday happy hour from 2 to 5&nbsp;PM, according to TodaysTab's October check: $6 glasses of sangria and spritz cocktails, $2 off 18&nbsp;oz import draught and $5 rosemary fries. The company site did not show the happy hour menu.</p>
<p><strong><a href="/barrie-simcoe-county/venues/4518">Jack Astor's + Freida's Beverage Kitchen (70 Mapleview Dr W)</a></strong> advertises select beer, wine and cocktails for $6. TodaysTab's October record puts that at 2 to 5&nbsp;PM daily. The site gives no times, so confirm them.</p>

<h2>Beyond Barrie: Orillia, Rama and Alliston</h2>
<p>Our data covers three spots outside Barrie.</p>
<p><strong><a href="/barrie-simcoe-county/venues/1086">The Social Bar &amp; Lounge (2 Front St N, Orillia)</a></strong> took over the former Fionn MacCool's waterfront space. Its menu lists happy hour Monday to Friday 2 to 5&nbsp;PM and daily from 9:30&nbsp;PM, dine-in only: Coors Light 20&nbsp;oz $6.50, Heineken $9, house drink 16&nbsp;oz $5, house wine $7 and a four-bottle bucket $24. The menu is company-wide and does not name Orillia, so confirm.</p>
<p><strong><a href="/barrie-simcoe-county/venues/4608">ATLAS Steak + Fish (5899 Rama Rd, Casino Rama)</a></strong> runs happy hour Wednesday to Sunday, 4 to 5&nbsp;PM and 9 to 10&nbsp;PM: $9.50 cocktails according to TodaysTab's October check. Older listings also mention discounted draft, bites and half-price oysters, which we could not confirm, so call ahead. Casino Rama's pages list the 4 to 5&nbsp;PM window, and an older OpenTable listing shows other times.</p>
<p><strong><a href="/barrie-simcoe-county/venues/4549">Barnstormer Brew Pub &amp; Bottle Shop (265 King St N, Alliston)</a></strong> runs Hoppy Hour Wednesday to Saturday, 3 to 5&nbsp;PM, dine-in only, with no prices in our record. Wednesday adds buck-a-shuck oysters and half-price wings.</p>

<h2>What's not on this list</h2>
<p>Competing pages list State &amp; Main (467 Cundles Rd E), Kelseys (458 Bayfield St), Montana's (66 Barrie View Dr and 407 Cundles Rd E) and CW Coop's (3 Mulcaster St). They are not in our tracked data, so we have not checked them and do not list them.</p>
<p>We track these but could not confirm a deal: <a href="/barrie-simcoe-county/venues/4511">Last Level Lounge (72 Dunlop St E)</a> has one record of a $2 deal on Tuesday and Wednesday after 8&nbsp;PM and no second source. <a href="/barrie-simcoe-county/venues/1568">Bull and Barrel Pub (75 Cedar Pointe Dr)</a> has only a Sunday half-price wine record. <a href="/barrie-simcoe-county/venues/4534">Wickie's Pub (274 Burton Ave)</a> has a $13 wings record we could not find elsewhere. Alliance Billiards (33 Alliance Blvd) shows conflicting open and closed status online, so we left it out. Our data does not cover Collingwood or Midland.</p>

<h2>Frequently asked questions</h2>
<h3>What time is happy hour in Barrie?</h3>
<p>The most common window we track is 2 to 5&nbsp;PM, at four venues including Moxies and Scaddabush. The Canadian Brewhouse runs 2 to 6&nbsp;PM Monday to Saturday, McReilly's runs 3 to 7&nbsp;PM Monday to Thursday, and Tequilazzo runs 12 to 4&nbsp;PM daily.</p>
<h3>Where is the cheapest happy hour in Barrie?</h3>
<p>As of October 31, 2026, the lowest drink we have confirmed is a $3.50 Pabst Blue Ribbon on Saturdays at Lockeroom, 201 Cundles Road East. At a posted happy hour, The Canadian Brewhouse has a 315&nbsp;mL stein of Bud Light for $3.99. Cheer's Bar &amp; Grill lists wings at 70 cents each on Monday and Thursday, dine-in only, and Perfect SZN lists $0.99 wings with a beverage.</p>
<h3>Which Barrie bars have late-night happy hour?</h3>
<p>Among the venues listed here, four run a window from 9&nbsp;PM: The Canadian Brewhouse (Monday to Saturday, to close), Moxies (daily, to close), The Keg (Monday to Friday, to close) and ATLAS at Casino Rama (Wednesday to Sunday, 9 to 10&nbsp;PM). Milestones also lists 9&nbsp;PM to close on its own page.</p>
<h3>Is there a happy hour in Barrie on Sundays?</h3>
<p>Yes. Perfect SZN, 353 Anne Street North, runs happy hour all day Sunday with $6.50 Caesars and $7 craft pints. Cheer's Bar &amp; Grill has $6 Caesars all day, and Lockeroom has $4 Caesars and a $13 rib dinner. The Social in Orillia has an $8 Caesar. Barnstormer in Barrie does half-price wings on Sundays.</p>
<h3>Are there happy hours near Orillia and Casino Rama?</h3>
<p>Yes. The Social Bar &amp; Lounge at 2 Front Street North in Orillia lists happy hour Monday to Friday from 2 to 5&nbsp;PM, with Coors Light at $6.50 and a 16&nbsp;oz house drink at $5. ATLAS Steak + Fish at Casino Rama runs 4 to 5&nbsp;PM Wednesday to Sunday with $9.50 cocktails.</p>
<h3>What are Ontario's rules for happy hour pricing?</h3>
<p>The Alcohol and Gaming Commission of Ontario allows bars to vary drink prices at set times, such as domestic beer or house wine during part of the day. The price cannot fall below $2.00 per standard drink, or $1.34 for spirits over 14.8 per cent alcohol, taxes included. "2 for 1" promotions are prohibited.</p>
<h3>How do I know these Barrie deals are current?</h3>
<p>TodaysTab checks each venue's own site or listing, records the date, and only publishes specials with a stated day or time and recent confirmation. Call ahead if a venue publishes no price. This guide uses checks from October 18 to 31, 2026. Read how we <a href="/barrie-simcoe-county/blog/how-we-verify-every-special">verify every special</a>.</p>

<h2>Keep exploring Barrie and Simcoe County deals</h2>
<p>This guide is a snapshot from October 31, 2026. The live <a href="/barrie-simcoe-county">Barrie and Simcoe County specials page</a> is always current, and you can <a href="/barrie-simcoe-county/submit">submit a deal or a correction</a>. Browse by day: <a href="/barrie-simcoe-county/sunday">Sunday</a>, <a href="/barrie-simcoe-county/tuesday">Tuesday</a> and <a href="/barrie-simcoe-county/friday">Friday</a>. See the <a href="/barrie-simcoe-county/blog">region blog</a> for more guides. Heading elsewhere? Compare with our happy hour guides for <a href="/kelowna/blog/happy-hours-kelowna-2026">Kelowna</a>, <a href="/edmonton/blog/happy-hours-edmonton-2026">Edmonton</a>, <a href="/calgary/blog/happy-hours-calgary">Calgary</a>, <a href="/ottawa/blog/happy-hours-ottawa">Ottawa</a>, <a href="/halifax/blog/happy-hours-halifax">Halifax</a> and <a href="/hamilton/blog/happy-hours-hamilton">Hamilton</a>.</p>
`,
  },
  {
    slug: "happy-hours-vancouver",
    category: "Guide",
    regions: ["vancouver"],
    title: "Vancouver Happy Hours 2026: 19 Spots With Deals",
    metaDescription:
      "19 Vancouver spots with happy hour deals in our October 2026 checks, from $5 beers at Steamworks to $1 off tap beer at Luppolo. Call ahead to confirm.",
    publishedAt: "2026-10-31",
    excerpt:
      "Vancouver has 19 spots with happy hour deals in our October 2026 checks, and the most common window is 3 to 6 PM at 34 venues.",
    contentHtml: `
<p>Quick answer: Vancouver happy hour most often runs 3 to 6&nbsp;PM, and this guide covers 19 venues with a deal in our October checks. Beer starts at $5 a sleeve at Steamworks, Malone's Taphouse and Bimini's, and Gastown has the most spots. Another 38 venues in our records run a late window starting 8&nbsp;PM or later.</p>
<p>Last verified October 31, 2026. Where a venue's own site and our records differ, or a venue publishes no times or prices, we say so, and you should call ahead. We re-check the list monthly.</p>

<h2>Vancouver happy hours at a glance</h2>
<table>
<thead><tr><th>Venue</th><th>Deal</th><th>Days and times</th><th>Price</th><th>Neighbourhood</th></tr></thead>
<tbody>
<tr><td><a href="/vancouver/venues/384">Steamworks Brewing Co.</a></td><td>Lions Gate Lager sleeves</td><td>Daily, 3 to 6&nbsp;PM</td><td>$5</td><td>Gastown</td></tr>
<tr><td><a href="/vancouver/venues/386">Bimini's Since 1975</a></td><td>16&nbsp;oz house lager</td><td>Daily, 2 to 6&nbsp;PM</td><td>$5</td><td>Kitsilano</td></tr>
<tr><td><a href="/vancouver/venues/3492">Malone's Taphouse</a></td><td>14&nbsp;oz Parallel 49 Craft Lager</td><td>Daily, 3 to 6&nbsp;PM and from 9&nbsp;PM</td><td>$5</td><td>Downtown</td></tr>
<tr><td><a href="/vancouver/venues/3753">Hapa Izakaya Yaletown</a></td><td>14&nbsp;oz draft beer</td><td>Daily, 5 to 6&nbsp;PM; Sun-Thu also from 9&nbsp;PM</td><td>$5</td><td>Yaletown</td></tr>
<tr><td><a href="/vancouver/venues/3686">The Pleasant</a></td><td>1&nbsp;oz highballs</td><td>Wed-Sun, 3 to 6&nbsp;PM</td><td>$5</td><td>Mount Pleasant</td></tr>
<tr><td><a href="/vancouver/venues/389">Brassneck Brewery</a></td><td>Beers</td><td>Sun-Fri, 2 to 5&nbsp;PM; Sat, 12 to 2&nbsp;PM</td><td>$6</td><td>Mount Pleasant</td></tr>
<tr><td><a href="/vancouver/venues/3556">The Park Pub</a></td><td>Domestic pints</td><td>Daily, 3 to 6&nbsp;PM</td><td>$6</td><td>West End</td></tr>
<tr><td><a href="/vancouver/venues/3559">Hero's Welcome</a></td><td>16&nbsp;oz draught</td><td>Sun-Thu, 4 to 6&nbsp;PM; Fri-Sat, 3 to 6&nbsp;PM</td><td>$6</td><td>Riley Park</td></tr>
<tr><td><a href="/vancouver/venues/3506">Luppolo Brewing Co.</a></td><td>Tap beer</td><td>Tue-Thu, 2 to 5&nbsp;PM and from 9&nbsp;PM; Mon all day</td><td>$1 off</td><td>Strathcona</td></tr>
</tbody>
</table>

<p>Vancouver had 662,248 residents in the 2021 Census, according to <a href="https://www150.statcan.gc.ca/n1/daily-quotidien/220209/t004a-eng.htm">Statistics Canada</a>. According to TodaysTab's checks on October 31, 2026, we track 338 active Vancouver venues and 163 of them have a current special that meets our rules (confidence of 0.7 or higher, re-checked within 45 days, with a stated day or time). The most common happy hour window is 3 to 6&nbsp;PM, which 34 venues run, ahead of 2 to 5&nbsp;PM at 26 venues. In our records 38 venues have a window starting at 8&nbsp;PM or later. Among the 19 venues listed below, $5 is the lowest stated beer price, at Steamworks, Bimini's and Malone's Taphouse.</p>

<h2>Gastown: Water Street, Carrall Street and Powell Street</h2>
<p>Gastown is the oldest part of the city, with most bars within a few blocks of Water Street.</p>
<p><strong><a href="/vancouver/venues/384">Steamworks Brewing Co. (375 Water St)</a></strong> runs happy hour daily from 3 to 6&nbsp;PM, according to TodaysTab's October 11 check: $5 sleeves of Lions Gate Lager, plus discounted beer pitchers, classic cocktails, wine by the glass and cocktail pitchers (the amounts are not in our record). The brewpub's website lists hours but no happy hour, so call to confirm.</p>
<p><strong><a href="/vancouver/venues/2196">Pourhouse (162 Water St)</a></strong> lists its happy hour on its own site as daily 3 to 6&nbsp;PM, with a late window Sunday to Thursday from 10&nbsp;PM to close and Friday and Saturday from 11&nbsp;PM to close. Prices are from TodaysTab's October 11 check, not the site: select white and rose wine $10, a 10&nbsp;oz draught $6, a 16&nbsp;oz draught $9, $2 off Classics Volume 1 cocktails, a smash burger $10 and truffle tots $12.</p>
<p><strong><a href="/vancouver/venues/2222">The Blarney Stone (216 Carrall St)</a></strong> runs 3 to 6&nbsp;PM Monday to Friday, according to TodaysTab's October 11 check: Red Truck Lager $6, Kilkenny and Magners $6.50, Guinness $7, Jameson $6. A late-night happy hour runs 10&nbsp;PM to 2&nbsp;AM Sunday to Wednesday. The website lists hours but no happy hour times, so call ahead.</p>
<p><strong><a href="/vancouver/venues/478">Six Acres (203 Carrall St)</a></strong> lists happy hour Monday to Saturday, 3 to 6&nbsp;PM, on its own site. According to TodaysTab's October 11 check, a 16&nbsp;oz BC lager or pale ale is $6, a 5&nbsp;oz house wine is $6, a 1&nbsp;oz highball is $6, and a beer and shot combo is $20.</p>
<p><strong><a href="/vancouver/venues/479">L'Abattoir (217 Carrall St)</a></strong> limits its happy hour to the bar, and TodaysTab's October 23 check shows it from 5 to 6&nbsp;PM Tuesday, Thursday, Friday and Saturday, and from 5&nbsp;PM through the evening on Wednesday. A martini is $10, a Negroni or Sidecar $11, house cocktails are $2 off and champagne bottles are half price. The website shows no happy hour details, so call 604-568-1701.</p>
<p><strong><a href="/vancouver/venues/3736">Amber Gastown (99 Powell St)</a></strong> serves happy hour 4 to 6&nbsp;PM, according to TodaysTab's October 24 check, which assumed it runs on the days Amber is open (Wednesday to Sunday). Cocktails (Negroni, Old Fashioned, Aperol Spritz) are $12, beer is $7, wine is $10 and oysters are $1.75 or $2.75 each. Amber's site does not mention happy hour, so the days are unconfirmed: call 778-819-8809.</p>

<h2>Downtown and Yaletown: Pender Street and Hamilton Street</h2>
<p>Downtown covers the Financial District around West Pender, and Yaletown, the converted warehouse district, sits along Hamilton and Mainland Streets.</p>
<p><strong><a href="/vancouver/venues/3492">Malone's Taphouse (608 W Pender St)</a></strong> has a daily 3 to 6&nbsp;PM and 9&nbsp;PM to close "Hoppy Hour," according to TodaysTab's October 23 check. A 14&nbsp;oz Parallel 49 Craft Lager is $5, other craft beers are $5.50, a four-beer flight is $8, and house wine is $6 for 6&nbsp;oz or $9 for 9&nbsp;oz. The site links a Hoppy Hour menu but its page text shows no prices.</p>
<p><strong><a href="/vancouver/venues/3753">Hapa Izakaya Yaletown (1193 Hamilton St)</a></strong> calls it Hapa Hour: 5 to 6&nbsp;PM daily, plus 9&nbsp;PM to close Sunday to Thursday, according to TodaysTab's October 24 check. A 14&nbsp;oz draft beer is $5, 6&nbsp;oz wine is $6, a shochu sour highball is $5 single or $8 double. The Yaletown page lists opening at 5&nbsp;PM but not Hapa Hour, so call ahead.</p>

<h2>West End: Davie Street</h2>
<p>The West End, around Davie Street and Denman Street, is a dense residential area with pubs on most blocks.</p>
<p><strong><a href="/vancouver/venues/3556">The Park Pub (1755 Davie St)</a></strong> runs happy hour daily, 3 to 6&nbsp;PM, according to TodaysTab's October 23 check: domestic pints $6, craft pints $7, a 1&nbsp;oz highball $6, and a list of appetizers at $13 each, including garlic butter ribs and coconut prawns. On Monday, 12 to 10&nbsp;PM, wings are under a dollar each (about 85 to 89 cents; minimum 10 per flavour, with a drink, dine in). Call to confirm.</p>

<h2>Mount Pleasant: Main Street and East 7th Avenue</h2>
<p>Mount Pleasant is the brewery district, with taprooms along Main Street.</p>
<p><strong><a href="/vancouver/venues/389">Brassneck Brewery (2148 Main St)</a></strong> pours $6 beers Sunday to Friday from 2 to 5&nbsp;PM and Saturday from noon to 2&nbsp;PM, according to TodaysTab's October 22 check. Brassneck's site shows hours but no happy hour, so confirm before you go.</p>
<p><strong><a href="/vancouver/venues/390">Main Street Brewing Company (261 E 7th Ave)</a></strong> lists happy hour on its own site as all day Monday and 2 to 6&nbsp;PM Tuesday to Sunday. TodaysTab's October 9 check shows a 16&nbsp;oz Main Street Premium Pilsner at $6; the site shows no prices.</p>
<p><strong><a href="/vancouver/venues/481">The Cascade Room (2616 Main St)</a></strong> lists happy hour on its site as Monday from 4&nbsp;PM to close, Tuesday to Saturday 4 to 6&nbsp;PM, and Sunday food 4 to 6&nbsp;PM with drinks from 4&nbsp;PM to close. We have no confirmed prices, so check the menu or call.</p>
<p><strong><a href="/vancouver/venues/3686">The Pleasant (2434 Main St)</a></strong> runs happy hour Wednesday to Sunday, 3 to 6&nbsp;PM, according to TodaysTab's October 24 and 29 checks: 1&nbsp;oz highballs $5, selected 16&nbsp;oz draught $7, a rotating 5&nbsp;oz house red or white $7.50. Wing Wednesday is a pound of wings for $12 with a drink. The venue is closed Mondays.</p>

<h2>Strathcona: Venables Street</h2>
<p>Strathcona is the city's oldest residential neighbourhood, now home to small breweries on its edges.</p>
<p><strong><a href="/vancouver/venues/3506">Luppolo Brewing Co. (1123 Venables St)</a></strong> gives $1 off all beers on tap, Tuesday to Thursday from 2 to 5&nbsp;PM and again from 9&nbsp;PM, and all day Monday, according to TodaysTab's October 23 check. Prosecco is $9 and a marinara pizza is $12. The site links a happy hour section but its page text shows no times.</p>

<h2>Kitsilano: West 4th Avenue and Yew Street</h2>
<p>Kitsilano is the beach-side neighbourhood west of Burrard Street.</p>
<p><strong><a href="/vancouver/venues/386">Bimini's Since 1975 (2010 W 4th Ave)</a></strong> runs happy hour daily from 2 to 6&nbsp;PM, according to TodaysTab's October 9 check: a 16&nbsp;oz house lager is $5, Guinness is $6.50, 6&nbsp;oz house wine is $6, 9&nbsp;oz is $8.50. The site links a happy hour menu but does not show times or prices.</p>
<p><strong><a href="/vancouver/venues/2205">The King's Head Public House (1618 Yew St)</a></strong> lists "3PM - 6PM and 9PM to Close Everyday" on its own site. TodaysTab's October 23 check puts the late window Sunday to Thursday only, so confirm Friday and Saturday. King's Head Lager is $6, house wine is $6 for 6&nbsp;oz or $9 for 9&nbsp;oz.</p>

<h2>Granville Island: Duranleau Street</h2>
<p>Granville Island sits under the Granville Street Bridge on False Creek.</p>
<p><strong><a href="/vancouver/venues/2215">Tap &amp; Barrel Bridges (1696 Duranleau St)</a></strong> lists happy hour on its site as daily 2 to 5:30&nbsp;PM, daily from 9&nbsp;PM to close, and all day Monday. Prices come from TodaysTab's October 11 check: well highballs $5, tots or fries $5, truffle waffle fries $8 and mac and cheese $15.</p>

<h2>Commercial Drive: Grandview-Woodland</h2>
<p>Commercial Drive runs through Grandview-Woodland and Little Italy.</p>
<p><strong><a href="/vancouver/venues/483">La Mezcaleria (1622 Commercial Dr)</a></strong> runs happy hour Monday to Friday, 4 to 6&nbsp;PM, according to TodaysTab's October 11 check: a 1&nbsp;oz house shot $8, a draft michelada $8, 6&nbsp;oz wine $7, draft lager $8 and a tequila margarita $11. The site links a happy hour menu but its page text shows no prices.</p>

<h2>Riley Park: South Main</h2>
<p>Riley Park lies south of 16th Avenue along Main Street, a quieter stretch of local pubs.</p>
<p><strong><a href="/vancouver/venues/3559">Hero's Welcome (3917 Main St)</a></strong> runs Sunday to Thursday 4 to 6&nbsp;PM and Friday and Saturday 3 to 6&nbsp;PM, according to TodaysTab's October 24 check: a 16&nbsp;oz draught is $6, a pitcher is $21, cocktails and wine are $2 off and chips and dip are $6. The site shows no happy hour details. TodaysTab's record notes no happy hour during live music or special events, so ask before you go.</p>

<h2>What's not on this list</h2>
<p>Competitor guides list venues we could not confirm. The Vancouver tourism guide updated October 14, 2026 lists <a href="/vancouver/venues/3491">Coast (1054 Alberni St)</a>, <a href="/vancouver/venues/3605">Reflections The Garden Terrace (801 W Georgia St)</a>, <a href="/vancouver/venues/3485">Tap &amp; Barrel Convention Centre (1055 Canada Pl)</a>, <a href="/vancouver/venues/2219">Grapes &amp; Soda (1541 W 6th Ave)</a> and <a href="/vancouver/venues/2221">The Botanist (1038 Canada Pl)</a> with no prices. Our records show windows for Reflections and Grapes &amp; Soda but no prices, so we left them out. Hawksworth and Boulevard Kitchen are not in our database yet.</p>

<h2>Frequently asked questions</h2>
<h3>What time is happy hour in Vancouver?</h3>
<p>The most common Vancouver happy hour is 3 to 6&nbsp;PM, which 34 venues in TodaysTab's October 31, 2026 records run. The next most common is 2 to 5&nbsp;PM at 26 venues, and 38 venues add a late window starting at 8&nbsp;PM or later, such as Malone's Taphouse daily from 9&nbsp;PM.</p>
<h3>Where is the cheapest beer happy hour in Vancouver?</h3>
<p>Among the venues in this guide, $5 is the lowest stated beer price. Steamworks Brewing Co. in Gastown pours $5 sleeves of Lions Gate Lager from 3 to 6&nbsp;PM daily, Bimini's in Kitsilano has a $5 house lager from 2 to 6&nbsp;PM, and Malone's Taphouse charges $5 for a 14&nbsp;oz Parallel 49 lager, according to our October checks.</p>
<h3>Which Vancouver neighbourhood has the most happy hours?</h3>
<p>Gastown has the most spots in this guide, with six venues within a few blocks of Water Street and Carrall Street, from Steamworks to L'Abattoir. Mount Pleasant follows with four along Main Street, including Brassneck and The Cascade Room, and Kitsilano has two.</p>
<h3>Which Vancouver bars have a late-night happy hour?</h3>
<p>Malone's Taphouse runs its Hoppy Hour daily from 9&nbsp;PM to close, Hapa Izakaya Yaletown runs Hapa Hour from 9&nbsp;PM Sunday to Thursday, and Luppolo Brewing Co. repeats its $1 off tap beer from 9&nbsp;PM Tuesday to Thursday. The Blarney Stone lists 10&nbsp;PM to 2&nbsp;AM Sunday to Wednesday, according to our October 11 check.</p>
<h3>Is there a happy hour on Mondays in Vancouver?</h3>
<p>Yes. Main Street Brewing Company and Luppolo Brewing Co. run happy hour all day Monday, and The Cascade Room runs it from 4&nbsp;PM to close, according to their own sites and our records. The Park Pub has under-a-dollar wings on Monday from 12 to 10&nbsp;PM with a drink, though The Pleasant is closed Mondays.</p>
<h3>How do I know these Vancouver happy hour deals are current?</h3>
<p>Every deal here was re-checked in October 2026, and we only list specials with confidence of 0.7 or higher that were verified within 45 days of October 31. Where a venue's site shows no happy hour, we say so and suggest calling.</p>

<h2>See the live Vancouver list</h2>
<p>This post is a snapshot from October 31, 2026. The <a href="/vancouver">Vancouver page</a> is always current, and you can <a href="/vancouver/submit">submit a missing venue or correction</a>. Browse deals by day on <a href="/vancouver/friday">Friday</a>, <a href="/vancouver/monday">Monday</a> or <a href="/vancouver/wednesday">Wednesday</a>, read the <a href="/vancouver/blog">TodaysTab Vancouver blog</a>, or see <a href="/vancouver/blog/how-we-verify-every-special">how we verify every special</a>. Other city guides: <a href="/kelowna/blog/happy-hours-kelowna-2026">Kelowna</a>, <a href="/edmonton/blog/happy-hours-edmonton-2026">Edmonton</a>, <a href="/calgary/blog/happy-hours-calgary">Calgary</a> and <a href="/ottawa/blog/happy-hours-ottawa">Ottawa</a>.</p>
`,
  },
  {
    slug: "happy-hours-toronto",
    category: "Guide",
    regions: ["toronto-core"],
    title: "Toronto Happy Hours 2026: 19 Spots With Deals",
    metaDescription:
      "19 Toronto happy hours with days, times and prices as of Oct 31, 2026: $3 bar rail on Church St, $7 Steam Whistle in the Beaches, $13 cocktails on King West.",
    publishedAt: "2026-10-31",
    excerpt:
      "Boutique Bar at 553 Church St lists a $3 bar-rail drink from 2 to 5 PM daily, the lowest full-drink price among the Toronto specials TodaysTab verified in October 2026.",
    contentHtml: `
<p>Quick answer: Toronto happy hours most often run 2 to 5&nbsp;PM, 4 to 6&nbsp;PM or 5 to 7&nbsp;PM. Listed prices start at $3 for a bar-rail drink at Boutique Bar (per our records; call first) and $5 for many beers. King West and the Entertainment District hold the most deals. This guide covers 19 Toronto spots with a stated day or time window.</p>
<p>Last verified October 31, 2026. Where a venue's own site and our records differ, or a venue publishes no times or prices, we say so, and you should call ahead. We re-check the list monthly.</p>
<table>
<thead><tr><th>Venue</th><th>Deal</th><th>Days and times</th><th>Price</th><th>Neighbourhood</th></tr></thead>
<tbody>
<tr><td><a href="/toronto-core/venues/1820">Luma</a></td><td>Cocktails, house beer, house wine</td><td>Tue-Sat, 4-5:30&nbsp;PM and 8&nbsp;PM to close</td><td>$6 to $11</td><td>King West</td></tr>
<tr><td><a href="/toronto-core/venues/3788">The Rabbit Hole</a></td><td>Cocktails, wine, draught</td><td>Mon-Fri 3-6&nbsp;PM, Sat 4-6&nbsp;PM</td><td>$6.95 to $12</td><td>Financial District</td></tr>
<tr><td><a href="/toronto-core/venues/3783">The Carbon Bar</a></td><td>Feature cocktails, wine, sliders, oysters</td><td>Daily, 3-5&nbsp;PM</td><td>$7 to $16</td><td>Old Town</td></tr>
<tr><td><a href="/toronto-core/venues/3107">Boutique Bar</a></td><td>Bar rail, wine and beer</td><td>Daily, 2-5&nbsp;PM, 5-7&nbsp;PM and midnight-1:30&nbsp;AM</td><td>$3 to $6</td><td>Church-Wellesley</td></tr>
<tr><td><a href="/toronto-core/venues/3956">The Comrade</a></td><td>Classic cocktails</td><td>Mon-Sat, 5-7&nbsp;PM</td><td>$13</td><td>Riverside</td></tr>
<tr><td><a href="/toronto-core/venues/3854">Chez Nous</a></td><td>Beer, wine, cocktails</td><td>Daily, 5-7&nbsp;PM</td><td>$6 to $12</td><td>Riverside</td></tr>
<tr><td><a href="/toronto-core/venues/3920">The Broadview Hotel Rooftop</a></td><td>Margaritas, sangria, draught</td><td>Mon-Fri, 3:30-5:30&nbsp;PM</td><td>$7 to $12</td><td>Riverside</td></tr>
<tr><td><a href="/toronto-east/venues/1856">The Druid Bar</a></td><td>20&nbsp;oz Steam Whistle, house wine</td><td>Tue-Sun, 3-6&nbsp;PM</td><td>$7 to $12</td><td>The Beaches</td></tr>
<tr><td><a href="/toronto-north/venues/3924">The Drake Hotel</a></td><td>Cocktails, 30% off Drake plates</td><td>Daily, 4-6&nbsp;PM, through Dec 31</td><td>$13</td><td>West Queen West</td></tr>
</tbody>
</table>
<p>Ontario once banned the terms "Happy Hour" and "Cheap Drinks" from licensee advertising. In <a href="https://www.agco.ca/en/news/info-bulletin-no-56-regulatory-modernization-and-burden-reduction-changes-ontarios-beverage">Info Bulletin No. 56, dated May 6, 2019</a>, the Alcohol and Gaming Commission of Ontario said it removed that restriction from its Liquor Advertising Guidelines. According to TodaysTab's checks on October 31, 2026, we track 432 active venues across four Toronto regions, 173 list specials, and 138 passed our rules (confidence 0.7 or higher, verified within 45 days, a stated day or time). Of 71 venues with a timed happy hour, 15 run 2 to 5&nbsp;PM, the most common window, ahead of 4 to 6&nbsp;PM (12) and 5 to 7&nbsp;PM (11). Four venues run a window starting at 9&nbsp;PM or later.</p>

<h2>King West and the Entertainment District</h2>
<p>King West runs along King Street from Bathurst east toward University Avenue, with restaurants and bars packed on the blocks around TIFF Lightbox and the Well.</p>
<p><strong><a href="/toronto-core/venues/1820">Luma (350 King St W)</a></strong> serves happy hour on the second floor of the TIFF Lightbox, Tuesday to Saturday, 4 to 5:30&nbsp;PM and from 8&nbsp;PM to close, according to its website. Cocktails run $7 to $11, house select beer is $6 (16&nbsp;oz) and 5&nbsp;oz house wine is $9. The Doctor Vodka and Golden Premier are $7, the Paper Plane is $11.</p>
<p><strong><a href="/toronto-core/venues/1823">Minami Toronto (225 King St W)</a></strong> lists a Monday to Friday happy hour from 2 to 5&nbsp;PM, according to TodaysTab's October check. Cocktails are $13 and Asahi draft is $8. On Saturday and Sunday it runs 4 to 5&nbsp;PM. Minami's own site shows no happy hour, and OpenTable describes a daily 2 to 5&nbsp;PM window with $12 cocktails, so call to confirm.</p>
<p><strong><a href="/toronto-core/venues/1826">Añejo Toronto (600 King St W)</a></strong> takes half off all tequila and mezcal (1&nbsp;oz) from 3 to 5&nbsp;PM, according to TodaysTab's October check. A bucket of four Modelo Especial or Negra Modelo (355&nbsp;ml) is $28 in the same window. The venue site confirms this and also lists a second window from 10&nbsp;PM to close, dine-in only.</p>
<p><strong><a href="/toronto-north/venues/3793">Lulu Bar (427 Wellington St W)</a></strong> runs its Honolulu Happy Hour daily, 3 to 6&nbsp;PM, according to its contact page and happy hour menu (its home page lists Sunday from 11&nbsp;AM, so call to confirm). According to TodaysTab's October check, select beer is $6, select cocktails are $12, and wine is $10 (5&nbsp;oz) or $15 (8&nbsp;oz). The bar sits near Spadina Avenue.</p>

<h2>Financial District and downtown Yonge</h2>
<p>The towers around King and Bay empty into bars at 4&nbsp;PM, so afternoon windows dominate this area.</p>
<p><strong><a href="/toronto-core/venues/3095">The Frederick (10 Temperance St)</a></strong> lists a Monday to Friday window from 2 to 5:30&nbsp;PM in the TodaysTab record (the restaurant opens at 4&nbsp;PM on weekends). Rail spirit with mixer is $8, Pinot Grigio and Montepulciano are $9, and a Verde Spritz is $8. The Frederick's site does not show these, and guides list weekdays to 5:30 or 6&nbsp;PM, so call ahead.</p>
<p><strong><a href="/toronto-core/venues/3788">The Rabbit Hole (21 Adelaide St W)</a></strong> posts Monday to Friday 3 to 6&nbsp;PM and Saturday 4 to 6&nbsp;PM on its happy hour page. Favourite cocktails are $12, select 5&nbsp;oz wine is $10 and select 16&nbsp;oz draught beer is $6.95.</p>
<p><strong><a href="/toronto-core/venues/1841">Alobar Downtown (150 York St)</a></strong> pours $6 draft beer (Burdock Deluxe Lager, Estrella Damm) Monday to Friday, 2:30 to 5:30&nbsp;PM, according to TodaysTab's October check. The restaurant's own October happy hour menu confirms this window and lists select cocktails and wines by the glass at $12. It is closed Sundays.</p>
<p><strong><a href="/toronto-north/venues/3796">The Queen &amp; Beaver Public House (35 Elm St)</a></strong> runs a Royal Happy Hour Tuesday to Friday, 3 to 5&nbsp;PM, according to TodaysTab's October check. Beer and cider are $9.50, wine and cocktails $10. Its site shows no happy hour, so call to confirm.</p>

<h2>Waterfront</h2>
<p>The area around Scotiabank Arena and Bremner Boulevard fills with game-night crowds.</p>
<p><strong><a href="/toronto-core/venues/3870">Hoops Sports Bar &amp; Grill (125 Bremner Blvd)</a></strong> runs a late happy hour every day from 7:30 to 9:30&nbsp;PM, according to TodaysTab's October check. A 16&nbsp;oz Steam Whistle Pilsner, Beau's Lug Tread or Lost Craft lager or IPA is $6, and listed appetizers are $10. The bar's site does not show happy hour, so call before you go.</p>

<h2>Old Town and Church-Wellesley</h2>
<p>This stretch covers King and Queen near Church Street and the Village strip of Church Street north of Alexander Street.</p>
<p><strong><a href="/toronto-core/venues/3792">Score on King (107 King St E)</a></strong> runs Monday to Friday, 2 to 5&nbsp;PM, according to TodaysTab's October check of its happy hour image. Bar rail is $6.50, Steam Whistle and Beau's pints are $7.50, Peller wine (6&nbsp;oz) is $8.50 and a Jagermeister shot is $5. The Score burger with fries is $18. The pub's own happy hour menu matches these prices.</p>
<p><strong><a href="/toronto-core/venues/3783">The Carbon Bar (99 Queen St E)</a></strong> at Queen and Church posts "Happy hour Daily 3-5pm" on its site. According to TodaysTab's October check and the bar's menu, feature cocktails are $11, 5&nbsp;oz wine is $10, a half dozen oysters is $16, sliders are $8 and a brisket empanada is $7. Its site also lists half-price oysters all night on Tuesdays.</p>
<p><strong><a href="/toronto-core/venues/3107">Boutique Bar (553 Church St)</a></strong> lists three daily windows, according to TodaysTab's October check. From 2 to 5&nbsp;PM a bar-rail drink is $3 and wine or beer $4.50. From 5 to 7&nbsp;PM beer, wine and spirits are $6, and the same $6 applies from midnight to 1:30&nbsp;AM. The bar's site confirms daily 2&nbsp;PM to 2&nbsp;AM hours but shows no happy hour, so call first.</p>

<h2>Riverside and South Riverdale</h2>
<p>Queen Street East near the Don River and the Broadview Hotel has a run of cocktail bars and brewers.</p>
<p><strong><a href="/toronto-core/venues/3956">The Comrade (758 Queen St E)</a></strong> holds Cocktail Hour 5 to 7&nbsp;PM Monday to Saturday, according to its website. Negroni, Tom Collins and Manhattan are $13 each.</p>
<p><strong><a href="/toronto-core/venues/3854">Chez Nous (798 Queen St E)</a></strong> posts happy hour daily from 5 to 7&nbsp;PM: $9 house wines, $6 select beers and $12 select cocktails, according to its website.</p>
<p><strong><a href="/toronto-core/venues/3822">Eastbound Brewing Company (700 Queen St E)</a></strong> pours $7 draft Tuesday to Friday, 4 to 6&nbsp;PM, according to TodaysTab's October check. The same record lists $6 tacos on Tuesdays and $11 pounds of wings on Thursdays. The brewery's site also lists $13 margaritas and $10 wine in the same window; call to confirm the food specials.</p>
<p><strong><a href="/toronto-core/venues/3920">The Broadview Hotel Rooftop (106 Broadview Ave)</a></strong> lists happy hour Monday to Friday, 3:30 to 5:30&nbsp;PM. A 2&nbsp;oz margarita and 4&nbsp;oz sangria are $12, 5&nbsp;oz house wine is $10, Steam Whistle and Beau's draught are $7, Asahi is $8 and a single house spirit is $7. The site showed a temporary closure notice for November 2 to 6, so check dates.</p>

<h2>The Beaches</h2>
<p>Queen Street East east of Woodbine Avenue forms the Beaches strip, a short walk from the lake.</p>
<p><strong><a href="/toronto-east/venues/1856">The Druid Bar (2192 Queen St E)</a></strong> shows "daily happy hour 3PM-6PM" on its happy hour menu, though it is closed Mondays. A 20&nbsp;oz Steam Whistle and a 5&nbsp;oz house red or white are $7. The Celtic Fire Margarita and Life's A Beach are $12.</p>
<p><strong><a href="/toronto-east/venues/1851">The Stone Lion Pub (1958 Queen St E)</a></strong> offers half-price appetizers Monday to Friday, 3 to 5&nbsp;PM, except holidays, according to its website. Its weekly specials, per TodaysTab's October check, run half-price wings Monday, half-price tacos Tuesday, half-price wine Wednesday, a $7 Amsterdam Blonde Thursday, a $9 Steam Whistle Friday, $12 margaritas Saturday and an $8 Side Launch Sunday.</p>

<h2>West Queen West</h2>
<p>West Queen West runs between Bathurst Street and Gladstone Avenue and is known as the Art and Design District.</p>
<p><strong><a href="/toronto-north/venues/3924">The Drake Hotel (1150 Queen St W)</a></strong> lists "every day 4-6PM: $13 cocktails + 30% off our favourite Drake plates," running October 1 to December 31, according to its website.</p>

<h2>What's not on this list</h2>
<p>We left out venues whose details conflict or sit below our confidence rules. Bar Hop (391 King St W) appears in aggregator listings with weekday specials until 6&nbsp;PM, but a 2024 review says that location has no happy hour. Belfast Love Public House (548 King St W) has three different happy hour schedules online. Ruby Soho (587 King St W) shows 3 to 7&nbsp;PM in our record but 5 to 7&nbsp;PM in a guide. Fox on John, Aera, Bar Neon, Rodney's Oyster House and Gusto 101 appear in outside roundups, and we have no confirmed specials for them.</p>

<h2>Frequently asked questions</h2>
<h3>What time is happy hour in Toronto?</h3>
<p>Most Toronto happy hours run in the afternoon or early evening. In TodaysTab's October 31, 2026 data, 15 of 71 venues with a timed window run 2 to 5&nbsp;PM, 12 run 4 to 6&nbsp;PM and 11 run 5 to 7&nbsp;PM. A few also run a late window after 9&nbsp;PM.</p>
<h3>Where is the cheapest happy hour in Toronto?</h3>
<p>Boutique Bar (553 Church St) lists the lowest full-drink price in our data: a $3 bar-rail drink and $4.50 wine and beer from 2 to 5&nbsp;PM daily, per TodaysTab's October check. Several other venues in our data list $5 beers or shots, so compare windows before choosing.</p>
<h3>Is happy hour legal in Ontario?</h3>
<p>Yes. Ontario's liquor regulator, the AGCO, said in Info Bulletin No. 56 on May 6, 2019 that it removed the restriction on terms such as "Happy Hour" and "Cheap Drinks" from its Liquor Advertising Guidelines. The same bulletin says licensees must still keep price and promotion advertising responsible and must not promote immoderate consumption.</p>
<h3>Which Toronto bars have a late-night happy hour?</h3>
<p>Boutique Bar (553 Church St) lists a $6 beer, wine and spirits window from midnight to 1:30&nbsp;AM daily. Luma (350 King St W) lists 8&nbsp;PM to close Tuesday to Saturday, and Hoops (125 Bremner Blvd) runs 7:30 to 9:30&nbsp;PM daily. Four venues in our data start a window at 9&nbsp;PM or later.</p>
<h3>Where can I find a happy hour on King West?</h3>
<p>Luma (350 King St W) runs Tuesday to Saturday from 4 to 5:30&nbsp;PM with $7 to $11 cocktails. Minami (225 King St W), Añejo (600 King St W) and Lulu Bar (427 Wellington St W) also list afternoon windows. Lulu Bar's runs 3 to 6&nbsp;PM daily.</p>
<h3>Is there a happy hour in Toronto on Sundays?</h3>
<p>Yes. Lulu Bar (427 Wellington St W) lists happy hour every day from 3 to 6&nbsp;PM, according to its contact page and menu. The Carbon Bar (99 Queen St E) lists daily 3 to 5&nbsp;PM, The Druid Bar (2192 Queen St E) runs daily except Monday, and The Drake Hotel (1150 Queen St W) lists every day 4 to 6&nbsp;PM.</p>
<h3>How do I know these Toronto deals are current?</h3>
<p>Each deal here was verified within 45 days of October 31, 2026, and we flag where a venue's own site differs from our record. Posts are snapshots, and specials change without notice. Check the live <a href="/toronto-core">Toronto Core page</a> for current listings, and call a venue before you go.</p>

<h2>Find more Toronto deals</h2>
<p>Browse live specials on the <a href="/toronto-core">Toronto Core</a>, <a href="/toronto-north">Toronto North</a>, <a href="/toronto-east">Toronto East</a> and <a href="/toronto-west">Toronto West</a> pages, or see what runs tonight with <a href="/toronto-core/friday">Friday</a>, <a href="/toronto-core/thursday">Thursday</a> and <a href="/toronto-core/saturday">Saturday</a> deals. Know a spot we missed? <a href="/toronto-core/submit">Submit a special</a>. Read how <a href="/toronto-core/blog/how-we-verify-every-special">we verify every special</a> or browse the <a href="/toronto-core/blog">blog index</a>. Other city guides: <a href="/kelowna/blog/happy-hours-kelowna-2026">Kelowna</a>, <a href="/ottawa/blog/happy-hours-ottawa">Ottawa</a>, <a href="/hamilton/blog/happy-hours-hamilton">Hamilton</a> and <a href="/halifax/blog/happy-hours-halifax">Halifax</a>.</p>
`,
  },
  {
    slug: "happy-hours-winnipeg",
    category: "Guide",
    regions: ["winnipeg"],
    title: "Winnipeg Happy Hours 2026: 22 Spots With Deals",
    metaDescription:
      "Winnipeg happy hours 2026: 22 spots with deals, from $3 draught at Tavern United Transcona to $4.25 lager at 1928 Eatery. Checked October 31, 2026.",
    publishedAt: "2026-10-31",
    excerpt:
      "Of 193 Winnipeg venues TodaysTab tracks, 45 have a dated special with a time window, and the most common happy hour runs 2 to 5 PM.",
    contentHtml: `
<p>Quick answer: Most Winnipeg happy hours run 2 to 5&nbsp;PM or 3 to 6&nbsp;PM, and many repeat from 9&nbsp;PM to close. Listed drink prices start at $3 for a 10&nbsp;oz house draught at Tavern United Transcona, and TodaysTab records $4.25 house lager at 1928 Eatery and Pub. The Osborne Street corridor, from Osborne Village to South Osborne, has five of the spots. TodaysTab lists 22 spots with deals.</p><p>Last verified October 31, 2026. Where a venue's own site and our records differ, or a venue publishes no times or prices, we say so, and you should call ahead. We re-check the list monthly.</p><table><thead><tr><th>Venue</th><th>Deal</th><th>Days and times</th><th>Price</th><th>Neighbourhood</th></tr></thead><tbody><tr><td><a href="/winnipeg/venues/8768">Tavern United Transcona</a></td><td>10&nbsp;oz house draught, appies from $5</td><td>Daily 3-6&nbsp;PM and 9&nbsp;PM to close; all day Tuesday</td><td>From $3</td><td>Regent Avenue</td></tr><tr><td><a href="/winnipeg/venues/2968">Good Neighbour Brewing Co.</a></td><td>Mugs of beer; $2 beer pours on Tuesdays</td><td>Wed-Sat 4-6&nbsp;PM; Tuesday all night</td><td>$5 mugs, $2 pours</td><td>West Broadway</td></tr><tr><td><a href="/winnipeg/venues/2236">1928 Eatery and Pub</a></td><td>House lager (per TodaysTab)</td><td>Mon-Fri 2-6&nbsp;PM</td><td>$4.25</td><td>Portage Avenue West</td></tr><tr><td><a href="/winnipeg/venues/8697">The Osborne Taphouse</a></td><td>Beer and shots</td><td>Daily 11&nbsp;AM-6&nbsp;PM</td><td>$4</td><td>Osborne Village</td></tr><tr><td><a href="/winnipeg/venues/2235">Elephant &amp; Castle</a></td><td>Well highballs, house wine, draught</td><td>Mon-Fri 3-6&nbsp;PM</td><td>$6 each</td><td>Downtown</td></tr><tr><td><a href="/winnipeg/venues/8700">Leopold's Tavern Osborne Village</a></td><td>Leo's Lager 20&nbsp;oz, highballs, snacks</td><td>Daily 2-5&nbsp;PM; all day Monday</td><td>$7 lager, $6 highball</td><td>Osborne Village</td></tr><tr><td><a href="/winnipeg/venues/8716">Confusion Corner Drinks + Food</a></td><td>Highballs and 16&nbsp;oz beer</td><td>Tue-Sun 2-5&nbsp;PM and 9&nbsp;PM to close</td><td>$6 to $7</td><td>Corydon and South Osborne</td></tr><tr><td><a href="/winnipeg/venues/2952">Peasant Cookery</a></td><td>Beers, cocktails and wine</td><td>Mon-Sat 3-6&nbsp;PM</td><td>$2 off</td><td>Exchange District</td></tr></tbody></table><p>Winnipeg's Exchange District, where two of these bars sit, was <a href="https://www.winnipeg.ca/people-culture/winnipegs-history/heritage-conservation/exchange-district-national-historic-site">designated a National Historic Site of Canada in 1997</a>, according to the City of Winnipeg. According to TodaysTab's checks on October 31, 2026, 45 of the 193 Winnipeg venues we track have a current, dated special with a stated day or time window. The most common happy hour window is 2 to 5&nbsp;PM, used by 11 venues, ahead of 3 to 6&nbsp;PM at 7. Fourteen venues run a deal that starts at 9&nbsp;PM or later. The lowest drink price in our records is a $2 beer pour on Tuesdays at Good Neighbour Brewing Co.; the lowest listed pint is $4.25 (The Osborne Taphouse lists $4 beer, size not given).</p><h2>Exchange District</h2><p>Brick warehouses and restaurant rows around Bannatyne Avenue and Main Street.</p><p><strong><a href="/winnipeg/venues/2952">Peasant Cookery (283 Bannatyne Ave)</a></strong> runs happy hour Monday to Saturday from 3 to 6&nbsp;PM, with $2 off beers and cocktails, $2 off 6&nbsp;oz wines and $3 off 9&nbsp;oz wines, on the patio and in the lounge only. The site also lists 9&nbsp;PM to close, but Sunday is brunch only.</p><p><strong><a href="/winnipeg/venues/8715">Commonwealth Kitchen &amp; Bar (456 Main St)</a></strong> posts a different deal each evening from 5 to 9:30&nbsp;PM, according to TodaysTab's October check: Wednesday half-price bottles of wine, Thursday $6 draught beer, Friday $12 rail doubles, Saturday $10 margaritas and Sunday $2 oysters. The venue's own homepage does not list them, so call (204) 306-8011 to confirm.</p><h2>Downtown</h2><p>Office towers and Portage Avenue, with weekday after-work crowds.</p><p><strong><a href="/winnipeg/venues/2235">Elephant &amp; Castle (350 Saint Mary Ave)</a></strong> serves happy hour Monday to Friday, 3 to 6&nbsp;PM, and its site adds 9&nbsp;PM to close. TodaysTab's records show $6 well highballs, $6 house wine and $6 draught beer (16&nbsp;oz) in that window. The site lists no prices.</p><p><strong><a href="/winnipeg/venues/2237">Browns Socialhouse Portage (311 Portage Ave)</a></strong> calls it Social Hour, daily from 2 to 5&nbsp;PM and from 9&nbsp;PM to close. TodaysTab lists $6 cocktails, $5.75 social lager (385&nbsp;ml), $7.50 for a 6&nbsp;oz glass of social wine and half-price bottles of wine, excluding social wine.</p><p><strong><a href="/winnipeg/venues/8822">Shannon's Irish Pub and Eatery (175 Carlton St)</a></strong> advertises happy hour from 4 to 9&nbsp;PM daily and opens 4&nbsp;PM to 2&nbsp;AM Tuesday to Saturday, "until further notice." According to TodaysTab's October check, wings are on happy hour pricing Tuesday, Thursday, Friday and Saturday from 4 to 9&nbsp;PM with a drink purchase, and all day Wednesday. No wing price is published.</p><h2>Osborne Village</h2><p>The Osborne Street strip south of the Assiniboine River, packed with pubs and patios.</p><p><strong><a href="/winnipeg/venues/8700">Leopold's Tavern Osborne Village (93 Osborne St)</a></strong> has dine-in happy hour daily from 2 to 5&nbsp;PM, per TodaysTab: Leo's Lager 20&nbsp;oz $7, house wine 6&nbsp;oz $7, highballs and Jameson 1&nbsp;oz $6, snacks from $5. Monday pricing runs all day. Tuesday adds $4.50 tacos from 2&nbsp;PM, and Wednesday is half-price wings.</p><p><strong><a href="/winnipeg/venues/8697">The Osborne Taphouse (112 Osborne St)</a></strong> runs happy hour daily from 11&nbsp;AM to 6&nbsp;PM, which its site confirms. TodaysTab records $4 beer and shots. Wing night is $12.99 a pound on Tuesday and Thursday from 4&nbsp;PM, and shooters are 2 for $9.99 on Wednesday, Friday, Saturday and Sunday.</p><h2>West Broadway</h2><p>Sherbrook Street, a short walk west of Osborne Village, with a brewery and a neighbourhood bar side by side.</p><p><strong><a href="/winnipeg/venues/2968">Good Neighbour Brewing Co. (110 Sherbrook St)</a></strong> is listed on its own site as a West Broadway brewery and tasting room. According to TodaysTab's October check, it pours $5 mugs of beer Wednesday to Saturday from 4 to 6&nbsp;PM, $2 beer pours all night on Tuesdays and $1.50 hot dogs on Wednesdays. The site does not show these, so call ahead.</p><p><strong><a href="/winnipeg/venues/8698">Next Door (116 Sherbrook St)</a></strong> posts happy hour daily from 4 to 6&nbsp;PM, which its site confirms, and again after 9&nbsp;PM according to TodaysTab: $2 off select tap beer and any glass of wine, an $11 cocktail, $5 off wings and $13 smashburgers. Monday runs happy hour all night, and Wednesday takes $5 off wings all night.</p><h2>Corydon and South Osborne</h2><p>Confusion Corner at the Osborne, Corydon and Pembina junction, then the quieter stretch of Osborne Street south of it.</p><p><strong><a href="/winnipeg/venues/8716">Confusion Corner Drinks + Food (500 Corydon Ave)</a></strong> lists $6 highballs, $6 CC Lager and PBR (16&nbsp;oz), $7 Sapporo (16&nbsp;oz) and $7 house wine (6&nbsp;oz) Tuesday to Sunday from 2 to 5&nbsp;PM and 9&nbsp;PM to close, per TodaysTab, because its site shows it closed Mondays. On Saturdays the restaurant opens at 3&nbsp;PM. Wine Wednesdays are $6 a glass from 5 to 11&nbsp;PM.</p><p><strong><a href="/winnipeg/venues/8694">Leopold's Tavern South Osborne (696 Osborne St)</a></strong> has a late-night menu from 11&nbsp;PM to close: a 20&nbsp;oz pint of Leo's Lager, a Smash Burger Jr. or a Leo's Island Iced Tea, each $5.</p><p><strong><a href="/winnipeg/venues/2957">Oxbow (557 Osborne St)</a></strong> offers half-price wine on Sundays, a natural wine bar deal verified by TodaysTab on October 31. No hours or bottle prices were published, so call before you go.</p><h2>St. Boniface</h2><p>The French Quarter along Provencher Boulevard, east of The Forks across the Red River.</p><p><strong><a href="/winnipeg/venues/8763">Pregame Sports Bar &amp; Lounge (166 Provencher Blvd)</a></strong> posts daily drink features on its site: Margarita Monday $10, $2 off wine and well whisky on Wednesday, $12 triple well pours on Thursday, $4 Fireball on Friday, $9 sangria on Saturday and $7 Caesars on Sunday. Wing night is $9.99 on Monday and Thursday. It lists no separate happy hour.</p><p><strong><a href="/winnipeg/venues/8811">Promenade Brasserie (130 Provencher Blvd)</a></strong> has happy hour Wednesday to Saturday from 2 to 5&nbsp;PM and from 8&nbsp;PM to close, and from 2&nbsp;PM to close on Sundays, according to TodaysTab's October check. The happy hour menu is a download, so we have no prices.</p><h2>Portage Avenue West</h2><p>The long Portage Avenue corridor west toward Polo Park and the airport.</p><p><strong><a href="/winnipeg/venues/8692">Underdogs (2609 Portage Ave)</a></strong> serves happy hour daily from 2 to 5&nbsp;PM, and 9&nbsp;PM to close Sunday to Thursday, per TodaysTab: perogies $4, small mac n cheese $6, garlic parm fries $7, a pint of 88 cassette lager $6 and 6&nbsp;oz house wine $7. Sundays add a $6 house lager pint and a $6 cheeseburger.</p><p><strong><a href="/winnipeg/venues/2236">1928 Eatery and Pub (1719 Portage Ave)</a></strong> has a daily happy hour on its site without times or prices. TodaysTab records 1928 House Lager at $4.25, a $4.75 pour of Original 16 Copper &amp; Pale Ale and two tacos for $15, Monday to Friday from 2 to 6&nbsp;PM. Call (204) 888-2341 to confirm.</p><p><strong><a href="/winnipeg/venues/8717">The Saint Supper Club (1825 Portage Ave)</a></strong> lists, per TodaysTab, buy one, get one half price on all drinks daily from 3 to 5&nbsp;PM. Mondays and Tuesdays bring wings at $11 a pound with a purchase. The site mentions no happy hour and notes that promotions can change, so call (204) 837-3474.</p><p><strong><a href="/winnipeg/venues/8724">One Great City Brewing Company (1596 Ness Ave)</a></strong> takes, per TodaysTab, $1 off pints and $2 off snacks daily from 3 to 6&nbsp;PM; its site does not list them.</p><h2>Regent Avenue and Transcona</h2><p>East Winnipeg chain taverns and roadhouses along Regent Avenue.</p><p><strong><a href="/winnipeg/venues/8768">Tavern United Transcona (826 Regent Ave W)</a></strong> calls it Happier Hours: daily 3 to 6&nbsp;PM and 9&nbsp;PM to close, plus all day Tuesday. A 10&nbsp;oz house draught is $3, a 10&nbsp;oz domestic draught $4, a 6&nbsp;oz house wine $6, and shaker chips $5. It is dine-in only and not on event nights.</p><p><strong><a href="/winnipeg/venues/8813">Junction 59 Roadhouse (1615 Regent Ave W)</a></strong> lists happy hour daily from 2 to 5&nbsp;PM and 9&nbsp;PM to close on its site. Prices are in a menu we could not read, so none are quoted here.</p><h2>South Winnipeg</h2><p>Pembina Highway and the southeast, where most places are larger sports-style rooms.</p><p><strong><a href="/winnipeg/venues/8711">Grizzly Goose (845 Dakota St)</a></strong> runs a dine-in happy hour daily from 2 to 5&nbsp;PM and 9&nbsp;PM to close, per TodaysTab: pub fries $5, a pint of beer $6.50, 6&nbsp;oz wine $6, bar rail singles $6 and one pound of wings $14. Sunday happy hour runs from 3&nbsp;PM to close.</p><p><strong><a href="/winnipeg/venues/1372">Tavern United Fort Garry (1824 Pembina Hwy)</a></strong> has Wings n' Things on Wednesday and Thursday from 4&nbsp;PM, per TodaysTab: wings $10 or shrimp $9, dine-in with a drink purchase.</p><h2>What's not on this list</h2><p>Search results name several other bars, including Hy's Steakhouse at Lombard Place (daily 4 to 6&nbsp;PM on its own site). We have no current dated special for them, so we do not list them. Fionn MacCool's Grant Park is in our database, but the chain's website lists only its Regent Avenue location, so we dropped it. Several large chains, including The Canadian Brewhouse, JOEY Polo Park and LOCAL Public Eatery, have current records that we left out of this edition for length. Amsterdam Tea Room and Bailey's have only low-confidence records.</p><h2>Frequently asked questions</h2><h3>What time is happy hour in Winnipeg?</h3><p>Most Winnipeg happy hours run 2 to 5&nbsp;PM or 3 to 6&nbsp;PM. According to TodaysTab's checks on October 31, 2026, 2 to 5&nbsp;PM is the most common window, used by 11 venues, and 7 more use 3 to 6&nbsp;PM. Many also repeat from 9&nbsp;PM to close, so check the venue.</p><h3>Where is the cheapest happy hour beer in Winnipeg?</h3><p>Tavern United Transcona lists a 10&nbsp;oz house draught for $3 during Happier Hours, and The Osborne Taphouse lists $4 beer and shots from 11&nbsp;AM to 6&nbsp;PM. TodaysTab records house lager at $4.25 at 1928 Eatery and Pub Monday to Friday. Good Neighbour Brewing has $2 beer pours on Tuesdays.</p><h3>Which Winnipeg bars have a late-night happy hour?</h3><p>According to TodaysTab, 14 venues have a deal starting at 9&nbsp;PM or later. Confusion Corner, Browns Socialhouse Portage, Grizzly Goose, Underdogs and Tavern United Transcona restart happy hour at 9&nbsp;PM. Leopold's Tavern South Osborne has $5 pints from 11&nbsp;PM to close.</p><h3>Is there a happy hour in Winnipeg on Sundays?</h3><p>Yes. Next Door runs happy hour daily from 4 to 6&nbsp;PM, and Promenade Brasserie in St. Boniface runs it from 2&nbsp;PM to close on Sundays. Grizzly Goose lists Sunday happy hour from 3&nbsp;PM to close, and Oxbow lists half-price wine on Sundays.</p><h3>Where can I find happy hour in the Exchange District?</h3><p>Peasant Cookery at 283 Bannatyne Ave has $2 off beers and cocktails from 3 to 6&nbsp;PM Monday to Saturday, per its own site. Commonwealth Kitchen &amp; Bar at 456 Main St is open Wednesday to Sunday from 5&nbsp;PM and, per TodaysTab, posts a different drink deal each evening.</p><h3>How do I know these Winnipeg deals are current?</h3><p>Each special on this page was last verified by TodaysTab between October 11 and October 31, 2026, and carries a confidence score of at least 0.7. We re-check monthly. Where a venue's own site shows no deal, we attribute it to our October check and suggest calling ahead.</p><h2>More Winnipeg deals</h2><p>See every current special on the <a href="/winnipeg">Winnipeg page</a> or browse <a href="/winnipeg/thursday">Thursday</a>, <a href="/winnipeg/friday">Friday</a> and <a href="/winnipeg/saturday">Saturday</a> deals. Run a bar and see a gap? <a href="/winnipeg/submit">Submit a special</a>. Read how we check deals in <a href="/winnipeg/blog/how-we-verify-every-special">how we verify every special</a>, or see the <a href="/winnipeg/blog">Winnipeg blog</a>. This post is a snapshot; the live page is current. Comparing cities: <a href="/kelowna/blog/happy-hours-kelowna-2026">Kelowna</a>, <a href="/edmonton/blog/happy-hours-edmonton-2026">Edmonton</a>, <a href="/calgary/blog/happy-hours-calgary">Calgary</a>, <a href="/ottawa/blog/happy-hours-ottawa">Ottawa</a>.</p>
`,
  },
  {
    slug: "happy-hours-saskatoon",
    category: "Guide",
    regions: ["saskatoon"],
    title: "Saskatoon Happy Hours 2026: 20 Spots With Deals",
    metaDescription:
      "20 Saskatoon spots with happy hour deals in our October 2026 checks, from a $3.99 Bud Light stein at The Canadian Brewhouse to $5 drafts. Call ahead to confirm.",
    publishedAt: "2026-10-31",
    excerpt:
      "Saskatoon has 20 spots with happy hour deals in our October 2026 checks, and the most common window is 2 to 5 PM at 5 venues, with beer from $3.99.",
    contentHtml: `
<p>Quick answer: Saskatoon happy hour most often runs 2 to 5&nbsp;PM, and 20 venues with deals are listed below from TodaysTab's October 2026 records. Beer starts at $3.99 (a 315&nbsp;mL Bud Light stein at The Canadian Brewhouse) and a 20&nbsp;oz draft is $4.99 at Birmingham's.</p>
<p>Last verified October 31, 2026. Where a venue's own site and our records differ, or a venue publishes no times or prices, we say so, and you should call ahead. We re-check the list monthly.</p>

<h2>Saskatoon happy hours at a glance</h2>
<table>
<thead><tr><th>Venue</th><th>Deal</th><th>Days and times</th><th>Price</th><th>Neighbourhood</th></tr></thead>
<tbody>
<tr><td><a href="/saskatoon/venues/5102">The Canadian Brewhouse (West)</a></td><td>Stein of Bud Light (315&nbsp;mL)</td><td>Mon-Sat, 2 to 6&nbsp;PM and from 9&nbsp;PM</td><td>$3.99</td><td>McClocklin Road, west side</td></tr>
<tr><td><a href="/saskatoon/venues/5090">Birmingham's Vodka and Ale House</a></td><td>20&nbsp;oz house draft, single highball</td><td>Daily, 2 to 5&nbsp;PM and from 9&nbsp;PM</td><td>$4.99</td><td>Circle Drive</td></tr>
<tr><td><a href="/saskatoon/venues/5085">Moxies</a></td><td>16&nbsp;oz Big Life lager, 1&nbsp;oz highball</td><td>Daily, 2 to 5&nbsp;PM and from 8&nbsp;PM</td><td>$5</td><td>8th Street East</td></tr>
<tr><td><a href="/saskatoon/venues/5072">The Hideout Lounge</a></td><td>16&nbsp;oz domestic draft, house liquor, slider</td><td>Daily, 3 to 6&nbsp;PM and from 9&nbsp;PM</td><td>$5</td><td>Central Avenue</td></tr>
<tr><td><a href="/saskatoon/venues/1414">POP Wine Bar</a></td><td>Draft pint, 6&nbsp;oz wine</td><td>Wed-Sat, 5 to 6&nbsp;PM</td><td>$6</td><td>Riversdale</td></tr>
<tr><td><a href="/saskatoon/venues/1411">Shelter Brewing Company</a></td><td>Rotational 16&nbsp;oz pints</td><td>Tue-Thu and Sun, 3 to 5&nbsp;PM</td><td>$7.50</td><td>Downtown</td></tr>
<tr><td><a href="/saskatoon/venues/5157">Las Palapas Resort Grill</a></td><td>Margaritas</td><td>Daily, 2 to 4&nbsp;PM</td><td>$8</td><td>Nutana</td></tr>
<tr><td><a href="/saskatoon/venues/5095">Better Brother Brewing Co.</a></td><td>18&nbsp;oz beer</td><td>Tue-Sat, 3 to 5&nbsp;PM</td><td>$7</td><td>City Park</td></tr>
<tr><td><a href="/saskatoon/venues/5083">Leopold's Tavern (Rosewood)</a></td><td>20&nbsp;oz Leo's Lager, late night</td><td>Daily, from 11&nbsp;PM</td><td>$5</td><td>Rosewood</td></tr>
</tbody>
</table>

<p>Saskatoon is Saskatchewan's largest city, with <a href="https://www12.statcan.gc.ca/census-recensement/2021/dp-pd/prof/details/page.cfm?Lang=E&amp;Geo1=CSD&amp;Code1=4711066">266,141 residents in the 2021 Census</a>, according to Statistics Canada. According to TodaysTab's checks on October 31, 2026, we track 131 active venues in Saskatoon and 39 have a current special that meets our rules (confidence of 0.7 or higher, re-checked within 45 days, with a stated day or time). Of those, 19 have a stated happy hour window, and the most common is 2 to 5&nbsp;PM at 5 venues. The lowest beer price is $3.99 at The Canadian Brewhouse. Eight venues have a happy hour window that starts at 8&nbsp;PM or later.</p>

<h2>Broadway and Nutana</h2>
<p>Broadway Avenue is a shopping and dining district in the Nutana neighbourhood, east of the South Saskatchewan River.</p>
<p><strong><a href="/saskatoon/venues/5073">Yard &amp; Flagon (718 Broadway Ave)</a></strong> lists happy hour Monday to Friday from 2 to 5&nbsp;PM, late-night happy hour Monday to Friday from 11&nbsp;PM to 2&nbsp;AM, and all day Sunday, according to its website. Weekly specials start at 4&nbsp;PM: Monday pub burger, fries and a half pint at $15, Tuesday half-price wings with 20&nbsp;oz pints at $8.50, Wednesday 6&nbsp;oz house wine at $6, and Thursday local craft beer $1 off.</p>
<p><strong><a href="/saskatoon/venues/5071">Leopold's Tavern (616 10th St E)</a></strong> runs happy hour daily from 2 to 5&nbsp;PM and all day Monday, dine-in only, according to TodaysTab's October check (call to confirm). Leo's Lager 20&nbsp;oz is $7, a highball is $5.50, house wine 6&nbsp;oz is $7, and snacks start at $5.</p>
<p><strong><a href="/saskatoon/venues/5157">Las Palapas Resort Grill (910 Victoria Ave)</a></strong> serves $8 margaritas and a $5 basket of chips and salsa daily from 2 to 4&nbsp;PM, plus $8 margaritas from 8&nbsp;PM to close Sunday to Thursday, according to TodaysTab's October check. Tuesday is $27 sangria pitchers and $4.50 tacos, and Friday is $11 mezcalaritas. The restaurant's website lists 11&nbsp;AM to 11&nbsp;PM daily, with fall and winter closing times that may vary.</p>

<h2>Downtown</h2>
<p>Downtown Saskatoon, the city's Central Business District, sits on the river's west bank, and most of these bars are within a few blocks of 2nd Avenue South.</p>
<p><strong><a href="/saskatoon/venues/1411">Shelter Brewing Company (255 2nd Ave S)</a></strong> pours rotational 16&nbsp;oz pints at $7.50 from 3 to 5&nbsp;PM Sunday to Thursday, with pool nachos at $10 in the same window. Wednesday adds two fish tacos at $12, and Tuesday has four tacos for $10.50. The brewery's website shows it closed Mondays, so we show no Monday happy hour.</p>
<p><strong><a href="/saskatoon/venues/1413">St. Tropez Bistro (238 2nd Ave S)</a></strong> has burgers $2 off from 5 to 7&nbsp;PM on Thursdays in the Parlor bar, according to TodaysTab's October check. On Sundays, classic cocktails and house wine by the glass are $10, small plates are $2 off and wine bottles are 25% off. Call to confirm.</p>
<p><strong><a href="/saskatoon/venues/5118">Flint (259 2nd Ave S)</a></strong> lists a 4 to 7&nbsp;PM daily happy hour in its Instagram bio, according to TodaysTab's October check. It publishes no prices, so call ahead. Its website shows Sunday to Thursday hours from 4&nbsp;PM to midnight and Friday and Saturday to 1&nbsp;AM.</p>

<h2>City Park</h2>
<p>City Park is the residential neighbourhood just north of downtown.</p>
<p><strong><a href="/saskatoon/venues/5095">Better Brother Brewing Co. (536 2nd Ave N, #150)</a></strong> is in the City Park neighbourhood just north of downtown and has two happy hours Tuesday to Saturday: 3 to 5&nbsp;PM with an 18&nbsp;oz beer at $7, a 20&nbsp;oz flight at $9 and tater tots at $5, then 7 to 9&nbsp;PM with 54&nbsp;oz pitchers at $21. Prices exclude tax, and the brewery's site did not show them, so call ahead.</p>

<h2>Riversdale</h2>
<p>Riversdale is the west-side neighbourhood around 20th Street West.</p>
<p><strong><a href="/saskatoon/venues/1414">POP Wine Bar (334 20th St W)</a></strong> runs happy hour Wednesday to Saturday from 5 to 6&nbsp;PM, the hour it opens. Draft pints are $6, 6&nbsp;oz wine is $6, rotating Jameson shots are $5, Azimut by-the-glass wines are $12, and a half dozen oysters is $15. POP's website lists "Happy Hour 5-6PM" and 5&nbsp;PM to late, Wednesday to Saturday; the prices are from TodaysTab's October check.</p>

<h2>Circle Drive and the north industrial area</h2>
<p>North of downtown, Circle Drive and Quebec Avenue hold chain restaurants and a distillery.</p>
<p><strong><a href="/saskatoon/venues/5090">Birmingham's Vodka and Ale House (#109-810 Circle Dr E)</a></strong> serves a 20&nbsp;oz house draft at $4.99, a single highball at $4.99, 6&nbsp;oz wine at $5.99 and 25% off appetizers daily from 2 to 5&nbsp;PM. The same drink prices return nightly from 9&nbsp;PM to close, according to TodaysTab's October check. Wednesday wings are $9.99 a pound.</p>
<p><strong><a href="/saskatoon/venues/5122">Wendel Clark's Classic Grill &amp; Bar (125 Circle Dr E)</a></strong> lists $5 pints of Molson Canadian and Coors Light, $3 one-ounce shots and half-price appetizers from 3 to 6&nbsp;PM daily, according to TodaysTab's October check. Its website shows no happy hour and lists closing at 9&nbsp;PM Sunday, 10&nbsp;PM Monday to Thursday and 11&nbsp;PM Friday and Saturday, so call to confirm.</p>
<p><strong><a href="/saskatoon/venues/1419">Stumbletown Distilling (20-1905 Quebec Ave)</a></strong> lists a Gin o'clock happy hour from 4 to 7&nbsp;PM: a Cosmic Cowboy gin and tonic at $5, a feature cocktail at $9, three-ounce whisky or cocktail flights at $17, and beer and wings at $25. Its website lists open hours of Thursday and Friday 4-8&nbsp;PM and Saturday 2-9&nbsp;PM, so the happy hour applies only when it is open.</p>

<h2>Preston Avenue, Stonebridge and 8th Street East</h2>
<p>South and east of the river, Preston Avenue South and 8th Street East hold a busy group of family restaurants and sports bars.</p>
<p><strong><a href="/saskatoon/venues/2349">The Flats Eatery + Drink (3020 Preston Ave S, #210)</a></strong> lists happy hour daily from 2 to 5&nbsp;PM and again from 9&nbsp;PM, according to its website, with no prices. Monday brings a $4.95 domestic mug and a $5.95 premium mug, according to TodaysTab's October check, and Tuesday has discounts on margaritas, tequila and Corona.</p>
<p><strong><a href="/saskatoon/venues/5105">The Canadian Brewhouse (Stonebridge) (3150 Preston Ave S)</a></strong> shows the same happy hour menu as the west location, Monday to Saturday from 2 to 6&nbsp;PM and from 9&nbsp;PM: a 315&nbsp;mL Bud Light stein at $3.99, highballs at $4.99, 6&nbsp;oz house wine at $5.99, tacos at $3.99 and poutine at $7.99. Sunday brings 8-inch two-topping pizzas at $9.99.</p>
<p><strong><a href="/saskatoon/venues/5085">Moxies (3134 8 St E)</a></strong> has two daily windows, 2 to 5&nbsp;PM and from 8&nbsp;PM, according to Moxies' website (weeknights end at 10&nbsp;PM, Friday and Saturday at midnight). In our records, dine-in only: a 16&nbsp;oz Big Life lager or amber ale at $5, 1&nbsp;oz highballs at $5, Jackson Triggs 6&nbsp;oz wine at $5, handcrafted cocktails at $10, and blackened shrimp or black bean tacos at $5.</p>

<h2>West side, suburbs and the rest of the city</h2>
<p>Several chains run their happy hours in the newer suburbs, and a few local bars sit along the major roads.</p>
<p><strong><a href="/saskatoon/venues/5102">The Canadian Brewhouse (West) (2120 McClocklin Rd)</a></strong> runs Monday to Saturday from 2 to 6&nbsp;PM and again from 9&nbsp;PM, according to TodaysTab's October check. A Bud Light stein is $3.99, a Stella Artois stein is $5.49, an 8-inch two-topping pizza is $9.99 and chips and queso are $3.99.</p>
<p><strong><a href="/saskatoon/venues/5072">The Hideout Lounge (3-821 Central Ave)</a></strong> runs daily from 3 to 6&nbsp;PM and from 9&nbsp;PM to close, dine-in only. Domestic 16&nbsp;oz drafts are $5, house wine and Caesars are $6, one-ounce house liquor is $5, a slider is $5 and six wings are $7, according to TodaysTab's October check.</p>
<p><strong><a href="/saskatoon/venues/5172">The Keg Steakhouse + Bar (Brighton) (143 Gibson Bend)</a></strong> lists happy hour in the bar and lounge Monday to Saturday from 4 to 6&nbsp;PM and from 9&nbsp;PM, and all day Sunday (the restaurant opens at 4&nbsp;PM), according to its location page. It publishes no prices in our records, so call to confirm.</p>
<p><strong><a href="/saskatoon/venues/5083">Leopold's Tavern (Rosewood) (120 Tweed Lane)</a></strong> runs a late-night menu from 11&nbsp;PM: a Smash Burger Jr., a 20&nbsp;oz Leo's Lager and a Leo's Island Iced Tea, each $5, dine-in only. <strong><a href="/saskatoon/venues/5091">Leopold's Tavern (Kensington) (149 Kensington Blvd, Unit 10)</a></strong> is a sister location, but we could not confirm its happy hour, so call to confirm.</p>
<p><strong><a href="/saskatoon/venues/1417">Sports On Tap (2606 Lorne Ave)</a></strong> rotates daily specials, according to TodaysTab's October check: Sunday Caesars at $5.99, Tuesday 6&nbsp;oz house wine at $5.99 and half-price wine bottles, Wednesday Home Run Lager pints at $6.99, and Friday Michelob sleeves at $5.99.</p>

<h2>What's not on this list</h2>
<p>Online listings for Saskatoon happy hour also name Blanco Cantina on Cumberland Avenue, Cactus Club Cafe on Idylwyld Drive, State &amp; Main, Earls Kitchen + Bar and CHOP Steakhouse &amp; Bar. We have no confirmed happy hour window for them, so they are left out. 3 Hall Public House at 612 11th Street East posts a $6 happy hour from 2 to 5&nbsp;PM on Facebook, but with no days stated, so we did not list it. Blackrose Whiskey Club has half-price whiskey on Wednesdays, but its events calendar gives no time window.</p>

<h2>Frequently asked questions</h2>
<h3>What time is happy hour in Saskatoon?</h3><p>The most common window in TodaysTab's October 31, 2026 records is 2 to 5&nbsp;PM, which five venues run, including Birmingham's Vodka and Ale House at 810 Circle Drive East and Leopold's Tavern on Broadway. Others run 3 to 6&nbsp;PM, 4 to 7&nbsp;PM or 3 to 5&nbsp;PM, and 9 venues add a second window from 8&nbsp;PM or later.</p>
<h3>Where is the cheapest beer during a Saskatoon happy hour?</h3><p>The lowest beer price in our records is $3.99 for a 315&nbsp;mL stein of Bud Light at The Canadian Brewhouse on McClocklin Road, Monday to Saturday from 2 to 6&nbsp;PM and again from 9&nbsp;PM. Birmingham's pours a 20&nbsp;oz house draft at $4.99 from 2 to 5&nbsp;PM daily, and Moxies has a 16&nbsp;oz Big Life lager at $5.</p>
<h3>Which Saskatoon bars have late-night happy hour?</h3><p>Eight venues in our records have a happy hour window starting at 8&nbsp;PM or later: Moxies (8&nbsp;PM), Birmingham's (9&nbsp;PM to close), both Canadian Brewhouse locations (9&nbsp;PM), Las Palapas (8&nbsp;PM Sunday to Thursday), The Keg Brighton (9&nbsp;PM) and the Leopold's Tavern locations in Rosewood and Evergreen (11&nbsp;PM, with $5 pints of Leo's Lager).</p>
<h3>Is there a happy hour on Sundays in Saskatoon?</h3><p>Yes. Birmingham's, Leopold's Tavern, Moxies, Las Palapas and The Canadian Brewhouse list Sunday deals in our records. St. Tropez Bistro at 238 2nd Avenue South has $10 classic cocktails and $10 house wine on Sundays, and Shelter Brewing pours $7.50 rotational pints from 3 to 5&nbsp;PM on Sundays.</p>
<h3>Where can I find happy hour on Broadway Avenue?</h3><p>Broadway Avenue sits in the Nutana neighbourhood. Yard &amp; Flagon at 718 Broadway Avenue runs happy hour Monday to Friday from 2 to 5&nbsp;PM, according to its website, with weekly specials from 4&nbsp;PM. Leopold's Tavern at 616 10th Street East is a block off Broadway and runs 2 to 5&nbsp;PM daily, all day Monday.</p>
<h3>How do I know these Saskatoon deals are current?</h3><p>Every special on this page had a confidence score of 0.7 or higher and was re-checked within 45 days of October 31, 2026. Where a venue's own site does not show a deal, we say so and suggest calling. We re-check the list monthly, and the live venue pages on TodaysTab are always newer than this snapshot.</p>

<h2>More Saskatoon deals and nearby guides</h2>
<p>This guide is a snapshot from October 31, 2026; the live <a href="/saskatoon">Saskatoon page</a> is always current. Browse deals by day for <a href="/saskatoon/wednesday">Wednesday</a>, <a href="/saskatoon/thursday">Thursday</a> and <a href="/saskatoon/friday">Friday</a>, <a href="/saskatoon/submit">submit a missing deal</a>, read <a href="/saskatoon/blog/how-we-verify-every-special">how we verify every special</a>, or see the <a href="/saskatoon/blog">Saskatoon blog</a>. More guides: <a href="/edmonton/blog/happy-hours-edmonton-2026">Edmonton</a>, <a href="/calgary/blog/happy-hours-calgary">Calgary</a> and <a href="/kelowna/blog/happy-hours-kelowna-2026">Kelowna</a>.</p>
`,
  },
  {
    slug: "happy-hours-london-ontario",
    category: "Guide",
    regions: ["london"],
    title: "London, Ontario Happy Hours 2026: 22 Spots With Deals",
    metaDescription:
      "22 London, Ontario spots with happy hour deals in our October 2026 checks, from a $3.99 Bud Light stein to $5 highballs. Call ahead to confirm.",
    publishedAt: "2026-10-31",
    excerpt:
      "London, Ontario has 22 spots with happy hour deals in our October 2026 checks, and the most common window is 2 to 5 PM at four of the ten venues with a stated window.",
    contentHtml: `
<p>Quick answer: London, Ontario happy hour most often runs 2 to 5&nbsp;PM, and this guide covers 22 venues with a deal in our October checks. Draft beer starts at $3.99 (Canadian Brewhouse) and many weekday pints sit at $5 to $7. Downtown and Richmond Row together hold 11 of them.</p>
<p>Last verified October 31, 2026. Where a venue's own site and our records differ, or a venue publishes no times or prices, we say so, and you should call ahead. We re-check the list monthly.</p>

<h2>London, Ontario happy hours at a glance</h2>
<table>
<thead><tr><th>Venue</th><th>Deal</th><th>Days and times</th><th>Price</th><th>Neighbourhood</th></tr></thead>
<tbody>
<tr><td><a href="/london/venues/1803">The Canadian Brewhouse</a></td><td>Bud Light stein (315&nbsp;mL), tacos</td><td>Mon-Sat, 2 to 6&nbsp;PM</td><td>$3.99</td><td>Masonville</td></tr>
<tr><td><a href="/london/venues/1813">Joe Kool's</a></td><td>PBR drafts (Tuesday)</td><td>Tuesday, all day</td><td>$4</td><td>Richmond Row</td></tr>
<tr><td><a href="/london/venues/6959">Moxies</a></td><td>House highballs (1&nbsp;oz), 16&nbsp;oz lager</td><td>Daily, 2 to 5&nbsp;PM and 9&nbsp;PM to close</td><td>$5</td><td>Richmond Row</td></tr>
<tr><td><a href="/london/venues/1806">Taverna 1331</a></td><td>16&nbsp;oz draught</td><td>Mon-Sat, 2 to 5&nbsp;PM; Sunday all day</td><td>$6</td><td>Hyde Park</td></tr>
<tr><td><a href="/london/venues/1064">El Furniture Warehouse</a></td><td>Food items normally under $12</td><td>Tue-Sun, 3 to 5&nbsp;PM</td><td>$6.95</td><td>Richmond Row</td></tr>
<tr><td><a href="/london/venues/6951">Lucy's Lounge</a></td><td>Truffle fries, wings, dumplings</td><td>Tue-Thu, 5 to 6:30&nbsp;PM</td><td>$9 to $10</td><td>Richmond Row</td></tr>
<tr><td><a href="/london/venues/1062">Winks Eatery</a></td><td>Big Winks 32&nbsp;oz domestic</td><td>Mon and Wed, all day</td><td>$8</td><td>Richmond Row</td></tr>
<tr><td><a href="/london/venues/1797">The Morrissey House</a></td><td>Caesars (Sat), mimosas (Sun)</td><td>Sat and Sun, until 3&nbsp;PM</td><td>$6</td><td>Downtown</td></tr>
<tr><td><a href="/london/venues/6982">Beer Kitchen</a></td><td>Mimosas and Caesars</td><td>Sunday</td><td>$8</td><td>Old East Village</td></tr>
</tbody>
</table>

<p>Statistics Canada counted <a href="https://www150.statcan.gc.ca/n1/daily-quotidien/220209/dq220209a-eng.htm">543,551 people in the London census metropolitan area in 2021, up 10.0 per cent from 2016</a>. According to TodaysTab's checks on October 31, 2026, we track 140 active venues in London and 35 of them have a current special that meets our rules (confidence of 0.7 or higher, re-checked within 45 days, with a stated day or time). Of the 10 venues with a stated happy hour window, 4 run 2 to 5&nbsp;PM, the most common window (Taverna 1331, Moxies, Turtle Jack's and Rebel Layne). Tuesday and Wednesday have the most deals, with 30 of the 35 venues on each day (counting daily specials).</p>

<h2>Richmond Row: Richmond Street north of Dundas</h2>
<p>Richmond Row is the main bar strip, with most venues in one walkable run of Richmond Street between Dundas Street and Oxford Street.</p>
<p><strong><a href="/london/venues/6951">Lucy's Lounge (583 Richmond St)</a></strong> opens at 5&nbsp;PM and is closed Sunday and Monday. Its happy hour runs Tuesday to Thursday, 5 to 6:30&nbsp;PM, according to its website: truffle fries $9, wings $10, beef dumplings $10, bang bang shrimp $12, a half dozen oysters $19 and margherita pizza $14. Wednesday is $2 oysters, according to TodaysTab's October 14 check.</p>
<p><strong><a href="/london/venues/1062">Winks Eatery (551 Richmond St)</a></strong> posts a special every day, dine in only, according to its website. Monday has $1.25 wings with a beverage and $8 Big Winks 32&nbsp;oz domestic. Wednesday is happy hour from open to close with $8 Big Winks.</p>
<p><strong><a href="/london/venues/1813">Joe Kool's (595 Richmond St)</a></strong> publishes its weekly specials as a PDF, so these come from TodaysTab's October 24 and 30 checks; call to confirm. Monday: 99-cent wings and $5 Miller Lite drafts. Tuesday: $4 PBR drafts. Wednesday: $4 Bud Light. Friday: High Life buckets of four bottles for $15 until 7&nbsp;PM.</p>
<p><strong><a href="/london/venues/1064">El Furniture Warehouse (645 Richmond St)</a></strong> runs happy hour Tuesday to Sunday, 3 to 5&nbsp;PM. Food items normally under $12 are $6.95, according to the Warehouse Group website. The site lists no drink prices.</p>
<p><strong><a href="/london/venues/6959">Moxies (441 Richmond St)</a></strong> has happy hour twice daily, dine in only: 2 to 5&nbsp;PM and 9&nbsp;PM to midnight (to 1&nbsp;AM Friday and Saturday), according to its website. The site shows no prices. TodaysTab's October 25 check lists 1&nbsp;oz house highballs, a 16&nbsp;oz lager, espresso martinis and 6&nbsp;oz house wine at $5 each.</p>

<h2>Downtown: Dundas Street and Talbot Street</h2>
<p>Downtown sits around Dundas Street, with Canada Life Place at the west end and bars along Talbot Street just south and north of Dundas.</p>
<p><strong><a href="/london/venues/1795">The Squire Pub &amp; Grill (109 Dundas St)</a></strong> has half-price feature appetizers daily from 4&nbsp;PM to close (it is closed most Mondays), according to its website. They do not apply on event nights at Canada Life Place. Call to confirm.</p>
<p><strong><a href="/london/venues/1808">FitzRay's Restaurant &amp; Lounge (110 Dundas St)</a></strong> lists Steak Tuesday at $20 for a 6&nbsp;oz bacon-wrapped tenderloin and $19 for an 8&nbsp;oz New York striploin, nachos from $15 on Thursday and $5 rye, rum, gin or vodka, according to TodaysTab's October check. Call (519) 646-1112 to confirm.</p>
<p><strong><a href="/london/venues/1797">The Morrissey House (361 Dundas St)</a></strong> is at Dundas and Waterloo and closed Mondays. Per its website, specials are dine in only: half-price jumbo wings Tuesday, $1.50 off glasses of wine Wednesday and a $15 halibut and chips Friday. Saturday has $6 Caesars and Sunday $6 mimosas, both until 3&nbsp;PM.</p>
<p><strong><a href="/london/venues/1800">Holy Diver (353 Talbot St)</a></strong> shows Monday $10 smash burgers, Tuesday $20 pitchers and Wednesday half-price wings on its website. TodaysTab's October 11 check adds $6 pints Thursday and $4 shots Friday and Saturday; call to confirm.</p>
<p><strong><a href="/london/venues/6965">Hunter &amp; Co. (349 Talbot St)</a></strong> opens at 5&nbsp;PM. According to TodaysTab's October 24 check, oysters are half price Sunday from 5 to 8&nbsp;PM, and a Late Bite menu runs 10&nbsp;PM to midnight Friday and Saturday. Its website does not list these, so call before you go.</p>
<p><strong><a href="/london/venues/7046">Los Lobos (580 Talbot St)</a></strong> has a $13 weekday lunch margarita, Monday to Friday from noon to 5&nbsp;PM, dine in, according to TodaysTab's October 24 check. Monday is three tacos for $15 with a beverage. The website shows no specials, so call 519-601-8226.</p>

<h2>Old East Village: Dundas Street East and Kellogg Lane</h2>
<p>Old East Village is the arts and brewery district just east of downtown, and Kellogg Lane is a converted factory complex there.</p>
<p><strong><a href="/london/venues/6982">Beer Kitchen (100 Kellogg Lane)</a></strong> posts a different deal each day on its website. Monday is Industry Night with $3.50 pints from 4&nbsp;PM (the site does not say who qualifies), Tuesday is 50% off beer flights, Friday is a pitcher and a pizza for $40, and Sunday has $8 mimosas and Caesars.</p>

<h2>Wortley Village</h2>
<p>Wortley Village is the small main street just south of downtown, centred on Wortley Road.</p>
<p><strong><a href="/london/venues/7056">Rebel Layne (145 Wortley Rd)</a></strong> has half-price snacks for happy hour every day from 2 to 5&nbsp;PM, according to TodaysTab's October 26 check. Its website does not show the window, so call (226) 663-4567.</p>

<h2>Masonville and north London</h2>
<p>Masonville is the retail area around Masonville Place at Richmond Street and Fanshawe Park Road, with chain restaurants along Richmond Street North.</p>
<p><strong><a href="/london/venues/1803">The Canadian Brewhouse (1701 Richmond St)</a></strong> has the lowest beer price we track. Its website advertises happy hour from $3.99, Monday to Saturday, 2 to 6&nbsp;PM. TodaysTab's October 11 check lists a 315&nbsp;mL Bud Light stein at $3.99, highballs at $4.99, tacos at $3.99 and poutine at $7.99. The site's chain-wide page does not confirm these for London, so call 226-330-0456.</p>
<p><strong><a href="/london/venues/7053">The Keg Steakhouse + Bar (1680 Richmond St N, Suite 100)</a></strong> at Masonville Place runs happy hour in the bar, lounge and patio, dine in only, Monday to Friday from opening until 6&nbsp;PM, according to its website. TodaysTab records 4 to 6&nbsp;PM Monday to Thursday and 3 to 6&nbsp;PM Friday. We have no prices.</p>
<p><strong><a href="/london/venues/993">The Waltzing Weasel (1324 Adelaide St N)</a></strong> rotates a daily special, according to its website, with prices before HST. Monday is wings at $12 a pound and a 20&nbsp;oz Coors Light at $8.50. Thursday is shepherd's pie at $18 with Irish pints at $9.50, and Sunday is fish and chips at $15.50 with Caesars at $6.75.</p>
<p><strong><a href="/london/venues/6960">Turtle Jack's (655 Fanshawe Park Rd W)</a></strong> lists Canadian and Coors Light 18&nbsp;oz drafts at $7, 5&nbsp;oz house wine at $6 and fried calamari at $14 on its chain-wide happy hour page, which shows no London hours. TodaysTab's October 19 check records 2 to 5&nbsp;PM daily and half-price wine bottles Wednesday. Call to confirm.</p>

<h2>Hyde Park</h2>
<p><strong><a href="/london/venues/1806">Taverna 1331 (1331 Hyde Park Rd)</a></strong> runs happy hour Monday to Saturday, 2 to 5&nbsp;PM, and all day Sunday, according to its website. In TodaysTab's October 23 records, 16&nbsp;oz draught is $6 (1331 Lite, Steam Whistle), a barbacoa taco is $6, oysters are $16 and a single burger is $12. Call to confirm prices.</p>

<h2>East and south London</h2>
<p><strong><a href="/london/venues/6958">Craft Farmacy (449 Wharncliffe Rd S, Suite 1)</a></strong>, on Wharncliffe Road South in south London, runs happy hour Tuesday to Friday, 3 to 5&nbsp;PM, with half-priced oysters and select drink and appetizer features, according to its website. The site lists no prices and no street address; the address comes from our records. Call 519-914-2699.</p>
<p><strong><a href="/london/venues/1798">Carey's Bar and Grill (1569 Oxford St E)</a></strong> has $5.50 pints (16&nbsp;oz, rotating draft) and a $15 wrap or sandwich with a side on Mondays, according to its website. Wednesday trivia, 8 to 10&nbsp;PM, brings $5 mixed drinks and 99-cent wings, dine in only.</p>
<p><strong><a href="/london/venues/1796">Dawghouse Pub and Eatery (699 Wilkins St)</a></strong> lists, on its website, a $7.99 burger and fries Tuesday, 88-cent wings and $5 glasses (6&nbsp;oz) of house wine Wednesday, and $9.99 tacos Thursday. Sunday has $8.88 mini pitchers and $5 Caesars until 5&nbsp;PM.</p>
<p><strong><a href="/london/venues/1811">Crabby Joe's Wellington South (557 Wellington Rd S)</a></strong> runs a $5 17&nbsp;oz domestic draught daily from 11&nbsp;AM to 5&nbsp;PM and half-price appetizers after 9&nbsp;PM, according to TodaysTab's October 31 check. Wednesday is $6 wine and Thursday is a $17 rack of ribs. The chain site has no London page, so call to confirm.</p>

<h2>What's not on this list</h2>
<p>These venues came up in our research or records, and we cannot confirm a current deal. <strong>Molly Bloom's Irish Pub (700 Richmond St)</strong> lists a wing special Monday and Tuesday and half-price nachos after 5&nbsp;PM Wednesday, with no prices published. <strong>Toboggan Brewing (585 Richmond St)</strong> runs Monday trivia with $20 lager pitchers in our October check, but its website shows no prices. <strong>The Church Key (476 Richmond St)</strong> lists 3 appetizers for $33 on Tuesday and Thursday evenings, but its page looks out of date. <strong>Crabby Joe's Downtown (276 Dundas St)</strong> was last checked October 13, and we have no confirmation it still runs the offers. Piper Arms (3090 Wonderland Rd S) has a deal in our records, but its website shows no London address.</p>

<h2>Frequently asked questions</h2>
<h3>What time is happy hour in London, Ontario?</h3>
<p>The most common window is 2 to 5&nbsp;PM, used by Taverna 1331, Moxies, Turtle Jack's and Rebel Layne. El Furniture Warehouse and Craft Farmacy run 3 to 5&nbsp;PM, The Canadian Brewhouse 2 to 6&nbsp;PM, The Keg until 6&nbsp;PM, and Lucy's Lounge 5 to 6:30&nbsp;PM, according to TodaysTab's October 2026 checks.</p>
<h3>Where is the cheapest beer in London, Ontario?</h3>
<p>The lowest price in our records is a 315&nbsp;mL Bud Light stein at $3.99 at The Canadian Brewhouse (1701 Richmond St), Monday to Saturday, 2 to 6&nbsp;PM, per TodaysTab's October 11 check. Joe Kool's lists $4 PBR drafts on Tuesday. Call to confirm.</p>
<h3>Which London, Ontario bars have late-night happy hour?</h3>
<p>Moxies (441 Richmond St) runs happy hour from 9&nbsp;PM to midnight, and to 1&nbsp;AM Friday and Saturday, according to its website. The Canadian Brewhouse advertises a late-night happy hour from 9&nbsp;PM to close. Our records also show half-price appetizers after 9&nbsp;PM at Crabby Joe's Wellington South and a Late Bite menu at Hunter &amp; Co. from 10&nbsp;PM.</p>
<h3>Is there a happy hour on Sunday in London, Ontario?</h3>
<p>Yes. Taverna 1331 (1331 Hyde Park Rd) runs happy hour all day Sunday, per its website. Beer Kitchen (100 Kellogg Lane) has $8 mimosas and Caesars, The Morrissey House (361 Dundas St) has $6 mimosas until 3&nbsp;PM, and Dawghouse (699 Wilkins St) has $5 Caesars until 5&nbsp;PM.</p>
<h3>Is there a minimum price for drinks in Ontario?</h3>
<p>Yes. The <a href="https://www.agco.ca/en/alcohol/appendix-2-registrars-guidelines-advertising-and-promotion/pricing-and-promotion-liquor">AGCO's pricing and promotion guidelines</a> say a standard drink may not be sold for less than $2.00, or $1.34 for spirits above 14.8% alcohol by volume. They also require revised prices to be posted and prohibit "2 for 1 drinks" in all circumstances.</p>
<h3>Which London neighbourhood has the most happy hours?</h3>
<p>Downtown, around Dundas and Talbot Streets, has the most in this guide with 6 of the 22 venues, including The Morrissey House and Holy Diver. Richmond Row has 5 more between 441 and 645 Richmond Street, including Moxies, Winks Eatery and Lucy's Lounge, so the two areas together hold half the list.</p>
<h3>How do I know these London deals are current?</h3>
<p>Each venue's entry says whether the deal comes from its own website or from TodaysTab's check, and the dates run from October 11 to October 31, 2026. We re-check the list monthly, and deals change, so call before you go. See <a href="/london/blog/how-we-verify-every-special">how we verify every special</a>.</p>

<h2>More London deals and nearby guides</h2>
<p>This guide is a snapshot from October 31, 2026. The live <a href="/london">London specials page</a> is always current, and you can browse by day: <a href="/london/tuesday">Tuesday</a>, <a href="/london/wednesday">Wednesday</a> and <a href="/london/friday">Friday</a>. Know a deal we missed or one that has changed? <a href="/london/submit">Submit it here</a>. See the <a href="/london/blog">London blog</a> for other guides. Ontario neighbours: <a href="/hamilton/blog/happy-hours-hamilton">Hamilton</a> and <a href="/ottawa/blog/happy-hours-ottawa">Ottawa</a>. More cities: <a href="/kelowna/blog/happy-hours-kelowna-2026">Kelowna</a>, <a href="/edmonton/blog/happy-hours-edmonton-2026">Edmonton</a> and <a href="/halifax/blog/happy-hours-halifax">Halifax</a>.</p>
`,
  },
  {
    slug: "happy-hours-niagara",
    category: "Guide",
    regions: ["niagara-region"],
    title: "Niagara Happy Hours 2026: 22 Spots With Deals",
    metaDescription:
      "22 Niagara happy hour spots in our November 2026 checks, from $2 oysters at Tide and Vine to $5 Tuesday pours at Silversmith. Call ahead to confirm.",
    publishedAt: "2026-11-01",
    excerpt:
      "Niagara has 22 spots with happy hour deals in our November 2026 checks, and the most common window is 3 to 5 PM at 6 venues.",
    contentHtml: `
<p>Quick answer: Niagara happy hour most often runs 3 to 5&nbsp;PM, and this guide covers 22 venues from Niagara Falls to Niagara-on-the-Lake, St. Catharines and Welland. Pints start at $6 (Legends on the Niagara, Sala 61, Taps Brewhouse), Silversmith Brewing pours $5 on Tuesdays and Tide and Vine sells $2 oysters. Niagara Falls has the most spots.</p>
<p>Last verified November 1, 2026. Where a venue's own site and our records differ, or a venue publishes no times or prices, we say so, and you should call ahead. We re-check the list monthly.</p>

<h2>Niagara happy hours at a glance</h2>
<table>
<thead><tr><th>Venue</th><th>Deal</th><th>Days and times</th><th>Price</th><th>Neighbourhood</th></tr></thead>
<tbody>
<tr><td><a href="/niagara-region/venues/6312">Tide and Vine Oyster House</a></td><td>Shucker's Choice oysters</td><td>Mon all day; Tue-Fri, 3 to 5&nbsp;PM</td><td>$2 each</td><td>Portage Road, Niagara Falls</td></tr>
<tr><td><a href="/niagara-region/venues/6324">Silversmith Brewing Co.</a></td><td>Tuesday pours; Silver Hours</td><td>Tue all day; Mon-Fri, 3 to 5&nbsp;PM</td><td>$5 pours; $2 off 16&nbsp;oz draught</td><td>Virgil (Niagara-on-the-Lake)</td></tr>
<tr><td><a href="/niagara-region/venues/6321">Legends on The Niagara Restaurant</a></td><td>Draft pints</td><td>Mon-Thu, 3 to 5&nbsp;PM</td><td>$6</td><td>Niagara Parkway</td></tr>
<tr><td><a href="/niagara-region/venues/6304">Sala Sixty One (61) Bar + Social</a></td><td>Domestic pints</td><td>Tue-Sun, 3 to 5&nbsp;PM</td><td>$6</td><td>St. Catharines</td></tr>
<tr><td><a href="/niagara-region/venues/6318">Table Rock Bistro + Wine Bar</a></td><td>Draft pints</td><td>4 to 6&nbsp;PM</td><td>$7</td><td>Niagara Parkway</td></tr>
<tr><td><a href="/niagara-region/venues/6299">Doc Magilligan's Restaurant &amp; Irish Pub</a></td><td>Pints, house wine, snacks</td><td>Mon-Fri, 2 to 5&nbsp;PM</td><td>$7 pints</td><td>Lundy's Lane</td></tr>
<tr><td><a href="/niagara-region/venues/6309">NOTL Bar &amp; Restaurant</a></td><td>Pints, select wines</td><td>Sat-Sun, 2 to 4&nbsp;PM</td><td>$8 pints, $11 wine</td><td>Old Town, Niagara-on-the-Lake</td></tr>
<tr><td><a href="/niagara-region/venues/1041">Weinkeller Restaurant</a></td><td>Signature cocktails, bottles</td><td>Fri-Sat, 4 to 6&nbsp;PM</td><td>$7 cocktails</td><td>Victoria Avenue</td></tr>
<tr><td><a href="/niagara-region/venues/6363">Twenty Kitchen &amp; Bar</a></td><td>Cocktails, wine, cans</td><td>Daily, 4:30 to 6:30&nbsp;PM</td><td>$12 cocktails, $6.50 cans</td><td>Downtown St. Catharines</td></tr>
</tbody>
</table>

<p>The Niagara Region had 477,941 residents in the 2021 Census, up 6.7 per cent from 2016, according to <a href="https://www12.statcan.gc.ca/census-recensement/2021/as-sa/fogs-spg/Page.cfm?lang=e&amp;topic=1&amp;dguid=2021A00033526">Statistics Canada</a>. Ontario's alcohol regulator has allowed the words "happy hour" in advertising since May 6, 2019, according to <a href="https://www.agco.ca/en/news/info-bulletin-no-56-regulatory-modernization-and-burden-reduction-changes-ontarios-beverage">AGCO Info Bulletin No. 56</a>. According to TodaysTab's checks on November 1, 2026, we track 179 active venues in the Niagara region and 51 of them have a current special that meets our rules (confidence of 0.7 or higher, re-checked within 45 days). Of those, 26 have a happy hour deal with a stated day or time. The most common window is 3 to 5&nbsp;PM, at 6 venues. In our records only 3 venues have a window starting at 8:30&nbsp;PM or later: the two Niagara Falls Keg locations and NITRO in St. Catharines. The lowest regular drink price in our records is $5, at Silversmith Brewing on Tuesdays, tied with Newark Brewing's member pints.</p>

<h2>Fallsview: hotel and casino bars above the Falls</h2>
<p>Fallsview Boulevard is the high-rise strip of hotels, casino floors and rooftop bars.</p>
<p><strong><a href="/niagara-region/venues/6298">Wildflower Social (6361 Fallsview Blvd)</a></strong> sits inside the Hilton. Its Flower Hour runs Sunday to Thursday, 3 to 6&nbsp;PM, and takes $5 off feature cocktails, mocktails and shareable appetizers, according to its website.</p>
<p><strong><a href="/niagara-region/venues/6311">La Favella (6671 Fallsview Blvd)</a></strong> is a rooftop bar and patio in Fallsview. According to TodaysTab's October check, happy hour runs Thursday and Friday, 5 to 6&nbsp;PM, and Saturday and Sunday, 4 to 6&nbsp;PM, with the full food menu and signature cocktails at $10, and Friday is Ladies Night. The venue's website did not show these details, so call 905-354-8775 to confirm.</p>
<p><strong><a href="/niagara-region/venues/6319">The Keg Steakhouse + Bar, Fallsview (6455 Fallsview Blvd)</a></strong> lists happy hour Sunday to Friday from noon to 5&nbsp;PM and again from 9&nbsp;PM to close, in the bar, lounge and patio. Its page does not publish prices.</p>
<p><strong><a href="/niagara-region/venues/6349">Infinity Bar (6380 Fallsview Blvd)</a></strong> is on the Fallsview Casino floor. Sunday to Thursday, 3 to 5&nbsp;PM, it takes $2 off well liquor, draft domestic beer and house wine, according to the casino's website.</p>

<h2>Clifton Hill and Victoria Avenue: casino and tourist strip</h2>
<p>The streets between Clifton Hill and Casino Niagara hold the older tourist core, with steakhouses and sports bars close together.</p>
<p><strong><a href="/niagara-region/venues/1041">Weinkeller Restaurant (5633 Victoria Ave)</a></strong> runs a Friday and Saturday happy hour, 4 to 6&nbsp;PM, according to TodaysTab's October check (the restaurant posts its happy hour menu as images, so call 289-296-4667 to confirm). Signature cocktails are $7, domestic and imported bottles $8, a 6&nbsp;oz house wine $11, oysters $2 and BBQ riblets $3.</p>
<p><strong><a href="/niagara-region/venues/6439">The Keg Steakhouse + Bar, Courtyard Marriott (5950 Victoria Ave)</a></strong> shows happy hour Monday to Friday, 4 to 6&nbsp;PM, weekends noon to 5&nbsp;PM, and late night from 8:30&nbsp;PM Sunday to Thursday and 9&nbsp;PM Friday and Saturday, according to TodaysTab's October check. The Keg's website did not load for us and lists no prices, so call before you go.</p>
<p><strong><a href="/niagara-region/venues/6373">LEV2L Sports Bar (5705 Falls Ave)</a></strong> is inside Casino Niagara. Our records show happy hour Monday to Friday, 3 to 5&nbsp;PM, at $6; call to confirm.</p>

<h2>Lundy's Lane, Queen Street and Portage Road</h2>
<p>Lundy's Lane is the historic district, Queen Street is in downtown Niagara Falls, and Tide and Vine sits on Portage Road.</p>
<p><strong><a href="/niagara-region/venues/6299">Doc Magilligan's Restaurant &amp; Irish Pub (6400 Lundy's Lane)</a></strong> has happy hour Monday to Friday, 2 to 5&nbsp;PM, in our October check (its homepage does not list times, so call 905-374-0021 to confirm). A pint of the Niagara College rotation tap or Amsterdam 3 Speed Lager is $7, a 6&nbsp;oz house white or red is $7, Irish nachos are $10.50, Doc's poutine and feta bruschetta are $8, and curry fries are $6.</p>
<p><strong><a href="/niagara-region/venues/2379">Taps Brewhouse (4680 Queen St)</a></strong> pours one $6 beer per day, all day, according to its website: Art Attack IPA Monday, Flying Colours Lager Tuesday, Elegant Effect Amber Ale Wednesday, Black Moon Porter Thursday and Belgian Wit Friday. No beer special is listed for Saturday or Sunday.</p>
<p><strong><a href="/niagara-region/venues/6312">Tide and Vine Oyster House (3491 Portage Rd)</a></strong> runs happy hour all day Monday and 3 to 5&nbsp;PM Tuesday to Friday, according to its website. Shucker's Choice oysters are $2, mussels are half price and Counterpart Pur Pilsner pints are $6.</p>

<h2>Niagara Parkway: Niagara Parks restaurants</h2>
<p>These two restaurants are run by Niagara Parks along the river and are listed as seasonal, so confirm they are open before a November visit.</p>
<p><strong><a href="/niagara-region/venues/6318">Table Rock Bistro + Wine Bar (6650 Niagara Pkwy)</a></strong> lists happy hour from 4 to 6&nbsp;PM with draft pints at $7 and 9&nbsp;oz wine priced as 6&nbsp;oz. The page does not name the days, and our records do not specify days, so call to confirm.</p>
<p><strong><a href="/niagara-region/venues/6321">Legends on The Niagara Restaurant (9561 Niagara Pkwy)</a></strong> pours $6 pints (on tap only) and 9&nbsp;oz wine for the price of 6&nbsp;oz Monday to Thursday, 3 to 5&nbsp;PM. Sundays have $6 Caesars all day. Niagara Parks lists these as restaurant promotions rather than a happy hour and the restaurant as seasonal, April to November, so call 905-295-9595 before a November visit.</p>

<h2>Niagara-on-the-Lake: Old Town and wine country</h2>
<p>Old Town centres on Queen Street.</p>
<p><strong><a href="/niagara-region/venues/2371">11th POST on Queen (135 Queen St)</a></strong> lists happy hour cocktails and bites at 3 to 5&nbsp;PM on weekdays, but its site shows Tuesday as closed on one page and publishes no happy hour times on its homepage, so call 289-646-7678 to confirm days. Its prices are in a PDF we could not read.</p>
<p><strong><a href="/niagara-region/venues/6309">NOTL Bar &amp; Restaurant (126 Queen St)</a></strong> has a weekend happy hour, Saturday and Sunday, 2 to 4&nbsp;PM, with $11 glasses of select wine and $8 pints, indoors or on the covered patio, according to its July 2026 happy hour menu.</p>
<p><strong><a href="/niagara-region/venues/1042">Peller Estates Winery Restaurant (290 John St E)</a></strong> has a daily 12 to 1&nbsp;PM social hour, listed at its Terrace Wine Bar, in TodaysTab's October check: a Peller Bloody Caesar, a Wake Up in Wine Country Martini and classic poutine, each $12. The winery's page did not show it, so call to confirm.</p>
<p><strong><a href="/niagara-region/venues/6324">Silversmith Brewing Co. (1523 Niagara Stone Rd, Virgil)</a></strong> has the clearest weekly schedule in the region, according to its website. Silver Hours are Monday to Friday, 3 to 5&nbsp;PM, with $2 off 16&nbsp;oz Silversmith draught. Tuesday is $5 pours and $3 oysters (minimum 6), Wednesday is $3 off 16&nbsp;oz pours.</p>

<h2>St. Catharines: St. Paul Street and the west end</h2>
<p>St. Paul Street is the downtown strip, and Sala 61 sits on Vansickle Road in the west end.</p>
<p><strong><a href="/niagara-region/venues/6363">Twenty Kitchen &amp; Bar (259 St. Paul St)</a></strong> runs happy hour daily, 4:30 to 6:30&nbsp;PM, according to its website: cocktails $12, a 5&nbsp;oz glass of any wine $12, canned craft beer or seltzer $6.50, and whipped ricotta, a small charcuterie board or beef tartare at $13.</p>
<p><strong><a href="/niagara-region/venues/6304">Sala Sixty One (61) Bar + Social (125 Vansickle Rd)</a></strong> lists happy hour 3 to 5&nbsp;PM with $6 domestic pints, 6&nbsp;oz wine and 1&nbsp;oz well drinks, according to its website. It is closed Mondays.</p>
<p><strong><a href="/niagara-region/venues/6336">Cold Break Brewing (193 St. Paul St W)</a></strong> lists $6 beers on Wednesdays in TodaysTab's October check, with other weekly food specials; its site did not load for us, so call to confirm.</p>

<h2>Welland, Thorold and Beamsville</h2>
<p>These three towns each have a local pub or brewery with one standing weekly deal.</p>
<p><strong><a href="/niagara-region/venues/1038">Cheers - Yia Mas Greek Restaurant (292 E Main St, Welland)</a></strong> runs a Thursday wing and pint: a pound of jumbo wings from $15.99 with a 20&nbsp;oz Cheers Premium Lager draft at $7.20, according to its website. It is closed Mondays.</p>
<p><strong><a href="/niagara-region/venues/6328">Donnelly's Pub (54 Front St S, Thorold)</a></strong> has a $1 wing special on Thursdays, according to TodaysTab's October check. A 10-wing minimum applies per order, according to its specials page; call 905-227-1947 to confirm. The pub is closed Monday and Tuesday.</p>
<p><strong><a href="/niagara-region/venues/6335">Newark Brewing: Bar &amp; Restaurant (4766 Christie Dr, Beamsville)</a></strong> offers $5 pints (16&nbsp;oz) to Stein Club members, according to its website. Ask the taproom for the current Stein Club price. It has no happy hour window and is closed Tuesdays.</p>

<h2>What's not on this list</h2>
<p>Niagara Brewing Company Taproom is left out because its own site gives 4915-A Clifton Hill as its address while our records show a $4 beer from 3 to 4&nbsp;PM at 6380 Fallsview Blvd, and we could not reconcile the two. Bar Barista at Fallsview Casino has no happy hour on the casino's site. NITRO in St. Catharines shows a $5 domestic beer on Fridays, 10 to 11&nbsp;PM, in our records, but we could not confirm it. Kelseys lists a daily happy hour at its St. Catharines locations, but TodaysTab does not track its current prices. Trust Beer Bar, the Olde Angel Inn and Hob Nob Restaurant appear on other roundups, and we have no confirmed window for them.</p>

<h2>Frequently asked questions</h2>
<h3>What time is happy hour in Niagara Falls?</h3>
<p>Most Niagara Falls happy hours run 2 to 6&nbsp;PM. Doc Magilligan's is 2 to 5&nbsp;PM on weekdays, Infinity Bar is 3 to 5&nbsp;PM Sunday to Thursday, Wildflower Social is 3 to 6&nbsp;PM, and Table Rock Bistro is 4 to 6&nbsp;PM. The Keg on Fallsview Boulevard adds a second window from 9&nbsp;PM to close.</p>
<h3>Where is the cheapest beer in Niagara?</h3>
<p>In our records the lowest regular drink price is $5, at Silversmith Brewing in Virgil on Tuesdays, tied with Newark Brewing's member pints. Pints at $6 are the usual floor elsewhere: Legends on the Niagara and Tide and Vine on weekday afternoons, Sala 61 from 3 to 5&nbsp;PM, and Taps Brewhouse with one $6 beer each weekday. Newark Brewing charges $5 pints to Stein Club members.</p>
<h3>Is there a happy hour in Niagara-on-the-Lake?</h3>
<p>Yes. Silversmith Brewing in Virgil takes $2 off 16&nbsp;oz draught Monday to Friday from 3 to 5&nbsp;PM, 11th POST on Queen lists a weekday happy hour from 3 to 5&nbsp;PM, and NOTL Bar &amp; Restaurant on Queen Street runs $8 pints and $11 wine on Saturday and Sunday from 2 to 4&nbsp;PM.</p>
<h3>Which Niagara bars have late-night happy hour?</h3>
<p>The Keg Steakhouse on Fallsview Boulevard lists happy hour from 9&nbsp;PM to close Sunday to Friday, according to its website. Our records show the Keg at 5950 Victoria Avenue starting late night at 8:30&nbsp;PM Sunday to Thursday and 9&nbsp;PM on weekends, but its site did not load, so call first.</p>
<h3>Is there a weekend happy hour in Niagara?</h3>
<p>Yes. NOTL Bar &amp; Restaurant is Saturday and Sunday, 2 to 4&nbsp;PM, and Weinkeller on Victoria Avenue runs Friday and Saturday, 4 to 6&nbsp;PM, according to TodaysTab's October check. La Favella lists Thursday to Sunday (5 to 6&nbsp;PM Thursday and Friday, 4 to 6&nbsp;PM weekends), and Legends on the Niagara has $6 Caesars all day Sunday.</p>
<h3>Is happy hour allowed in Ontario?</h3>
<p>Yes. The Alcohol and Gaming Commission of Ontario removed its ban on the words "Happy Hour" and "Cheap Drinks" from its advertising guidelines effective May 6, 2019. Licensees must still keep price promotions responsible and must not promote immoderate consumption, so deals are priced discounts and not unlimited offers.</p>

<h2>More Niagara and Ontario guides</h2>
<p>This post is a snapshot of November 1, 2026; the live <a href="/niagara-region">Niagara region page</a> is always current. Plan by day with <a href="/niagara-region/thursday">Thursday</a>, <a href="/niagara-region/friday">Friday</a> and <a href="/niagara-region/saturday">Saturday</a> specials, read <a href="/niagara-region/blog/how-we-verify-every-special">how we verify every special</a> or browse the <a href="/niagara-region/blog">Niagara blog</a>. If your bar is missing or a price has changed, <a href="/niagara-region/submit">submit it here</a>. Other Ontario and Canadian guides: <a href="/hamilton/blog/happy-hours-hamilton">Hamilton</a>, <a href="/toronto-core/blog/happy-hours-toronto">Toronto</a>, <a href="/london/blog/happy-hours-london-ontario">London</a>, <a href="/ottawa/blog/happy-hours-ottawa">Ottawa</a>, <a href="/kelowna/blog/happy-hours-kelowna-2026">Kelowna</a> and <a href="/edmonton/blog/happy-hours-edmonton-2026">Edmonton</a>.</p>
`,
  },
  {
    slug: "happy-hours-halton",
    category: "Guide",
    regions: ["halton-region"],
    title: "Halton Happy Hours 2026: 19 Spots With Deals",
    metaDescription:
      "Halton Region happy hours 2026: 19 spots in Oakville, Burlington, Milton and Halton Hills, with $5 pints, $7 drinks and 9 PM deals. Checked Nov 1, 2026.",
    publishedAt: "2026-11-01",
    excerpt:
      "As of November 1, 2026, TodaysTab tracks 174 Halton venues and 41 have a current dated special, with 3 to 5 PM the most common window.",
    contentHtml: `
<p>Quick answer: Halton Region happy hours usually run 3 to 5&nbsp;PM or 3 to 6&nbsp;PM, and several places repeat the deal from 9&nbsp;PM to close. As of November 1, 2026, domestic beer starts at $5 to $6, and wine and cocktails mostly run $7 to $10. Burlington has the most spots, and this guide lists 19 venues across Oakville, Burlington, Milton, Georgetown and Acton.</p>
<p>Last verified November 1, 2026. Where a venue's own site and our records differ, or a venue publishes no times or prices, we say so, and you should call ahead. We re-check the list monthly.</p>
<table>
<thead><tr><th>Venue</th><th>Deal</th><th>Days and times</th><th>Price</th><th>Neighbourhood</th></tr></thead>
<tbody>
<tr><td><a href="/halton-region/venues/4249">Harpers Landing</a></td><td>Wine, premium draught, cocktails, pizzas</td><td>Daily, 3-5&nbsp;PM and 9&nbsp;PM to close</td><td>$8 wine, $7 draught, $9 cocktails</td><td>Oakville, Cornwall Road</td></tr>
<tr><td><a href="/halton-region/venues/4465">Jacksons Landing</a></td><td>Wine, premium draught, cocktails</td><td>Daily, 3-5&nbsp;PM and 9&nbsp;PM to close</td><td>$8 wine, $7 draught, $9 cocktails</td><td>Burlington, New Street</td></tr>
<tr><td><a href="/halton-region/venues/4445">Isabelle Restaurant &amp; Lounge</a></td><td>Wine, beer, cocktails, oysters</td><td>Mon-Fri, 4-6&nbsp;PM</td><td>$10 wine, $8 beer, $10 cocktails</td><td>Burlington, Elizabeth Street</td></tr>
<tr><td><a href="/halton-region/venues/1005">Spencer's at the Waterfront</a></td><td>Cocktail hour highballs, wine, draught</td><td>Mon-Fri, 3:30-5:30&nbsp;PM</td><td>$7.50 highball, $10 cocktails and wine</td><td>Burlington, Lakeshore Road</td></tr>
<tr><td><a href="/halton-region/venues/4243">The Lone Wolf - Resto Bar</a></td><td>Pints, bar rail, food under $10</td><td>Sun-Thu 2-6&nbsp;PM, Fri-Sat 2-5&nbsp;PM</td><td>$5 pints, $5 bar rail</td><td>Burlington, Dillon Road</td></tr>
<tr><td><a href="/halton-region/venues/4379">Halton Crown Pub and Grill</a></td><td>Half-price appetizer, bar rail, domestic pint</td><td>Daily, 9&nbsp;PM to close</td><td>$5 bar rail, $6 domestic pint</td><td>Burlington, New Street</td></tr>
<tr><td><a href="/halton-region/venues/4430">Shoeless Joe's Sports Grill</a></td><td>16&nbsp;oz Budweiser or Bud Light</td><td>Sun-Thu, all day</td><td>$5</td><td>Georgetown, Guelph Street</td></tr>
<tr><td><a href="/halton-region/venues/4478">Chuck's Roadhouse Bar &amp; Grill</a></td><td>Half-price appetizers</td><td>Daily, after 9&nbsp;PM</td><td>Half price</td><td>Milton, Main Street East</td></tr>
</tbody>
</table>
<p>Halton Region had 596,637 residents in the 2021 Census, including 213,759 in Oakville, 186,948 in Burlington, 132,979 in Milton and 62,951 in Halton Hills, according to <a href="https://www.halton.ca/getmedia/fd8d756a-2713-4ce5-ad67-d9060ef9fc78/HE-census-infographic-population-and-dwellings-2021.aspx">Halton Region's 2021 Census infographic</a>. According to TodaysTab's checks on November 1, 2026, 41 of the 174 Halton venues we track (24%) have at least one current dated special. Eight venues named here list a 9&nbsp;PM-to-close window: Harpers Landing, Jacksons Landing, The Oakville Pump &amp; Patio, Browns Socialhouse Erin Mills, Bo.Vine, Halton Crown Pub and Grill, Milestones and Chuck's Roadhouse (appetizers only). Among venues with a stated start and end, 3 to 5&nbsp;PM is the most common window (4 venues), then 3 to 6&nbsp;PM (3), across the venues we track. The lowest beer price among venues named here is $5, for a 16&nbsp;oz Budweiser at Shoeless Joe's, a 16&nbsp;oz draught at Bo.Vine and pints at The Lone Wolf.</p>

<h2>Oakville: Cornwall Road, Winston Park Drive and Upper Middle Road</h2>
<p>Oakville's deals sit along Cornwall Road, Winston Park Drive and Upper Middle Road.</p>
<p><strong><a href="/halton-region/venues/4249">Harpers Landing (481 Cornwall Road, Oakville)</a></strong> posts a happy hour menu on its own site: daily 3 to 5&nbsp;PM and 9&nbsp;PM to close, with $8 glasses of wine, $7 premium draught, $9 cocktails, $6 and $12 starters and $15 pizzas and burgers.</p>
<p><strong><a href="/halton-region/venues/4394">The Oakville Pump &amp; Patio (1011 Upper Middle Road East, Oakville)</a></strong> runs $7 drinks and $9 happy-hour-only dishes daily, 3 to 6&nbsp;PM and again from 9&nbsp;PM to close, according to its site. Mondays take $5 off each pound of wings, and Wednesdays take $15 off wine bottles.</p>
<p><strong><a href="/halton-region/venues/4393">Browns Socialhouse Erin Mills (2525 Hampshire Gate, Oakville)</a></strong> lists its Social Hour as daily 2 to 5&nbsp;PM and 9&nbsp;PM to close. The site shows no prices, so the following is according to TodaysTab's October check: 1&nbsp;oz social cocktails $6, a 6&nbsp;oz glass of social wine $7.50, a 385&nbsp;ml Social Lager $5.75 and half-price bottles of wine. Call to confirm.</p>
<p><strong><a href="/halton-region/venues/4250">Bo.Vine Burgers &amp; Bar (2051 Winston Park Drive, Oakville)</a></strong> serves a 9&nbsp;PM happy hour according to TodaysTab's October check: 16&nbsp;oz draught $5, premium draught $6, rail drinks $5, house wine $5. Its site shows no happy hour page, so call to confirm.</p>
<p><strong><a href="/halton-region/venues/1002">Symposium Cafe Restaurant &amp; Lounge Oakville (1500 Upper Middle Road West)</a></strong> lists on its site half-price beer pitchers Monday and Tuesday, $7 martinis and mules Wednesday and half-price pitchers Saturday. TodaysTab's October check also lists $7 premium draught Tuesday and $10 off wine bottles Thursday, which the site does not show, so call to confirm.</p>

<h2>Burlington: Lakeshore Road and Elizabeth Street</h2>
<p><strong><a href="/halton-region/venues/1005">Spencer's at the Waterfront (1340 Lakeshore Road, Burlington)</a></strong> lists cocktail hour Monday to Friday, 3:30 to 5:30&nbsp;PM, on its site. According to TodaysTab's October check, the house-pour highball is $7.50, and the sangria, margarita, Moscow mule, Cave Spring Pearle wines and a 16&nbsp;oz Beau's Lug Tread draught are $10 each. Select bottles are half price Tuesdays from 5&nbsp;PM.</p>
<p><strong><a href="/halton-region/venues/4445">Isabelle Restaurant &amp; Lounge (3 Elizabeth Street, Burlington)</a></strong> sits inside The Pearle Hotel. Its own site lists happy hour Monday to Friday, 4 to 6&nbsp;PM, with $10 glasses of Villa Folini sparkling, Cave Spring riesling or cabernet franc, $8 beers, $10 cocktails and $2.50 oysters.</p>
<p><strong><a href="/halton-region/venues/4395">radius on Brant (455 Brant Street, Burlington)</a></strong> lists a daily 3 to 5&nbsp;PM happy hour of $15 items, plus $6 spritzes and craft beers on Tuesdays, 50% off select wine with live jazz on Wednesdays and $12 martinis with live music on Thursdays. The site also covers a Hamilton location, so call to confirm which deals apply.</p>

<h2>Burlington: Brant Street, Walker's Line and Dillon Road</h2>
<p><strong><a href="/halton-region/venues/1006">Milestones Grill + Bar (1200 Brant Street, Unit 30, Burlington)</a></strong> lists happy hour on its site as 3 to 6&nbsp;PM daily, plus 9 to 11&nbsp;PM Monday to Thursday, 9&nbsp;PM to midnight Friday and Saturday and 9 to 10&nbsp;PM Sunday. According to TodaysTab's October check, the 3 to 6&nbsp;PM menu has $5 Bellinis, highballs and 14&nbsp;oz Budweiser or Bud Light, $5 garlic parmesan fries and $6 snack tacos. Per TodaysTab's October check, Tuesday wine bottles are half price.</p>
<p><strong><a href="/halton-region/venues/4390">Uptown Social House (1900 Walker's Line, Burlington)</a></strong> posts its happy hour on its own site: Monday to Friday, 12 to 5&nbsp;PM beer buckets at $25 for five bottles or $20 for four tallboys, and half-price wine from 4 to 7&nbsp;PM. Thursday is $5 tacos, $5 tequila shots, $5 Sol and $6 margaritas. Tuesday wings are $0.89 each and Sunday adds $6 Caesars or mimosas.</p>
<p><strong><a href="/halton-region/venues/4243">The Lone Wolf - Resto Bar (1233 Dillon Road, Burlington)</a></strong> sits in the BATTS Athletic building and is open 2&nbsp;PM to 2&nbsp;AM daily, per its site. According to TodaysTab's October check, happy hour is Sunday to Thursday 2 to 6&nbsp;PM and Friday and Saturday 2 to 5&nbsp;PM, with $5 pints, $5 bar rail, $5 mocktails and food under $10 (three beef sliders $9, a pound of wings $9). Sundays 3 to 10&nbsp;PM carry half-price drinks. The site lists no times or prices; call to confirm.</p>

<h2>Burlington: New Street</h2>
<p><strong><a href="/halton-region/venues/4465">Jacksons Landing (5000 New Street, Burlington)</a></strong> posts the same happy hour as Harpers Landing, since both belong to The Landing Group: daily 3 to 5&nbsp;PM and 9&nbsp;PM to close, with $8 wine, $7 premium draught, $9 cocktails and $6 and $12 starters. Wednesdays are half-price wine bottles all day.</p>
<p><strong><a href="/halton-region/venues/4379">Halton Crown Pub and Grill (4057 New Street, Burlington)</a></strong> lists a daily happy hour from 9&nbsp;PM to close on its site: half-price appetizers, $5 bar rail, $6 domestic pints and $5 desserts. According to TodaysTab's October check, Monday adds 1&nbsp;lb wings for $12 with a $6 pint.</p>

<h2>Milton: Main Street, Holly Avenue and Ontario Street South</h2>
<p>Milton is the fastest-growing municipality in the Region, up 20.7% between 2016 and 2021 per Halton's census figures, with mostly pub-style weekly features.</p>
<p><strong><a href="/halton-region/venues/1008">Symposium Cafe Restaurant &amp; Lounge Milton (611 Holly Avenue)</a></strong> lists on its site a weekly rotation: half-price beer pitchers Monday, $7 martinis and mules Wednesday, half-price sangria, margarita and draft pitchers Saturday, and two-for-one desserts Sunday. Thursday has $10 off bottles of wine and prosecco on its specials calendar. Tuesday lists half-price pitchers, and the calendar also shows $5 wine and beer, so call to confirm.</p>
<p><strong><a href="/halton-region/venues/4433">Ned Devine's Emerald Lounge (575 Ontario Street South, Milton)</a></strong> runs a themed week. According to TodaysTab's October check: Wing It Monday is 1&nbsp;lb of wings for $9.95 or $15.95 with a pint, Irish Wednesday is $7 Irish pints and whiskey, Thirsty Thursday is $7.25 domestic pints and Sundays have $6.50 Caesars, mimosas and prosecco until 3&nbsp;PM.</p>
<p><strong><a href="/halton-region/venues/4253">Keenan's Irish Pub (51 James Snow Parkway, Milton)</a></strong> shows weekly specials on a chain page with $5 domestic pints Monday to Wednesday and $5 bar rail, pints and house wine Thursday, but that page is for the Brampton location, so call the Milton pub to confirm.</p>
<p><strong><a href="/halton-region/venues/4478">Chuck's Roadhouse Bar &amp; Grill (270 Main Street East, Milton)</a></strong> lists half-price appetizers after 9&nbsp;PM every day, dine-in only with a beverage purchase, on its offers page. According to TodaysTab's October check it also runs $8 30&nbsp;oz domestics on Tuesdays and $6 glasses of wine on Fridays; confirm with the restaurant.</p>

<h2>Georgetown and Acton (Halton Hills)</h2>
<p>Halton Hills deals are weekday pub features in Georgetown and Acton.</p>
<p><strong><a href="/halton-region/venues/4430">Shoeless Joe's Sports Grill (367 Guelph Street, Georgetown)</a></strong> sells a 16&nbsp;oz Budweiser or Bud Light for $5 Sunday to Thursday, all day, with a beverage purchase and dine-in only, according to TodaysTab's October check. Tuesdays add 1&nbsp;lb of wings for $10.</p>
<p><strong><a href="/halton-region/venues/4405">Tanners Restaurant and Catering (40 Eastern Avenue, Acton)</a></strong> lists on its own site $1 off any pint on Tuesdays, $1 off a glass of wine and $4 off a bottle on Wednesdays, and 8 wings for $15 on Thursdays. It is closed Sundays, Mondays and statutory holidays. It also lists $1 off a glass and $4 off a pitcher of sangria on Saturdays, and serves Tuesday to Saturday, 11:30&nbsp;AM to 9&nbsp;PM.</p>

<h2>What's not on this list</h2>
<p>These places appear on competitor lists or in our database, but we left them out because we could not confirm a current, dated deal. Blk Swan Kitchen Hub in Oakville has a Facebook page and no street address we could check. The Tipsy Fox in Oakville (478 Dundas Street West) and Burlington (1250 Brant Street) appear in our data, but we could not confirm either address or a location-specific deal. Turtle Jack's in Oakville and Milton, Scaddabush and Montana's in Oakville have only game-day, wine-night or food deals in our data. The Keg in Burlington and Oakville and State &amp; Main in Oakville publish happy hours, but TodaysTab has not verified them.</p>

<h2>Frequently asked questions</h2>
<h3>What time is happy hour in Halton Region?</h3>
<p>The most common window in TodaysTab's data is 3 to 5&nbsp;PM, followed by 3 to 6&nbsp;PM. Harpers Landing and Jacksons Landing both run 3 to 5&nbsp;PM, Milestones in Burlington runs 3 to 6&nbsp;PM, and Isabelle runs 4 to 6&nbsp;PM weekdays. Many add a 9&nbsp;PM-to-close window.</p>
<h3>Which Halton bars have late-night happy hour?</h3>
<p>As of November 1, 2026, eight venues named here list a 9&nbsp;PM-to-close window: Harpers Landing, Jacksons Landing, The Oakville Pump &amp; Patio, Browns Socialhouse Erin Mills, Bo.Vine, Halton Crown Pub and Grill, Milestones and Chuck's Roadhouse (appetizers only). Halton Crown posts $5 bar rail and $6 domestic pints.</p>
<h3>Where is the cheapest beer in Halton?</h3>
<p>The lowest beer price among venues named here is $5: a 16&nbsp;oz Budweiser or Bud Light at Shoeless Joe's in Georgetown, Sunday to Thursday, a 16&nbsp;oz draught at Bo.Vine after 9&nbsp;PM, and pints at The Lone Wolf. All three come from TodaysTab's October check, so call to confirm.</p>
<h3>Is there a happy hour on Sundays in Burlington?</h3>
<p>Yes, a few. Uptown Social House sells $6 Caesars or mimosas on Sundays, per TodaysTab's October check Milestones lists $7 one-ounce Caesars, and The Lone Wolf has half-price drinks from 3 to 10&nbsp;PM. Halton Crown posts its 9&nbsp;PM happy hour daily. Call ahead.</p>
<h3>Where can I find half-price wine in Halton?</h3>
<p>Wednesday is the main night. Harpers Landing and Jacksons Landing list half-price bottles all day and radius on Brant lists 50% off select wine with live jazz. Spencer's does select half-price bottles Tuesdays from 5&nbsp;PM, and Milestones lists 50% off bottles on Tuesdays per TodaysTab's October check.</p>
<h3>Are there happy hour deals in Milton, Georgetown and Acton?</h3>
<p>Yes. Milton has Symposium, Ned Devine's, Keenan's and Chuck's Roadhouse, which lists half-price appetizers after 9&nbsp;PM. Georgetown has Shoeless Joe's with $5 Budweiser. Acton has Tanners, with $1 off pints on Tuesdays and $1 off wine glasses on Wednesdays, closed Sundays and Mondays.</p>
<h3>How do I know these Halton deals are current?</h3>
<p>TodaysTab re-checks each venue and dates every special. Every deal here was verified within 45 days of November 1, 2026. Where the venue's own website does not show a deal that only our records have, we say so and suggest calling.</p>

<h2>More Halton deals and nearby guides</h2>
<p>This post is a snapshot, and the live <a href="/halton-region">Halton Region page</a> is always current. Browse by day: <a href="/halton-region/wednesday">Wednesday</a>, <a href="/halton-region/thursday">Thursday</a> and <a href="/halton-region/friday">Friday</a>. Know a deal we missed? <a href="/halton-region/submit">Submit it here</a>. Read how we check in <a href="/halton-region/blog/how-we-verify-every-special">how we verify every special</a>, or see the <a href="/halton-region/blog">Halton blog index</a>. Nearby and sibling guides: <a href="/hamilton/blog/happy-hours-hamilton">Hamilton</a>, <a href="/toronto-core/blog/happy-hours-toronto">Toronto</a>, <a href="/london/blog/happy-hours-london-ontario">London, Ontario</a>, <a href="/barrie-simcoe-county/blog/happy-hours-barrie">Barrie</a>, <a href="/ottawa/blog/happy-hours-ottawa">Ottawa</a> and <a href="/vancouver/blog/happy-hours-vancouver">Vancouver</a>.</p>
`,
  },
  {
    slug: "happy-hours-surrey",
    category: "Guide",
    regions: ["surrey"],
    title: "Surrey Happy Hours 2026: 22 Spots With Deals",
    metaDescription:
      "Surrey and White Rock happy hours 2026: 22 venues with dated deals, from a $4.99 confirmed 16 oz lager in Cloverdale to $5 highballs. Times, days and prices.",
    publishedAt: "2026-11-01",
    excerpt:
      "TodaysTab found 22 Surrey and White Rock venues with a dated happy hour deal as of November 1, 2026, and the lowest confirmed in-window beer price is $4.99 for a 16 oz lager in Cloverdale.",
    contentHtml: `
<p>Quick answer: Surrey and White Rock happy hours usually run 2 to 6&nbsp;PM, and 3 to 6&nbsp;PM is the most common window. TodaysTab has 22 venues with a dated deal, White Rock has the most (6), and prices start near $5 for a 16&nbsp;oz beer or a well highball. Five venues run late-night windows in our structured data, and two more list a 9&nbsp;PM window.</p>
<p>Last verified November 1, 2026. Where a venue's own site and our records differ, or a venue publishes no times or prices, we say so, and you should call ahead. We re-check the list monthly.</p>
<table><thead><tr><th>Venue</th><th>Deal</th><th>Days and times</th><th>Price</th><th>Neighbourhood</th></tr></thead><tbody>
<tr><td><a href="/surrey/venues/6875">Zapoteca (15495 Marine Drive)</a></td><td>Margarita, 6&nbsp;oz house wine, draft beer</td><td>Mon-Fri, 2-5&nbsp;PM</td><td>$11 margarita, $9 wine, $6 beer</td><td>White Rock</td></tr>
<tr><td><a href="/surrey/venues/6905">Par4 Kitchen &amp; Bar (5580 152 Street)</a></td><td>Tacos and tequila shots</td><td>Thursday</td><td>$4 each (tacos: minimum 3)</td><td>Sullivan Station</td></tr>
<tr><td><a href="/surrey/venues/2319">Hawthorne Beer Market &amp; Bistro (5633 176th Street)</a></td><td>16&nbsp;oz Phillips lager or hazy pale ale</td><td>Daily, 3-5&nbsp;PM</td><td>$4.99</td><td>Cloverdale</td></tr>
<tr><td><a href="/surrey/venues/2323">WINGS Surrey (7124 King George Blvd)</a></td><td>Wings, all day</td><td>Wednesday and Sunday</td><td>$12 (one flavour, with a drink)</td><td>Newton</td></tr>
<tr><td><a href="/surrey/venues/505">Browns Socialhouse (A1 - 9666 King George Blvd)</a></td><td>385&nbsp;ml Social Lager</td><td>Daily, 2-5&nbsp;PM and 9&nbsp;PM to close</td><td>$5.75</td><td>City Centre</td></tr>
<tr><td><a href="/surrey/venues/6882">Baselines Pub (#100 - 8233 166 Street)</a></td><td>341&nbsp;mL Molson Canadian or Coors Light</td><td>Mon-Fri, 2-5&nbsp;PM; daily from 10&nbsp;PM</td><td>$5 plus tax</td><td>Fleetwood</td></tr>
<tr><td><a href="/surrey/venues/2317">The Barn Country Bar (15330 102A Avenue)</a></td><td>1&nbsp;oz well highballs or shooters</td><td>Thu-Sun, 3-6&nbsp;PM</td><td>$5</td><td>Guildford</td></tr>
<tr><td><a href="/surrey/venues/6866">Rusty's Neighbourhood Pub (17770 56 Avenue)</a></td><td>$1 off 16&nbsp;oz beer</td><td>Daily, 2-5&nbsp;PM; Sun-Wed from 8&nbsp;PM</td><td>$1 off</td><td>Cloverdale</td></tr>
</tbody></table>
<p>Surrey's own website names six communities: <a href="https://www.surrey.ca/about-surrey/our-communities">Cloverdale, Fleetwood, Guildford, Newton, South Surrey and Whalley (City Centre)</a>, and this guide uses those names plus White Rock, which is a separate city. Since June 20, 2014, <a href="https://news.gov.bc.ca/releases/2014JAG0162-000857">BC has let licensed venues discount drinks at set times</a>, as long as they stay above the province's minimum drink prices. According to TodaysTab's checks on November 1, 2026, 22 Surrey and White Rock venues have a dated deal with a stated day or time window. The most common window is 3 to 6&nbsp;PM (six venues). The lowest beer price we have confirmed inside a set happy hour window is $4.99 for a 16&nbsp;oz Phillips lager at Hawthorne in Cloverdale; lower prices appear in unconfirmed records. Five venues have a structured window that starts at 8&nbsp;PM or later: Browns, Social Tavern, Night Owl, Rusty's and Baselines. Tap &amp; Barrel and Sammy J's also list a 9&nbsp;PM window, which makes seven.</p>
<h2>White Rock: Marine Drive waterfront</h2>
<p><strong><a href="/surrey/venues/6875">Zapoteca (15495 Marine Drive)</a></strong> lists its happy hour on its own site: Monday to Friday, 2 to 5&nbsp;PM, with a $12 feature cocktail, $11 margarita, $39 margarita pitcher (8&nbsp;oz), $9 for 6&nbsp;oz of house red or white and $6 beer. All-day Monday margaritas are $11, and Wednesday is 50% off bottles of wine.</p>
<p><strong><a href="/surrey/venues/6865">Night Owl Kitchen + Bar (15595 Marine Dr)</a></strong> says on its site that happy hour runs daily 3 to 5&nbsp;PM and Monday to Thursday from 9&nbsp;PM. TodaysTab's October 23 record lists a $5 Night Owl lager and $5 highballs, but the venue's own page shows no prices, and our record also lists an earlier 12&nbsp;PM start and an all-day Tuesday that the page does not. Call first.</p>
<p><strong><a href="/surrey/venues/406">Washington Avenue Grill (5-15782 Marine Dr)</a></strong> lists happy hour Monday to Friday, 3 to 5&nbsp;PM, without prices. According to TodaysTab's October 28 check, Monday is $2 off all beer, Wednesday is 30% off wine and Thursday is $2 off house martinis and cocktails.</p>
<p><strong><a href="/surrey/venues/2328">Uli's Restaurant (15023 Marine Dr)</a></strong> does not show happy hour times on its main page. A local guide lists Monday to Friday, 3 to 5:30&nbsp;PM. According to TodaysTab's October 28 check, it offers 20% off BC wines by the glass, a 14&nbsp;oz Hoyne Pilsner sleeve for $5 and lemonades for $12 in that window. The window is not on Uli's own page, so call to confirm.</p>
<h2>White Rock: Johnston Road and Elm Street</h2>
<p><strong><a href="/surrey/venues/6940">ONYX Steakhouse (1225 Johnston Rd)</a></strong> opens at 4&nbsp;PM, Wednesday to Sunday, per its site. According to TodaysTab's October check, happy hour runs 4 to 6&nbsp;PM with 5&nbsp;oz wine at $9, steak fries at $9, arancini at $9 and flamed prawns at $17. Our record also shows an all-day Wednesday happy hour, which the site does not state.</p>
<p><strong><a href="/surrey/venues/404">West Beach Bar &amp; Grill (1101 Elm St)</a></strong> posts a 3 to 6&nbsp;PM happy hour on its site, daily, with no prices given.</p>
<h2>City Centre (Whalley): King George and Central</h2>
<p><strong><a href="/surrey/venues/505">Browns Socialhouse (A1 - 9666 King George Blvd)</a></strong> runs "Social Hour" daily 2 to 5&nbsp;PM and 9&nbsp;PM to close, per its site. According to TodaysTab's October 23 check: $5.75 for a 385&nbsp;ml lager, $6 for an ale, $7.50 for 6&nbsp;oz of wine and half-price wine bottles.</p>
<p><strong><a href="/surrey/venues/2325">Dominion Bar + Kitchen (13475 Central Avenue, Unit D1)</a></strong> is in the Civic Hotel lobby. According to TodaysTab's October 27 check, a 16&nbsp;oz Dominion lager is $5.50 from 3 to 6&nbsp;PM daily. The site lists no happy hour, so call to confirm.</p>
<h2>Guildford</h2>
<p><strong><a href="/surrey/venues/2317">The Barn Country Bar (15330 102A Avenue)</a></strong> has no happy hour on its website. According to TodaysTab's October 27 check, it runs Thursday to Sunday, 3 to 6&nbsp;PM: $5 for 1&nbsp;oz well highballs or shooters, $6 Swifty Fries and $7 parmesan tater tots. Call to confirm.</p>
<h2>Fleetwood</h2>
<p><strong><a href="/surrey/venues/2322">Social Tavern (8410 160 Street)</a></strong> lists no happy hour on its site. According to TodaysTab's October 23 check, food runs 3 to 6&nbsp;PM and 9&nbsp;PM to close daily (yam fries $8, parmesan fries $8, chips and guacamole $8), all day Monday, with $2 off house cocktails every hour.</p>
<p><strong><a href="/surrey/venues/6882">Baselines Pub (#100 - 8233 166 Street)</a></strong> lists "weekly food and beer specials" on its site. According to TodaysTab's October 23 check, Monday to Friday, 2 to 5&nbsp;PM has half-price appetizers (steak bites $9, wings $9) and $5 bottles, and a late-night version runs daily from 10&nbsp;PM to close.</p>
<h2>Newton and Sullivan Station</h2><p>Newton is the most populous town centre in Surrey, according to the city's website. WINGS is in Newton, and Par4 sits on the Newton side of Sullivan Station.</p>
<p><strong><a href="/surrey/venues/6905">Par4 Kitchen &amp; Bar (5580 152 Street)</a></strong> posts its week on its site: Monday all-day happy hour with drinks from $5; Tuesday flatbreads at $15 or two for $28; Wednesday 89-cent wings with a drink; Thursday $4 tacos (minimum 3), $4 tequila shots, $8 Corona and 20% off tequila; Sunday 50% off wine bottles.</p>
<p><strong><a href="/surrey/venues/2323">WINGS Surrey (7124 King George Blvd)</a></strong> lists on its site $12 wings all day Wednesday and Sunday (dine-in, one flavour, drink purchase), 14&nbsp;oz Fiji Blond Lager at $4.75 those same days, and $1 off 1&nbsp;oz cocktails on Thursday. According to TodaysTab's October 26 check, Monday to Saturday, 2 to 6&nbsp;PM has 1&nbsp;oz highballs at $6 and wings with fries at $12.</p>
<h2>Cloverdale and Clayton</h2><p>Cloverdale's older core on 176 Street has the lowest confirmed in-window beer price in our records.</p>
<p><strong><a href="/surrey/venues/2319">Hawthorne Beer Market &amp; Bistro (5633 176th Street)</a></strong> states on its site that happy hour runs daily 3 to 5&nbsp;PM. According to TodaysTab's October 22 check: 16&nbsp;oz Phillips lager and hazy pale ale at $4.99, IPA at $5.99, 6&nbsp;oz house wine at $5.99 and garlic parmesan fries at $8.99.</p>
<p><strong><a href="/surrey/venues/2318">Vault Restaurant (5764 176th Street)</a></strong> lists happy hour daily 3 to 5&nbsp;PM. According to TodaysTab's October 28 check: Monday $3 off draft sleeves and Tuesday 30% off wine by the glass or bottle (3 to 5&nbsp;PM, dine-in), plus Thursday $3 off signature cocktails.</p>
<p><strong><a href="/surrey/venues/6866">Rusty's Neighbourhood Pub (17770 56 Avenue)</a></strong> lists happy hour sections on its site without times. According to TodaysTab's October 23 check, 2 to 5&nbsp;PM daily is $1 off 16&nbsp;oz beer and $3 off wings, nachos and burgers, and Sunday to Wednesday from 8&nbsp;PM repeats the beer deal. Friday appetizers are half price from 2 to 5&nbsp;PM.</p>
<p><strong><a href="/surrey/venues/6880">The Clayton Public House (5640 188 St)</a></strong> advertises an all-day Monday happy hour on its site. According to TodaysTab's October 23 check, 2 to 6&nbsp;PM daily has a 12&nbsp;oz house lager at $5, highballs at $5, 6&nbsp;oz house wine at $6, street tacos at $6 and wings at $12.</p>
<h2>South Surrey and Crescent Beach</h2>
<p><strong><a href="/surrey/venues/2326">Tap &amp; Barrel South Surrey (207-3211 152nd Street)</a></strong> lists on its site daily happy hour 2 to 5:30&nbsp;PM and 9&nbsp;PM to close, with Monday all day. According to TodaysTab's October 28 check, wings are $15 and Wednesday is half-price 750&nbsp;ml wine.</p>
<p><strong><a href="/surrey/venues/6872">Sammy J's Grill &amp; Bar South Surrey (15770 Croydon Drive)</a></strong> runs 3 to 6&nbsp;PM and 9&nbsp;PM to close daily, with a $5 Sammy's Lager sleeve, according to TodaysTab's October 23 check. The same check lists $5 off wings Wednesday. The site does not show these, so call.</p>
<p><strong><a href="/surrey/venues/6877">Palms Beach House (12233 Beecher Street)</a></strong> sits in Crescent Beach. According to TodaysTab's October 26 check, 2 to 5&nbsp;PM daily has an $8 glass of wine, $12 Aperol Spritz, $14 Snowbird Margarita and $11 fries. Its site does not list times, so call to confirm hours.</p>
<p><strong><a href="/surrey/venues/2327">NOBLE at the Hills (16900 4 Avenue)</a></strong> lists happy hour at 3 to 5&nbsp;PM, and 12 to 5&nbsp;PM on Sundays, with no prices posted.</p>
<p><strong><a href="/surrey/venues/6906">The Derby Bar and Grill (#115 - 17637 1st Ave)</a></strong> lists a "Split the Bits" happy hour daily 3 to 6&nbsp;PM. According to TodaysTab's October 26 check: 6&nbsp;oz house wine $6, Budweiser sleeve $7, pitcher $20.50 and ten wings $17.29.</p>
<h2>What's not on this list</h2><p>The Beer Shack on Johnston Road shows a happy hour in our records but no items or prices, and a local guide lists different days, so it is left out. Bandra Cafe in White Rock appears in our records as a Monday to Friday, 3 to 5&nbsp;PM happy hour, but its site shows Tuesday to Sunday hours, so we could not reconcile them. A local guide also names Charlie Don't Surf, Jan's On The Beach, The Ocean Beach, Cilantro Indian Cuisine and Allora Pasta + Wine; we have no confirmed deal for them. Charlie Don't Surf has a low-confidence record (3 to 6&nbsp;PM, $3.50 lager) that we could not confirm.</p>
<h2>Frequently asked questions</h2>
<h3>What time is happy hour in Surrey?</h3><p>Most Surrey happy hours run between 2 and 6&nbsp;PM. According to TodaysTab's November 1, 2026 count, 3 to 6&nbsp;PM is the most common window, followed by 2 to 5&nbsp;PM. Hawthorne in Cloverdale runs 3 to 5&nbsp;PM daily, and Browns in City Centre adds a second window from 9&nbsp;PM.</p>
<h3>Where is the best happy hour in White Rock?</h3><p>Zapoteca at 15495 Marine Drive publishes its own prices: an $11 margarita, $9 for 6&nbsp;oz of wine and $6 beer, Monday to Friday, 2 to 5&nbsp;PM. Uli's and Washington Avenue Grill are nearby on Marine Drive.</p>
<h3>Which Surrey bars have late-night happy hour?</h3><p>At least seven venues have a late window. Five in our structured data start at 8&nbsp;PM or later: Browns Socialhouse and Social Tavern from 9&nbsp;PM, Night Owl in White Rock from 9&nbsp;PM Monday to Thursday, Rusty's from 8&nbsp;PM Sunday to Wednesday, and Baselines Pub from 10&nbsp;PM daily. Tap &amp; Barrel and Sammy J's list 9&nbsp;PM windows too.</p>
<h3>Is there an all-day happy hour in Surrey?</h3><p>Yes, on certain days. Par4 in Newton runs an all-day Monday happy hour with drinks from $5, Clayton Public House advertises an all-day Monday, Tap &amp; Barrel lists Monday all day, and Zapoteca sells $11 margaritas all day Monday. Night Owl's all-day Tuesday is only in our October record, so call first.</p>
<h3>How cheap are happy hour drinks in Surrey?</h3><p>The lowest beer price we have confirmed inside a set happy hour window, as of November 1, 2026, is $4.99 for a 16&nbsp;oz Phillips lager at Hawthorne in Cloverdale; lower prices appear in unconfirmed records. WINGS Surrey lists a 14&nbsp;oz Fiji Blond Lager at $4.75 all day Wednesday and Sunday on its own site. Well highballs start at $5 at several venues.</p>
<h3>Is happy hour legal in British Columbia?</h3><p>Yes. The BC government announced on June 20, 2014 that licensed venues may discount drinks at certain times, provided they keep to minimum drink prices set by the province.</p>
<h3>How do I know these deals are current?</h3><p>Each deal above carries a verification date in TodaysTab's records, all between September 29 and October 31, 2026, and we only used records with confidence of 0.7 or higher.</p>
<h2>More Surrey and White Rock deals</h2><p>This guide is a snapshot; the live page is always current. See every special on the <a href="/surrey">Surrey region page</a>, browse <a href="/surrey/monday">Monday</a>, <a href="/surrey/thursday">Thursday</a> or <a href="/surrey/friday">Friday</a> deals, or <a href="/surrey/submit">submit a special</a> we missed. Read <a href="/surrey/blog/how-we-verify-every-special">how we verify every special</a>, the <a href="/surrey/blog">Surrey blog index</a>, or compare with the guides for <a href="/vancouver/blog/happy-hours-vancouver">Vancouver</a>, <a href="/kelowna/blog/happy-hours-kelowna-2026">Kelowna</a>, <a href="/edmonton/blog/happy-hours-edmonton-2026">Edmonton</a>, <a href="/calgary/blog/happy-hours-calgary">Calgary</a> and <a href="/halifax/blog/happy-hours-halifax">Halifax</a>.</p>
`,
  },
  {
    slug: "happy-hours-durham",
    category: "Guide",
    regions: ["durham-region"],
    title: "Durham Region Happy Hours 2026: 21 Spots With Deals",
    metaDescription:
      "Durham Region happy hours for 2026: 21 spots in Oshawa, Whitby, Ajax and Pickering, with pints from $5 and 11 AM to 5 PM windows. Updated Nov 1, 2026.",
    publishedAt: "2026-11-01",
    excerpt:
      "Six Durham Region venues list an 11 AM to 5 PM happy hour window in our data, with $5 pints at Chasers in Oshawa.",
    contentHtml: `
<p>Quick answer: The most common happy hour window in Durham Region is 11&nbsp;AM to 5&nbsp;PM, with several 2 to 5&nbsp;PM weekday windows too, and several Oshawa, Whitby and Ajax pubs sell $5 to $6 pints in that daytime window. As of November 1, 2026, TodaysTab tracks 23 Durham spots with a timed happy hour window, with the most in Oshawa.</p><p>Last verified November 1, 2026. Where a venue's own site and our records differ, or a venue publishes no times or prices, we say so, and you should call ahead. We re-check the list monthly.</p><table><thead><tr><th>Venue</th><th>Deal</th><th>Days and times</th><th>Price</th><th>Neighbourhood</th></tr></thead><tbody><tr><td><strong><a href="/durham-region/venues/7517">Berry Hill Bistro (82 King St W, Oshawa)</a></strong></td><td>Craft draft, hi-balls, martinis</td><td>Tue-Sat, 3-5&nbsp;PM</td><td>$6 each</td><td>Downtown Oshawa</td></tr><tr><td><strong><a href="/durham-region/venues/7474">Cork &amp; Bean (8 Simcoe St N, Oshawa)</a></strong></td><td>Drafts and house wine</td><td>Mon-Sat, 3-6&nbsp;PM</td><td>$6</td><td>Downtown Oshawa</td></tr><tr><td><strong><a href="/durham-region/venues/7441">Portly Piper Pub Oshawa (557 King St E, Oshawa)</a></strong></td><td>20&nbsp;oz domestic and craft pints</td><td>Daily, 11&nbsp;AM-5&nbsp;PM</td><td>$5.50</td><td>King Street East, Oshawa</td></tr><tr><td><strong><a href="/durham-region/venues/7471">Chasers Bar &amp; Grill (1300 King St E, Oshawa)</a></strong></td><td>Domestic pints</td><td>Daily, until 5&nbsp;PM</td><td>$5</td><td>King Street East, Oshawa</td></tr><tr><td><strong><a href="/durham-region/venues/9004">The Canadian Brewhouse (Oshawa) (2710 Simcoe St N, Oshawa)</a></strong></td><td>House wine (6&nbsp;oz), tacos, poutine</td><td>Mon-Sat, 2-6&nbsp;PM</td><td>$5.99 wine, $3.99 taco</td><td>North Oshawa</td></tr><tr><td><strong><a href="/durham-region/venues/7427">The Tap &amp; Tankard (224 Brock Street S, Whitby)</a></strong></td><td>Mill Street pints</td><td>Wed, 4&nbsp;PM-midnight</td><td>$6</td><td>Downtown Whitby</td></tr><tr><td><strong><a href="/durham-region/venues/7426">Bollocks Pub &amp; Kitchen (Whitby) (30 Taunton Road E, Whitby)</a></strong></td><td>Domestic pints</td><td>Daily, 11&nbsp;AM-5&nbsp;PM</td><td>$5.50</td><td>North Whitby (Taunton Road East)</td></tr><tr><td><strong><a href="/durham-region/venues/7446">Portly Piper Pub Ajax (235 Bayly St W, Ajax)</a></strong></td><td>Domestic pints</td><td>Daily, 11&nbsp;AM-4&nbsp;PM</td><td>$5.50</td><td>Ajax (Bayly Street)</td></tr></tbody></table><p>Durham Region had 696,992 residents in the 2021 Census and Oshawa is its largest municipality at 175,383, according to a <a href="https://www.durham.ca/media/xf1hsipe/2022-info-31.pdf">Region of Durham report on the 2021 Census</a>. According to TodaysTab's checks on November 1, 2026, we track 139 active Durham venues and 45 have a special with a stated day or time window checked in the last 45 days. Of those, 23 list a timed happy hour. The most common window is 11&nbsp;AM to 5&nbsp;PM, listed by six venues, ahead of 2 to 5&nbsp;PM at five. Five venues in our data, including Kings Tavern in Whitby, list a happy hour starting at 9&nbsp;PM or later. The lowest drink price in our data is a $3.99 stein of Bud Light at The Canadian Brewhouse in Oshawa (from the chain's happy hour page); the lowest pint price we could read on a pub's own site is $5 at Chasers.</p><h2>Downtown Oshawa</h2><p><strong><a href="/durham-region/venues/7517">Berry Hill Bistro (82 King St W, Oshawa)</a></strong> runs Tuesday to Saturday, 3 to 5&nbsp;PM: craft draft $6, a 1&nbsp;oz hi-ball (vodka, gin, rye or rum) $6, a martini $6, classic cocktails $9, pulled pork sliders $4 and sweet potato fries $6. The venue's site lists it as closed Mondays.</p><p><strong><a href="/durham-region/venues/7474">Cork &amp; Bean (8 Simcoe St N, Oshawa)</a></strong> has happy hour Monday to Saturday, 3 to 6&nbsp;PM: drafts and house wine $6, and any can $2 off, according to its own site. TodaysTab's records show $5, so the site's $6 is what we quote.</p><h2>King Street East and south Oshawa</h2><p>The two King Street East pubs run the same pattern: cheap pints until 5&nbsp;PM, then a different wing or combo deal each night. The Keg is on Stevenson Road South.</p><p><strong><a href="/durham-region/venues/7441">Portly Piper Pub Oshawa (557 King St E, Oshawa)</a></strong> sells 20&nbsp;oz selected domestic and local craft pints for $5.50 daily from 11&nbsp;AM to 5&nbsp;PM. The site also lists half-price wings Monday and a $16 pint and pound on Sundays.</p><p><strong><a href="/durham-region/venues/7471">Chasers Bar &amp; Grill (1300 King St E, Oshawa)</a></strong> sells domestic pints for $5 every day until 5&nbsp;PM (its site lists 11&nbsp;AM to 5&nbsp;PM but shows the pub opening at noon), and its site lists a $10 deluxe burger and fries on Mondays and 90 cent wings on Tuesdays.</p><p><strong><a href="/durham-region/venues/7527">The Keg Steakhouse + Bar - Oshawa (255 Stevenson Road S, Oshawa)</a></strong> runs happy hour in the bar and lounge, dine-in: weekdays until 6&nbsp;PM (it opens at 4&nbsp;PM, so the weekday window is 4 to 6&nbsp;PM), weekends until 5&nbsp;PM, and daily from 9&nbsp;PM to close, according to the Keg's site. The location page shows no prices.</p><h2>West Oshawa (King Street West, Vanier)</h2><p><strong><a href="/durham-region/venues/7465">Whisky John's Oshawa (843 King St W, Oshawa)</a></strong> lists an everyday 11&nbsp;AM to 5&nbsp;PM deal in our October check: a domestic pint and pound of wings for $14.99, plus $4.99 tallboys and $4.99 selected drafts. Its daily specials page is images only, so call ahead to confirm.</p><h2>North Oshawa (Taunton Road and Simcoe Street North)</h2><p>North Oshawa has a chain happy hour and a pub with a daily pint window.</p><p><strong><a href="/durham-region/venues/9004">The Canadian Brewhouse (Oshawa) (2710 Simcoe St N, Oshawa)</a></strong> lists happy hour Monday to Saturday from 2 to 6&nbsp;PM plus a late-night window from 9&nbsp;PM to close: 6&nbsp;oz house wine $5.99, a 591&nbsp;mL chalice of Stella Artois $9.49, birria, beef or chicken tacos $3.99 and classic poutine $7.99. The prices come from the chain's happy hour page, not an Oshawa-specific one, so call 905-432-6966 to confirm.</p><p><strong><a href="/durham-region/venues/7437">One Eyed Jack Pub &amp; Grill (33 Taunton Rd W, Oshawa)</a></strong> lists $5.50 20&nbsp;oz pints (local craft and selected domestic) daily from 11&nbsp;AM to 5&nbsp;PM, plus 50% off wine bottles on Wednesdays, according to TodaysTab's October check. The pub's site did not show the pint price, so call to confirm.</p><h2>Downtown Whitby and Brock Street</h2><p><strong><a href="/durham-region/venues/7427">The Tap &amp; Tankard (224 Brock Street S, Whitby)</a></strong> opens Wednesday and Thursday from 4&nbsp;PM to midnight and Friday and Saturday from noon to 2&nbsp;AM, and is closed Sunday to Tuesday, according to its site. TodaysTab's October check lists Mill Street pints at $6 on Wednesdays, craft pints at $7 and half-price wine bottles on Thursdays, and Irish pints (Guinness, Smithwick's, Kilkenny, Harp) at $6 on Fridays from noon to 10&nbsp;PM. Call to confirm.</p><h2>North Whitby (Taunton Road East)</h2><p>One pub with a daily pint window, about 5 km north of the Consumers Drive chain below.</p><p><strong><a href="/durham-region/venues/7426">Bollocks Pub &amp; Kitchen (Whitby) (30 Taunton Road E, Whitby)</a></strong> lists a daily 11&nbsp;AM to 5&nbsp;PM happy hour with domestic pints at $5.50 (Canadian, Coors Light, Bud Light, Budweiser), according to its site. TodaysTab's October check also lists a $7.50 Guinness on Tuesdays and 6&nbsp;oz house wine for $6 on Wednesdays.</p><h2>Whitby: Consumers Drive</h2><p>Consumers Drive sits beside Highway 401 and has one chain with a weekday window.</p><p><strong><a href="/durham-region/venues/7432">Scaddabush Italian Kitchen &amp; Bar Whitby (75 Consumers Dr, Whitby)</a></strong> runs happy hour Monday to Friday, 2 to 5&nbsp;PM and from 9&nbsp;PM to close, according to its site, which shows no prices. TodaysTab's October check lists $6 sangria and spritz cocktails and $2 off 18&nbsp;oz import draught, so call to confirm.</p><h2>Brooklin</h2><p>Brooklin is the northern community of Whitby, on Baldwin Street North.</p><p><strong><a href="/durham-region/venues/7475">Lowlands Kitchen &amp; Bar (67 Baldwin St N, Brooklin)</a></strong> lists happy hour Monday to Thursday, 2 to 5&nbsp;PM, dine-in only, in our October check: $6 tall boys and half-price appetizers. The restaurant has a happy hour page we could not read, so call ahead.</p><p><strong><a href="/durham-region/venues/7445">Brooklin Pub (15 Baldwin Street N, Brooklin)</a></strong> lists $5 20&nbsp;oz pints and $5.50 tall boys daily from 11&nbsp;AM to 3:30&nbsp;PM, half-price wings on Mondays and a late-night bar rail from 9&nbsp;PM, according to TodaysTab's October check. A third-party listing shows a different 2 to 5&nbsp;PM window and we could not read the pub's site, so call to confirm.</p><h2>Ajax: Bayly Street West</h2><p>Three pubs sit on Bayly Street West, so you can compare them on one trip.</p><p><strong><a href="/durham-region/venues/7485">Cloud Nine Bar &amp; Grill (368 Bayly St W, Ajax)</a></strong> lists happy hour Sunday to Thursday from noon to 4&nbsp;PM: $5.95 for a 20&nbsp;oz draught and $4.95 for bottles of Canadian, Coors Light or Miller Lite, according to TodaysTab's October check. The venue's site did not show it and we could not confirm its current hours, so call ahead.</p><p><strong><a href="/durham-region/venues/7446">Portly Piper Pub Ajax (235 Bayly St W, Ajax)</a></strong> sells domestic pints for $5.50 daily from 11&nbsp;AM to 4&nbsp;PM on its own site, with a buck-a-wing Tuesday and an $18 pint and pound on Thursdays and Sundays.</p><p><strong><a href="/durham-region/venues/7443">Mackenzie Pub (250 Bayly St W, Ajax)</a></strong> lists pints at $6 daily from 11&nbsp;AM to 5&nbsp;PM and domestic tall boys at $5.50 on Wednesdays and Sundays on its site, plus $1 wings (minimum 10) on Tuesdays and Thursdays.</p><h2>Ajax: Kingston Road East</h2><p><strong><a href="/durham-region/venues/7528">The Keg Steakhouse + Bar - Ajax (190 Kingston Road E, Ajax)</a></strong> runs happy hour in the bar and lounge, dine-in: weekdays until 6&nbsp;PM (it opens at 4&nbsp;PM, so the weekday window is 4 to 6&nbsp;PM), weekends until 5&nbsp;PM and daily from 9&nbsp;PM to close, according to the Keg's site, with no prices posted on the location page.</p><p><strong><a href="/durham-region/venues/2409">Il Fornello Ajax (95 Kingston Road E, Ajax)</a></strong> lists Friday to Sunday 2 to 5&nbsp;PM and daily from 8&nbsp;PM to close on its site: Aperol Spritz and margarita $10, sangria $9, draught beer $5 and select 6&nbsp;oz wines $6 to $9. We could not confirm the Tuesday pizza deal.</p><h2>Pickering and Uxbridge</h2><p><strong><a href="/durham-region/venues/2412">Watr Taverna &amp; Ristorante (590 Liverpool Rd, Pickering)</a></strong> sits on the Frenchman's Bay waterfront on Liverpool Road, next to the marina, and opened in January 2026. TodaysTab's October check lists happy hour Monday to Friday 2 to 5&nbsp;PM and daily from 9:30&nbsp;PM to close, with a $6 bar rail and 6&nbsp;oz house wine at $8. The restaurant links a happy hour menu PDF that we could not read, so call 905-303-2560 to confirm.</p><p><strong><a href="/durham-region/venues/1000">The Fox Goes Free (339 Kingston Road, Pickering)</a></strong> lists a Tuesday wing night on its site, which shows no prices, so call 905-509-6464 for the deal.</p><p><strong><a href="/durham-region/venues/2402">Urban Pantry (4 Toronto Street N, Uxbridge)</a></strong> lists Wednesday happy hour from 4:30 to 9&nbsp;PM: $12 cocktails, $7 draft beer, wine by the glass $10, $15 off wine bottles and 20% off starters, according to its site.</p><h2>What's not on this list</h2><p>We left these out because we could not confirm a current deal. Gabby's Kitchen and Bar at 214 Ritson Rd N in Oshawa is in our records with a $5 bar rail from 2 to 5&nbsp;PM, but we could not find a current menu or happy hour page for it. Kelsey's and East Side Mario's in Bowmanville and The Old Newcastle House in Newcastle have specials in our data that we did not confirm. OpenTable's Durham lists also name Baxters Landing, Jack Astor's, State &amp; Main and The Pickle Barrel, none of which we can confirm. Port Perry, Courtice and Bowmanville have almost no timed happy hours in our data.</p><h2>Frequently asked questions</h2><h3>What time is happy hour in Durham Region?</h3><p>The most common window in TodaysTab's data is 11&nbsp;AM to 5&nbsp;PM, listed by six venues as of November 1, 2026. Five more run 2 to 5&nbsp;PM, such as Scaddabush in Whitby. Cork &amp; Bean in Oshawa runs 3 to 6&nbsp;PM and The Keg runs until 6&nbsp;PM on weekdays.</p><h3>Where are the cheapest pints in Oshawa?</h3><p>Chasers Bar &amp; Grill at 1300 King St E sells domestic pints for $5 daily from 11&nbsp;AM to 5&nbsp;PM, according to its site. Portly Piper Pub Oshawa on King St E charges $5.50 for a 20&nbsp;oz pint in the same window, and Cork &amp; Bean downtown charges $6 for drafts from 3 to 6&nbsp;PM.</p><h3>Which Durham bars have late-night happy hour?</h3><p>The Keg in Oshawa and Ajax lists a happy hour daily from 9&nbsp;PM to close, and the Canadian Brewhouse in Oshawa and Scaddabush in Whitby list the same window on their sites. Watr in Pickering and Brooklin Pub in Whitby show late windows in our October check.</p><h3>Is there a Sunday happy hour in Durham Region?</h3><p>Yes. Portly Piper in Oshawa lists its $5.50 pint window daily, including Sunday. Cloud Nine Bar &amp; Grill in Ajax runs noon to 4&nbsp;PM Sunday to Thursday, according to TodaysTab's October check, and the Keg runs until 5&nbsp;PM on weekends. Canadian Brewhouse lists Monday to Saturday only.</p><h3>Is happy hour legal in Ontario?</h3><p>Yes. The Alcohol and Gaming Commission of Ontario dropped its ban on advertising the term "happy hour" in May 2019, according to the <a href="https://www.agco.ca/en/general/responsibilities-and-resources/annual-report-2019-2020/2-modernizing-regulations-concerning">AGCO's 2019-2020 annual report</a>. Licensees must still follow the AGCO's rules on responsible service and promotion.</p><h3>How do I know these Durham deals are current?</h3><p>Each venue entry says where the deal came from. Prices marked as coming from the venue's own site were read there, and the rest come from TodaysTab's October check and need a phone call. The list was last verified on November 1, 2026 and is re-checked monthly.</p><h2>More Durham Region deals and guides</h2><p>This guide is a snapshot; the live pages are always current. See every deal on the <a href="/durham-region">Durham Region page</a>, browse <a href="/durham-region/friday">Friday</a>, <a href="/durham-region/thursday">Thursday</a> and <a href="/durham-region/monday">Monday</a> specials, or <a href="/durham-region/submit">submit a deal</a> we missed. Read the <a href="/durham-region/blog">Durham Region blog</a> and <a href="/durham-region/blog/how-we-verify-every-special">how we verify every special</a>. Nearby guides: <a href="/toronto-core/blog/happy-hours-toronto">Toronto</a>, <a href="/hamilton/blog/happy-hours-hamilton">Hamilton</a>, <a href="/london/blog/happy-hours-london-ontario">London</a>, <a href="/ottawa/blog/happy-hours-ottawa">Ottawa</a> and <a href="/barrie-simcoe-county/blog/happy-hours-barrie">Barrie</a>. Further afield: <a href="/kelowna/blog/happy-hours-kelowna-2026">Kelowna</a>, <a href="/edmonton/blog/happy-hours-edmonton-2026">Edmonton</a>, <a href="/calgary/blog/happy-hours-calgary">Calgary</a> and <a href="/vancouver/blog/happy-hours-vancouver">Vancouver</a>.</p>
`,
  },
  {
    slug: "happy-hours-regina",
    category: "Guide",
    regions: ["regina"],
    title: "Regina Happy Hours 2026: 19 Spots With Deals",
    metaDescription:
      "19 Regina spots with happy hour deals in our October 2026 checks, from $3.99 steins to $5 highballs at Fireside Bistro. Call ahead to confirm.",
    publishedAt: "2026-11-01",
    excerpt:
      "Regina has 19 spots with happy hour deals in our October 2026 checks, and the most common window opens at 2 PM, with highballs from $5.",
    contentHtml: `
<p>Quick answer: Regina happy hour often runs 2 to 5 or 6&nbsp;PM, and this list covers 19 venues with a deal in our October checks. Drinks start around $5 (highballs at Fireside Bistro and Knotted Thistle Pub), with a $3.99 Bud Light stein at The Canadian Brewhouse. The Warehouse District and Downtown have the densest cluster.</p>
<p>Last verified November 1, 2026. Where a venue's own site and our records differ, or a venue publishes no times or prices, we say so, and you should call ahead. We re-check the list monthly.</p>

<h2>Regina happy hours at a glance</h2>
<table>
<thead><tr><th>Venue</th><th>Deal</th><th>Days and times</th><th>Price</th><th>Neighbourhood</th></tr></thead>
<tbody>
<tr><td><a href="/regina/venues/7880">The Cure Kitchen + Bar</a></td><td>Pitcher of draft; negroni; highballs</td><td>Mon-Sat, 2 to 5&nbsp;PM</td><td>$20 pitcher, $11 negroni, $6 highball</td><td>Downtown</td></tr>
<tr><td><a href="/regina/venues/2340">Fireside Bistro</a></td><td>Highballs, draft, house wine</td><td>Daily, 3 to 5&nbsp;PM (our records; call)</td><td>$5 highball, $6 pint, $7 wine</td><td>Centre Square</td></tr>
<tr><td><a href="/regina/venues/7893">Tommy's Speakeatery</a></td><td>Highballs and house wine; pints</td><td>Daily, 2 to 6&nbsp;PM</td><td>$5.50; pints $1.25 off</td><td>Cathedral</td></tr>
<tr><td><a href="/regina/venues/1426">The Lancaster Taphouse</a></td><td>Shots, wine, house lager, highballs</td><td>Mon-Fri, 2 to 6&nbsp;PM (our records; call)</td><td>$5 shots, $6 wine or highball, $8 negroni</td><td>Warehouse District</td></tr>
<tr><td><a href="/regina/venues/7909">The Canadian Brewhouse (Eastgate)</a></td><td>Appetizers, pizza, beer</td><td>Mon-Sat, 2 to 6&nbsp;PM</td><td>$3.99 tacos, $9.99 pizza</td><td>East Regina</td></tr>
<tr><td><a href="/regina/venues/1428">Knotted Thistle Pub</a></td><td>Highballs, cocktails, pints</td><td>Daily, 4 to 6&nbsp;PM</td><td>$7 pint, $5 highball (our records)</td><td>South Albert</td></tr>
<tr><td><a href="/regina/venues/7933">Broken Rack Billiards</a></td><td>Domestic beer and bar shots</td><td>Until 6&nbsp;PM (days not stated)</td><td>$6.50</td><td>South Albert</td></tr>
<tr><td><a href="/regina/venues/1424">Leopold's Tavern</a></td><td>Late-night pint, iced tea, burger</td><td>Daily, from 11&nbsp;PM</td><td>$5</td><td>Centre Square</td></tr>
<tr><td><a href="/regina/venues/7888">The Lobby Kitchen &amp; Bar</a></td><td>Caesar, lager pint</td><td>Daily, 2 to 5&nbsp;PM</td><td>$4.99</td><td>North Regina</td></tr>
</tbody>
</table>

<p>Regina had 226,404 residents in the <a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=9810000201">2021 census, according to Statistics Canada (Table 98-10-0002-01)</a>, and its bars cluster in a few places: Downtown, the Warehouse District along Dewdney Avenue and Hamilton Street, and the Albert Street corridor. According to TodaysTab's checks on November 1, 2026, 29 of the 118 Regina venues we track have a happy hour or recurring drink special on record, and 20 of them list a start time. Nine of those 20 open at 2&nbsp;PM, the most common start. Twelve listings run a late-night window starting at 9&nbsp;PM or later, four of them at Leopold's Tavern locations. The lowest listed drink is the $3.99 Bud Light stein (315&nbsp;ml) at both Regina Canadian Brewhouse locations, and the lowest 20&nbsp;oz pint is $4.99 at Birmingham's Vodka and Ale House.</p>

<h2>Downtown Regina</h2>
<p>Downtown is the office and hotel core around Scarth Street and Victoria Avenue, with a handful of after-work bars around Scarth Street.</p>
<p><strong><a href="/regina/venues/7880">The Cure Kitchen + Bar (2323 11th Ave)</a></strong> runs happy hour Monday to Saturday, 2 to 5&nbsp;PM: a pitcher of draft for $20, a 1.5&nbsp;oz classic negroni for $11 and highballs for $6, which matches the venue's own site.</p>
<p><strong><a href="/regina/venues/1425">O'Hanlon's Irish Pub (1947 Scarth St)</a></strong> rotates a daily pint special. According to TodaysTab's October check, Monday is $7 Guinness or Granville Island, Tuesday $7 Harp or Pile O' Bones Scarth St. Ale with wings at $9.99 per pound, Wednesday $7 Rebellion, and Sunday $7 Blue Moon. The pub's site does not show these prices, so call to confirm.</p>

<h2>Warehouse District</h2>
<p>The Warehouse District, north of downtown along Dewdney Avenue and Hamilton Street, is a former freight area now holding restaurants, brewpubs and nightclubs.</p>
<p><strong><a href="/regina/venues/1426">The Lancaster Taphouse (1843 Hamilton St)</a></strong> lists the longest weekday window in the district, 2 to 6&nbsp;PM Monday to Friday. According to TodaysTab's October check, shots of Jameson, Fireball and Jagermeister are $5, a 5&nbsp;oz house wine, 14&nbsp;oz house lager or well highball is $6, and a negroni, boulevardier or 20&nbsp;oz house lager is $8. Friday after 9&nbsp;PM adds $5 house beer and wine and half-price whiskey. The Lancaster's site did not show times or prices when we checked, so call to confirm.</p>
<p><strong><a href="/regina/venues/1421">Bushwakker Brewpub (2206 Dewdney Ave)</a></strong> pairs food with a pint on set nights. According to TodaysTab's October check, Wings &amp; a Pint (a dozen wings and any Bushwakker pint) is $22.95 on Monday and Wednesday and Pizza &amp; a Pint is $24.95 on Tuesday, both from 4:30 to 9&nbsp;PM per the pub's site, which lists no prices, so call.</p>

<h2>Cathedral and Centre Square</h2>
<p>The streets around Albert Street and 13th Avenue, the Cathedral area, hold a mix of neighbourhood pubs and late-night spots.</p>
<p><strong><a href="/regina/venues/2340">Fireside Bistro (2305 Smith St)</a></strong> is listed in our records with happy hour daily from 3 to 5&nbsp;PM and a Tuesday all-day deal: highballs $5, pints of draft $6 and 5&nbsp;oz house wine $7. We could not find these on the bistro's website, so call ahead.</p>
<p><strong><a href="/regina/venues/7893">Tommy's Speakeatery (2710 Montague St)</a></strong> lists happy hour daily from 2 to 6&nbsp;PM on its own site: $5.50 highballs and house wine, and $1.25 off all pints.</p>
<p><strong><a href="/regina/venues/7897">Pumpjacks Cathedral (2062 Albert St)</a></strong> lists weekday drink themes on its specials page; per TodaysTab's October check they start at 6&nbsp;PM: Monday 20&nbsp;oz craft pints at $7.25, Tuesday Great Western 20&nbsp;oz pints at $8 with appetizers 25 percent off, Wednesday 32&nbsp;oz schooners at $12, and Thursday $4 highballs and $5 cocktails. Sunday is all day, with 20&nbsp;oz pints at $6 and Caesars at $5. The site shows no times or prices, so call.</p>
<p><strong><a href="/regina/venues/1424">Leopold's Tavern (2330 Albert St)</a></strong> lists a late-night menu from 11&nbsp;PM daily: a 20&nbsp;oz Leo's Lager pint, a Leo's Island Iced Tea and a Smash Burger Jr. at $5 each, according to TodaysTab's October check. We could not load the chain's site on November 1, so call to confirm.</p>

<h2>Harbour Landing</h2>
<p>Harbour Landing is a newer southwest Regina neighbourhood with its own shopping and restaurant strip along Gordon Road and James Hill Road.</p>
<p><strong><a href="/regina/venues/2336">Roots Kitchen &amp; Bar (4000 James Hill Rd)</a></strong> is in our October records with weekday drinks at $5.99 and half-price appetizers with a drink. The restaurant's own page no longer lists them, only dated October promotions, so call before you go.</p>
<p><strong><a href="/regina/venues/7895">The Canadian Brewhouse (Grasslands) (4820 Gordon Rd)</a></strong> runs happy hour Monday to Saturday, 2 to 6&nbsp;PM and again from 9&nbsp;PM to close, according to TodaysTab's October check: a 315&nbsp;ml Bud Light stein at $3.99, a 530&nbsp;ml tankard at $7.99, poutine at $7.99 and an 8-inch two-topping pizza at $9.99. The chain's happy hour page shows the same $3.99 stein.</p>

<h2>East Regina</h2>
<p>The east side, around Prince of Wales Drive, Victoria Avenue East, Star Lite Street and Dewdney Avenue East, is chain-restaurant territory with the longest daily windows.</p>
<p><strong><a href="/regina/venues/7894">Moxies Regina (1800 Victoria Ave East)</a></strong> posts happy hour at 2 to 5&nbsp;PM daily plus a late window: 9 to 11&nbsp;PM Sunday and Monday, 9&nbsp;PM to midnight Tuesday to Thursday, and 9&nbsp;PM to 1&nbsp;AM Friday and Saturday. According to TodaysTab's October check, dine-in prices are $5 for a 1&nbsp;oz house highball, a 16&nbsp;oz Big Life lager, a 6&nbsp;oz house wine or an espresso martini, and $10 for a 2&nbsp;oz Moxies Mule or Mojito. The site shows the times but not the prices.</p>
<p><strong><a href="/regina/venues/7909">The Canadian Brewhouse (Eastgate) (2005 Prince of Wales Dr)</a></strong> runs happy hour Monday to Saturday, 2 to 6&nbsp;PM, which matches the chain's site. According to TodaysTab's October check, tacos and chips with queso are $3.99, poutine is $7.99, an 8-inch two-topping pizza is $9.99 and a 591&nbsp;ml Stella Artois chalice is $9.49.</p>
<p><strong><a href="/regina/venues/7912">Birmingham's Vodka and Ale House Star Lite (2635 Star Lite St)</a></strong> is the brand's Regina East location. According to TodaysTab's October check it lists happy hour daily from 2 to 5&nbsp;PM and again from 9&nbsp;PM to close: a 20&nbsp;oz house draft at $4.99, a single highball at $4.99, a 6&nbsp;oz house wine at $5.99, and 25 percent off appetizers in the afternoon. The brand's site links a happy hour menu that we could not read, so call first.</p>
<p><strong><a href="/regina/venues/7966">The Keg Steakhouse + Bar Centre Crossing (2515 Dewdney Ave East)</a></strong> offers "Keg favourites for less" in the bar and lounge, Monday to Friday 2 to 6&nbsp;PM and Monday to Saturday from 9&nbsp;PM, per the Keg's site. The site says Sunday is all day, while TodaysTab records a 4&nbsp;PM start, so call. We hold no prices for it.</p>

<h2>South Albert Street</h2>
<p>Albert Street south of downtown, including the Golden Mile area, has pubs with long weekly special calendars.</p>
<p><strong><a href="/regina/venues/1428">Knotted Thistle Pub (4177 Albert St)</a></strong> runs happy hour daily, 4 to 6&nbsp;PM, inside the Atlas Hotel. According to TodaysTab's October check, highballs and Caesars, paralyzers or long island iced teas are $5, 20&nbsp;oz pints are $7 and house wine is $6. The pub's site shows daily 4 to 6&nbsp;PM and $7 pints, and says Sunday is all-day happy hour with half-price appetizers.</p>
<p><strong><a href="/regina/venues/7969">The Keg Steakhouse + Bar Regina South (4265 Albert St South)</a></strong> posts happy hour Monday to Friday, 4 to 6&nbsp;PM, and Monday to Saturday from 9&nbsp;PM. We hold no prices for it.</p>
<p><strong><a href="/regina/venues/7933">Broken Rack Billiards (3806 Albert St)</a></strong> posts $6.50 domestic beer and bar shots until 6&nbsp;PM on its site without naming days. Its weekly specials include $8 domestic pints on Monday and $18 domestic pitchers on Sunday.</p>

<h2>North Regina</h2>
<p>Broad Street and Rochdale Boulevard in the north hold neighbourhood restaurants rather than a nightlife strip.</p>
<p><strong><a href="/regina/venues/7888">The Lobby Kitchen &amp; Bar (2545 Broad St)</a></strong> lists happy hour daily from 2 to 5&nbsp;PM, according to TodaysTab's October check: a Lobby Caesar or lager pint at $4.99, a margarita at $6.99 and house wine at $6.50. Its site shows no happy hour times, so call.</p>
<p><strong><a href="/regina/venues/7937">The Tap Brewhouse (4245 Rochdale Blvd)</a></strong> runs a different beer deal each day (the site lists no times), per its own site: Bud or Bud Light pints $8.25 on Monday, local craft $8 on Tuesday, O16 or Great Western pitchers $16.99 on Wednesday, and Coors Light pints $8.25 on Saturday.</p>

<h2>What's not on this list</h2>
<p>Cathedral Social Hall at 2062 Albert Street closed in 2024 after a lease dispute, according to a repost of local news, and the address now operates as Pumpjacks Cathedral, so we dropped the old listing. Copperhead Brewing Co (1377 Hamilton Street) lists happy hour specials, including a $5 Saturday draft in our records, but we could not confirm times. A Leopold's Tavern South at 4529 Gordon Road is in our records, but that address is also listed as a closed Lancaster Taphouse location, so we left it out. Earl's on Albert Street (2606 Albert Street) is listed with a happy hour and a late-night happy hour on third-party sites, but we hold no confirmed deal. Rebellion Brewing, Pile O' Bones Brewing and District Brewing are tracked with no confirmed special.</p>

<h2>Frequently asked questions</h2>
<h3>What time is happy hour in Regina?</h3>
<p>The most common Regina happy hour start time is 2&nbsp;PM, with windows ending at 5 or 6&nbsp;PM. According to TodaysTab's checks on November 1, 2026, nine of the 20 venues that list a start time open at 2&nbsp;PM, including The Cure Kitchen + Bar (2 to 5&nbsp;PM) and The Lancaster Taphouse (2 to 6&nbsp;PM). Knotted Thistle Pub starts later, at 4&nbsp;PM.</p>
<h3>Where is the cheapest happy hour drink in Regina?</h3>
<p>In our data the lowest price is a $3.99 Bud Light stein (315&nbsp;ml) at both Regina Canadian Brewhouse locations, Eastgate and Grasslands. Among 20&nbsp;oz pints, Birmingham's Vodka and Ale House lists $4.99, and Fireside Bistro and Knotted Thistle Pub both list $5 highballs. Confirm prices by phone, because several come from our October check only.</p>
<h3>Which Regina bars have a late-night happy hour?</h3>
<p>Twelve listings in our data run a window from 9&nbsp;PM or later. Leopold's Tavern lists a late-night $5 menu from 11&nbsp;PM at several Regina locations in our records (call the one near you), Moxies runs 9&nbsp;PM to close, and The Keg posts Monday to Saturday from 9&nbsp;PM at Centre Crossing and Regina South.</p>
<h3>Is there a happy hour on Sundays in Regina?</h3>
<p>Yes, at several places. Pumpjacks Cathedral lists 20&nbsp;oz pints at $6 and Caesars at $5 all day Sunday, and Knotted Thistle Pub advertises all-day happy hour and half-price appetizers. Broken Rack Billiards has $18 domestic pitchers on Sunday, and Moxies runs 2 to 5&nbsp;PM daily. Check each venue's site first.</p>
<h3>How do I know these Regina deals are current?</h3>
<p>TodaysTab re-checks each special against venue sites and menus monthly and dates the check. This guide was last verified on November 1, 2026, and uses only specials checked within 45 days. Where a venue's own site does not show a deal, we say so and recommend calling, because happy hours change without notice.</p>

<h2>More Regina deals on TodaysTab</h2>
<p>This guide is a snapshot; the live <a href="/regina">Regina page</a> is always current. See deals by day on <a href="/regina/monday">Monday</a>, <a href="/regina/wednesday">Wednesday</a> and <a href="/regina/friday">Friday</a>, read <a href="/regina/blog/how-we-verify-every-special">how we verify every special</a>, browse the <a href="/regina/blog">Regina blog</a>, or <a href="/regina/submit">submit a deal we missed</a>. Other city guides: <a href="/saskatoon/blog/happy-hours-saskatoon">Saskatoon</a>, <a href="/winnipeg/blog/happy-hours-winnipeg">Winnipeg</a>, <a href="/calgary/blog/happy-hours-calgary">Calgary</a>, <a href="/edmonton/blog/happy-hours-edmonton-2026">Edmonton</a> and <a href="/kelowna/blog/happy-hours-kelowna-2026">Kelowna</a>.</p>
`,
  },
  {
    slug: "happy-hours-york-region",
    category: "Guide",
    regions: ["york-region"],
    title: "York Region Happy Hours 2026: 26 Spots With Deals",
    metaDescription:
      "26 York Region happy hours as of Oct 31, 2026: drinks from $5, 99 cent Tuesday wings in Newmarket, plus deals in Vaughan, Aurora and Markham.",
    publishedAt: "2026-11-02",
    excerpt:
      "As of October 31, 2026, TodaysTab has current deals at 36 York Region venues, with drinks from $5 and 99 cent wings on Tuesdays in Newmarket.",
    contentHtml: `
<p>Quick answer: York Region happy hours most often run 2 to 5&nbsp;PM, and 11 spots publish a 9&nbsp;PM-to-close window. As of October 31, 2026, TodaysTab has current deals at 36 York Region venues, with drinks from $5. Richmond Hill, Newmarket and Vaughan have the most choice.</p>
<p>Last verified November 2, 2026. Where a venue's own site and our records differ, or a venue publishes no times or prices, we say so, and you should call ahead. We re-check the list monthly.</p>
<table><thead><tr><th>Venue</th><th>Deal</th><th>Days and times</th><th>Price</th><th>Neighbourhood</th></tr></thead><tbody>
<tr><td><a href="/york-region/venues/5774">Moxies Beavercreek Restaurant (159 York Blvd)</a></td><td>Beer, wine, highballs, tacos, bites</td><td>Daily 2-5&nbsp;PM and 9&nbsp;PM to close</td><td>Beer from $5 (TodaysTab October check)</td><td>Richmond Hill</td></tr>
<tr><td><a href="/york-region/venues/5772">JOEY Markville (1247 - 5000 Hwy 7 East)</a></td><td>Beer, wine, highballs, snacks</td><td>Daily 3-6&nbsp;PM; Sun-Thu 9&nbsp;PM to close</td><td>Lager from $5 (TodaysTab October check)</td><td>Markham</td></tr>
<tr><td><a href="/york-region/venues/5783">Jack's Newmarket (17830 Yonge Street)</a></td><td>Select beers, wines, classic cocktails</td><td>Daily 2-5&nbsp;PM and 9&nbsp;PM to close</td><td>From $6</td><td>Newmarket</td></tr>
<tr><td><a href="/york-region/venues/990">State &amp; Main Kitchen and Bar (14760 Yonge Street)</a></td><td>Happy hour drinks and snacks</td><td>Daily 2-5&nbsp;PM and 9&nbsp;PM to close</td><td>From $5</td><td>Aurora</td></tr>
<tr><td><a href="/york-region/venues/5773">Scaddabush Italian Kitchen &amp; Bar Aurora (28 First Commerce Dr)</a></td><td>Wine, sangria, spritz, bites</td><td>Mon-Fri 2-5&nbsp;PM and 9&nbsp;PM to close</td><td>5&nbsp;oz wine $6</td><td>Aurora</td></tr>
<tr><td><a href="/york-region/venues/5784">Knights Arms Pub &amp; Grill (16925 Yonge St, Unit 23)</a></td><td>Domestic pints; 99 cent wings Tuesday</td><td>Daily 11&nbsp;AM-5&nbsp;PM</td><td>Pint $5.75</td><td>Newmarket</td></tr>
<tr><td><a href="/york-region/venues/5790">Castle John's Newmarket (18025 Yonge St)</a></td><td>Pint and pound of wings</td><td>Sundays</td><td>$16</td><td>Newmarket</td></tr>
<tr><td><a href="/york-region/venues/981">Smash Kitchen &amp; Bar (4261 Hwy 7)</a></td><td>Caesars, lagers, wine, sangria, shareables</td><td>Mon-Fri 3-5&nbsp;PM and late night</td><td>$7 drinks, $15 shareables</td><td>Unionville (Markham)</td></tr>
</tbody></table>
<p>York Region has nine local municipalities and 1,173,334 residents, according to <a href="https://www12.statcan.gc.ca/census-recensement/2021/as-sa/fogs-spg/page.cfm?lang=E&amp;topic=1&amp;dguid=2021A00033519">Statistics Canada's 2021 Census</a>, spread over 1,758 square kilometres. That sprawl is why this guide is grouped by town. According to TodaysTab's checks on October 31, 2026, 36 York Region venues have a current special in our records, and 21 of them post a happy hour with a stated window. The most common window is 2 to 5&nbsp;PM, in our data for 7 venues. Eleven venues publish a 9&nbsp;PM-to-close window: both Moxies, both Scaddabush, JOEY Markville, Bar6ix, State &amp; Main, Jack's Newmarket, Symposium, Smash and The Keg. The lowest drink price is $5, and the cheapest food deal is 99 cent wings on Tuesdays at two Newmarket pubs.</p>
<h2>Richmond Hill: chain patios along York Boulevard and pubs on Yonge</h2>
<p><strong><a href="/york-region/venues/5774">Moxies Beavercreek Restaurant (159 York Blvd)</a></strong> lists happy hour daily from 2 to 5&nbsp;PM and again from 9&nbsp;PM to close. Moxies does not publish prices online. According to TodaysTab's October check, 16&nbsp;oz beer is $5 and tacos are $5 each, so call to confirm.</p>
<p><strong><a href="/york-region/venues/984">Scaddabush Italian Kitchen &amp; Bar (Richmond Hill) (155A York Boulevard)</a></strong> has a Monday to Friday happy hour from 2 to 5&nbsp;PM and 9&nbsp;PM to close, dine in only: $6 for 5&nbsp;oz of select house wine, and $2 off sangria, spritz cocktails and 18&nbsp;oz import draught.</p>
<p><strong><a href="/york-region/venues/5758">Jack Astor's + Freida's Beverage Kitchen Richmond Hill (155 York Boulevard)</a></strong> lists select beer, wine and cocktails at $6 and late-night drinks from $5, but publishes no clock times in our data. All 750&nbsp;ml wine bottles are half price on Mondays and Tuesdays. Call for the hours.</p>
<p><strong><a href="/york-region/venues/5763">Luna Lounge (10737 Yonge St)</a></strong> pours handcrafted cocktails for $10 from 7 to 10&nbsp;PM on Thursday, Friday, Saturday and Sunday, according to TodaysTab's October check.</p>
<p><strong><a href="/york-region/venues/5769">Archibald's Neighbourhood Pub (8950 Yonge St)</a></strong> sells half-price wings on Wednesdays from 6&nbsp;PM to midnight.</p>
<h2>Markham and Unionville: wine, wings and a mall lounge</h2>
<p><strong><a href="/york-region/venues/5772">JOEY Markville (1247 - 5000 Hwy 7 East)</a></strong> runs happy hour daily from 3 to 6&nbsp;PM in the lounge, bar and patio only, and again from 9&nbsp;PM on Sunday to Thursday and 10&nbsp;PM on Friday and Saturday. JOEY publishes no prices on its location page. According to TodaysTab's October check, a 14&nbsp;oz Muskoka lager is $5, so call to confirm.</p>
<p><strong><a href="/york-region/venues/981">Smash Kitchen &amp; Bar (4261 Hwy 7)</a></strong> has a Monday to Friday happy hour from 3 to 5&nbsp;PM, plus a late-night window from 9&nbsp;PM, with $7 Smash Caesars (1&nbsp;oz), Smash lagers (16&nbsp;oz), 6&nbsp;oz house wine and 6&nbsp;oz sangria, and $15 shareables. Tuesday adds $8 tacos, Wednesday $14 burgers, and Thursday half-price wine bottles; food promos need a beverage.</p>
<p><strong><a href="/york-region/venues/5863">The Duchess Of Markham (53 Main Street North)</a></strong> offers half-price chicken wings on Tuesdays after 5&nbsp;PM, dine in only with a beverage purchase.</p>
<h2>Vaughan, Woodbridge and Kleinburg: Colossus Drive, hookah lounges and a steakhouse</h2>
<p><strong><a href="/york-region/venues/5811">Bar6ix Sports &amp; Wings (40 Innovation Dr, unit 6 &amp; 7)</a></strong> lists a happy hour on its website, but its social media has been quiet since 2025, so call ahead to confirm it is open. It has two Sunday to Thursday windows, 11&nbsp;AM to 4&nbsp;PM and 9&nbsp;PM to close: domestic pints $6 ($17 pitcher), import pints $8 ($23 pitcher), bar rail 1&nbsp;oz $4, and 50% off appetizers. On Friday and Saturday the same two windows give 50% off tequilas and 25% off appetizers and cocktails.</p>
<p><strong><a href="/york-region/venues/985">Moxies Colossus (Vaughan) (30 Colossus Drive, Woodbridge)</a></strong> lists happy hour daily from 2 to 5&nbsp;PM and 9&nbsp;PM to close. TodaysTab's October check recorded half-price wine bottles, so call to confirm.</p>
<p><strong><a href="/york-region/venues/987">Symposium Cafe Restaurant (Woodbridge) (31 Colossus Drive)</a></strong> runs day-based deals: half-off beer pitchers Monday, $7 premium beers and pints Tuesday, $7 martinis and mules Wednesday, and half-price pitchers of sangria, margarita and draft beer Saturday. The venue lists a daily happy hour from 3 to 6&nbsp;PM and from 9&nbsp;PM to close.</p>
<p><strong><a href="/york-region/venues/5821">CLASSIC Café &amp; Lounge (200 Marycroft Ave #5, Woodbridge)</a></strong> lists a happy hour every day it is open (closed Mondays) from 6 to 8&nbsp;PM: any beer $6, any wine $10, vodka or tequila shot $5, mojito $12, hookah $20, and chicken wings $15.</p>
<p><strong><a href="/york-region/venues/5819">Joker Lounge (120 Winges Rd, Woodbridge)</a></strong> runs happy hour Wednesday to Friday from 6 to 8&nbsp;PM with 20% off dishes, $10 drinks and $19.95 shisha.</p>
<p><strong><a href="/york-region/venues/5878">XXI Chophouse (21 Nashville Road, Kleinburg)</a></strong> has a Thursday seafood night with oysters at $3 each and Moet and Chandon Brut Imperial at $35 a glass.</p>
<h2>Aurora: Yonge Street pubs with weekly pairings</h2>
<p><strong><a href="/york-region/venues/990">State &amp; Main Kitchen and Bar (Aurora) (14760 Yonge Street)</a></strong> lists happy hour daily from 2 to 5&nbsp;PM and from 9&nbsp;PM to close, with drink and food specials starting at $5. Wednesday is half-price wings, Thursday is half-priced wine bottles, Monday is $2 off margaritas, and Saturday is $2 off sangria.</p>
<p><strong><a href="/york-region/venues/5773">Scaddabush Italian Kitchen &amp; Bar Aurora (28 First Commerce Dr)</a></strong> runs Monday to Friday 2 to 5&nbsp;PM and again from 9&nbsp;PM to close: $2 off sangria and spritz cocktails, $6 for 5&nbsp;oz of wine, $2 off 18&nbsp;oz import draught, rosemary fries $5, Margherita pizzette $10 and mozzarella fritti $9. Wednesday bottles of wine are half price all day.</p>
<p><strong><a href="/york-region/venues/991">Filly &amp; Co. (14888 Yonge Street)</a></strong> posts a "Pours &amp; Eats" pairing each day: Monday Madri $8 with small nachos $11, Tuesday Heineken $8 with tacos $8, Wednesday Filly &amp; Co. beer $7 with wings and fries $16, Thursday Coors OG $7.50 with a burger and fries $16, Friday Molson Canadian $7.50 with fish and chips $19, and Saturday Miller Lite $7.50 with a sandwich special $16. It is closed Sundays and lists no clock times.</p>
<p><strong><a href="/york-region/venues/5780">Wicked Eats Kitchen + Bar (15570 Yonge Street)</a></strong> posts weekday food nights on a website that has not been updated in years, so call to confirm it is running. Each needs a beverage purchase: Monday a pound of wings with a pint $20.99, Tuesday one pound of wings or boneless bites $9.99, Thursday tacos $7 each (two to three), and Friday haddock fish fry $19.99.</p>
<h2>Newmarket: Yonge Street wings and a Main Street hotel</h2>
<p><strong><a href="/york-region/venues/5784">Knights Arms Pub &amp; Grill (16925 Yonge St, Unit 23)</a></strong> sells domestic pints for $5.75 daily from 11&nbsp;AM to 5&nbsp;PM, dine in only. Tuesday wings are 99 cents, Monday is one pound of wings for $10, Thursday is a pint and a pound for $15, and Sunday is a domestic pitcher with two pounds for $31. Wing and appetizer specials need a beverage purchase. Call ahead to confirm.</p>
<p><strong><a href="/york-region/venues/5790">Castle John's Newmarket (18025 Yonge St)</a></strong> runs Sunday pint and a pound of wings for $16 and pitcher with two pounds for $32, Tuesday 99 cent wings, Monday 30% off wings, and Friday and Saturday ribs and wings at $20 from 4&nbsp;PM. Domestic 20&nbsp;oz pints run daily 11&nbsp;AM to 5&nbsp;PM, price not posted. All are dine in, plus tax.</p>
<p><strong><a href="/york-region/venues/5851">Overlea (180 Main St S)</a></strong> at The Postmark Hotel has $10 martinis with live piano on Thursdays from 6 to 9&nbsp;PM and half-priced bottles from the whole wine list on Sundays from 5 to 10&nbsp;PM. The hotel's Lobby has a Monday to Friday happy hour with $7 drinks from 3 to 6&nbsp;PM.</p>
<p><strong><a href="/york-region/venues/5783">Jack's Newmarket (17830 Yonge Street)</a></strong> lists select beers, wines and classic cocktails from $6, daily from 2 to 5&nbsp;PM and again from 9&nbsp;PM to close. According to TodaysTab's October check, 750&nbsp;ml wine bottles are half price on Mondays and Tuesdays.</p>
<p><strong><a href="/york-region/venues/5873">Market Brewing Company (17775 Leslie St. Unit 9)</a></strong> has $12 beer flights on Tuesdays from noon to 5&nbsp;PM and $1 off IPA pints on Mondays in taproom hours.</p>
<h2>Sharon, Stouffville and Schomberg: smaller towns, steady deals</h2>
<p><strong><a href="/york-region/venues/2480">Sharon House Tap &amp; Kitchen (19103B Leslie St, East Gwillimbury)</a></strong> serves a domestic pitcher for $18.99 and a tall boy or domestic pint for $6.50 every day after 8&nbsp;PM. Tuesday is one pound of wings for $11.99 and Wednesday is half-price wine bottles. Call ahead to confirm.</p>
<p><strong><a href="/york-region/venues/2469">The Junction (Stouffville) (6162 Main Street)</a></strong> runs "Spritz O'Clock" from 2:30 to 4:30&nbsp;PM according to TodaysTab's October check on Sunday and Tuesday to Saturday (the venue lists no days): spritzes $15, mocktails $10, 500&nbsp;ml Peroni $13, 6&nbsp;oz house wine $13.</p>
<p><strong><a href="/york-region/venues/5760">The Schomberg Pub &amp; Patio (226 Main Street, Schomberg)</a></strong> does not publish specials online. According to TodaysTab's October check, it has a daily 3 to 6&nbsp;PM happy hour with draft beer at $7 and domestic bottles at $5, half-price wings on Wednesdays, and $6 tequila on Fridays from 6&nbsp;PM. Call to confirm.</p>
<h2>What's not on this list</h2>
<p>Fionn MacCool's in Richmond Hill (125 York Blvd) lists happy hour on OpenTable, but our records hold no current dated deal, so we leave it off. The Keg in Richmond Hill (162 York Boulevard) lists a happy hour daily until 6&nbsp;PM and from 9&nbsp;PM to close, but prices are on thekeg.com and our data has none, so it is not featured. We also left off other chains where we hold no current dated deal. The Moose and Firkin in Woodbridge is skipped because our record mixes deals from several Firkin locations. Toronto and Brampton venues that appear in some searches are excluded.</p>
<h2>Frequently asked questions</h2>
<h3>What time is happy hour in York Region?</h3><p>The most common window in TodaysTab's October 31, 2026 data is 2 to 5&nbsp;PM, in our records for 7 venues, including Moxies Beavercreek in Richmond Hill and Scaddabush in Aurora. Others run 3 to 6&nbsp;PM, such as JOEY Markville, or 6 to 8&nbsp;PM at CLASSIC Café in Woodbridge and Joker Lounge.</p>
<h3>Where is the cheapest happy hour in York Region?</h3><p>Drinks start at $5. State &amp; Main in Aurora says its happy hour specials start at $5, and TodaysTab's October check recorded $5 lagers at Moxies Beavercreek and JOEY Markville, which publish no prices, so call to confirm. Knights Arms and Castle John's in Newmarket list 99 cent wings on Tuesdays.</p>
<h3>Which York Region bars have late-night happy hour?</h3><p>Eleven venues publish a 9&nbsp;PM window: Bar6ix, JOEY Markville, both Moxies, both Scaddabush locations, Jack's Newmarket, State &amp; Main, Symposium, Smash and The Keg in Richmond Hill. JOEY starts at 10&nbsp;PM on Friday and Saturday. Smash lists its late window without clear days, so call.</p>
<h3>Is there a happy hour on Sundays in York Region?</h3><p>Yes. JOEY Markville runs 3 to 6&nbsp;PM and 9&nbsp;PM on Sundays, Moxies Colossus lists 2 to 5&nbsp;PM and 9&nbsp;PM, and Overlea in Newmarket offers half-priced wine bottles from 5 to 10&nbsp;PM. Castle John's and Knights Arms sell wings with a pint or pitcher on Sundays.</p>
<h3>Which York Region towns have the most happy hours?</h3><p>Among venues we confirmed, Vaughan (including Woodbridge and Kleinburg) and Newmarket have the largest groups, with Richmond Hill and Aurora close behind. Markham and Unionville are smaller on our list, and the Stouffville, Sharon and Schomberg spots each have a single venue with current deals.</p>
<h3>How do I know these York Region deals are current?</h3><p>TodaysTab checked each deal on this page against venue websites and last verified the list on November 2, 2026. Where a venue's own site and our records differ, we say so. Happy hours change often, so call before you go, and use the live <a href="/york-region">York Region page</a> for the latest.</p>
<h2>More York Region deals and nearby guides</h2>
<p>This guide is a snapshot. The live <a href="/york-region">York Region page</a> is always current. See deals by day on <a href="/york-region/wednesday">Wednesday</a>, <a href="/york-region/thursday">Thursday</a> and <a href="/york-region/friday">Friday</a>, browse the <a href="/york-region/blog">York Region blog</a>, read <a href="/york-region/blog/how-we-verify-every-special">how we verify every special</a>, or <a href="/york-region/submit">submit a deal we missed</a>. Nearby guides: <a href="/toronto-core/blog/happy-hours-toronto">Toronto</a>, <a href="/durham-region/blog/happy-hours-durham">Durham</a>, <a href="/halton-region/blog/happy-hours-halton">Halton</a>, <a href="/niagara-region/blog/happy-hours-niagara">Niagara</a>, <a href="/barrie-simcoe-county/blog/happy-hours-barrie">Barrie</a>, <a href="/hamilton/blog/happy-hours-hamilton">Hamilton</a>, <a href="/ottawa/blog/happy-hours-ottawa">Ottawa</a>, <a href="/kelowna/blog/happy-hours-kelowna-2026">Kelowna</a> and <a href="/edmonton/blog/happy-hours-edmonton-2026">Edmonton</a>.</p>
`,
  },
  {
    slug: "happy-hours-mississauga",
    category: "Guide",
    regions: ["mississauga"],
    title: "Mississauga Happy Hours 2026: 18 Spots With Deals",
    metaDescription:
      "18 Mississauga spots with happy hour deals as of October 2026, from a $5 LC Pilsner at La Carnita to $7 drinks at Clarkson Pump. Times and prices.",
    publishedAt: "2026-11-02",
    excerpt:
      "Mississauga has 18 spots with happy hour deals in our October 2026 checks, and the most common window is 2 to 5 PM on weekdays.",
    contentHtml: `
<p>Quick answer: Mississauga happy hour most often runs 2 to 5&nbsp;PM on weekdays, and several chains add a second window from 9&nbsp;PM to close. This guide covers 18 spots with deals as of October 31, 2026. Draft beer starts at $5 at La Carnita, and Port Credit, along Lakeshore Road East, has the most venues (five).</p>
<p>Last verified November 2, 2026. Where a venue's own site and our records differ, or a venue publishes no times or prices, we say so, and you should call ahead. We re-check the list monthly.</p>

<h2>Mississauga happy hours at a glance</h2>
<table>
<thead><tr><th>Venue</th><th>Deal</th><th>Days and times</th><th>Price</th><th>Neighbourhood</th></tr></thead>
<tbody>
<tr><td><a href="/mississauga/venues/967">La Carnita Taqueria</a></td><td>LC Pilsner (14&nbsp;oz), Tromba Blanco shot, fish taco</td><td>Daily, 4 to 6&nbsp;PM</td><td>$5 each</td><td>City Centre</td></tr>
<tr><td><a href="/mississauga/venues/2281">Lionheart British Pub &amp; Restaurant</a></td><td>Bud or Bud Light (18&nbsp;oz), Oct 24 check, call to confirm</td><td>Daily, 12 to 5&nbsp;PM</td><td>$4</td><td>Lisgar</td></tr>
<tr><td><a href="/mississauga/venues/6456">Pump House Grille Co</a></td><td>High Grade IPA (16&nbsp;oz)</td><td>Daily, 3 to 6&nbsp;PM and 9&nbsp;PM to close</td><td>$7</td><td>Port Credit</td></tr>
<tr><td><a href="/mississauga/venues/6457">The Clarkson Pump &amp; Patio</a></td><td>Happy hour drinks; food at $9</td><td>Daily, 3 to 6&nbsp;PM and 9&nbsp;PM to close</td><td>$7</td><td>Clarkson</td></tr>
<tr><td><a href="/mississauga/venues/2263">La Vita Port Credit</a></td><td>Coors Light; Corona</td><td>Monday to Friday, 2 to 5&nbsp;PM</td><td>$6; $7</td><td>Port Credit</td></tr>
<tr><td><a href="/mississauga/venues/2274">The Wilcox Gastropub</a></td><td>Draft beer; cocktails</td><td>Monday to Friday, 3 to 6&nbsp;PM</td><td>$6; $10</td><td>Hurontario</td></tr>
<tr><td><a href="/mississauga/venues/6461">Jack Astor's Bar &amp; Grill Square One</a></td><td>Select beers, wines, cocktails</td><td>Daily, 2 to 5&nbsp;PM and 9&nbsp;PM to close</td><td>From $6</td><td>City Centre</td></tr>
<tr><td><a href="/mississauga/venues/962">Shore Grill and Grotto</a></td><td>20&nbsp;oz draft (October check)</td><td>Daily, until 6&nbsp;PM</td><td>$8</td><td>Port Credit</td></tr>
<tr><td><a href="/mississauga/venues/6453">Mulligans Pub and Grill</a></td><td>Tuesday wings</td><td>Tuesday, from 4&nbsp;PM</td><td>$1 each</td><td>Erin Mills</td></tr>
</tbody>
</table>

<p>Mississauga had 717,961 residents in the 2021 Census, according to <a href="https://www12.statcan.gc.ca/census-recensement/2021/as-sa/fogs-spg/page.cfm?lang=E&amp;topic=1&amp;dguid=2021A00053521005">Statistics Canada</a>, and the City's <a href="https://www.mississauga.ca/wp-content/uploads/2024/11/08145013/mississauga-official-plan-chapter16-neighbourhoods-august7-2024.pdf">Official Plan (Chapter 16, August 2024)</a> names 22 neighbourhoods, from Applewood to Streetsville. According to TodaysTab's checks on October 31, 2026, we track 123 active venues in the Mississauga region and 38 distinct venues have a current special that meets our rules (confidence of 0.7 or higher, re-checked within 45 days, with a stated day or time). The most common window among the 18 venues below is 2 to 5&nbsp;PM, used by four (Gabby's, La Vita, both Jack Astor's locations). Six run a late window from 9&nbsp;PM to close: Pump House, The Clarkson Pump, Gabby's, Jack Astor's at Square One, Jack Astor's at Vega Boulevard and The Keg at Square One. The lowest drink price in our records is $4 (an 18&nbsp;oz Bud at Lionheart, and Sunday Sleeman bottles at Social Eatery); the lowest on a venue's own site is $5 (La Carnita).</p>

<h2>Port Credit: Lakeshore Road East and Stavebank Road</h2>
<p>Port Credit is a lakefront village with five spots on or near Lakeshore Road East.</p>
<p><strong><a href="/mississauga/venues/6456">Pump House Grille Co (40 Lakeshore Rd E)</a></strong> runs happy hour every day, 3 to 6&nbsp;PM and again from 9&nbsp;PM to close, according to its website. A High Grade IPA (16&nbsp;oz) is $7, Michelob Ultra or Alexander Keith's (18&nbsp;oz) is $8, cocktails are $10 and wine is $3 off. Three sliders are $13 and a pound of wings is $15. Its newest website post is from May 2025, so call to confirm it is open.</p>
<p><strong><a href="/mississauga/venues/2263">La Vita Port Credit (100 Lakeshore Rd E)</a></strong> has a weekday happy hour from 2 to 5&nbsp;PM, according to its website. Coors Light is $6, Corona and Stella are $7 and a 5&nbsp;oz glass of wine is $9. A margherita pizza is $16 and spaghetti is $15.</p>
<p><strong><a href="/mississauga/venues/2264">Snug Harbour Seafood Bar &amp; Grill (14 Stavebank Rd S)</a></strong> calls it Appy Hour: Monday to Friday, 3 to 5&nbsp;PM, October 5 to April 30, according to its website. Pints of Kronenbourg Blanc or Lager and glasses of Smoky Bay Chardonnay or Cabernet Sauvignon are $10 each. The site lists no food prices and excludes Thanksgiving, New Year's Eve, Good Friday, Easter Monday and Family Day.</p>
<p><strong><a href="/mississauga/venues/962">Shore Grill and Grotto (71 Lakeshore Rd E)</a></strong> shows no happy hour prices on its site. According to TodaysTab's October 27 check, it runs until 6&nbsp;PM (no start time stated): 20&nbsp;oz drafts at $8, bar rail shots at $5, a seasonal cocktail at $10, and nachos and poutine at $9. Call 905-271-9777.</p>
<p><strong><a href="/mississauga/venues/6529">Papa Giuseppe's (26 Lakeshore Rd E)</a></strong> posts weekly deals rather than a happy hour: Sangria Sundays take $5 off pitchers, and Lasagna Tuesdays are $16.</p>

<h2>Clarkson: Lakeshore Road West</h2>
<p>Clarkson is the southwest lakefront community.</p>
<p><strong><a href="/mississauga/venues/6457">The Clarkson Pump &amp; Patio (1744 Lakeshore Rd W)</a></strong> runs happy hour daily, 3 to 6&nbsp;PM and 9&nbsp;PM to close, with drinks at $7 and food at $9, according to its website. Per TodaysTab's October 18 check, Tuesday has $10 margaritas and Modelos and Thursday has $7 Ontario craft pints. Call 905-855-9354.</p>

<h2>City Centre: Square One and Confederation Parkway</h2>
<p>City Centre is the downtown core around Square One Shopping Centre, with the most chain restaurants.</p>
<p><strong><a href="/mississauga/venues/967">La Carnita Taqueria (100 City Centre Dr)</a></strong> has the lowest drink prices on a venue's own site in this guide: every day from 4 to 6&nbsp;PM, an LC Pilsner (14&nbsp;oz), a Sol (330&nbsp;mL), a 1&nbsp;oz Tromba Blanco shot and a cod fish taco are $5 each, and the Carnita Margarita is $10. Per our October 26 check, Thursday is half-price wine bottles.</p>
<p><strong><a href="/mississauga/venues/6461">Jack Astor's Bar &amp; Grill Square One (219 Rathburn Rd W)</a></strong> lists happy hour daily from 2 to 5&nbsp;PM and from 9&nbsp;PM to close, with select beers, wines and classic cocktails (from $6 per our October check). All 750&nbsp;mL wine bottles are half price on Monday and Tuesday, all day. The page notes hours may vary, so call 905-566-4662.</p>
<p><strong><a href="/mississauga/venues/2272">Gabby's Mississauga (4096 Confederation Pkwy)</a></strong> has happy hour Monday to Friday, 2 to 5&nbsp;PM, and every day from 9&nbsp;PM to close, according to its website, which lists no prices. Other Gabby's locations list chicken tenders at $14 and nachos at $13, so expect similar prices, but call 905-232-8955 to confirm. Wings are half price on Monday and Wednesday.</p>
<p><strong><a href="/mississauga/venues/6536">The Keg Steakhouse + Bar - Square One (55 City Centre Dr Unit 107)</a></strong> runs happy hour daily from open to 6&nbsp;PM and from 9&nbsp;PM to close, in the bar and lounge, dine-in only, according to its website. We have no confirmed prices.</p>

<h2>Hurontario area: Eglinton Avenue West</h2>
<p>Hurontario Street is the main north-south road through the city, and The Wilcox is just west of it at Eglinton.</p>
<p><strong><a href="/mississauga/venues/2274">The Wilcox Gastropub (30 Eglinton Ave W)</a></strong> has a happy hour Monday to Friday, 3 to 6&nbsp;PM: $6 draft, $8 wine, and $10 cocktails and shareables, according to its website. Oyster Tuesday, from 5&nbsp;PM, is $10 a half dozen or $20 a dozen. Wine Wednesday is 50% off bottles per the site; call 905-568-1122 to confirm the day.</p>

<h2>Erin Mills: Erin Mills Parkway and Dundas Street West</h2>
<p>Erin Mills is a large residential neighbourhood in the southwest.</p>
<p><strong><a href="/mississauga/venues/6455">Jack Astor's Bar &amp; Grill Dundas &amp; 403 (3047 Vega Blvd)</a></strong> lists the same schedule as its Square One location: daily 2 to 5&nbsp;PM and 9&nbsp;PM to close, with beers, wines and cocktails from $6, and half-price wine bottles on Monday and Tuesday. Call 905-820-4511.</p>
<p><strong><a href="/mississauga/venues/6453">Mulligans Pub and Grill (2458 Dundas St W)</a></strong> posts its specials on its website: domestic personal pitchers at $11 from Monday to Wednesday, wings at $1 each on Tuesday from 4&nbsp;PM to close, domestic tall boys at $6.75 on Thursday, and domestic bottles at $6 on Friday and Saturday.</p>

<h2>Erindale: Burnhamthorpe Road West</h2>
<p>Erindale is in the west-central part of the city, on Burnhamthorpe Road West.</p>
<p><strong><a href="/mississauga/venues/6448">Coopers Irish Pub (780 Burnhamthorpe Rd W #5)</a></strong> publishes its specials as images, so these prices come from TodaysTab's October 23 check; call to confirm. Jameson shots are $6 daily and Caesars are $6 on weekends from 11&nbsp;AM to 3&nbsp;PM. Monday to Wednesday after 4&nbsp;PM, 10 wings are $12 with a beverage purchase. Friday has 20&nbsp;oz Irish pints at $8.</p>

<h2>Streetsville: Queen Street South</h2>
<p>Streetsville is the village-style main street area along Queen Street South.</p>
<p><strong><a href="/mississauga/venues/966">Cagney's Steakhouse &amp; Wine Bar (128 Queen St S)</a></strong> runs half-price oysters all day on Monday, according to its website and listings. According to TodaysTab's October 27 check, Thursday is half-price steaks all day, with limited availability and not valid with set menus. We have no confirmed oyster or steak prices, so call 905-291-7814.</p>

<h2>Lisgar and Meadowvale: Derry Road West and Meadowvale Town Centre</h2>
<p>These two neighbourhoods are in the city's far west.</p>
<p><strong><a href="/mississauga/venues/2281">Lionheart British Pub &amp; Restaurant (3221 Derry Rd W)</a></strong> ties for the lowest price in our records. In our October 24 check, from 12 to 5&nbsp;PM an 18&nbsp;oz Bud or Bud Light is $4 and a Lionheart Lager is $6, but we could not confirm this elsewhere and its website shows hours only, so call 905-824-6669 first.</p>
<p><strong><a href="/mississauga/venues/2280">Social Eatery (6610 Meadowvale Town Centre Circle)</a></strong> shows no specials on its website. According to TodaysTab's October 9 check, Sunday has $4 Sleeman bottles and $5 Caesars, Tuesday has $8 tacos, Wednesday has $9.95 wings, and Thursday has $5 Mill Street draft from 8&nbsp;PM. Call 905-542-7007 first, since that check is from October 9.</p>

<h2>Skymark Avenue business district</h2>
<p>Skymark Avenue is a business district in the east of the city, not one of the City's residential neighbourhoods.</p>
<p><strong><a href="/mississauga/venues/6490">The Bull Pub &amp; Grill (2800 Skymark Ave)</a></strong> has a different deal every day, according to TodaysTab's October 23 check, and its website lists no specials. Sunday is a pound of wings at $10 and a $5 Pabst pint, Tuesday is a $6 Sleeman pint, and Friday is bar rail at $5.50. Food specials need a drink purchase and dine-in.</p>

<h2>What's not on this list</h2>
<p>Bristol Bar and Grill at 512 Bristol Road West has daily plates in our October 23 check (a pound of wings at $14.99 on Monday), but its website lists no specials and shows a 2021 copyright, so we left it out. Kelseys at 3970 Grand Park Drive lists happy hour twice a day, from 3 to 5&nbsp;PM and 8&nbsp;PM to close, and Chop Meadowvale lists 3 to 6&nbsp;PM and 9&nbsp;PM to close in the lounge and on the patio, but neither has a current special in our records. We also left out The Drake: A Firkin Pub on Financial Drive, because its rows mix in other Firkin locations, and Big Slick Bar &amp; Billiards, whose site shows no street address and a 2023 copyright.</p>

<h2>Frequently asked questions</h2>
<h3>What time is happy hour in Mississauga?</h3>
<p>The most common window is 2 to 5&nbsp;PM on weekdays, used by La Vita Port Credit, Gabby's and both Jack Astor's locations. Others run 3 to 6&nbsp;PM, including The Wilcox Gastropub (Monday to Friday) and Pump House Grille Co (daily), or 4 to 6&nbsp;PM daily at La Carnita.</p>
<h3>Where is the cheapest happy hour beer in Mississauga?</h3>
<p>La Carnita Taqueria at Square One pours a 14&nbsp;oz LC Pilsner for $5 from 4 to 6&nbsp;PM daily, according to its website. Lionheart British Pub lists an 18&nbsp;oz Bud or Bud Light at $4 from 12 to 5&nbsp;PM in our October 24 check, which we could not confirm elsewhere, so call first. Pump House charges $7 for a 16&nbsp;oz IPA.</p>
<h3>Which Mississauga restaurants have late-night happy hour?</h3>
<p>Six venues in this guide run a window from 9&nbsp;PM to close: Pump House Grille Co and The Clarkson Pump &amp; Patio every day, Gabby's every day, both Jack Astor's locations (Square One and Vega Boulevard) every day, and The Keg at Square One.</p>
<h3>Where can I find happy hour in Port Credit?</h3>
<p>Five spots in this guide are within a few blocks of Lakeshore Road East: Pump House Grille Co (daily, 3 to 6&nbsp;PM), La Vita (weekdays, 2 to 5&nbsp;PM), Snug Harbour (weekdays, 3 to 5&nbsp;PM through April 30), Shore Grill and Grotto, and Papa Giuseppe's, which runs weekly deals instead.</p>
<h3>Is there a happy hour on weekends in Mississauga?</h3>
<p>Yes. Pump House, The Clarkson Pump, La Carnita and both Jack Astor's locations list happy hour every day, including Saturday and Sunday. Papa Giuseppe's takes $5 off sangria pitchers on Sunday, and Coopers Irish Pub has $6 Caesars on Saturday and Sunday from 11&nbsp;AM to 3&nbsp;PM, according to TodaysTab's October check.</p>
<h3>How do I know these Mississauga deals are current?</h3>
<p>According to TodaysTab's checks on October 31, 2026, every special here was re-verified within 45 days at a confidence of 0.7 or higher, and we re-check monthly. Where a venue's site is silent, we say so and attribute the deal to our October check. Snug Harbour's appy hour ends April 30, 2027.</p>

<h2>More Mississauga deals and nearby guides</h2>
<p>This guide is a snapshot from October 31, 2026. The live <a href="/mississauga">Mississauga specials page</a> is always current, and you can browse by day: <a href="/mississauga/tuesday">Tuesday</a>, <a href="/mississauga/friday">Friday</a> and <a href="/mississauga/sunday">Sunday</a>. Know a deal we missed? <a href="/mississauga/submit">Submit it here</a>. See the <a href="/mississauga/blog">region blog</a> and <a href="/mississauga/blog/how-we-verify-every-special">how we verify every special</a>. Nearby, compare our <a href="/toronto-core/blog/happy-hours-toronto">Toronto</a>, <a href="/halton-region/blog/happy-hours-halton">Halton</a>, <a href="/hamilton/blog/happy-hours-hamilton">Hamilton</a> and <a href="/niagara-region/blog/happy-hours-niagara">Niagara</a> guides, or our <a href="/kelowna/blog/happy-hours-kelowna-2026">Kelowna</a> and <a href="/edmonton/blog/happy-hours-edmonton-2026">Edmonton</a> guides.</p>
`,
  },
  {
    slug: "happy-hours-peterborough",
    category: "Guide",
    regions: ["peterborough-kawarthas"],
    title: "Peterborough Happy Hours 2026: 17 Spots With Deals",
    metaDescription:
      "Peterborough and Kawarthas happy hours 2026: 17 spots with deals, pints from $5.50, beer from $4.99, by street. Last verified November 2, 2026.",
    publishedAt: "2026-11-02",
    excerpt:
      "As of October 31, 2026, TodaysTab found 17 Peterborough and Kawartha venues with happy hour or weekly deals, from a $4.99 house beer at Brickhouse to $5.50 pints at the Publican House.",
    contentHtml: `
<p>Quick answer: Peterborough happy hours mostly run 11&nbsp;AM to 5&nbsp;PM or 2 to 5&nbsp;PM, with $5.50 pints at the Publican House and both One Eyed Jack pubs and a $4.99 house beer at Brickhouse Craft Burger, according to TodaysTab's October check. Downtown, around George and Hunter Streets, has the most choice. This guide covers 17 venues with deals as of October 31, 2026.</p>
<p>Last verified November 2, 2026. Where a venue's own site and our records differ, or a venue publishes no times or prices, we say so, and you should call ahead. We re-check the list monthly.</p>
<table>
<thead><tr><th>Venue</th><th>Deal</th><th>Days and times</th><th>Price</th><th>Neighbourhood</th></tr></thead>
<tbody>
<tr><td><a href="/peterborough-kawarthas/venues/1105">Brickhouse Craft Burger (123 Simcoe St)</a></td><td>Brickhouse Lager and Pilsner</td><td>Daily, 11:30&nbsp;AM to 9&nbsp;PM</td><td>$4.99</td><td>Simcoe St, downtown</td></tr>
<tr><td><a href="/peterborough-kawarthas/venues/7671">Publican House Bar &amp; Grill (300 Charlotte St)</a></td><td>Local craft beer</td><td>Daily, 11&nbsp;AM to 5&nbsp;PM</td><td>$5.50</td><td>Charlotte St</td></tr>
<tr><td><a href="/peterborough-kawarthas/venues/7683">One Eyed Jack Peterborough (116 Lansdowne St E)</a></td><td>20&nbsp;oz pints</td><td>Daily, 11&nbsp;AM to 5&nbsp;PM</td><td>$5.50</td><td>Lansdowne St E</td></tr>
<tr><td><a href="/peterborough-kawarthas/venues/1748">Crook &amp; Coffer (231 Hunter St W)</a></td><td>$1 off all drinks</td><td>Wednesday, 4 to 6&nbsp;PM</td><td>$1 off</td><td>Hunter St W, downtown</td></tr>
<tr><td><a href="/peterborough-kawarthas/venues/7674">The Social Pub (295 George St N)</a></td><td>Dollar Wednesday karaoke</td><td>Wednesday</td><td>$5 mixed drinks, $4 shots</td><td>George St N, downtown</td></tr>
<tr><td><a href="/peterborough-kawarthas/venues/7675">One Eighty Sports Pub (180 Hunter St W)</a></td><td>Daily rotating drink feature</td><td>Every day, by day of week</td><td>$8 domestic pints Wednesday</td><td>Hunter St W, downtown</td></tr>
<tr><td><a href="/peterborough-kawarthas/venues/7676">Maple Moose Pub (331 George St N)</a></td><td>Half-price wings</td><td>Monday, all day</td><td>Half price</td><td>George St N, downtown</td></tr>
<tr><td><a href="/peterborough-kawarthas/venues/7689">Castle John's Pub (1550 Lansdowne St W)</a></td><td>Pint and pound of wings</td><td>Sunday</td><td>$16</td><td>Lansdowne St W</td></tr>
</tbody>
</table>
<p>Tourism for the area is organised under <a href="https://thekawarthas.ca">The Kawarthas</a>, which spans Peterborough and the lake towns around it. According to TodaysTab's checks on October 31, 2026, 25 venues in this region have at least one recent, high-confidence deal, and 12 of them carry a true happy hour listing. The most common happy hour window is 11&nbsp;AM to 5&nbsp;PM, shared by three pubs: the Publican House and the One Eyed Jack locations in Peterborough and Lindsay. The lowest drink price on file is a $4 shot at The Social Pub (295 George St N); the lowest beer price is $4.99 at Brickhouse. Ten venues run a wing night, and five have a deal that starts at 8&nbsp;PM or later.</p>
<h2>Downtown Peterborough: George Street and Hunter Street</h2>
<p>Downtown, the area around George and Hunter Streets, is the densest stretch. The street is the locator for each venue below.</p>
<p><strong><a href="/peterborough-kawarthas/venues/7722">Agave by Imperial (376 George St N)</a></strong> lists a twice-daily happy hour, 3 to 5&nbsp;PM and 9&nbsp;PM to close, with bites and drinks starting at $5 and happy hour margaritas at $9.50. It also lists half-price tequila during happy hour, and half-price tequila pours all day Tuesday from 12 to 10&nbsp;PM. These come from TodaysTab's October 27 check. We could not load the venue's own page and found no price on any venue page, so call (705) 741-5551 to confirm.</p>
<p><strong><a href="/peterborough-kawarthas/venues/7676">Maple Moose Pub (331 George St N)</a></strong> lists half-price wings all day Monday, 90 cent wings Tuesday, a $10 burger with fries on Wednesday, a domestic pitcher with 2&nbsp;lb of wings on Thursday (no price shown), $13 fish and chips on Friday (or nachos after 9&nbsp;PM), $13 nachos after 9&nbsp;PM on Saturday and a $15 pint and pound of wings on Sunday, according to its own specials page.</p>
<p><strong><a href="/peterborough-kawarthas/venues/7674">The Social Pub (295 George St N)</a></strong> posts its weekly specials on its own site. Tuesday trivia starts at 8&nbsp;PM with $22 team nacho platters and $22 sangria pitchers. Wednesday karaoke has $5 mixed drinks, $4 shots and half-price wings. Thursday bingo starts at 7:30&nbsp;PM with $10 margaritas. Friday has $4 Fireball shots, and Saturday has $4 Jager, Vegas and Florida Tracksuit shots.</p>
<p><strong><a href="/peterborough-kawarthas/venues/7675">One Eighty Sports Pub (180 Hunter St W)</a></strong> posts a different feature each day: $12 mojitos and half-price bone-in wings on Monday, $12 margaritas on Tuesday, $8 domestic pints and $28 sangria pitchers on Wednesday, $12 espresso martinis and half-price bone-in wings on Thursday, $12 spritzes on Friday, $12 sangria glasses on Saturday and $10 build-your-own Caesars on Sunday. The site says drink prices include tax. It also lists $1 per ounce house wine on Thursday, which is not in our records.</p>
<p><strong><a href="/peterborough-kawarthas/venues/1748">Crook &amp; Coffer (231 Hunter St W)</a></strong> shows "Happy Hour Mon-Wed. 4-6" on its own site. Our records confirm $1 off all drinks on Wednesday from 4 to 6&nbsp;PM, plus $2 off top shelf spirits and house wine after 5&nbsp;PM on Wednesday. We have no prices or checks for Monday and Tuesday.</p>
<p><strong><a href="/peterborough-kawarthas/venues/1105">Brickhouse Craft Burger (123 Simcoe St)</a></strong> sells Brickhouse Lager and Pilsner for $4.99 from 11:30&nbsp;AM to 9&nbsp;PM daily. Food runs by weekday: Sunday pint and 1&nbsp;lb of wings $17.99, Sunday pitcher and 2&nbsp;lb $34, Tuesday 20% off appetizers, Wednesday half-price wings, Thursday wings and fries $13, Friday ribs and wings $19, Saturday 99 cent wings. The venue's homepage shows only "daily specials" without prices, so this is according to TodaysTab's October check; call (705) 874-7474.</p>
<p><strong><a href="/peterborough-kawarthas/venues/1749">Black Horse Pub (452 George St N)</a></strong> offers 30% off appetizers after 9&nbsp;PM with a beer purchase, according to TodaysTab's October check. The pub's site posts specials only as images, so call (705) 742-0633 before you go.</p>
<h2>Lansdowne Street East and Charlotte Street</h2>
<p>These venues sit south of the George and Hunter corner, along Lansdowne Street East and Charlotte Street.</p>
<p><strong><a href="/peterborough-kawarthas/venues/7683">One Eyed Jack Peterborough (116 Lansdowne St E)</a></strong> lists 20&nbsp;oz pints at $5.50, local craft and selected domestic, daily from 11&nbsp;AM to 5&nbsp;PM. Sunday has a $16 pint and pound of wings and a $32 pitcher with 2&nbsp;lb. Monday is half-price wings by the pound and 30% off smash burgers, Wednesday is 30% off appetizers, Thursday is $12 wings and fries, Friday is a $20 rib and wing combo. The venue's page shows opening hours but not these prices, according to TodaysTab's October check; call (705) 745-0060.</p>
<p><strong><a href="/peterborough-kawarthas/venues/7671">Publican House Bar &amp; Grill (300 Charlotte St)</a></strong> has a near-identical menu: local craft beers at $5.50 from 11&nbsp;AM to 5&nbsp;PM daily, Sunday pint and pound $16 and pitcher with 2&nbsp;lb $32, half-price wings by the pound on Monday, 30% off appetizers on Wednesday, $12 wings and fries Thursday, a $20 rib and wing combo Friday, and Saturday fajitas at $18. Its homepage showed only a one-time Raptors promotion when we looked, so treat the daily list as TodaysTab's October check and call to confirm.</p>
<p><strong><a href="/peterborough-kawarthas/venues/7732">Berc's Steakhouse (186 Lansdowne St E)</a></strong> lists a Dinner for Two every Tuesday from 5 to 9&nbsp;PM on its own site. TodaysTab's October 23 check recorded $95, but the steakhouse's site shows no price, so call 705-745-3434 to confirm the price and courses.</p>
<h2>Other Peterborough streets</h2>
<p>Outside the core, deals follow the big pubs and a brewery on the east side of the Otonabee River.</p>
<p><strong><a href="/peterborough-kawarthas/venues/7688">Lowlands Fire Food at 100 Acre Brewery (390 Ashburnham Dr)</a></strong> is on Ashburnham Drive on the east side of the Otonabee River. According to TodaysTab's October 26 check it lists a Monday to Thursday, 2 to 5&nbsp;PM happy hour, dine in: 6&nbsp;oz house wine $6, 9&nbsp;oz $10, tall boy cans $6 (Old Flame Vienna, Rolling Rock, Molson Canadian, Coors Light), and half-price appetizers, namely shishitos and dip $5.50, focaccia and hummus $5.50, garlic bread $5.50 and fried Brussels sprouts $7. Its website shows no happy hour and a third-party listing gives different food hours, so call (365) 846-0114 before you go.</p>
<p><strong><a href="/peterborough-kawarthas/venues/7689">Castle John's Pub (1550 Lansdowne St W)</a></strong> on Lansdowne Street West posts daily features: Sunday pint and pound $16, Sunday pitcher with 2&nbsp;lb $32, Monday 30% off wings, Wednesday 30% off traditional starters, Thursday wings and fries $12, and ribs and wings $20 on Friday and Saturday from 4&nbsp;PM to close. Its site shows 20&nbsp;oz domestic pints daily from 11&nbsp;AM to 5&nbsp;PM without a price.</p>
<p><strong><a href="/peterborough-kawarthas/venues/7736">The Keg Steakhouse + Bar (820 High St)</a></strong> lists happy hour Monday to Friday from opening until 6&nbsp;PM and again from 8&nbsp;PM to close, in the bar and lounge and on the patio. Prices are on the <a href="https://thekeg.com/en/locations/peterborough">location's happy hour menu</a>, and we do not quote any here. The Keg opens at 4&nbsp;PM Monday to Friday.</p>
<h2>Lakefield, Lindsay and the Kawartha towns</h2>
<p>The Kawartha towns have fewer listings. Only Lakefield, Lindsay and Cavan had qualifying deals when we checked.</p>
<p><strong><a href="/peterborough-kawarthas/venues/7694">Canoe &amp; Paddle (18 Bridge St, Lakefield)</a></strong> is listed in TodaysTab's October 24 check with a daily 2 to 5&nbsp;PM happy hour and drinks from $4.99. Neither its website nor the Kawarthas directory shows the deal, and we found no 2026 source confirming it, so call (705) 651-1111 before you go.</p>
<p><strong><a href="/peterborough-kawarthas/venues/7697">One Eyed Jack Pub &amp; Grill Lindsay (171 Kent St W)</a></strong> posts $5.50 pints from 11&nbsp;AM to 5&nbsp;PM daily, a $32 pitcher with 2&nbsp;lb of wings and a $16 pint and pound on Sunday, half-price wings Monday, 90 cent wings on Tuesday (minimum six), 50% off bottles of wine Wednesday, $12 wings and fries Thursday, a $20 rib and wing combo on Friday and Saturday, and $19 fajitas on Saturday.</p>
<p><strong><a href="/peterborough-kawarthas/venues/7690">The Cat &amp; The Fiddle Lindsay (49 William St N)</a></strong> is listed in TodaysTab's October 24 check with half-price wings on Saturday. We could not confirm this on the pub's website, so call ahead.</p>
<p><strong><a href="/peterborough-kawarthas/venues/7685">Springville Tap N' Grill (2714 Brown Line, Cavan)</a></strong> on Brown Line in Cavan runs Wing Wednesday: a pound of wings and fries for $16, or buy one get one half price. Fish Friday has one piece of haddock at $15.50 according to our records, and the restaurant's own posts list a $15.50 haddock dinner.</p>
<h2>What's not on this list</h2>
<p>The Riverside Grill &amp; Gazebo at 150 George St N has a happy hour menu on its website, but we could not read the times or prices, so it stays off the list. The Ceilie at 1600 West Bank Dr is a campus pub; TodaysTab recorded Wednesday and Friday beer deals but could not confirm them or its holiday hours, so it stays off. Takeout-only discounts at Ashburnham Ale House and Bar Vita are not happy hours. Jack's Family Restaurant, The Rink Tap and Grill and Rare Restaurant have food deals without a bar window. Chemong Lodge in Bridgenorth has no confirmed deal. We track 94 active venues here, and 56 have no recent deal on file.</p>
<h2>Frequently asked questions</h2>
<h3>What time is happy hour in Peterborough?</h3>
<p>Most Peterborough happy hours run from 11 AM to 5 PM or 2 to 5 PM. According to TodaysTab's October 31, 2026 checks, the Publican House and One Eyed Jack both list 11 AM to 5 PM pints at $5.50. Lowlands at 390 Ashburnham Dr lists 2 to 5 PM Monday to Thursday, so call ahead for that one.</p>
<h3>Where is the cheapest beer in Peterborough?</h3>
<p>The lowest beer price in our records as of October 31, 2026 is $4.99 for Brickhouse Lager and Pilsner at Brickhouse Craft Burger, 123 Simcoe St, from 11:30 AM to 9 PM daily. Next come $5.50 pints at the Publican House on Charlotte Street and One Eyed Jack on Lansdowne Street East.</p>
<h3>Is there a late-night happy hour in Peterborough?</h3>
<p>Yes. The Keg at 820 High St lists happy hour from 8 PM to close Monday to Friday on its own site. Maple Moose Pub at 331 George St N lists $13 nachos after 9 PM on Friday and Saturday, and Agave by Imperial at 376 George St N lists a second happy hour from 9 PM to close, according to TodaysTab's October check.</p>
<h3>Where can I get Sunday wing deals in Peterborough?</h3>
<p>Castle John's Pub, the Publican House and both One Eyed Jack pubs list a $16 pint and one pound of wings on Sunday, and a $32 pitcher with two pounds of wings. Maple Moose Pub lists a $15 pint and pound, and Brickhouse Craft Burger asks $17.99 and $34, according to TodaysTab's October check.</p>
<h3>Which Kawartha town has happy hour deals?</h3>
<p>Lindsay has the clearest listing: One Eyed Jack at 171 Kent St W lists $5.50 pints daily from 11 AM to 5 PM, according to TodaysTab's October check. Canoe &amp; Paddle at 18 Bridge St in Lakefield is recorded with a 2 to 5 PM happy hour, but we could not confirm it, so call first.</p>
<h3>How do I know these happy hour deals are current?</h3>
<p>TodaysTab recorded each deal between October 14 and November 1, 2026, and we used only entries verified within 45 days of October 31 with high confidence. Where a venue's website shows no deal, this guide says so and suggests calling. We re-check the list monthly.</p>
<h2>More Peterborough deals and guides</h2>
<p>See today's live deals on the <a href="/peterborough-kawarthas">Peterborough and the Kawarthas page</a>, or browse by day: <a href="/peterborough-kawarthas/wednesday">Wednesday</a>, <a href="/peterborough-kawarthas/friday">Friday</a> and <a href="/peterborough-kawarthas/sunday">Sunday</a>. Know a deal we missed? <a href="/peterborough-kawarthas/submit">Submit it here</a>. Read how <a href="/peterborough-kawarthas/blog/how-we-verify-every-special">we verify every special</a>, or browse the <a href="/peterborough-kawarthas/blog">blog index</a>. This post is a snapshot, and the live page is always current. Nearby guides: <a href="/toronto-core/blog/happy-hours-toronto">Toronto</a>, <a href="/durham-region/blog/happy-hours-durham">Durham Region</a>, <a href="/niagara-region/blog/happy-hours-niagara">Niagara</a>, <a href="/ottawa/blog/happy-hours-ottawa">Ottawa</a>, <a href="/kelowna/blog/happy-hours-kelowna-2026">Kelowna</a> and <a href="/edmonton/blog/happy-hours-edmonton-2026">Edmonton</a>.</p>
`,
  },
  {
    slug: "happy-hours-guelph",
    category: "Guide",
    regions: ["guelph"],
    title: "Guelph Happy Hours 2026: 20 Spots With Deals",
    metaDescription:
      "20 Guelph spots with happy hour deals in our October 2026 checks, from $1 beers at Trappers Alley to $5 pints at The Shakespeare Arms. Call ahead to confirm.",
    publishedAt: "2026-11-02",
    excerpt:
      "Guelph has 20 spots with happy hour deals in our October 2026 checks, and Trappers Alley sells $1 beers on Mondays and Thursdays.",
    contentHtml: `
<p>Quick answer: Guelph happy hour most often runs 2 to 5&nbsp;PM, and this guide covers 20 venues with a deal in our October checks. Prices start at $1 for beers at Trappers Alley on Mondays and Thursdays, with $5 domestic pints at The Shakespeare Arms and $6 pints at The Wooly Pub. Downtown, around Macdonell and Wyndham streets, has the most spots.</p>
<p>Last verified November 2, 2026. Where a venue's own site and our records differ, or a venue publishes no times or prices, we say so, and you should call ahead. We re-check the list monthly.</p>

<h2>Guelph happy hours at a glance</h2>
<table>
<thead><tr><th>Venue</th><th>Deal</th><th>Days and times</th><th>Price</th><th>Neighbourhood</th></tr></thead>
<tbody>
<tr><td><a href="/guelph/venues/6156">Trappers Alley</a></td><td>Beers</td><td>Mon and Thu</td><td>$1</td><td>Downtown</td></tr>
<tr><td><a href="/guelph/venues/1725">McCabe's Irish Pub &amp; Grill</a></td><td>The 24 Deal: 12 wings, fries, domestic pitcher</td><td>Daily, 2 to 4&nbsp;PM and after 9&nbsp;PM</td><td>$24</td><td>Downtown</td></tr>
<tr><td><a href="/guelph/venues/1726">The Shakespeare Arms</a></td><td>Domestic pint</td><td>Mon-Fri, 11&nbsp;AM to 5&nbsp;PM</td><td>$5</td><td>University and Stone Road</td></tr>
<tr><td><a href="/guelph/venues/1054">The Wooly Pub</a></td><td>Select pints</td><td>Mon-Thu, 3 to 5&nbsp;PM and 9&nbsp;PM to close</td><td>$6</td><td>Exhibition Park</td></tr>
<tr><td><a href="/guelph/venues/1057">Borealis Grille &amp; Bar</a></td><td>Taps (beer, wine, cocktails) and apps</td><td>Mon-Fri, 2 to 5&nbsp;PM</td><td>$6 taps, $10 apps</td><td>South end</td></tr>
<tr><td><a href="/guelph/venues/1743">Jimmy Jazz Music Bar</a></td><td>Domestic bottles and pizza slices</td><td>Mon-Fri, 4:30 to 7&nbsp;PM</td><td>$4.50</td><td>Downtown</td></tr>
<tr><td><a href="/guelph/venues/1060">1881 Steakhouse and Burger Bar</a></td><td>Half-price appetizers</td><td>Wed-Sun, 2 to 5&nbsp;PM</td><td>Half price</td><td>Downtown</td></tr>
<tr><td><a href="/guelph/venues/1061">Bad Luck Bar</a></td><td>Mixed drinks and domestic bottles</td><td>Sunday, 5&nbsp;PM to 2&nbsp;AM</td><td>$5</td><td>Downtown</td></tr>
<tr><td><a href="/guelph/venues/1746">Miijidaa Caf&eacute; + Bistro</a></td><td>Full-size pizza; 5&nbsp;oz wine with pizza</td><td>Mon and Tue</td><td>$17.99; $8</td><td>Downtown</td></tr>
</tbody>
</table>

<p>Guelph's 2021 Census count was 143,740 residents, up 9.1 per cent from 2016, according to <a href="https://www12.statcan.gc.ca/census-recensement/2021/as-sa/fogs-spg/page.cfm?dguid=2021A00053523008&amp;topic=1&amp;lang=E">Statistics Canada</a>, and the <a href="https://guelph.ca/living/neighbourhood-groups/neighbourhood-groups-lis/">City of Guelph lists 21 neighbourhood groups</a>, including Guelph Downtown, Old University, Hanlon Creek and Westminster Woods. According to TodaysTab's checks on October 31, 2026, we track 91 active venues in the Guelph region and 25 of them (after merging duplicate listings) have a current special that meets our rules (confidence of 0.7 or higher, re-checked within 45 days). The lowest confirmed price is $1, for beers on Mondays and Thursdays at Trappers Alley. Of the 20 venues in this guide, 4 have a 2 to 5&nbsp;PM window in our records, the most common one. Several venues run a second window starting at 9&nbsp;PM, including McCabe's, The Wooly Pub and State &amp; Main.</p>

<h2>Downtown Guelph: Macdonell, Wyndham, Quebec and Carden streets</h2>
<p>Downtown has the densest run of bars, within a few blocks of Macdonell Street and Wyndham Street North.</p>
<p><strong><a href="/guelph/venues/6156">Trappers Alley (100 Carden St)</a></strong> has the lowest prices in our data. Beers are $1 on Mondays and Thursdays, according to the Partytown website, which lists Trappers Alley, Tap House, The Palace and Tabu in one building. The same site lists $1 wings daily from 2 to 5&nbsp;PM across its venues, so call to confirm they apply at Trappers Alley. Burgers are half price on Tuesday, according to the same site. Trappers Alley is open noon to midnight Monday, Thursday, Friday and Saturday, and noon to 6&nbsp;PM on Sunday, Tuesday and Wednesday.</p>
<p><strong><a href="/guelph/venues/1725">McCabe's Irish Pub &amp; Grill (9 Wyndham St N)</a></strong> sells the 24 Deal for $24: 12 wings, a basket of fries and a pitcher of domestic beer, 2 to 4&nbsp;PM and after 9&nbsp;PM daily, dine-in only. Thursday is a pound of wings and a domestic pint for $18, and Sunday is $4 off burgers.</p>
<p><strong><a href="/guelph/venues/1743">Jimmy Jazz Music Bar (48 Macdonell St)</a></strong> runs a weekday happy hour from 4:30 to 7&nbsp;PM with $4.50 domestic bottles and $4.50 pizza slices, according to its website. Tuesday trivia at 10&nbsp;PM brings $4.50 domestic bottles and $5 pickle backs, and Wednesday bar rail drinks are $3.75. Sunday wings are half price.</p>
<p><strong><a href="/guelph/venues/1060">1881 Steakhouse and Burger Bar (72 MacDonell St)</a></strong> posts weekly specials on its website (prices exclude HST). Appetizers are half price Wednesday to Sunday, 2 to 5&nbsp;PM. Monday is a domestic pint and a pound of wings for $16.99, Tuesday is $5.50 Corona bottles and $4 Jose Cuervo tequila, and Friday is half-price wine bottles after 4&nbsp;PM.</p>
<p><strong><a href="/guelph/venues/1061">Bad Luck Bar (10 Wyndham St N)</a></strong> had a $22 Bad Luck Lager pitcher on any day and, on Sundays from 5&nbsp;PM to 2&nbsp;AM, $5 mixed drinks and domestic bottles with karaoke from 9&nbsp;PM, according to TodaysTab's October check. The bar's website posts Karaoke Sunday and pitcher posters as images, so call 519-822-8225 to confirm prices and times.</p>
<p><strong><a href="/guelph/venues/1734">Royal Electric Bar &amp; Public Eatery (52 Macdonell St)</a></strong> rotates a daily feature, according to its website; call 519-767-1694 to confirm. Sunday is $2 oysters, Tuesday is $7 Cowbell Cerveza, and Thursday is half-price wings.</p>
<p><strong><a href="/guelph/venues/1746">Miijidaa Caf&eacute; + Bistro (37 Quebec St)</a></strong> sells any full-size pizza for $17.99 on Mondays and Tuesdays, with select 5&nbsp;oz glasses of wine at $8 when ordered with a pizza, according to its website. Wednesday Date Night is a three-course dinner for two at $59.99.</p>
<p><strong><a href="/guelph/venues/6208">La Cucina Ristorante (25 Macdonell St)</a></strong> opens at 5&nbsp;PM. Tuesday is half off every bottle of wine (Reserva Vintage excluded), and Friday and Saturday spritzes are $12.50.</p>
<p><strong><a href="/guelph/venues/1058">Bard&#333; (105 Gordon St)</a></strong>, on Gordon Street just south of the core, has half-price bottles of wine on Wednesdays from 11&nbsp;AM to close, according to its website. The site shows no happy hour, although third-party listings claim one.</p>

<h2>Exhibition Park and Two Rivers: Woolwich Street, Victoria Road, York Road and north Wyndham</h2>
<p>North and east of downtown, the city's Exhibition Park and Two Rivers neighbourhood areas have a pub, a brewery, a bistro and a country-and-line-dancing club.</p>
<p><strong><a href="/guelph/venues/6173">Cowboys Night Club (166 Wyndham St N)</a></strong> on Wyndham Street North north of the core, is open Saturday nights, with doors at 8&nbsp;PM and line-dancing lessons from 8 to 9:30&nbsp;PM. Cowbombs are $2 all night, according to the club's website.</p>
<p><strong><a href="/guelph/venues/1054">The Wooly Pub (176 Woolwich St)</a></strong> pours $6 select pints Monday to Thursday from 3 to 5&nbsp;PM and from 9&nbsp;PM to close, and on Sundays from 8&nbsp;PM to close, according to its website. Trivia is Tuesdays at 8&nbsp;PM.</p>
<p><strong><a href="/guelph/venues/6166">Royal City Brewing &amp; Beer Hall (199 Victoria Rd S)</a></strong> has a $15 stein on Sundays, a $25 burger and beer on Mondays and a $25 sandwich and pint on Fridays, according to TodaysTab's October check. We could not load the brewery's website, so call to confirm.</p>
<p><strong><a href="/guelph/venues/1735">Fork On York (648 York Rd)</a></strong> has a daily 2 to 5&nbsp;PM menu in our records: Sleeman draft at $6, margaritas and Caesars at $11, a pound of wings at $15 and a wagyu cheeseburger at $23. Its website shows no happy hour, so call 519-763-6333.</p>

<h2>Woodlawn Road: north and west Guelph</h2>
<p>Woodlawn Road is the chain-restaurant strip on the north and west side.</p>
<p><strong><a href="/guelph/venues/1745">Kelsey's Original Roadhouse (124 Woodlawn Rd W)</a></strong> runs a daily 3 to 5&nbsp;PM happy hour in our records: domestic draught, wine and mixed drinks from $5, and select appetizers from $10. Kelsey's national site lists a 3 to 5&nbsp;PM and 8&nbsp;PM to close happy hour with similar prices but notes individual locations may differ, and the Guelph restaurant is listed as open on OpenTable, so call 519-826-0120.</p>
<p><strong><a href="/guelph/venues/6160">Piper Arms (515 Woodlawn Rd W)</a></strong> sells a 20&nbsp;oz domestic pint for $5 daily from 11&nbsp;AM to 4&nbsp;PM and a 6&nbsp;oz house wine for $6 after 9&nbsp;PM, according to TodaysTab's October check. The pub's website does not list these, so call 519-546-9949.</p>

<h2>University of Guelph and Stone Road</h2>
<p>The University of Guelph campus sits around 50 Stone Road East, and the nearby streets have a few places with student-friendly prices.</p>
<p><strong><a href="/guelph/venues/1726">The Shakespeare Arms (35 Harvard Rd)</a></strong> is about 0.9&nbsp;km in a straight line from the university's main address at 50 Stone Road East. A domestic pint is $5 Monday to Friday from 11&nbsp;AM to 5&nbsp;PM, dine-in only, according to its website. The site also lists 2&nbsp;lb of wings with a domestic pitcher for $30, without naming a day.</p>
<p><strong><a href="/guelph/venues/1741">Bar Mason (50 Stone Rd W)</a></strong> is inside the Delta hotel, about 0.8&nbsp;km in a straight line from the university's main address at 50 Stone Road East. In TodaysTab's October check, bottomless brunch is $50 for one entree plus two hours of mimosas, Caesars or 12&nbsp;oz house lager. The website does not show it, so call 519-780-3727.</p>

<h2>South end: Gordon Street and Clair Road</h2>
<p>South-end restaurants cluster along Gordon Street and Clair Road, in the Westminster Woods and Clairfields neighbourhoods.</p>
<p><strong><a href="/guelph/venues/1057">Borealis Grille &amp; Bar (1388 Gordon St)</a></strong> runs happy hour Monday to Friday from 2 to 5&nbsp;PM and Thursday to Saturday from 8&nbsp;PM to close, with $10 apps and $6 taps (beer, wine, cocktails and kombucha), according to its website. In our October check, Tuesday is two tacos for $15.</p>
<p><strong><a href="/guelph/venues/1727">State &amp; Main Kitchen &amp; Bar (79 Clair Rd E)</a></strong> advertises happy hour daily from 2 to 5&nbsp;PM and from 9&nbsp;PM to close, with drinks from $5, on its national site. In our records all food is under $10 in those windows. Monday is $2 off margaritas and Wednesday is half-price wings after 2&nbsp;PM. The national site does not list the Guelph restaurant, which OpenTable lists as open, so call 519-780-1119.</p>
<p><strong><a href="/guelph/venues/1744">Shoeless Joe's Sports Grill (5 Clair Rd W)</a></strong> lists an Appy Hour Sunday to Thursday, 2 to 5&nbsp;PM and 9&nbsp;PM to close, on its OpenTable page. Our records show 3 to 6&nbsp;PM, with 16&nbsp;oz domestic draught at $5 and half-price wine bottles, and Tuesday is a pound of wings for $10. Call 519-827-1212 to confirm times.</p>

<h2>What's not on this list</h2>
<p>Several Guelph venues turn up in competitor lists or in our database without a deal we can confirm. Baker Street Station (76 Baker St) and Bard&#333; appear on third-party sites with a 3 to 5&nbsp;PM happy hour, but our records hold only a priceless half-price Wednesday cocktail for Baker Street, and Bard&#333;'s own site shows none. Scaddabush has a happy hour on its chain pages, but we could not confirm a deal at its Guelph restaurant. Fixed Gear Brewing's Edinburgh Road restaurant and 6IXTY Wings have specials in our records that we could not confirm. The Lookout pub on campus (50 Stone Rd E), Brothers Brewing, Gin Mill, Frank &amp; Steins and The Keg have no confirmed deals in our data. We found no Hanlon Creek or Hanlon Parkway venue with a confirmed deal.</p>

<h2>Frequently asked questions</h2>
<h3>What time is happy hour in Guelph?</h3>
<p>The most common Guelph happy hour window in our records is 2 to 5&nbsp;PM, shared by 4 of the 20 venues in this guide: Borealis Grille &amp; Bar, State &amp; Main, Fork On York and 1881 Steakhouse (half-price appetizers). The Wooly Pub and Kelsey's start at 3&nbsp;PM, and Jimmy Jazz runs 4:30 to 7&nbsp;PM on weekdays.</p>
<h3>Where is the cheapest drink in Guelph?</h3>
<p>According to TodaysTab's checks on October 31, 2026, Trappers Alley at 100 Carden Street has the lowest price in our data: $1 beers on Mondays and Thursdays, per the Partytown website, which also lists $1 wings daily from 2 to 5&nbsp;PM across its venues. Next are $2 Cowbombs on Saturdays at Cowboys Night Club.</p>
<h3>Where can University of Guelph students find cheap pints?</h3>
<p>Closest to campus in our data is The Shakespeare Arms at 35 Harvard Road, about 0.9&nbsp;km in a straight line from the university's main address, with $5 domestic pints Monday to Friday from 11&nbsp;AM to 5&nbsp;PM, dine-in only. Downtown, Trappers Alley has $1 beers on Mondays and Thursdays. We have no confirmed on-campus pub deals.</p>
<h3>Which Guelph bars have late-night specials?</h3>
<p>McCabe's at 9 Wyndham Street North sells its $24 deal of 12 wings, fries and a domestic pitcher after 9&nbsp;PM daily. The Wooly Pub has $6 pints from 9&nbsp;PM to close Monday to Thursday, according to its website, and State &amp; Main lists 9&nbsp;PM to close daily. Bad Luck Bar runs $5 mixed drinks Sundays until 2&nbsp;AM, and Cowboys has $2 Cowbombs on Saturday nights.</p>
<h3>Is there a happy hour in Guelph on Sundays?</h3>
<p>Yes, though most weekday windows stop on Friday. On Sundays, Partytown lists $1 wings (Trappers Alley is open noon to 6&nbsp;PM), The Wooly Pub has $6 pints from 8&nbsp;PM to close, Bad Luck Bar has $5 mixed drinks from 5&nbsp;PM, and Shoeless Joe's lists an Appy Hour from 2 to 5&nbsp;PM on OpenTable.</p>
<h3>Where can I get half-price wine in Guelph?</h3>
<p>Wednesday is the main wine night: Bard&#333; at 105 Gordon Street has half-price bottles from 11&nbsp;AM to close,. La Cucina on Macdonell Street does half-price bottles on Tuesdays, and 1881 Steakhouse does half-price bottles on Fridays after 4&nbsp;PM, according to its website.</p>
<h3>How do I know these Guelph deals are current?</h3>
<p>TodaysTab re-checked every special in this guide on or before October 31, 2026, and only lists deals with a confidence of 0.7 or higher that were verified within 45 days. The live <a href="/guelph">Guelph page</a> is always newer than this post.</p>

<h2>More Guelph deals and guides</h2>
<p>This post is a snapshot of October 31, 2026. For current deals, see the <a href="/guelph">Guelph deals page</a>, or browse by day: <a href="/guelph/wednesday">Wednesday</a>, <a href="/guelph/thursday">Thursday</a> and <a href="/guelph/friday">Friday</a>. Know a deal we missed? <a href="/guelph/submit">Submit it here</a>. Read more on the <a href="/guelph/blog">Guelph blog</a> and in <a href="/guelph/blog/how-we-verify-every-special">how we verify every special</a>. Nearby guides: <a href="/hamilton/blog/happy-hours-hamilton">Hamilton</a>, <a href="/london/blog/happy-hours-london-ontario">London</a>, <a href="/halton-region/blog/happy-hours-halton">Halton Region</a> and <a href="/toronto-core/blog/happy-hours-toronto">Toronto</a>. Also: <a href="/kelowna/blog/happy-hours-kelowna-2026">Kelowna</a>, <a href="/edmonton/blog/happy-hours-edmonton-2026">Edmonton</a> and <a href="/ottawa/blog/happy-hours-ottawa">Ottawa</a>.</p>
`,
  },
  {
    slug: "happy-hours-sunshine-coast",
    category: "Guide",
    regions: ["sunshine-coast"],
    title: "Sunshine Coast Happy Hours 2026: 10 Spots With Deals",
    metaDescription:
      "10 Sunshine Coast happy hours in Sechelt, Gibsons, Egmont and Powell River, from $4.50 beer at Batch 44 to 2 to 5 PM deals. Checked October 2026.",
    publishedAt: "2026-11-02",
    excerpt:
      "The lowest happy hour drink price in TodaysTab's Sunshine Coast records is $4, for Tuesday beer and wine at the Sechelt Legion.",
    contentHtml: `
<p>Quick answer: Most Sunshine Coast happy hours run 2 to 5 PM or 3 to 5 PM, with drinks from $4 to $6 and discounted plates mostly under $15. Sechelt has the most spots, 5 of the 10 on this list, followed by Gibsons with 3. Egmont and Powell River have one each. All figures are as of October 31, 2026.</p>
<p>Last verified November 2, 2026. Where a venue's own site and our records differ, or a venue publishes no times or prices, we say so, and you should call ahead. We re-check the list monthly.</p>
<table>
<thead><tr><th>Venue</th><th>Deal</th><th>Days and times</th><th>Price</th><th>Neighbourhood</th></tr></thead>
<tbody>
<tr><td><a href="/sunshine-coast/venues/6231">Royal Canadian Legion Branch 140</a></td><td>Beer and wine (TodaysTab record)</td><td>Mon-Fri 3-6 PM</td><td>$4 Tuesday, $5 other days</td><td>Sechelt</td></tr>
<tr><td><a href="/sunshine-coast/venues/590">Batch 44 Brewery &amp; Kitchen</a></td><td>16&nbsp;oz house beer</td><td>Tue-Sun 2-5 PM</td><td>$4.50</td><td>Sechelt</td></tr>
<tr><td><a href="/sunshine-coast/venues/595">Gramma's Pub</a></td><td>Landing Lager</td><td>Daily 3-5 PM</td><td>$4.80</td><td>Gibsons Landing</td></tr>
<tr><td><a href="/sunshine-coast/venues/589">The Lighthouse Pub</a></td><td>Lighthouse Lager with sleeve, 12&nbsp;oz</td><td>Daily 2-5 PM</td><td>$6</td><td>Sechelt</td></tr>
<tr><td><a href="/sunshine-coast/venues/2761">The Breeze</a></td><td>16&nbsp;oz Persephone Pilsner, 5&nbsp;oz wine</td><td>Wed-Sun 3-5 PM</td><td>$6</td><td>Porpoise Bay, Sechelt</td></tr>
<tr><td><a href="/sunshine-coast/venues/2768">Coastal Cookery</a></td><td>Craft lager, 15&nbsp;oz; plates</td><td>2-5 PM (Mon-Fri or daily, call)</td><td>$5.50; plates $9-$21</td><td>Powell River</td></tr>
<tr><td><a href="/sunshine-coast/venues/587">Twenty Two Taphouse</a></td><td>22% off food and daily drink features</td><td>Daily 2-5 PM (drinks all day)</td><td>22% off</td><td>Sechelt</td></tr>
<tr><td><a href="/sunshine-coast/venues/6221">Backeddy Pub</a></td><td>2-for-1 fish and chips</td><td>Sundays, dine-in</td><td>Price not posted</td><td>Egmont</td></tr>
</tbody>
</table>
<p>The Sunshine Coast is not one town. Statistics Canada's 2021 census counted <a href="https://www.scrd.ca/wp-content/uploads/2022/11/2022-SCRD-Annual-Report-for-2021.pdf">32,170 people in the Sunshine Coast Regional District</a> (Gibsons, Sechelt and the communities between and beyond), and the district has no bridge to the mainland. BC Ferries lists the Horseshoe Bay to Langdale crossing at <a href="https://www.bcferries.com/web_image/h9f/h78/8798786519070.pdf">about 40 minutes</a>, and every guest and every keg arrives that way. According to TodaysTab's checks on October 31, 2026, 23 coast venues have a current, usable special in our records and 10 of them appear below. The lowest price in our records is $4, a Tuesday beer and wine at the Sechelt Legion, followed by Gramma's Landing Lager at $4.80; neither price appears on the venue's own site. Four of the 10 list a 2 to 5 PM window, the most common. According to TodaysTab's records, eight of the 10 list a Sunday deal, so call to confirm. Only one venue in our records, Coastal Cookery in Powell River, lists a late-night happy hour, and its site does not mention it.</p>
<p>Powell River is a separate community north of the rest of the coast and is not connected to it by road. To drive from Sechelt to Powell River you take Highway 101 to Earls Cove, then the <a href="https://bcferries.com/routes-fares/schedules/sunshine-coast-earls-cove-powell-river-saltery-bay/ERL-SLT">Earls Cove to Saltery Bay ferry</a>, which BC Ferries lists at about 50 minutes, then drive about 34 km to Powell River. Plan the trip as a full day, not an evening out.</p>

<h2>Sechelt: Wharf Avenue and Porpoise Bay</h2>
<p>Sechelt has the most deals. Four of its five spots (the Legion, Batch 44, The Lighthouse Pub and Twenty Two Taphouse) sit within a few blocks of Wharf Avenue, Teredo Street and Inlet Avenue. The fifth, The Breeze, is at the TELUS Marina on Porpoise Bay, so plan a short drive or taxi to it.</p>
<p><strong><a href="/sunshine-coast/venues/6231">Royal Canadian Legion Branch 140 (5546 Inlet Ave)</a></strong> deals with Monday to Friday, 3 to 6 PM. According to TodaysTab's October check, beer and wine are $5 on Monday, Wednesday, Thursday and Friday, and a Tuesday "super happy hour" is $4. Food at the same hours is $7: five wings, mini poutine, mini truffle parmesan fries, mini yam fries, mini loaded veg or two spring rolls. The Legion's site shows a happy hour image but no readable times or prices, and its bar closes at 7 PM on Monday, Tuesday and Thursday, so call 604-885-2526 to confirm, including whether non-members are welcome that day.</p>
<p><strong><a href="/sunshine-coast/venues/590">Batch 44 Brewery &amp; Kitchen (5559 Wharf Ave)</a></strong> deals with Tuesday to Sunday, 2 to 5 PM, a window its own site confirms. According to TodaysTab's October check, a 16&nbsp;oz B44 beer is $4.50, a 6&nbsp;oz glass of house red or white is $5.50 and a house highball is $5. The site posts no prices, so confirm at the bar. Monday is closed.</p>
<p><strong><a href="/sunshine-coast/venues/589">The Lighthouse Pub (5764 Wharf Avenue)</a></strong> deals with daily happy hour from 2 to 5 PM. According to TodaysTab's October check, a Lighthouse Lager with a 12&nbsp;oz sleeve is $6, and 6&nbsp;oz glasses of Naked Grape Pinot Grigio or Shiraz are $6. The pub's site lists hours (11 AM to 10 PM Sunday to Thursday, to midnight Friday and Saturday) but no happy hour, so call ahead. We hold two records for this pub and a third for Buccaneers, a separate restaurant in the same building, and name the pub only once.</p>
<p><strong><a href="/sunshine-coast/venues/2761">The Breeze Restaurant, Suites &amp; Event Venue (5570 Saltgrass Lane)</a></strong> deals with happy hour from 3 to 5 PM, and its site shows it open Wednesday to Sunday, so that is the practical window. According to TodaysTab's October check of its menu, cans of Phillips are $5, a 16&nbsp;oz Persephone Pilsner is $6, 5&nbsp;oz house wine or prosecco is $6, Coastal Classic cocktails are $12 and iOta non-alcoholic beer is $4. Bites run from $7.95 for olives to $22.95 for steak frites. The site gives conflicting notes on Sunday evenings, so call 604.989.2793.</p>
<p><strong><a href="/sunshine-coast/venues/587">Twenty Two Taphouse (5770 Teredo St)</a></strong> deals with 22% off selected happy hour food from 2 to 5 PM, dine-in only, and 22% off featured daily drink specials all day, both stated on its own site. It has 22 rotating taps and is open until 9:30 PM Sunday to Thursday and 10 PM Friday and Saturday.</p>

<h2>Gibsons: Landing and upper town</h2>
<p>Gibsons Landing is the waterfront village around Marine Drive and Gower Point Road, about 5 km from the Langdale ferry terminal. Upper Gibsons runs along Gibsons Way.</p>
<p><strong><a href="/sunshine-coast/venues/595">Gramma's Pub (412 Marine Drive)</a></strong> deals with a daily happy hour from 3 to 5 PM, which its site confirms. According to TodaysTab's October check, Landing Lager is $4.80 (the pub's Instagram says $5, so expect either), house wine is $1.50 off and a 6&nbsp;oz Aperol spritz is $9. Food is $10 for zucchini or cheese sticks and dirty tots, $11 for bacon-wrapped scallops and $12 for three mini beef wellingtons. Daily features run $20 to $21, such as Monday fish and chips and Tuesday halibut tacos. Friday after noon is half-price wings and dry ribs plus $2 off jugs. Winter hours are 11 AM to 11 PM on weekdays.</p>
<p><strong><a href="/sunshine-coast/venues/6232">The Station Tapas and Wine (259 Gower Point Rd)</a></strong> deals with happy hour from 4 to 5:30 PM, Tuesday to Saturday, matching its site, which shows it closed Sunday and Monday. Its menu is an image, so we have no prices. Call 604-989-3077.</p>
<p><strong><a href="/sunshine-coast/venues/599">The 101 Brewhouse + Distillery (1009 Gibsons Way)</a></strong> deals with all-day Sunday happy hour on rotating taps, according to TodaysTab's October check. Its site shows Sunday hours of 12 to 8 PM and does not mention the deal or any prices, so call to confirm.</p>

<h2>Egmont: the north end</h2>
<p>Egmont is about 90 km up Highway 101 from the Langdale ferry terminal, about 7 km from the Earls Cove terminal, and is the last stop before the Powell River ferry.</p>
<p><strong><a href="/sunshine-coast/venues/6221">Backeddy Pub (16660 Backeddy Road)</a></strong> deals with a Sunday 2-for-1 on beer-battered rockfish and chips, dine-in only, according to TodaysTab's October check. No price or time is posted. This is a seasonal venue: its site lists the pub open Thursday to Sunday, 12 to 8 PM, in November and December, and closed from December 21 until February 4. Check before driving up.</p>

<h2>Powell River: across Jervis Inlet</h2>
<p>Powell River's downtown sits on Marine Avenue, and it is the only community in this guide that needs a second ferry.</p>
<p><strong><a href="/sunshine-coast/venues/2768">Coastal Cookery (4553 Marine Ave)</a></strong> deals with happy hour from 2 to 5 PM, listed as Monday to Friday on the BC Ale Trail and as daily in TodaysTab's October check. The restaurant's site links a happy hour menu but states no days, so call 604-485-5568. TodaysTab's October check also lists a late happy hour Sunday to Thursday from 8:30 PM, which the site does not mention. Prices in our records, not on the site: truffle fries and gyoza $9, sushi tacos $12, poutine $13, ahi tuna stack $21. Drinks are a 15&nbsp;oz signature brew or craft lager $5.50, hard iced tea $6, house wine $8.50 for 5&nbsp;oz, cocktails $8 to $11.</p>

<h2>What's not on this list</h2>
<p>We hold current records for 13 more coast venues that we left out, for these reasons. Shift Kitchen &amp; Bar in Sechelt has day-by-day drink deals in our records, but its website shows no specials or hours and we could not confirm it is currently trading. Blue Ocean Bar &amp; Grill, The Lagoon Restaurant and The Seasider Bistro have only low-confidence records. Lunitas Mexican Eatery in Gibsons has a $5 nibbles record for Saturday and Sunday 3 to 5 PM, but we could not confirm it against current hours, so we left it out. Inlets Restaurant in Egmont has a lounge menu in our data, but it is a lodge restaurant that appears to close for part of the year, so we could not confirm it. Banditry Cider in Gibsons has a weekend 12 to 2 PM discount in our records, but directories give conflicting hours. The Shed at Bricker Cider in Sechelt has a weekday 2 to 5 PM menu in our records, but directory hours show Friday to Sunday only. Ace's Clubhouse in Madeira Park lists a 3 to 5 PM happy hour from summer posts only, and we found no current confirmation. Joe's Cabin in Gibsons has a record we could not match to a live listing. Pepe's Chophouse, Game On Sports Bar and Stillhead Distillery appear under this region in our data but are in Squamish, Merritt and Duncan, so they are excluded.</p>

<h2>Frequently asked questions</h2>
<h3>What time is happy hour on the Sunshine Coast?</h3>
<p>Most Sunshine Coast happy hours run 2 to 5 PM or 3 to 5 PM. According to TodaysTab's checks on October 31, 2026, four of the 11 venues on this list use 2 to 5 PM. The Sechelt Legion runs 3 to 6 PM, and The Station in Gibsons runs 4 to 5:30 PM Tuesday to Saturday.</p>
<h3>Where is the cheapest happy hour on the Sunshine Coast?</h3>
<p>According to TodaysTab's October check, the Royal Canadian Legion Branch 140 at 5546 Inlet Ave in Sechelt has the lowest price in our records: $4 beer and wine on Tuesdays from 3 to 6 PM, and $5 on other weekdays. Gramma's Pub in Gibsons lists Landing Lager at $4.80 daily, 3 to 5 PM. Neither price is on the venue's site, so call first.</p>
<h3>Is there a Sunday happy hour on the Sunshine Coast?</h3>
<p>According to TodaysTab's records, eight of the 10 venues here list a Sunday deal, but call to confirm: The Station in Gibsons is closed Sundays and the Legion's Sunday hours are not posted. Batch 44 (2 to 5 PM), Gramma's Pub (3 to 5 PM) and Twenty Two Taphouse (2 to 5 PM) show Sunday hours on their own sites.</p>
<h3>Do Sunshine Coast bars have late-night happy hours?</h3>
<p>Rarely. Only one venue in our records, Coastal Cookery at 4553 Marine Ave in Powell River, lists a late happy hour: Sunday to Thursday from 8:30 PM to close, according to TodaysTab's October check. The restaurant's site does not mention it, so call 604-485-5568. No Sechelt or Gibsons venue on this list has a late window.</p>
<h3>How do I get to the Sunshine Coast for happy hour?</h3>
<p>You take BC Ferries from Horseshoe Bay to Langdale, which BC Ferries lists at about 40 minutes. From Langdale, Gibsons is a short drive and Sechelt is further up Highway 101. Reaching Powell River needs a second sailing, Earls Cove to Saltery Bay, about 50 minutes. Check sailings before you plan an evening.</p>
<h3>Are Sunshine Coast venues closed in winter?</h3>
<p>Some are. Backeddy Pub in Egmont is open Thursday to Sunday, 12 to 8 PM, in November and December, then closes from December 21 to February 4 according to its own site. Gramma's Pub in Gibsons posts winter hours of 11 AM to 11 PM on weekdays, and The Station is closed Sunday and Monday.</p>

<h2>More Sunshine Coast deals and guides</h2>
<p>This guide is a snapshot of October 31, 2026. The live <a href="/sunshine-coast">Sunshine Coast page</a> is always current, with <a href="/sunshine-coast/friday">Friday</a>, <a href="/sunshine-coast/saturday">Saturday</a> and <a href="/sunshine-coast/sunday">Sunday</a> pages for each day. Know a venue we missed? <a href="/sunshine-coast/submit">Submit a special</a>. Read how we check each deal in <a href="/sunshine-coast/blog/how-we-verify-every-special">how we verify every special</a>, or browse the <a href="/sunshine-coast/blog">blog index</a>. Coming over on the ferry? See the <a href="/vancouver/blog/happy-hours-vancouver">Vancouver</a> and <a href="/surrey/blog/happy-hours-surrey">Surrey</a> guides. Other cities: <a href="/kelowna/blog/happy-hours-kelowna-2026">Kelowna</a> and <a href="/edmonton/blog/happy-hours-edmonton-2026">Edmonton</a>.</p>
`,
  },
  {
    slug: "happy-hours-quebec",
    lang: "fr",
    category: "Guide",
    regions: ["quebec-city"],
    title: "Happy hours à Québec 2026 : 17 adresses avec rabais",
    metaDescription:
      "Happy hours à Québec en 2026 : 17 adresses vérifiées, de la pinte à 4,50 $ au 5 à 7 du Vieux-Québec, de Saint-Roch, de Montcalm et de Sainte-Foy.",
    publishedAt: "2026-11-02",
    excerpt:
      "Au 2 novembre 2026, la pinte la moins chère de notre liste est à 4,50 $ au Bar Sports Vegas 3.0, de 16 h à 18 h.",
    contentHtml: `
<p><strong>Réponse rapide&nbsp;:</strong> à Québec, la plupart des happy hours roulent de 16&nbsp;h à 19&nbsp;h, avec la pinte entre 4,50&nbsp;$ et 7&nbsp;$ et le verre de vin à 8&nbsp;$. Le Vieux-Québec, la rue Saint-Jean et Saint-Roch regroupent le plus d'adresses. TodaysTab a vérifié 17 établissements au 2&nbsp;novembre 2026.</p>
<p>Dernière vérification le 2 novembre 2026. Quand le site d'un établissement et nos données divergent, ou qu'il ne publie ni heures ni prix, nous le disons&nbsp;: appelez avant de vous déplacer. Nous revérifions la liste chaque mois.</p>
<h2>Les meilleures offres en un coup d'œil</h2>
<table>
<thead><tr><th>Établissement</th><th>Offre</th><th>Jours et heures</th><th>Prix</th><th>Quartier</th></tr></thead>
<tbody>
<tr><td><a href="/quebec-city/venues/5037">Bar Sports Vegas 3.0</a></td><td>Pinte de 20&nbsp;oz (Coors Light ou Miller Lite)</td><td>Tous les jours, de 16&nbsp;h à 18&nbsp;h</td><td>4,50&nbsp;$</td><td>Maizerets</td></tr>
<tr><td><a href="/quebec-city/venues/5961">Quartier Général</a></td><td>Pinte de Tremblay</td><td>Tous les jours jusqu'à 19&nbsp;h, toute la journée le dimanche</td><td>5&nbsp;$</td><td>Saint-Roch</td></tr>
<tr><td><a href="/quebec-city/venues/5989">Dorsay Pub Britannique</a></td><td>Bière pression, gin tonic, vin</td><td>Tous les jours, de 16&nbsp;h à 18&nbsp;h</td><td>6&nbsp;$ la pression</td><td>Vieux-Québec</td></tr>
<tr><td><a href="/quebec-city/venues/5991">Pub du Parvis</a></td><td>Vin cocktail rouge ou blanc</td><td>Du lundi au vendredi, de 16&nbsp;h à 19&nbsp;h</td><td>8&nbsp;$</td><td>Saint-Roch</td></tr>
<tr><td><a href="/quebec-city/venues/5974">Le District Gourmet Sainte-Foy</a></td><td>5 à 7 Atrium&nbsp;: pinte et verre de vin</td><td>Du mardi au jeudi, de 17&nbsp;h à 19&nbsp;h</td><td>7&nbsp;$ la pinte, 8&nbsp;$ le vin</td><td>Sainte-Foy</td></tr>
<tr><td><a href="/quebec-city/venues/2312">Cosmos Ste-Foy</a></td><td>Gins québécois</td><td>Le mercredi dès 16&nbsp;h</td><td>6&nbsp;$</td><td>Sainte-Foy</td></tr>
<tr><td><a href="/quebec-city/venues/6035">Chez Tao!</a></td><td>Poulet frit à volonté</td><td>Dimanche et lundi, en soirée</td><td>25&nbsp;$</td><td>Saint-Sauveur</td></tr>
</tbody>
</table>
<p>Québec comptait 549&nbsp;460 habitants au recensement de 2021, et 595&nbsp;190 selon le décret de population de 2026, d'après <a href="https://www.ville.quebec.qc.ca/apropos/portrait/quelques_chiffres/ville/index.aspx">le portrait de la Ville de Québec</a>, répartis dans 35 quartiers et six arrondissements selon <a href="https://www.ville.quebec.qc.ca/apropos/portrait/quelques_chiffres/quartiers/index.aspx">la liste officielle des quartiers</a>. Selon les vérifications de TodaysTab au 2&nbsp;novembre 2026, 23 des 184 établissements suivis à Québec ont au moins une offre à jour (confiance de 0,7 ou plus, vérifiée dans les 45 derniers jours, avec un jour ou une heure précis), dont 13 avec un rabais de type happy hour. La pinte la moins chère est à 4,50&nbsp;$ au Vegas 3.0. Le seul pichet en fin de soirée est aussi au Vegas, à 12,99&nbsp;$.</p>
<h2>Vieux-Québec et Colline parlementaire</h2>
<p>Les pubs de la Haute-Ville et de la Grande Allée Est.</p>
<p><strong><a href="/quebec-city/venues/5989">Dorsay Pub Britannique (65, rue de Buade)</a></strong> offre tous les jours, de 16&nbsp;h à 18&nbsp;h, la bière pression à 6&nbsp;$, le gin tonic Beefeater à 7&nbsp;$, le vodka soda Absolut à 9&nbsp;$ et le verre de vin à 9&nbsp;$. Les grignotines sont à 5&nbsp;$&nbsp;: ailes de poulet de la ferme des Voltigeurs, frites mayo ou parfait de foies de volaille au cognac. Le dimanche et le lundi, le kilo de moules marinières avec frites est à 20&nbsp;$. Le site parle de «&nbsp;5 à 7&nbsp;» et de «&nbsp;4 à 6&nbsp;» et ne publie pas ces prix&nbsp;: appelez pour confirmer l'heure et les tarifs.</p>
<p><strong><a href="/quebec-city/venues/5986">Taverne Grande Allée (585, Grande Allée Est)</a></strong> annonce un 5 à 7 sur sa page, sans prix ni jours. Appelez au 418&nbsp;522-8226 pour connaître les prix.</p>
<p><strong><a href="/quebec-city/venues/6084">Aux Anciens Canadiens (34, rue Saint-Louis)</a></strong> n'est pas un rabais de bar, mais un menu complet&nbsp;: le restaurant propose tous les jours, de 12&nbsp;h à 17&nbsp;h, un menu du jour à 39,95&nbsp;$ avec un verre de vin maison ou une bière en fût, une soupe et le plat principal du jour. Le site ne publie pas ce prix&nbsp;: selon la vérification de TodaysTab du 2 novembre, appelez pour confirmer.</p>
<p><strong><a href="/quebec-city/venues/2315">Bistro St-Malo (75, rue Saint-Paul)</a></strong>, dans le Vieux-Port, sert des moules à volonté à 39&nbsp;$ le mercredi. Le jeudi, deux saucisses avec aligot coûtent 30&nbsp;$, tout comme le choix de quatre plats. Prix vérifiés par TodaysTab le 13&nbsp;octobre, absents du site&nbsp;: appelez pour confirmer.</p>
<p>Sur la rue Saint-Jean, à l'intérieur des murs, près de la porte Saint-Jean :</p>
<p><strong><a href="/quebec-city/venues/5980">SHAKER Kitchen &amp; Mixology (1063, rue Saint-Jean)</a></strong> annonce, selon TodaysTab, des «&nbsp;jeudis à 7&nbsp;$&nbsp;» dès 16&nbsp;h&nbsp;: verres de vin, spiritueux ou pintes sélectionnés, taxes en sus. C'est une promotion de chaîne dont la participation de cette succursale n'est pas confirmée sur sa page. Appelez au 418&nbsp;651-6565.</p>
<p><strong><a href="/quebec-city/venues/6076">L'Entrecôte Saint-Jean (1080, rue Saint-Jean)</a></strong> sert du lundi au samedi, de 11&nbsp;h 30 à 13&nbsp;h 30, un menu midi à 25&nbsp;$&nbsp;: steak de bœuf grillé de 5&nbsp;oz, potage ou mousse de foie de volaille, profiteroles et café. Prix tiré de nos vérifications d'octobre, appelez pour confirmer.</p>
<p><strong><a href="/quebec-city/venues/5981">Les Trois Garçons (1084, rue Saint-Jean)</a></strong> offre une formule midi à 25&nbsp;$ de 11&nbsp;h 30 à 13&nbsp;h, avec potage du jour ou verdurette. La soupe à l'oignon et le steak frites coûtent 5&nbsp;$ de plus. Le site ne publie pas ce prix&nbsp;: appelez pour confirmer.</p>
<h2>Saint-Jean-Baptiste</h2>
<p>La rue Saint-Jean, hors des murs, aligne bars de quartier et petites adresses.</p>
<p><strong><a href="/quebec-city/venues/4847">Bar Le Sacrilège (447, rue Saint-Jean)</a></strong> affiche, selon TodaysTab, la pinte de jour à 6&nbsp;$ tous les jours de midi à 17&nbsp;h. Le site indique la pinte entre 8&nbsp;$ et 9,75&nbsp;$ sans ce prix de jour&nbsp;: appelez avant. L'espresso à 1&nbsp;$ toute la journée et le rabais de 15&nbsp;% sur la consommation avec un repas de Nina Pizza, Baloney ou Attaboy Pizza (de midi à 22&nbsp;h) sont confirmés sur le site.</p>
<h2>Saint-Roch et Saint-Sauveur</h2>
<p>Pubs de la rue du Parvis et bars autour de Charest et Saint-Vallier.</p>
<p><strong><a href="/quebec-city/venues/5991">Pub du Parvis (481, rue Saint-Joseph Est)</a></strong> propose une promo 4@7 du lundi au vendredi, de 16&nbsp;h à 19&nbsp;h&nbsp;: vin cocktail rouge ou blanc du moment à 8&nbsp;$. Le site ne la mentionne pas (les menus sont en PDF), donc appelez au 418&nbsp;524-0812.</p>
<p><strong><a href="/quebec-city/venues/5961">Quartier Général (1, boulevard Charest Ouest)</a></strong> fait la pinte de Tremblay à 5&nbsp;$ tous les jours jusqu'à 19&nbsp;h et toute la journée le dimanche, ce que confirme son site. Le jeudi, le site annonce des prix spéciaux de 17&nbsp;h à 19&nbsp;h, sans les détailler.</p>
<p><strong><a href="/quebec-city/venues/6035">Chez Tao! (104, rue Saint-Vallier Ouest)</a></strong> propose le dimanche et le lundi du poulet frit à volonté pour 25&nbsp;$, ce que confirme son site. Le site indique deux heures d'ouverture (17&nbsp;h ou 19&nbsp;h)&nbsp;: appelez au 418&nbsp;204-1850.</p>
<h2>Montcalm</h2>
<p>L'avenue Cartier aligne pubs, cafés et petites tables.</p>
<p><strong><a href="/quebec-city/venues/2311">Pub Galway (1112, avenue Cartier)</a></strong> affiche un «&nbsp;Bloody Wednesday&nbsp;» le mercredi : le Bloody Mary est à 12&nbsp;$ taxes incluses, selon le site. Ses heures sont de 11&nbsp;h 30 à 1&nbsp;h 30 le mercredi, de 11&nbsp;h 30 à 2&nbsp;h 30 le jeudi et de 11&nbsp;h 30 à 3&nbsp;h les vendredis et samedis.</p>
<h2>Limoilou et Maizerets</h2>
<p>De l'autre côté de la rivière Saint-Charles, Vieux-Limoilou et Maizerets offrent des prix de quartier et des horaires plus calmes.</p>
<p><strong><a href="/quebec-city/venues/5037">Bar Sports Vegas 3.0 (2340, boulevard Sainte-Anne)</a></strong> affiche tous les jours, de 16&nbsp;h à 18&nbsp;h, la pinte de 20&nbsp;oz de Coors Light ou de Miller Lite à 4,50&nbsp;$ taxes incluses, et de 20&nbsp;h à 22&nbsp;h le pichet de 60&nbsp;oz à 12,99&nbsp;$. Le dimanche, de 17&nbsp;h à 22&nbsp;h, la demi côte levée avec salade est à 12,99&nbsp;$. Ces prix viennent de l'affiche du bar (23&nbsp;octobre) et le site ne les montre pas&nbsp;: appelez au 418&nbsp;663-3434.</p>
<p><strong><a href="/quebec-city/venues/2308">La Souche Microbrasserie - Limoilou (801, chemin de la Canardière)</a></strong> a un «&nbsp;Dimanche découverte&nbsp;» avec une palette de dégustation à 10&nbsp;$ selon TodaysTab. Son site montre seulement la Souchette de cinq bières à 15&nbsp;$&nbsp;: appelez pour savoir si le tarif du dimanche est encore en vigueur.</p>
<h2>Sainte-Foy et Cap-Rouge</h2>
<p>Arrondissement de Sainte-Foy-Sillery-Cap-Rouge&nbsp;: le boulevard Laurier et le bord du fleuve à Cap-Rouge.</p>
<p><strong><a href="/quebec-city/venues/5974">Le District Gourmet Sainte-Foy (990, route de l'Église)</a></strong> tient un 5 à 7 Atrium du mardi au jeudi, de 17&nbsp;h à 19&nbsp;h&nbsp;: pinte à 7&nbsp;$ et verre de vin à 8&nbsp;$. Au Bar La Plage, les spritz sont à 12&nbsp;$ le mardi, les cocktails tiki à 14&nbsp;$ le mercredi et tous les cocktails à 14&nbsp;$ le jeudi. Selon TodaysTab, vérifié le 24&nbsp;octobre&nbsp;: appelez pour confirmer.</p>
<p><strong><a href="/quebec-city/venues/2312">Cosmos Ste-Foy (2813, boulevard Laurier)</a></strong> vend tous les gins québécois à 6&nbsp;$ le mercredi dès 16&nbsp;h. Du dimanche au jeudi, de 16&nbsp;h à 18&nbsp;h, la promo 50-50 donne 50&nbsp;% de rabais sur la moitié des plats, en salle seulement. La fin de semaine, de 8&nbsp;h 30 à 14&nbsp;h, une bouteille de bulles coûte 30&nbsp;$ au lieu de 42&nbsp;$ avec un repas. Vérifié par TodaysTab le 13&nbsp;octobre&nbsp;: appelez au 418&nbsp;652-2001 pour confirmer.</p>
<p><strong><a href="/quebec-city/venues/6057">QUAI 1635 (4155, chemin de la Plage-Jacques-Cartier)</a></strong>, à Cap-Rouge, vend selon TodaysTab la pinte de blonde légère du Quai à 6&nbsp;$ en semaine, de 16&nbsp;h à 19&nbsp;h, et un verre de vin sélectionné à 7&nbsp;$ les midis de semaine, de 11&nbsp;h à 14&nbsp;h. Le site affiche ces prix, mais ne précise pas s'ils valent pour l'adresse de Cap-Rouge&nbsp;: appelez avant de vous déplacer. L'avis «&nbsp;fermé pour l'hiver&nbsp;» du site vise la succursale de Lévis.</p>
<h2>Ce qui n'est pas sur cette liste</h2>
<p>Le guide <a href="https://www.quebec-cite.com/fr/restaurants-quebec/meilleurs-5-a-7">5 à 7 de Québec cité</a>, mis à jour en mai 2026, nomme Maelstrøm Saint-Roch, Deux22, Vieux Carré, le Bistro Le Sam Évolutif du Château Frontenac, Petits Creux Corsica Original (avenue Cartier), Tapas &amp; Liège (avenue Maguire) et La Belle &amp; La Bœuf (Sainte-Foy), sans oublier le Bar Artefact de l'Auberge Saint-Antoine. Aucun prix n'y est publié et nous n'avons pas de rabais vérifié pour elles. La Revanche Saint-Roch a fermé le 17&nbsp;septembre 2026, selon son propre site, et n'est donc pas listée.</p>
<h2>Questions fréquentes</h2>
<h3>À quelle heure commence le happy hour à Québec&nbsp;?</h3>
<p>Le Dorsay Pub Britannique (rue de Buade) tient son happy hour de 16&nbsp;h à 18&nbsp;h tous les jours. Le Pub du Parvis le fait de 16&nbsp;h à 19&nbsp;h du lundi au vendredi. Le District Gourmet Sainte-Foy offre son 5 à 7 de 17&nbsp;h à 19&nbsp;h, du mardi au jeudi. Confirmez auprès du bar.</p>
<h3>Où boire la pinte la moins chère à Québec&nbsp;?</h3>
<p>Selon nos données au 2&nbsp;novembre 2026, le Bar Sports Vegas 3.0 (boulevard Sainte-Anne) vend la pinte de 20&nbsp;oz de Coors Light ou de Miller Lite à 4,50&nbsp;$ de 16&nbsp;h à 18&nbsp;h. Suivent le Quartier Général avec la pinte de Tremblay à 5&nbsp;$ jusqu'à 19&nbsp;h, puis le Dorsay et le Sacrilège à 6&nbsp;$.</p>
<h3>Y a-t-il des rabais le dimanche à Québec&nbsp;?</h3>
<p>Oui. Le Quartier Général garde la pinte de Tremblay à 5&nbsp;$ toute la journée le dimanche, et Chez Tao! sert du poulet frit à volonté pour 25&nbsp;$. Le Dorsay offre le kilo de moules à 20&nbsp;$ le dimanche et le lundi. Le Vegas 3.0 vend la demi côte levée à 12,99&nbsp;$ de 17&nbsp;h à 22&nbsp;h.</p>
<h3>Quels bars ont un happy hour tard en soirée&nbsp;?</h3>
<p>Le Bar Sports Vegas 3.0 (boulevard Sainte-Anne) affiche le pichet de 60&nbsp;oz à 12,99&nbsp;$ de 20&nbsp;h à 22&nbsp;h, tous les jours. Le Quartier Général (boulevard Charest Ouest) garde sa pinte de Tremblay à 5&nbsp;$ jusqu'à 19&nbsp;h, et son bar ferme à 3&nbsp;h. Selon nos données, ces prix viennent de l'affiche du Vegas et du site du Quartier Général : appelez pour confirmer.</p>
<h3>Où trouver un happy hour sur la Grande Allée&nbsp;?</h3>
<p>La Taverne Grande Allée (585, Grande Allée Est) annonce un 5 à 7 sur son site, sans publier de prix ni de jours. Elle ouvre à 16&nbsp;h le lundi et le mardi, à 11&nbsp;h 30 du mercredi au dimanche, et ferme à 3&nbsp;h. Le quartier officiel est Vieux-Québec-Cap-Blanc-Colline parlementaire. Appelez au 418&nbsp;522-8226 avant de vous déplacer.</p>
<h3>Où prendre un 5 à 7 à Sainte-Foy&nbsp;?</h3>
<p>Le District Gourmet (990, route de l'Église) tient son 5 à 7 Atrium du mardi au jeudi, de 17&nbsp;h à 19&nbsp;h, avec la pinte à 7&nbsp;$ et le verre de vin à 8&nbsp;$. Le Cosmos Ste-Foy (2813, boulevard Laurier) vend les gins québécois à 6&nbsp;$ le mercredi dès 16&nbsp;h.</p>
<h3>Comment savoir si ces rabais sont à jour&nbsp;?</h3>
<p>Nous gardons seulement les offres vérifiées avec une confiance de 0,7 ou plus, dans les 45 jours précédant la vérification, avec un jour ou une heure précis. Au 2&nbsp;novembre 2026, cela représente 23 établissements sur 184. Nous retirons les fermetures, comme La Revanche Saint-Roch.</p>
<h2>Voir plus de bonnes adresses</h2>
<p>Ce guide est un instantané. La page <a href="/quebec-city">Québec Bons Plans</a> montre ce qui est en cours maintenant. Parcourez par jour&nbsp;: <a href="/quebec-city/wednesday">mercredi</a>, <a href="/quebec-city/thursday">jeudi</a> et <a href="/quebec-city/friday">vendredi</a>. Vous connaissez un rabais que nous avons manqué&nbsp;? <a href="/quebec-city/submit">Proposez-le ici</a>. Consultez aussi le <a href="/quebec-city/blog">blogue de la région</a> et <a href="/quebec-city/blog/how-we-verify-every-special">comment nous vérifions chaque spécial</a>.</p>
`,
  },
  {
    slug: "happy-hours-montreal-centre",
    lang: "fr",
    category: "Guide",
    regions: ["montreal-core"],
    title: "Happy hours à Montréal 2026 : 16 adresses au centre",
    metaDescription:
      "Happy hours à Montréal centre : 16 adresses avec rabais, de la bière en fût dès 7 $ au martini et frites à 25 $. Mise à jour le 2 novembre 2026.",
    publishedAt: "2026-11-02",
    excerpt:
      "Au centre de Montréal, le 5 à 7 se tient surtout de 17 h à 19 h, avec de la bière en fût dès 7 $ au Firegrill.",
    contentHtml: `
<p>Réponse rapide&nbsp;: à Montréal centre, le 5 à 7 se tient surtout de 17&nbsp;h à 19&nbsp;h, avec des prix qui vont de la bière en fût à 7&nbsp;$ au Firegrill jusqu'à 25&nbsp;$ pour un martini accompagné de frites à volonté. Ville-Marie, du centre-ville au Village, regroupe le plus d'adresses&nbsp;: 16 établissements sont listés ici, selon nos vérifications du 31 octobre 2026.</p>
<p>Dernière vérification le 2 novembre 2026. Quand le site d'un établissement et nos données divergent, ou qu'il ne publie ni heures ni prix, nous le disons&nbsp;: appelez avant de vous déplacer. Nous revérifions la liste chaque mois.</p>
<table>
<thead><tr><th>Établissement</th><th>Offre</th><th>Jours et heures</th><th>Prix</th><th>Quartier</th></tr></thead>
<tbody>
<tr><td><a href="/montreal-core/venues/7796">Taverne Midway</a></td><td>Bière en fût, vin au verre, cocktails</td><td>Tous les jours, de 16&nbsp;h à 19&nbsp;h</td><td>8&nbsp;$ la bière et le vin, 11&nbsp;$ le cocktail</td><td>Quartier des spectacles</td></tr>
<tr><td><a href="/montreal-core/venues/7869">Firegrill Downtown</a></td><td>Bière, vin maison, martini du jeudi</td><td>Tous les jours, de 16&nbsp;h à 20&nbsp;h, au bar</td><td>7&nbsp;$ la bière, 8&nbsp;$ le vin, 10&nbsp;$ le martini</td><td>Centre-ville</td></tr>
<tr><td><a href="/montreal-core/venues/1992">Brasserie Milton</a></td><td>Martini, bière en fût</td><td>Du lundi au vendredi, de 17&nbsp;h à 19&nbsp;h (à confirmer)</td><td>10&nbsp;$ le martini, 3&nbsp;$ de rabais sur la bière</td><td>Centre-ville</td></tr>
<tr><td><a href="/montreal-core/venues/7874">Restaurant Benjamin</a></td><td>Un martini, frites à volonté</td><td>Jours à confirmer, de 17&nbsp;h à 19&nbsp;h</td><td>25&nbsp;$</td><td>Centre-ville</td></tr>
<tr><td><a href="/montreal-core/venues/7862">Sora 45</a></td><td>Espresso martini</td><td>Jeudi, de 17&nbsp;h à 19&nbsp;h</td><td>10&nbsp;$</td><td>Centre-ville</td></tr>
<tr><td><a href="/montreal-core/venues/1986">Josephine</a></td><td>Huîtres à moitié prix</td><td>Tous les jours, de 17&nbsp;h à 19&nbsp;h</td><td>Moitié prix</td><td>Le Plateau-Mont-Royal</td></tr>
<tr><td><a href="/montreal-core/venues/7836">Le Warehouse</a></td><td>Tout le menu de nourriture</td><td>Tous les jours sauf lundi, de 15&nbsp;h à 17&nbsp;h</td><td>6,95&nbsp;$</td><td>Centre-ville</td></tr>
</tbody>
</table>
<p>La Ville de Montréal compte <a href="https://montreal.ca/arrondissements">19 arrondissements</a>, et la quasi-totalité de nos adresses se trouve dans deux d'entre eux&nbsp;: Ville-Marie et Le Plateau-Mont-Royal. Selon les vérifications de TodaysTab au 31 octobre 2026, 29 des 151 établissements actifs de la région ont une offre précise et récente. La fenêtre la plus fréquente est de 17&nbsp;h à 19&nbsp;h (9 établissements). Quatre vont jusqu'à 20&nbsp;h ou plus tard, dont trois sont nommés ici. Dans les prix que nous avons relevés, la bière en fût la moins chère est à 7&nbsp;$ au Firegrill. Un guide du centre-ville daté de <a href="https://montrealcentreville.ca/en/what-to-do/les-5-a-7-au-centre-ville-ou-profiter-des-meilleurs-speciaux">janvier 2026</a> recoupe le rabais de 3&nbsp;$ sur la bière en fût de la Brasserie Milton, mais d'autres fiches donnent un horaire différent pour cet endroit.</p>

<h2>Centre-ville (Ville-Marie)</h2>
<p>Tours de bureaux, rue Peel, rue Crescent et Place Ville Marie&nbsp;: le quartier de l'après-boulot, où le 5 à 7 est une habitude.</p>
<p><strong><a href="/montreal-core/venues/7869">Firegrill Downtown (1490, rue Stanley)</a></strong>&nbsp;: happy hour au bar tous les jours de 16&nbsp;h à 20&nbsp;h. Bière en fût de 14&nbsp;oz à 7&nbsp;$, vin maison au verre à 8&nbsp;$, martini à 10&nbsp;$ le jeudi et cocktail à 10&nbsp;$ le vendredi. Selon la vérification de TodaysTab en octobre, le site du restaurant n'affiche pas ces prix&nbsp;: appelez le 514 842-0020 pour confirmer.</p>
<p><strong><a href="/montreal-core/venues/7836">Le Warehouse (1446, rue Crescent)</a></strong>&nbsp;: tout le menu de nourriture à 6,95&nbsp;$ de 15&nbsp;h à 17&nbsp;h, tous les jours sauf le lundi. Le site du groupe parle d'une offre dans les établissements participants&nbsp;: confirmez que celui de la rue Crescent en fait partie.</p>
<p><strong><a href="/montreal-core/venues/7803">Sir Winston Churchill Pub (1455, rue Crescent)</a></strong>&nbsp;: happy hour quotidien de 17&nbsp;h à 19&nbsp;h, selon le site, avec des prix réduits pendant cette plage et un petit buffet du lundi au vendredi. Les prix et le contenu du buffet ne sont pas publiés, et le buffet vient de notre vérification d'octobre&nbsp;: appelez avant de vous déplacer.</p>
<p><strong><a href="/montreal-core/venues/7831">Maison Publique McLean's (1420, rue Peel)</a></strong>&nbsp;: la fiche du pub indique un happy hour de 17&nbsp;h à 19&nbsp;h. Ni les jours ni les prix ne sont publiés, donc nous n'en citons aucun. Le pub est ouvert tous les jours, selon sa fiche sur restomontreal.ca.</p>
<p><strong><a href="/montreal-core/venues/7874">Restaurant Benjamin (980, boulevard De Maisonneuve Ouest)</a></strong>&nbsp;: un martini au choix servi avec des frites à volonté pour 25&nbsp;$, de 17&nbsp;h à 19&nbsp;h. Cette offre vient de notre vérification d'octobre, pas du site, et les jours ne sont pas précisés&nbsp;: appelez le 514 847-9005.</p>
<p><strong><a href="/montreal-core/venues/7862">Sora 45 (1, Place Ville-Marie)</a></strong>&nbsp;: espresso martini à 10&nbsp;$ le jeudi de 17&nbsp;h à 19&nbsp;h, d'après notre vérification d'octobre. Nous n'avons trouvé aucun menu officiel qui le confirme&nbsp;: appelez avant de monter au 45<sup>e</sup> étage.</p>
<p><strong><a href="/montreal-core/venues/7816">3 Brasseurs Crescent (1356, rue Sainte-Catherine Ouest)</a></strong>&nbsp;: la chaîne annonce un «&nbsp;3@7&nbsp;» dans les brasseries participantes. Nous n'avons pas pu confirmer les détails pour la succursale de la rue Crescent&nbsp;: appelez avant de vous déplacer.</p>
<p><strong><a href="/montreal-core/venues/1992">Brasserie Milton (475, avenue du Président-Kennedy)</a></strong>&nbsp;: du lundi au vendredi, 3&nbsp;$ de rabais sur la bière en fût (Coors Light, Molson Canadian et d'autres) et un martini à 10&nbsp;$, de 17&nbsp;h à 19&nbsp;h selon un guide du centre-ville de janvier 2026. Le site du restaurant est inaccessible et d'autres fiches annoncent un happy hour plus tôt, de 14&nbsp;h à 18&nbsp;h&nbsp;: appelez le 514 284-4313 avant de vous déplacer.</p>

<h2>Quartier des spectacles (Ville-Marie)</h2>
<p>Salles de concert, rue Saint-Laurent et bars de nuit&nbsp;: les rabais y sont souvent valables jusqu'à 19&nbsp;h ou 20&nbsp;h.</p>
<p><strong><a href="/montreal-core/venues/7796">Taverne Midway (1219, boulevard Saint-Laurent)</a></strong>&nbsp;: happy hour tous les jours de 16&nbsp;h à 19&nbsp;h, selon le site de la taverne, ouverte depuis 1927. Bières à 8&nbsp;$ (Laurentide, Miller Lite, Heineken, Blue Moon, Petite Bourgogne, L'Amer IPA), verre de pinot grigio ou de cabernet sauvignon à 8&nbsp;$, cocktails à 11&nbsp;$ (Tom Collins, mojito, negroni, aperol spritz). Les ailes ne sont pas incluses dans ce menu.</p>
<p><strong><a href="/montreal-core/venues/7800">Les Foufounes Électriques (87, rue Sainte-Catherine Est)</a></strong>&nbsp;: bière en fût de 14&nbsp;oz à 6&nbsp;$ tous les jours de 16&nbsp;h à 20&nbsp;h au premier étage, selon la vérification de TodaysTab en octobre, un prix non confirmé&nbsp;: le site indique une ouverture de 16&nbsp;h à 3&nbsp;h sans publier de happy hour, et des fiches tierces se contredisent. Appelez avant de vous déplacer.</p>
<p><strong><a href="/montreal-core/venues/1999">Le Sainte-Élisabeth (1412, rue Sainte-Élisabeth)</a></strong>&nbsp;: le site annonce un happy hour pour les groupes de 6 personnes ou moins. Selon la vérification de TodaysTab en octobre, la Molson ou une autre bière est à 7&nbsp;$ le lundi&nbsp;: appelez pour confirmer, le site n'en parle pas.</p>

<h2>Quartier latin et Village (Ville-Marie)</h2>
<p>Terrasses de la rue Saint-Denis et de la rue Sainte-Catherine Est, avec des 5 à 7 de bar de quartier.</p>
<p><strong><a href="/montreal-core/venues/1997">El Lounge (1735, rue Saint-Denis)</a></strong>&nbsp;: cocktails classiques à 10,99&nbsp;$ les mercredis et jeudis de 17&nbsp;h à 19&nbsp;h, selon notre vérification d'octobre&nbsp;: appelez pour confirmer.</p>
<p><strong><a href="/montreal-core/venues/1988">Le Saloon (1333, rue Sainte-Catherine Est)</a></strong>&nbsp;: «&nbsp;5 à 7 Happy Hour&nbsp;» affiché sur le site du bistro-bar, de 17&nbsp;h à 19&nbsp;h. Les jours, les prix et les produits ne sont pas publiés&nbsp;: téléphonez au 514 522-1333.</p>

<h2>Vieux-Montréal (Ville-Marie)</h2>
<p>Pavés, pubs de port et salles voûtées, à quelques minutes du Vieux-Port.</p>
<p><strong><a href="/montreal-core/venues/1975">Pub Saint-Pierre (410, rue Saint-Pierre)</a></strong>&nbsp;: l'«&nbsp;apéro huîtres et verres&nbsp;» est annoncé tous les jours de 16&nbsp;h à 19&nbsp;h, sans prix. Margaritas à 10&nbsp;$ le dimanche toute la journée, et bouteilles de vin à moitié prix le mercredi soir, selon le site. Les heures d'ouverture affichées se contredisent d'une section à l'autre&nbsp;: appelez le 514 985-5204.</p>

<h2>Le Plateau-Mont-Royal</h2>
<p>Le quartier de la rue Saint-Denis et de la rue Sherbrooke, avec des restos de quartier et des brasseries.</p>
<p><strong><a href="/montreal-core/venues/1986">Josephine (4007, rue Saint-Denis)</a></strong>&nbsp;: toutes les huîtres à moitié prix pendant le 5 à 7, tous les jours de 17&nbsp;h à 19&nbsp;h, selon le site du restaurant. L'offre n'est pas jumelable avec d'autres promotions.</p>
<p><strong><a href="/montreal-core/venues/7818">Brasserie Benelux (245, rue Sherbrooke Ouest)</a></strong>&nbsp;: selon la vérification de TodaysTab en octobre, le grand verre de bière en fût est à 8,22&nbsp;$ ou 8,48&nbsp;$ selon la bière, tous les jours avant 20&nbsp;h (ouverture à 14&nbsp;h), et un combo Euro-dog et pinte coûte 2,50&nbsp;$ de moins. Le site ne publie pas ces prix&nbsp;: appelez le 514 543-9750.</p>

<h2>Ce qui n'est pas sur cette liste</h2>
<p>Nous ne citons aucun établissement dont nous ne pouvons pas confirmer l'offre. Plusieurs adresses qui reviennent dans les guides concurrents sont dans ce cas&nbsp;: La Cantina (cocktails classiques à 10&nbsp;$, du lundi au vendredi de 17&nbsp;h à 19&nbsp;h), Chifa, Les Enfants Terribles (huîtres à 1&nbsp;$ du lundi au jeudi, de 15&nbsp;h à 18&nbsp;h) et La Belle et La Boeuf figurent dans le guide du centre-ville de janvier 2026, mais nous n'avons pas de vérification récente de leurs prix. Certains palmarès plus anciens, comme celui de Time Out, affichent des prix périmés.</p>
<p>Du côté de nos données&nbsp;: Salumi Vino (358, rue Notre-Dame Est, aperol spritz à 15&nbsp;$ de 15&nbsp;h à 17&nbsp;h, mais le site annonce une ouverture à 17&nbsp;h), Chez Roger (Rosemont-La Petite-Patrie, huîtres à moitié prix le jeudi, absentes du site), le Brasseur de Montréal (1485, rue Ottawa, rabais sur la bière dès 16&nbsp;h, sans prix) et La Distillerie (300, rue Ontario Est, cocktails à 10&nbsp;$ avant 18&nbsp;h) restent à confirmer. Nous n'avons aucune offre vérifiée dans Rosemont-La Petite-Patrie, Le Sud-Ouest ou Outremont&nbsp;: proposez une adresse sur la page d'envoi.</p>

<h2>Questions fréquentes</h2>
<h3>À quelle heure commence le happy hour à Montréal centre&nbsp;?</h3>
<p>La fenêtre la plus courante est de 17&nbsp;h à 19&nbsp;h&nbsp;: 9 des 29 établissements que nous suivons avec une offre datée l'affichent. Certains commencent plus tôt, comme Le Warehouse à 15&nbsp;h pour la nourriture, la Taverne Midway et le Firegrill à 16&nbsp;h. Selon nos vérifications au 31 octobre 2026, la fin se situe entre 17&nbsp;h et 20&nbsp;h.</p>
<h3>Où trouver la bière en fût la moins chère au centre-ville&nbsp;?</h3>
<p>Selon la vérification de TodaysTab en octobre, le Firegrill sert la bière en fût de 14&nbsp;oz à 7&nbsp;$ au bar, de 16&nbsp;h à 20&nbsp;h. La Taverne Midway affiche 8&nbsp;$ de 16&nbsp;h à 19&nbsp;h sur son site. Les Foufounes Électriques seraient à 6&nbsp;$, mais ce prix n'est pas confirmé. Appelez avant de vous déplacer, car les prix changent.</p>
<h3>Quels bars ont un happy hour jusqu'à 20&nbsp;h&nbsp;?</h3>
<p>Au moins trois adresses de notre liste vont jusqu'à 20&nbsp;h&nbsp;: le Firegrill (rue Stanley) et les Foufounes Électriques, tous les jours dès 16&nbsp;h, ainsi que la Brasserie Benelux (rue Sherbrooke Ouest), dont le grand verre de bière en fût est affiché à 8,22&nbsp;$ ou 8,48&nbsp;$ tous les jours avant 20&nbsp;h (ouverture à 14&nbsp;h). Ces horaires viennent de nos vérifications d'octobre 2026.</p>
<h3>Y a-t-il un 5 à 7 le dimanche&nbsp;?</h3>
<p>Oui. Selon leurs sites, la Taverne Midway offre son happy hour de 16&nbsp;h à 19&nbsp;h et Josephine ses huîtres à moitié prix de 17&nbsp;h à 19&nbsp;h, tous les jours, dimanche compris. Le Pub Saint-Pierre propose ses margaritas à 10&nbsp;$ le dimanche toute la journée. Le Firegrill annonce aussi un happy hour quotidien de 16&nbsp;h à 20&nbsp;h, selon notre vérification d'octobre.</p>
<h3>Où manger des huîtres à moitié prix en 5 à 7&nbsp;?</h3>
<p>Josephine, rue Saint-Denis, sert toutes ses huîtres à moitié prix de 17&nbsp;h à 19&nbsp;h, tous les jours, et son site précise que l'offre n'est pas jumelable. Le Pub Saint-Pierre, dans le Vieux-Montréal, annonce un apéro huîtres et verres de 16&nbsp;h à 19&nbsp;h tous les jours, mais sans prix publié&nbsp;: appelez pour connaître la remise.</p>
<h3>Comment savoir si ces rabais sont à jour&nbsp;?</h3>
<p>Nous revérifions chaque offre tous les mois, et cette liste date du 2 novembre 2026. Les prix attribués à un site sont ceux que le site publiait lors de notre lecture. Pour les autres, la mention «&nbsp;selon la vérification de TodaysTab en octobre&nbsp;» signifie que seule notre base les montre&nbsp;: appelez pour confirmer. La page de la région est mise à jour en continu.</p>

<h2>Voir plus de bonnes adresses</h2>
<p>Consultez la <a href="/montreal-core">page de la région Montréal Centre</a> pour les offres du jour, ou <a href="/montreal-core/submit">proposez une adresse</a> si un établissement manque. Pour sortir un soir précis&nbsp;: les <a href="/montreal-core/thursday">spéciaux du jeudi</a> et les <a href="/montreal-core/friday">spéciaux du vendredi</a>. Retrouvez aussi notre <a href="/montreal-core/blog">blogue</a> et la méthode décrite dans <a href="/montreal-core/blog/how-we-verify-every-special">comment nous vérifions chaque spécial</a>. Ce guide est un instantané&nbsp;: la page de la région est la version à jour.</p>
`,
  },
  {
    slug: "happy-hours-laval",
    lang: "fr",
    category: "Guide",
    regions: ["laval"],
    title: "Happy hours à Laval 2026 : 13 adresses avec prix",
    metaDescription:
      "Happy hours à Laval en 2026 : 13 adresses avec prix et horaires, de la pinte à 7 $ chez Shaker au martini à 7 $ au Tire-Bouchon. Appelez pour confirmer.",
    publishedAt: "2026-11-02",
    excerpt:
      "À Laval, le happy hour se tient surtout de 16 h à 19 h, avec des martinis à 7 $ au Tire-Bouchon et des pintes à 7 $ chez Shaker.",
    contentHtml: `
<p>Réponse rapide&nbsp;: à Laval, le happy hour se tient surtout de 16&nbsp;h à 19&nbsp;h en semaine. Selon nos vérifications d'octobre, on trouve des pintes à 7&nbsp;$ chez Shaker et des martinis à 7&nbsp;$ au Tire-Bouchon. Dix des 13 adresses de cette liste sont à Chomedey, autour de Centropolis, et plusieurs offres sont à confirmer par téléphone.</p>
<p>Dernière vérification le 2 novembre 2026. Quand le site d'un établissement et nos données divergent, ou qu'il ne publie ni heures ni prix, nous le disons&nbsp;: appelez avant de vous déplacer. Nous revérifions la liste chaque mois.</p>
<table>
<thead><tr><th>Établissement</th><th>Offre</th><th>Jours et heures</th><th>Prix</th><th>Quartier</th></tr></thead>
<tbody>
<tr><td><a href="/laval/venues/6698">Le Tire-Bouchon</a></td><td>Martini, assiettes de fromage à moitié prix</td><td>Lundi au vendredi, de 16&nbsp;h à 19&nbsp;h</td><td>Martini 7&nbsp;$</td><td>Chomedey</td></tr>
<tr><td><a href="/laval/venues/6739">Zibo</a></td><td>Carte à six (site du groupe) : bière, vin, alcool de base, mocktail</td><td>Lundi au jeudi, de 16&nbsp;h à 18&nbsp;h</td><td>6&nbsp;$</td><td>Chomedey</td></tr>
<tr><td><a href="/laval/venues/6660">Shaker Centropolis</a></td><td>Pinte de 20&nbsp;oz de Budweiser, Bud Light ou Labatt 50</td><td>Tous les jours, de 11&nbsp;h&nbsp;30 à 17&nbsp;h</td><td>7&nbsp;$</td><td>Chomedey</td></tr>
<tr><td><a href="/laval/venues/2447">Le Balthazar Centropolis</a></td><td>Spécial 4 à 7 sur les bières Balthazar</td><td>Heures du 4 à 7, jours non affichés</td><td>6,75&nbsp;$ (blonde)</td><td>Chomedey</td></tr>
<tr><td><a href="/laval/venues/6651">Jack Astor's</a></td><td>Heures festives&nbsp;: bière, vin, cocktails classiques</td><td>Tous les jours, de 14&nbsp;h à 17&nbsp;h et dès 21&nbsp;h</td><td>6&nbsp;$ affiché</td><td>Chomedey</td></tr>
<tr><td><a href="/laval/venues/6668">Sergiolino</a></td><td>Spritz, negroni, Moretti en fût, vin de la maison</td><td>Mardi au vendredi, de 16&nbsp;h à 19&nbsp;h</td><td>Prix non affichés</td><td>Secteur Montmorency (rue Claude-Gagné)</td></tr>
<tr><td><a href="/laval/venues/6652">Vertigo</a></td><td>Plats à moitié prix en fin de soirée</td><td>Jeudi au samedi, dès 21&nbsp;h</td><td>50&nbsp;% sur une sélection</td><td>Chomedey</td></tr>
</tbody>
</table>
<p>Laval couvre 246&nbsp;km² de terre ferme, dont 242&nbsp;km² sur l'île Jésus, et sept ponts routiers la relient à Montréal, selon le <a href="https://www.laval.ca/wp-content/uploads/2025/02/repensons-laval-etat-lieux.pdf">document de réflexion de 2015 de la Ville de Laval</a>. Les 14 municipalités fusionnées en 1965 y sont devenues des quartiers, et les gens s'y réfèrent encore pour dire où ils habitent. Selon les vérifications de TodaysTab au 31 octobre 2026, les 13 adresses de cette liste ont toutes au moins une offre avec un jour ou une heure précis, et 12 ont une offre de type happy hour. La fenêtre la plus fréquente est de 17&nbsp;h à 19&nbsp;h (4 adresses), devant celle de 16&nbsp;h à 19&nbsp;h (3). Quatre adresses ont une offre en soirée tardive&nbsp;: Shaker et le Keg dans nos données, Jack Astor's et Vertigo selon leurs sites.</p>
<h2>Chomedey&nbsp;: Centropolis et le boulevard le Carrefour</h2>
<p>La majorité des adresses de cette liste se trouve ici. Le centre commercial à ciel ouvert Centropolis aligne les restos-bars sur l'avenue Pierre-Péladeau et la promenade du Centropolis, et le Keg est tout près, au boulevard le Carrefour.</p>
<p><strong><a href="/laval/venues/6698">Le Tire-Bouchon (2930, avenue Pierre-Péladeau)</a></strong> affiche sur son site un 4 à 7 du lundi au vendredi&nbsp;: martinis à 7&nbsp;$ et assiettes de fromage à 50&nbsp;%. Le lundi et le mardi soir, les tartares sont à moitié prix, et le jeudi soir les martinis à 7&nbsp;$ et le fromage à 50&nbsp;% valent pour toute la soirée. Les vins de la carte coûtent le prix de la SAQ plus 7&nbsp;$.</p>
<p><strong><a href="/laval/venues/6739">Restaurant Zibo (245, promenade du Centropolis)</a></strong> annonce sur le site du groupe sa «&nbsp;carte à six&nbsp;» du lundi au jeudi, de 16&nbsp;h à 18&nbsp;h&nbsp;: bières, vins, alcools de base et mocktail à 6&nbsp;$, dans la section bar seulement. Le site ne nomme pas la succursale de Laval&nbsp;: confirmez par téléphone.</p>
<p><strong><a href="/laval/venues/6660">Shaker Cuisine &amp; Mixologie (1750, avenue Pierre-Péladeau)</a></strong> annonce la pinte de 20&nbsp;oz de Budweiser, Bud Light ou Labatt 50 à 7&nbsp;$ de 11&nbsp;h&nbsp;30 à 17&nbsp;h tous les jours, le cocktail du jour à 11,99&nbsp;$ (jusqu'à 1&nbsp;h du matin selon la page, mais le restaurant ferme plus tôt certains soirs), et le jeudi des verres de vin, de spiritueux ou des pintes sélectionnés à 7&nbsp;$ de 16&nbsp;h à 1&nbsp;h. Ces promotions figurent sur la page générale de Shaker, qui ne nomme pas la succursale Centropolis&nbsp;: confirmez par téléphone.</p>
<p><strong><a href="/laval/venues/2447">Le Balthazar (195, promenade du Centropolis)</a></strong> étiquette six de ses bières « spécial 4 à 7 » sur son menu&nbsp;: la blonde, la blanche, la rousse et l'IPA à 6,75&nbsp;$, la pilsner européenne et la lager légère à 8,25&nbsp;$. Le site n'indique ni les jours ni le format&nbsp;; appelez pour confirmer.</p>
<p><strong><a href="/laval/venues/6651">Jack Astor's (1820, avenue Pierre-Péladeau)</a></strong> offre ses heures festives tous les jours de 14&nbsp;h à 17&nbsp;h et de 21&nbsp;h jusqu'à la fermeture, avec bières en fût, vins, cocktails classiques et sodas alcoolisés, avec des boissons affichées à 6&nbsp;$ sur son site.</p>
<p><strong><a href="/laval/venues/6652">Restaurant Vertigo (1880, avenue Pierre-Péladeau)</a></strong> propose, du jeudi au samedi dès 21&nbsp;h, 50&nbsp;% de rabais sur une sélection de plats et des prix réduits sur certaines boissons, selon son site. Le site ne mentionne pas de 5 à 7. Selon la vérification de TodaysTab en octobre, du lundi au jeudi de 17&nbsp;h à 19&nbsp;h, des verres de vin sont à 7&nbsp;$&nbsp;: appelez pour confirmer.</p>
<p><strong><a href="/laval/venues/6653">Randolph Pub Ludique (490, promenade du Centropolis)</a></strong> aurait, selon notre vérification d'octobre, un 5 à 7 du lundi au mercredi de 17&nbsp;h à 19&nbsp;h&nbsp;: cinq articles du menu à 7&nbsp;$ (pinte de Boréale, cocktails, nachos, poutine classique). Le jeudi, les bouteilles de vin seraient à 20&nbsp;$ jusqu'à 20&nbsp;h. Nous n'avons pas pu relire la page du pub aujourd'hui&nbsp;: appelez avant d'y aller.</p>
<p><strong><a href="/laval/venues/2434">Sterlings Steakhouse &amp; Bar (165, promenade du Centropolis)</a></strong> indique un «&nbsp;5 à 7 Happy Hour&nbsp;» sur sa page, sans jours ni prix&nbsp;: appelez pour confirmer. Nous ne citons aucun tarif.</p>
<p><strong><a href="/laval/venues/1190">Jack Flat BBQ (520, promenade du Centropolis)</a></strong>&nbsp;: nos données d'octobre mentionnent 12 ailes de poulet pour 12&nbsp;$ le dimanche, que son site ne confirme pas. Selon la vérification de TodaysTab en octobre, appelez pour confirmer avant d'y aller.</p>
<p><strong><a href="/laval/venues/6737">Le Keg (3035, boulevard le Carrefour)</a></strong> annonce un happy hour tous les jours de l'ouverture à 18&nbsp;h et de 21&nbsp;h à la fermeture, au bar, au salon et sur la terrasse, sur place seulement. La page ne donne pas de prix.</p>
<h2>Fabreville et Laval-Ouest</h2>
<p>Deux adresses plus à l'ouest, avec des soirées thématiques.</p>
<p><strong><a href="/laval/venues/2436">Le Ste-Rose (451, boulevard du Curé-Labelle)</a></strong> offre, selon notre vérification d'octobre, le verre de bière en fût à 2,50&nbsp;$ du lundi au vendredi de 17&nbsp;h à 19&nbsp;h, et la pinte ou le vin maison à 5&nbsp;$ le vendredi. Le mercredi dès 16&nbsp;h, quesadillas ou tacos à 8&nbsp;$ avec l'achat d'une bière Sol. Le site du bar n'affiche pas ces prix&nbsp;: appelez pour confirmer.</p>
<p><strong><a href="/laval/venues/6726">Café Arthur (880, boulevard Arthur-Sauvé)</a></strong> tient un jeudi tacos à volonté, annoncé sur son site. Selon notre vérification d'octobre, c'est 25&nbsp;$ par adulte et 15&nbsp;$ pour les 12 ans et moins&nbsp;; nos données donnent de 16&nbsp;h à 22&nbsp;h, mais des annuaires indiquent une ouverture à 17&nbsp;h le jeudi. Appelez pour confirmer prix et heures.</p>
<h2>Secteur Montmorency (rue Claude-Gagné)</h2>
<p>Tout près de Place Bell et du métro Montmorency.</p>
<p><strong><a href="/laval/venues/6668">Sergiolino (1955, rue Claude-Gagné)</a></strong> annonce sur son site un happy hour du mardi au vendredi de 16&nbsp;h à 19&nbsp;h, avec spritz, negroni, margarita, bloody caesar, vin de la maison et Moretti en fût à «&nbsp;prix doux&nbsp;», sans chiffres. Les soirs thématiques sont publiés&nbsp;: 5&nbsp;$ de rabais sur les pizzas le mardi, banane royale à 10&nbsp;$ le mercredi, 3&nbsp;$ de rabais sur les mini-carafes de vin le jeudi, cosmopolitan à 10&nbsp;$ le vendredi. Le restaurant est fermé le lundi. Selon notre vérification d'octobre&nbsp;: appelez pour confirmer.</p>
<h2>Ce qui n'est pas sur cette liste</h2>
<p><strong>Les Insulaires microbrasseurs (275, boulevard de la Concorde Est)</strong>&nbsp;: nos données indiquent la pinte à 5&nbsp;$ de 17&nbsp;h à 19&nbsp;h du lundi au mercredi. Un incendie a forcé la fermeture de la microbrasserie en novembre 2024, la page du site affiche encore un avis de fermeture, et des avis de clients de 2025 évoquent une réouverture que nous n'avons pas pu confirmer&nbsp;: appelez avant d'y aller.</p>
<p><strong>Les Enfants Terribles (200, promenade du Centropolis)</strong>&nbsp;: les sources donnent des huîtres à 1&nbsp;$ ou à 2&nbsp;$ et des jours et des heures qui diffèrent (du lundi au jeudi de 15&nbsp;h à 18&nbsp;h selon un annuaire, lundi et mardi dès 17&nbsp;h selon Tourisme Laval). Nous ne publions aucun tarif&nbsp;; appelez avant d'y aller.</p>
<p><strong>Les 3 Brasseurs de Centropolis</strong>&nbsp;: leur page n'affiche aucun happy hour. <strong>Houston</strong> et <strong>Café Ricardo</strong>&nbsp;: leurs promotions du mercredi et du jeudi sont décrites sur le site de la chaîne sans nommer la succursale lavalloise. Pour d'autres idées, <a href="https://www.tourismelaval.com/en/organizing-business-event/tops-idees-simplificateurs-trices/trendy-restaurant-bar-suggestions-for-a-happy-hour-with-colleagues">Tourisme Laval propose sa propre sélection</a> (page en anglais) de bars pour un 5 à 7 entre collègues.</p>
<h2>Questions fréquentes</h2>
<h3>À quelle heure est le happy hour à Laval&nbsp;?</h3>
<p>La plupart des offres vérifiées par TodaysTab au 31 octobre 2026 tombent entre 16&nbsp;h et 19&nbsp;h, du lundi au vendredi. Le créneau de 17&nbsp;h à 19&nbsp;h est le plus courant dans nos données, devant celui de 16&nbsp;h à 19&nbsp;h. Zibo, selon le site du groupe, ferme le sien à 18&nbsp;h, et Jack Astor's le tient de 14&nbsp;h à 17&nbsp;h.</p>
<h3>Y a-t-il un happy hour le week-end à Laval&nbsp;?</h3>
<p>Oui, mais l'offre est plus mince qu'en semaine. Selon leurs sites, Jack Astor's et le Keg tiennent un happy hour tous les jours, y compris le samedi et le dimanche, et Shaker affiche sa pinte à 7&nbsp;$ tous les jours jusqu'à 17&nbsp;h. Vertigo commence ses offres de fin de soirée dès 21&nbsp;h le vendredi et le samedi.</p>
<h3>Où faire un 5 à 7 à Centropolis&nbsp;?</h3>
<p>Neuf adresses de cette liste sont à Centropolis, dans Chomedey&nbsp;: Le Tire-Bouchon, Zibo, Shaker, Le Balthazar, Jack Astor's, Vertigo, Randolph, Sterlings et Jack Flat. Le Tire-Bouchon et le site du groupe Zibo affichent des prix, respectivement un martini à 7&nbsp;$ et des consommations à 6&nbsp;$. Pour les autres, appelez pour confirmer.</p>
<h3>Y a-t-il un happy hour tard le soir à Laval&nbsp;?</h3>
<p>Oui. Vertigo propose 50&nbsp;% de rabais sur une sélection de plats du jeudi au samedi dès 21&nbsp;h. Jack Astor's et le Keg ont un second créneau de happy hour de 21&nbsp;h jusqu'à la fermeture. Shaker affiche des verres de vin, de spiritueux ou des pintes à 7&nbsp;$ le jeudi de 16&nbsp;h à 1&nbsp;h.</p>
<h3>Comment confirmer une offre avant de sortir&nbsp;?</h3>
<p>Appelez l'établissement la veille ou le jour même, car plusieurs offres de cette liste viennent de nos vérifications d'octobre et pas du site du restaurant. Dans la semaine, le lundi commence avec Randolph et Le Tire-Bouchon, le mardi s'ajoute Sergiolino, le jeudi Shaker et Café Arthur, et le vendredi Le Ste-Rose.</p>
<h3>Comment savoir si ces offres sont encore valides&nbsp;?</h3>
<p>Nos données datent du 31 octobre 2026, nous avons relu les sites le 2 novembre 2026, et la liste est mise à jour chaque mois. Quand le site d'un établissement ne confirme pas une offre que nous avons notée, nous l'indiquons et nous vous demandons d'appeler. Notre méthode est détaillée dans l'article sur la <a href="/laval/blog/how-we-verify-every-special">vérification de chaque offre</a>.</p>
<h2>Voir plus de bonnes adresses</h2>
<p>Consultez la page <a href="/laval">Laval Bons Plans</a> pour les offres du jour, ou regardez le <a href="/laval/thursday">jeudi</a>, le <a href="/laval/friday">vendredi</a> et le <a href="/laval/tuesday">mardi</a>. Un bar manque à la liste&nbsp;? <a href="/laval/submit">Proposez-le ici</a>. D'autres guides sont dans le <a href="/laval/blog">blogue</a>. Ce guide est un instantané&nbsp;: la page de la région reste la plus à jour.</p>
`,
  },
  {
    slug: "happy-hours-sherbrooke",
    lang: "fr",
    category: "Guide",
    regions: ["sherbrooke"],
    title: "Happy hours à Sherbrooke 2026 : 13 adresses avec rabais",
    metaDescription:
      "Happy hours à Sherbrooke : 13 adresses, de la bière en fût à 6,75 $ au Figaro aux 5 à 7 du Vintage de 17 h 30 à 19 h 30. Mis à jour en 2026.",
    publishedAt: "2026-11-02",
    excerpt:
      "Au 31 octobre 2026, la bière en fût de 20 oz coûte 6,75 $ au Resto Bar Le Figaro et le Vintage 5080 tient trois 5 à 7 par semaine à Sherbrooke.",
    contentHtml: `
<p>Réponse rapide&nbsp;: à Sherbrooke, la plupart des rabais commencent à 16&nbsp;h, et le 5 à 7 le mieux défini est celui du Vintage 5080, de 17&nbsp;h&nbsp;30 à 19&nbsp;h&nbsp;30 du mardi au jeudi. Bières et verres de 6&nbsp;$ à 9&nbsp;$, pichets de 16&nbsp;$ à 22&nbsp;$. La rue King Ouest et le centre-ville regroupent la majorité des 13 adresses.</p>
<p>Dernière vérification le 2 novembre 2026. Quand le site d'un établissement et nos données divergent, ou qu'il ne publie ni heures ni prix, nous le disons&nbsp;: appelez avant de vous déplacer. Nous revérifions la liste chaque mois.</p>
<table>
<thead><tr><th>Établissement</th><th>Offre</th><th>Jours et heures</th><th>Prix</th><th>Quartier</th></tr></thead>
<tbody>
<tr><td><a href="/sherbrooke/venues/4640">Brasserie Seigneurie</a></td><td>Bière en fût de 20&nbsp;oz au comptoir</td><td>lundi au vendredi, de 15&nbsp;h à 19&nbsp;h</td><td>7,75&nbsp;$ ou 9,00&nbsp;$ (taxes en sus)</td><td>Rue Léger</td></tr>
<tr><td><a href="/sherbrooke/venues/4635">Le Vintage 5080</a></td><td>2 pintes d'Archibald (jeudi)</td><td>mardi au jeudi, de 17&nbsp;h&nbsp;30 à 19&nbsp;h&nbsp;30</td><td>18&nbsp;$ pour deux</td><td>Rue King Ouest</td></tr>
<tr><td><a href="/sherbrooke/venues/4637">Resto Bar Le Dauphin</a></td><td>Pichet de bière ou de sangria</td><td>dimanche au mardi, dès 16&nbsp;h</td><td>16&nbsp;$</td><td>Rue King Est</td></tr>
<tr><td><a href="/sherbrooke/venues/4626">Resto Bar Le Figaro</a></td><td>Bière en fût de 20&nbsp;oz</td><td>tous les jours, jusqu'à 23&nbsp;h</td><td>6,75&nbsp;$ (taxes en sus)</td><td>Rue Galt Est</td></tr>
<tr><td><a href="/sherbrooke/venues/4624">OMG Resto</a></td><td>Bouteilles de vin à moitié prix</td><td>lundi, dès 16&nbsp;h</td><td>50&nbsp;% de rabais</td><td>Rue King Ouest</td></tr>
<tr><td><a href="/sherbrooke/venues/1248">Le King Hall</a></td><td>Bières et cidres du cellier</td><td>jeudi</td><td>25&nbsp;% de rabais</td><td>Centre-ville</td></tr>
<tr><td><a href="/sherbrooke/venues/4617">Taverne Alexandre</a></td><td>Pichet et hot dog européen</td><td>pendant les matchs du Canadien</td><td>22&nbsp;$ et 11&nbsp;$</td><td>Centre-ville</td></tr>
<tr><td><a href="/sherbrooke/venues/4668">Pura Vida Bistro</a></td><td>Huîtres</td><td>du lundi au samedi soir</td><td>1&nbsp;$ l'unité</td><td>12e Avenue Nord</td></tr>
</tbody>
</table>
<p>Le tableau résume les 8 offres les plus nettes, les 5 autres sont décrites plus bas.</p>
<p>Sherbrooke comptait 172&nbsp;950 habitants au recensement de 2021, contre 161&nbsp;323 en 2016, selon <a href="https://www.thecanadianencyclopedia.ca/fr/article/sherbrooke">L'Encyclopédie canadienne</a>. La Ville est divisée en quatre arrondissements&nbsp;: Brompton-Rock Forest-Saint-Élie-Deauville, Fleurimont, Lennoxville et Les Nations, selon la <a href="https://statistique.quebec.ca/statistiques/divisions-territoriales/nom-code_dt/26_2.htm">liste de l'Institut de la statistique du Québec</a>. Selon les vérifications de TodaysTab au 31 octobre 2026, 13 des 32 établissements sherbrookois de notre base qui affichent des rabais ont une offre assez récente et assez précise pour figurer ici. Quatre de ces 13 commencent leurs rabais à 16&nbsp;h (Le Dauphin, OMG Resto, la Brasserie Daniel Lapointe le jeudi et SHAKER les lundis et mardis). Le prix le plus bas est de 6&nbsp;$ pour un César, un verre de vin ou une bière de 12&nbsp;oz le mercredi au Dauphin, et le prix affiché le plus bas pour une bière en fût de 20&nbsp;oz est de 6,75&nbsp;$ au Figaro, selon notre vérification du 20 octobre. Trois adresses ont une offre les soirs de match du Canadien&nbsp;: le Figaro, le Golf Lounge et la Taverne Alexandre.</p>
<h2>Centre-ville</h2>
<p>Le centre-ville est compact, autour des rues King Ouest, Wellington et Alexandre.</p>
<p><strong><a href="/sherbrooke/venues/1248">Le King Hall (286, rue King Ouest)</a></strong> offre 25&nbsp;% de rabais sur les bières et cidres du cellier le jeudi, selon la vérification de TodaysTab en octobre. Une de nos fiches ajoute le mercredi, l'autre non, donc seul le jeudi est retenu. Le site du bar ne mentionne pas ce rabais, alors appelez pour confirmer. Le site annonce des heures de 14&nbsp;h à 3&nbsp;h tous les jours.</p>
<p><strong><a href="/sherbrooke/venues/4617">Taverne Alexandre (440, rue Alexandre)</a></strong> propose, selon notre vérification du 25 octobre, un pichet à 22&nbsp;$ et un hot dog européen à 11&nbsp;$, taxes incluses, pendant les matchs du Canadien. Le site de la taverne ne mentionne pas cette offre, alors appelez avant un match.</p>
<p><strong><a href="/sherbrooke/venues/4696">Méchant Steak (111, rue Wellington Nord)</a></strong> est un restaurant où l'on apporte son vin. Selon son site, le mercredi on y mange un burger à 25&nbsp;$, le jeudi un steak-frites à 28&nbsp;$ et le dimanche un tartare de bœuf à 25&nbsp;$. Ce sont des plats du jour plutôt qu'un 5 à 7.</p>
<h2>Rue King Ouest et rue Belvédère</h2>
<p>La rue King Ouest aligne les restaurants de quartier. C'est ici que se trouve le seul 5 à 7 de la liste dont tous les prix sont confirmés sur le site de l'établissement.</p>
<p><strong><a href="/sherbrooke/venues/4635">Le Vintage 5080 (1112, rue King Ouest)</a></strong> affiche trois 5 à 7 par semaine, de 17&nbsp;h&nbsp;30 à 19&nbsp;h&nbsp;30, avec un prix fixe pour deux. Le mardi, «&nbsp;Petits bonheurs&nbsp;»&nbsp;: 2 bières en fût Archibald à 12&nbsp;$, 2 cidres camerise de Compton à 15&nbsp;$ ou 2 César saignant à 20&nbsp;$. Le mercredi, «&nbsp;Jeunesse d'aujourd'hui&nbsp;»&nbsp;: 2 verres de vin rouge ou blanc à 18&nbsp;$, 2 cosmopolites à 15&nbsp;$ ou 2 Shirley Temple à 9&nbsp;$. Le jeudi, «&nbsp;Hound Dog&nbsp;»&nbsp;: 2 pintes d'Archibald à 18&nbsp;$, 2 gin bionique à 16&nbsp;$, 2 lever de soleil à 20&nbsp;$ ou 2 César saignant sans alcool à 10&nbsp;$. Ces prix concordent avec ceux du site le 2 novembre.</p>
<p><strong><a href="/sherbrooke/venues/4624">OMG Resto (1175, rue King Ouest)</a></strong> publie ses promotions à partir de 16&nbsp;h. La page d'accueil du site annonce du mardi au vendredi, mais la page des promotions ajoute le lundi, quand les bouteilles de vin sont à moitié prix. Appelez pour confirmer le lundi. Le mardi, un cheeseburger avec frites ou salade et une pinte de bière OMG coûtent 26&nbsp;$. Le mercredi, 28&nbsp;$ donne le choix entre des demi-côtes levées avec frites, un pichet de bière (Rubis Red, Blue Moon ou Coors Light) ou un pichet de sangria. Le jeudi, une planche de charcuteries coûte 30&nbsp;$. Le vendredi, le site offre la table d'hôte du moment avec une sélection de vin sans afficher de prix. Notre vérification d'octobre indiquait 30&nbsp;$, appelez pour confirmer.</p>
<p><strong><a href="/sherbrooke/venues/4693">Comme Chez Soi (875, rue Belvédère Sud)</a></strong> offre une table d'hôte à 30&nbsp;$ les lundis et mardis soir, selon la vérification de TodaysTab en octobre. Le site indique une ouverture sept soirs par semaine, de 16&nbsp;h à 22&nbsp;h&nbsp;30, mais ne mentionne pas cette promotion.</p>
<p><strong><a href="/sherbrooke/venues/4645">Brasserie Daniel Lapointe (2660, rue King Ouest)</a></strong> confirme sur son site la coquille de fruits de mer avec 10 crevettes à l'ail à 16,95&nbsp;$ le lundi. Notre vérification du 23 octobre ajoute des demi-côtes levées à 16,95&nbsp;$ le mardi et des crevettes à volonté à 25,95&nbsp;$ le jeudi dès 16&nbsp;h. Le site mentionne les demi-côtes du mardi et les crevettes à volonté du jeudi sans prix ni heure, alors appelez.</p>
<h2>Rue Léger et boulevard de Portland</h2>
<p>Nous donnons les rues plutôt qu'un quartier pour ces deux adresses, dont nous n'avons pas pu confirmer l'arrondissement.</p>
<p><strong><a href="/sherbrooke/venues/4640">Brasserie Seigneurie (14, rue Léger)</a></strong> tient un 3 à 7 du lundi au vendredi, au comptoir seulement. La bière en fût de 20&nbsp;oz coûte 7,75&nbsp;$ (Budweiser, Bud Light, Labatt 50) ou 9,00&nbsp;$ (Michelob, Stella Artois, Guinness, Corona et autres), taxes en sus. Les scotchs et cognacs sont à 20&nbsp;% de rabais les lundis et mardis. Les promotions du site sont des images. Les prix viennent de notre vérification du 23 octobre.</p>
<p><strong><a href="/sherbrooke/venues/4633">SHAKER Cuisine &amp; Mixologie (3050, boulevard de Portland, local N36)</a></strong> affiche, selon la vérification de TodaysTab en octobre, la bière en pinte de 20&nbsp;oz et le verre de vin à 7&nbsp;$ tous les jours de 11&nbsp;h&nbsp;30 à 17&nbsp;h. Les lundis et mardis dès 16&nbsp;h, les burgers et les tartares de 4&nbsp;oz sont à 17&nbsp;$. Le site de la succursale ne publie pas ces offres, alors appelez avant d'y aller.</p>
<h2>Rue King Est et rue Galt Est</h2>
<p>Deux adresses à l'est du centre-ville, plus pub que bar à cocktails, avec des pichets et des bières en fût à prix fixe.</p>
<p><strong><a href="/sherbrooke/venues/4637">Resto Bar Le Dauphin (1269, rue King Est)</a></strong> a un pichet de Bud, Bud Light, Michelob, Labatt 50 ou de sangria à 16&nbsp;$ du dimanche au mardi dès 16&nbsp;h. Le mercredi, 6&nbsp;$ donnent un César classique, un verre de Cliff 79 rouge ou blanc, ou une bière de 12&nbsp;oz (Rousse ou Michelob), en salle à manger seulement. Le site renvoie à une page de promotions sans prix ni jours. Le jeudi, il y a aussi des crevettes à volonté, selon notre vérification d'octobre. Ces prix viennent de notre vérification de fin octobre, appelez pour confirmer.</p>
<p><strong><a href="/sherbrooke/venues/4626">Resto Bar Le Figaro (1863, rue Galt Est)</a></strong> affiche la bière en fût de 20&nbsp;oz à 6,75&nbsp;$ jusqu'à 23&nbsp;h. Le mardi, la p'tite bière est à 6,10&nbsp;$ et le jeudi le pichet est à 16,50&nbsp;$ jusqu'à 23&nbsp;h. Les soirs du Canadien, les ailes sont à 0,87&nbsp;$ chacune, en paquet de 6. Toutes les taxes sont en sus. Le site du restaurant est en ligne, mais ses promotions sont des images que nous n'avons pas pu relire. Ces prix viennent de notre vérification du 20 octobre, alors appelez avant de partir.</p>
<h2>12e Avenue Nord</h2>
<p>La 12e Avenue Nord abrite un complexe avec deux adresses à rabais à la même porte, le 3000.</p>
<p><strong><a href="/sherbrooke/venues/4668">Pura Vida Bistro (3000, 12e Avenue Nord)</a></strong> sert des huîtres à 1&nbsp;$ chacune du lundi au samedi soir, selon notre vérification du 23 octobre. Un avis client de juillet 2026 mentionne ce prix. Le site du restaurant ne mentionne pas cette promotion et ferme le dimanche, alors appelez pour confirmer.</p>
<p><strong><a href="/sherbrooke/venues/4674">Golf Lounge Sherbrooke (3000, 12e Avenue Nord, bureau 200)</a></strong> propose des ailes de poulet à 1&nbsp;$ les soirs de match du Canadien. Côté étudiant, le mercredi donne 30&nbsp;% de rabais sur le golf simulé avec une carte étudiante valide. C'est la seule offre étudiante précise de notre liste, et le site du lieu ne la mentionne pas, selon la vérification d'octobre. Ces offres ne figurent pas sur la page d'accueil du site, alors appelez pour confirmer.</p>
<h2>Ce qui n'est pas sur cette liste</h2>
<p>Le répertoire RestoMontreal nomme sous «&nbsp;5 à 7&nbsp;» à Sherbrooke Guacamole y Tequila, La Buvette du Centro, La Microdistillerie, La Cage et Café Bla-Bla, sans détailler les rabais. Nous n'avons aucune offre récente et datée pour ces adresses, donc nous ne les listons pas. Le Resto-Bar Chez Stanley (1180, rue King Est) affiche sur son site une fermeture temporaire pour rénovations, et nous avons retiré son rabais du jeudi. Le Minton Café (2800, rue Alice-Girard) a un «&nbsp;jeudi 5 à 7&nbsp;» dans nos données, mais nous n'avons pu confirmer ni l'offre ni les heures, que des répertoires donnent jusqu'à 17&nbsp;h. Le Circa Lounge Privé (128, rue Wellington Sud) a une offre de fin de semaine dans nos données, mais nous n'avons trouvé aucune source récente. À Lennoxville, le Golden Lion Pub et Le Lion d'Or n'ont aucun rabais confirmé chez nous.</p>
<h2>Questions fréquentes</h2>
<h3>À quelle heure commence le happy hour à Sherbrooke&nbsp;?</h3>
<p>Il n'y a pas d'heure unique. Au 31 octobre 2026, la Brasserie Seigneurie offre son 3 à 7 de 15&nbsp;h à 19&nbsp;h, le Vintage 5080 de 17&nbsp;h&nbsp;30 à 19&nbsp;h&nbsp;30 du mardi au jeudi, et le Dauphin, OMG Resto et SHAKER commencent à 16&nbsp;h certains jours.</p>
<h3>Quel est le prix affiché le plus bas pour une bière en fût à Sherbrooke&nbsp;?</h3>
<p>Selon notre vérification du 20 octobre, le Resto Bar Le Figaro affiche la bière en fût de 20&nbsp;oz à 6,75&nbsp;$ jusqu'à 23&nbsp;h, taxes en sus. La Brasserie Seigneurie suit à 7,75&nbsp;$ de 15&nbsp;h à 19&nbsp;h en semaine, au comptoir seulement. Ces prix sont ceux des établissements, alors appelez pour confirmer.</p>
<h3>Y a-t-il un 5 à 7 le mercredi à Sherbrooke&nbsp;?</h3>
<p>Oui. Le Vintage 5080 tient son 5 à 7 «&nbsp;Jeunesse d'aujourd'hui&nbsp;» le mercredi de 17&nbsp;h&nbsp;30 à 19&nbsp;h&nbsp;30, avec 2 verres de vin à 18&nbsp;$ ou 2 cosmopolites à 15&nbsp;$. Le Dauphin offre aussi un César, un verre de vin ou une bière de 12&nbsp;oz à 6&nbsp;$ en salle à manger le mercredi.</p>
<h3>Quels bars de Sherbrooke ont des rabais les soirs de match du Canadien&nbsp;?</h3>
<p>Trois adresses selon nos vérifications d'octobre&nbsp;: le Golf Lounge (ailes à 1&nbsp;$), la Taverne Alexandre (pichet à 22&nbsp;$ et hot dog à 11&nbsp;$, taxes incluses) et le Figaro (ailes à 0,87&nbsp;$ chacune, en paquet de 6, taxes en sus). Appelez avant un match pour confirmer.</p>
<h3>Y a-t-il des rabais pour les étudiants à Sherbrooke&nbsp;?</h3>
<p>Notre base en compte un seul de précis dans cette liste&nbsp;: 30&nbsp;% de rabais sur le golf simulé le mercredi au Golf Lounge, avec une carte étudiante valide. Un café du centre-ville affiche aussi 10&nbsp;% aux étudiants, mais ce n'est pas un rabais d'alcool. Appelez le Golf Lounge pour confirmer.</p>
<h3>Quels jours trouve-t-on le plus de rabais&nbsp;?</h3>
<p>Le jeudi. Huit des 13 adresses de cette liste ont une offre le jeudi&nbsp;: le Vintage 5080, OMG Resto, Le King Hall, le Figaro, la Brasserie Seigneurie, le Dauphin (crevettes à volonté), la Brasserie Daniel Lapointe et Méchant Steak. Selon nos vérifications au 31 octobre 2026, c'est aussi le soir où le Vintage 5080 tient son 5 à 7 «&nbsp;Hound Dog&nbsp;».</p>
<h3>Comment savoir si ces rabais sont à jour&nbsp;?</h3>
<p>Nous revérifions chaque offre chaque mois, avec une date par offre. Quand le site d'un établissement ne publie pas ses prix, nous écrivons «&nbsp;appelez pour confirmer&nbsp;». Les vérifications de cette liste datent du 2 novembre 2026. La page de la région est à jour plus souvent, et vous pouvez nous signaler une erreur.</p>
<h2>Voir plus de bonnes adresses</h2>
<p>Cette liste est un instantané. Pour l'état à jour, consultez la <a href="/sherbrooke">page de Sherbrooke</a>, parcourez les offres du <a href="/sherbrooke/thursday">jeudi</a>, du <a href="/sherbrooke/friday">vendredi</a> ou du <a href="/sherbrooke/wednesday">mercredi</a>, et <a href="/sherbrooke/submit">proposez un rabais</a> que nous avons manqué. Lisez aussi notre <a href="/sherbrooke/blog">blogue</a> et <a href="/sherbrooke/blog/how-we-verify-every-special">comment nous vérifions chaque rabais</a>.</p>
`,
  },
  {
    slug: "happy-hours-brossard",
    lang: "fr",
    category: "Guide",
    regions: ["brossard"],
    title: "Happy hours à Brossard 2026 : 14 adresses avec prix",
    metaDescription:
      "14 adresses de happy hour et de 5 à 7 à Brossard, avec prix affichés de 5,50 $ à 10 $, surtout du lundi au jeudi. Vérifiés par TodaysTab en octobre 2026.",
    publishedAt: "2026-11-02",
    excerpt:
      "À Brossard, 7 des 14 adresses de cette liste commencent leur offre de boisson entre 14 h et 17 h, dont L'Aurochs dès 14 h.",
    contentHtml: `
<p>Réponse rapide&nbsp;: à Brossard, le 5 à 7 se tient surtout de 16&nbsp;h à 19&nbsp;h, du lundi au jeudi. Les prix affichés pour un verre de bière, de vin ou un cocktail vont de 5,50&nbsp;$ à 10&nbsp;$, et L'Aurochs commence dès 14&nbsp;h, au Lounge. La majorité des adresses sont dans le Quartier DIX30. Cette liste compte 14 établissements.</p>
<p>Dernière vérification le 2 novembre 2026. Quand le site d'un établissement et nos données divergent, ou qu'il ne publie ni heures ni prix, nous le disons&nbsp;: appelez avant de vous déplacer. Nous revérifions la liste chaque mois.</p>
<h2>Les meilleures offres en un coup d'œil</h2>
<table><thead><tr><th>Établissement</th><th>Offre</th><th>Jours et heures</th><th>Prix</th><th>Quartier</th></tr></thead><tbody>
<tr><td><a href="/brossard/venues/1663">L'Aurochs Steakhouse</a></td><td>Happy hour au Lounge&nbsp;: vin, bière, cocktails</td><td>De 14&nbsp;h à 17&nbsp;h (tous les jours selon TodaysTab)</td><td>Cocktails dès 6&nbsp;$, vin 7&nbsp;$</td><td>Avenue des Lumières (DIX30)</td></tr>
<tr><td><a href="/brossard/venues/1667">ZIBO! Restaurant-Bar</a></td><td>Carte@6 au bar</td><td>Du lundi au jeudi, de 16&nbsp;h à 18&nbsp;h</td><td>6&nbsp;$</td><td>Avenue des Lumières (DIX30)</td></tr>
<tr><td><a href="/brossard/venues/3966">Vertigo Brossard</a></td><td>5 à 7&nbsp;: spiritueux maison, bière en fût, vin</td><td>Du lundi au jeudi (heures à confirmer)</td><td>5&nbsp;$ à 7&nbsp;$ selon TodaysTab</td><td>Solar Uniquartier</td></tr>
<tr><td><a href="/brossard/venues/3978">Randolph Pub Ludique DIX30</a></td><td>5 à 7 Chill&nbsp;: cocktail, pinte, poutine, nachos</td><td>Du lundi au mercredi, de 17&nbsp;h à 19&nbsp;h</td><td>7&nbsp;$ plus taxes</td><td>Promenade des Lanternes (DIX30)</td></tr>
<tr><td><a href="/brossard/venues/3985">Les Enfants Terribles</a></td><td>Rituel d'après travail&nbsp;: menu à boire, huîtres</td><td>Du lundi au jeudi, de 15&nbsp;h à 18&nbsp;h</td><td>Menu à boire 10&nbsp;$, huître 2&nbsp;$</td><td>Solar Uniquartier</td></tr>
<tr><td><a href="/brossard/venues/1664">Le Balthazar</a></td><td>Mercredi Lounge&nbsp;: Paloma ou Old Fashioned</td><td>Mercredi, de 16&nbsp;h à 2&nbsp;h</td><td>10&nbsp;$ (13&nbsp;$ au prix courant)</td><td>Promenade des Lanternes (DIX30)</td></tr>
<tr><td><a href="/brossard/venues/1212">Siam DIX30</a></td><td>Vins à moitié prix, sur place</td><td>Lundi et mardi soir, dès 16&nbsp;h</td><td>50&nbsp;% de rabais</td><td>Promenade des Lanternes (DIX30)</td></tr>
<tr><td><a href="/brossard/venues/1665">La Belle &amp; La Bœuf</a></td><td>Caesar du mercredi, martinis du vendredi</td><td>Mercredi et vendredi</td><td>Caesar 10&nbsp;$, martini 12&nbsp;$ selon TodaysTab</td><td>Avenue des Lumières (DIX30)</td></tr>
<tr><td><a href="/brossard/venues/1662">India Rosa DIX30</a></td><td>Table d'hôte du midi, 3 services</td><td>Du lundi au vendredi, de 11&nbsp;h&nbsp;30 à 14&nbsp;h</td><td>39&nbsp;$</td><td>Rue du Lux (DIX30)</td></tr>
</tbody></table>
<p>Selon la <a href="https://www.brossard.ca/vie-municipale/portrait-de-brossard/statistiques">Ville de Brossard</a>, la ville comptait 91&nbsp;525 habitants au recensement de 2021, en hausse de 6,8&nbsp;% depuis 2016. Selon les vérifications de TodaysTab au 31 octobre 2026, 27 des 87 établissements actifs de Brossard dans notre base affichent au moins une offre en cours, et 14 sont retenus ici. Sept d'entre eux ont une offre de boisson qui commence entre 14&nbsp;h et 17&nbsp;h&nbsp;: L'Aurochs à 14&nbsp;h, Les Enfants Terribles à 15&nbsp;h, ZIBO!, Houston, Le Balthazar et Siam à 16&nbsp;h, Randolph à 17&nbsp;h. Le départ à 16&nbsp;h est le plus courant, avec quatre adresses. Quatre de ces sept limitent l'offre au début de semaine (ZIBO!, Les Enfants Terribles, Randolph et Siam). Vertigo, dont les heures de 5 à 7 ne sont pas publiées, n'entre pas dans ce compte.</p>
<p>Nous regroupons les adresses par rue et par secteur commercial, faute de liste publiée par la Ville de Brossard qui rattache chaque adresse à l'un de ses secteurs.</p>
<h2>Avenue des Lumières et promenade des Lanternes (Quartier DIX30)</h2>
<p>Six adresses au cœur du Quartier DIX30, le grand centre commercial à l'angle des autoroutes 10 et 30.</p>
<p><strong><a href="/brossard/venues/1663">L'Aurochs Steakhouse (1720, avenue des Lumières, suite 5)</a></strong> affiche un happy hour de 14&nbsp;h à 17&nbsp;h au Lounge (1er étage, 18&nbsp;ans et plus). La page des promotions du site confirme ces heures et des cocktails dès 6&nbsp;$. Selon notre vérification d'octobre, l'offre vaut tous les jours&nbsp;: vin blanc, rosé ou rouge (sélection du jour) à 7&nbsp;$ le verre, bulles à 7,50&nbsp;$, bière au choix à 5,50&nbsp;$, Ginto Limoncello et Aurochs Sour à 8,50&nbsp;$, Apricot Maitai à 10&nbsp;$. Le mardi, le Mardi cellier offre 50&nbsp;% de rabais au Lounge du 1er étage (selon notre vérification, sur les bouteilles de vin mousseux sous 150&nbsp;$). Appelez pour confirmer les jours et les prix.</p>
<p><strong><a href="/brossard/venues/1667">ZIBO! Restaurant-Bar (1520, avenue des Lumières, nº 10)</a></strong> propose la Carte@6 du lundi au jeudi, de 16&nbsp;h à 18&nbsp;h&nbsp;: une sélection de bières, de vins, d'alcools de base et de mocktails à 6&nbsp;$, dans la section bar seulement. Le site de ZIBO! confirme l'offre.</p>
<p><strong><a href="/brossard/venues/1665">La Belle &amp; La Bœuf Burger Bar (1505, avenue des Lumières, suite 5)</a></strong> sert un Caesar à 10&nbsp;$ le mercredi, et un combo smash burger avec frites et Caesar à 10&nbsp;$ le même jour (une portion de frites par commande, offre non cumulable). Le vendredi, tous les martinis sont à 12&nbsp;$. Heures non précisées. Le site annonce un «&nbsp;Mercredi Smash classique&nbsp;» et un «&nbsp;Vendredi Martini&nbsp;» sans détail&nbsp;; les prix viennent de notre vérification du 1er novembre, appelez pour confirmer.</p>
<p><strong><a href="/brossard/venues/1664">Le Balthazar (100, promenade des Lanternes, suite 205)</a></strong> tient son Mercredi Lounge de 16&nbsp;h à 2&nbsp;h&nbsp;: un Paloma ou un Old Fashioned à 10&nbsp;$, au lieu de 13&nbsp;$. La page des promotions du Balthazar confirme l'offre.</p>
<p><strong><a href="/brossard/venues/3978">Randolph Pub Ludique DIX30 (150, promenade des Lanternes, local 210)</a></strong> offre le «&nbsp;5 à 7 Chill&nbsp;» à 7&nbsp;$ plus taxes. Selon la page Facebook du pub, il a lieu du lundi au mercredi, de 17&nbsp;h à 19&nbsp;h&nbsp;: cocktail Randolph (format régulier), pinte de Boréale, poutine classique ou nachos à partager. Le site de Randolph ne montre pas l'offre&nbsp;: appelez pour confirmer.</p>
<p><strong><a href="/brossard/venues/1212">Siam DIX30 (155, promenade des Lanternes, #210)</a></strong> met ses vins à 50&nbsp;% de rabais le lundi et le mardi soir, dès 16&nbsp;h, sur place seulement, hors jours fériés et occasions spéciales (Noël, Saint-Valentin, Pâques). Le site annonce «&nbsp;tous nos vins&nbsp;», mais une autre section parle d'une sélection&nbsp;: demandez ce qui est inclus.</p>
<h2>Rue du Lux et boulevard Leduc (Quartier DIX30)</h2>
<p>Un resto grill, une table indienne et un centre de surf intérieur avec son resto-bar.</p>
<p><strong><a href="/brossard/venues/3979">Houston Avenue Bar &amp; Grill (1080, rue du Lux, local 15)</a></strong> annonce sur son site un happy hour du lundi au vendredi, de 16&nbsp;h à 19&nbsp;h, sans publier les articles ni les prix. Nous ne citons donc aucun prix de boisson. Le site annonce aussi un menu Steak &amp; Date et des «&nbsp;Raw Wednesdays&nbsp;» sans prix ni détail. Selon notre vérification du 23 octobre, le menu Steak &amp; Date coûte 49&nbsp;$ par personne le lundi et le mardi, et les assiettes de tartares et d'huîtres sont en promotion le mercredi, de 16&nbsp;h à 19&nbsp;h (nourriture seulement). Appelez pour confirmer.</p>
<p><strong><a href="/brossard/venues/1662">India Rosa DIX30 (1000, rue du Lux)</a></strong> offre la table d'hôte du midi en trois services à 39&nbsp;$, du lundi au vendredi, de 11&nbsp;h&nbsp;30 à 14&nbsp;h, hors jours fériés (prix confirmé sur le site). Selon notre vérification du 2 novembre, le mimosa du brunch est à 7&nbsp;$ jusqu'à midi, le samedi et le dimanche (prix non publié sur le site).</p>
<p><strong><a href="/brossard/venues/3999">Oasis Surf et Le Turf (9520, boulevard Leduc)</a></strong> est un centre de surf intérieur avec un resto-bar, Le Turf. Selon notre vérification du 24 octobre&nbsp;: tacos à 10&nbsp;$ le lundi, steak frites à 25&nbsp;$ et bouteilles de vin à moitié prix le mercredi, pichet de Dos Equis à 20&nbsp;$ et petits nachos à 10&nbsp;$ le jeudi, poulet jerk à 25&nbsp;$ le vendredi, repas d'enfant à 5&nbsp;$ le dimanche avec un repas d'adulte. Heures non précisées et site non vérifié&nbsp;: appelez pour confirmer.</p>
<h2>Solar Uniquartier (rue de l'Éclipse et avenue de l'Équinoxe)</h2>
<p>Trois adresses de ce secteur, dont un bar-restaurant avec stationnement gratuit.</p>
<p><strong><a href="/brossard/venues/3966">Vertigo Brossard (3700, rue de l'Éclipse)</a></strong> tient un 5 à 7 du lundi au jeudi. Selon notre vérification d'octobre, les spiritueux maison sont à 5&nbsp;$, la bière en fût à 7&nbsp;$ et les verres de vin sélectionnés à 7&nbsp;$, et une sélection de plats est à moitié prix à partir de 21&nbsp;h, du jeudi au samedi. Le site de Vertigo ne publie ni les heures ni les prix&nbsp;: appelez pour confirmer.</p>
<p><strong><a href="/brossard/venues/3985">Les Enfants Terribles (100, avenue de l'Équinoxe)</a></strong> propose un rituel d'après travail du lundi au jeudi, de 15&nbsp;h à 18&nbsp;h&nbsp;: huîtres à 2&nbsp;$ l'unité et menu à boire à 10&nbsp;$. Le jeudi, les martinis sont à 10&nbsp;$ pendant la même plage.</p>
<p><strong><a href="/brossard/venues/3975">Chez Lionel (2000, rue de l'Éclipse)</a></strong> sert un menu du midi en trois services (entrée, plat et dessert du jour) à 42&nbsp;$, de 11&nbsp;h&nbsp;30 à 15&nbsp;h, selon notre vérification du 24 octobre. La page du restaurant ne mentionne pas ce menu&nbsp;: appelez pour confirmer.</p>
<h2>Boulevard Taschereau</h2>
<p>Deux adresses sur le boulevard Taschereau, une pizzeria et un buffet.</p>
<p><strong><a href="/brossard/venues/1668">Regina Pizzeria (7681, boulevard Taschereau)</a></strong> met toutes ses bouteilles de vin à 50&nbsp;% de rabais le mercredi, selon le site du restaurant. Le restaurant ouvre à 16&nbsp;h le lundi et le samedi, alors vérifiez les heures avant de partir.</p>
<p><strong><a href="/brossard/venues/1672">Séoul Yokoso (7400, boulevard Taschereau)</a></strong> affiche un buffet à volonté de grillades coréennes et de sushis&nbsp;: 44,99&nbsp;$ pour un adulte du lundi au jeudi soir (de 17&nbsp;h à 22&nbsp;h), 48,99&nbsp;$ le vendredi soir et la fin de semaine, 30,99&nbsp;$ le midi du samedi et du dimanche (de 11&nbsp;h&nbsp;30 à 14&nbsp;h&nbsp;30). Prix confirmés sur le site.</p>
<h2>Ce qui n'est pas sur cette liste</h2>
<p>Le guide de Restaurants Brossard, qui ne porte aucune date de mise à jour, mentionne un happy hour chez <a href="/brossard/venues/3974">Enoteca Monza (1505, avenue des Lumières, suite 10)</a> et <a href="/brossard/venues/3973">Un Vin de Folie (1620, avenue des Lumières)</a>, sans heures ni prix. <a href="/brossard/venues/3964">Jack Saloon (1720, avenue des Lumières)</a> et <a href="/brossard/venues/1216">McKibbin's Irish Pub (1705, avenue des Lumières)</a> figurent dans nos données sans offre vérifiée. <a href="/brossard/venues/1673">Le Mìle Public House (150, promenade des Lanternes, local 5)</a> annonce un 5 à 7 et un menu du midi, mais sans prix. <a href="/brossard/venues/3967">Chicane Resto Bar chez Goplex (8505, boulevard Taschereau)</a> propose du karting à 24&nbsp;$ le lundi et le mardi (page des promotions du site), mais aucune offre de boisson&nbsp;; son combo à 62&nbsp;$ prend fin le 1er décembre 2026. Le Balthazar affiche aussi un «&nbsp;spécial 4 à 7&nbsp;» dans notre base, sous notre seuil de fiabilité&nbsp;: nous ne le citons donc pas.</p>
<h2>Questions fréquentes</h2>
<h3>À quelle heure commence le 5 à 7 à Brossard&nbsp;?</h3><p>La plupart des offres tournent autour de 16&nbsp;h à 19&nbsp;h. ZIBO! propose la Carte@6 de 16&nbsp;h à 18&nbsp;h, Randolph son 5 à 7 Chill de 17&nbsp;h à 19&nbsp;h, Les Enfants Terribles de 15&nbsp;h à 18&nbsp;h. L'Aurochs commence plus tôt, de 14&nbsp;h à 17&nbsp;h, au Lounge du 1er étage.</p>
<h3>Quels sont les prix du 5 à 7 à Brossard&nbsp;?</h3><p>Les prix affichés varient selon l'établissement. La Carte@6 de ZIBO! est à 6&nbsp;$, du lundi au jeudi, de 16&nbsp;h à 18&nbsp;h, au bar seulement. Le Balthazar sert un Paloma ou un Old Fashioned à 10&nbsp;$ le mercredi, et L'Aurochs affiche des cocktails dès 6&nbsp;$ au Lounge. Ces prix sont publiés sur les sites des établissements.</p>
<h3>Y a-t-il un happy hour le lundi à Brossard&nbsp;?</h3><p>Oui. Le lundi, ZIBO! (de 16&nbsp;h à 18&nbsp;h) et Les Enfants Terribles (de 15&nbsp;h à 18&nbsp;h) affichent une offre de boisson. Randolph tient son 5 à 7 Chill de 17&nbsp;h à 19&nbsp;h, selon sa page Facebook. Siam met ses vins à 50&nbsp;% de rabais dès 16&nbsp;h, sur place seulement. Appelez pour confirmer avant de vous déplacer.</p>
<h3>Quelle offre dure tard le soir à Brossard&nbsp;?</h3><p>Le Mercredi Lounge du Balthazar dure de 16&nbsp;h à 2&nbsp;h, avec un Paloma ou un Old Fashioned à 10&nbsp;$ au lieu de 13&nbsp;$, selon la page des promotions du bar. Selon la vérification de TodaysTab en octobre, Vertigo met une sélection de plats à moitié prix dès 21&nbsp;h, du jeudi au samedi. Appelez pour confirmer.</p>
<h3>Y a-t-il un 5 à 7 le dimanche à Brossard&nbsp;?</h3><p>Dans notre liste, seul L'Aurochs affiche une offre de boisson tous les jours selon notre vérification d'octobre, de 14&nbsp;h à 17&nbsp;h, au Lounge du 1er étage. Les autres 5 à 7 vont du lundi au vendredi. Selon notre vérification du 2 novembre, India Rosa DIX30 sert un mimosa à 7&nbsp;$ au brunch, le dimanche, jusqu'à midi. Appelez pour confirmer.</p>
<h3>Où manger un menu du midi à prix fixe à Brossard&nbsp;?</h3><p>India Rosa DIX30 sert une table d'hôte en trois services à 39&nbsp;$, du lundi au vendredi, de 11&nbsp;h&nbsp;30 à 14&nbsp;h, hors jours fériés, selon son site. Chez Lionel, rue de l'Éclipse, affiche un menu du midi en trois services à 42&nbsp;$, de 11&nbsp;h&nbsp;30 à 15&nbsp;h, selon la vérification de TodaysTab en octobre. Appelez pour confirmer.</p>
<h3>Comment savoir si ces offres sont à jour&nbsp;?</h3><p>Chaque offre a été revue entre le 23 octobre et le 2 novembre 2026, et nous disons quand le site de l'établissement ne la montre pas. Nous revérifions la liste chaque mois. Les prix peuvent changer sans préavis&nbsp;: appelez avant de vous déplacer.</p>
<h2>Voir plus de bonnes adresses</h2>
<p>Cette liste est un instantané du 2 novembre 2026&nbsp;; les pages en direct sont à jour. Voir toutes les offres sur <a href="/brossard">la page de Brossard</a>, celles du <a href="/brossard/monday">lundi</a>, du <a href="/brossard/wednesday">mercredi</a> et du <a href="/brossard/thursday">jeudi</a>, ou lire <a href="/brossard/blog">tous nos guides</a>. Vous connaissez une offre qui manque&nbsp;? <a href="/brossard/submit">Proposez-la ici</a>. Notre méthode est expliquée dans <a href="/brossard/blog/how-we-verify-every-special">comment nous vérifions chaque offre</a>.</p>
`,
  },
  {
    slug: "draught-beer-prices-kelowna",
    category: "Guide",
    regions: ["kelowna"],
    title: "Kelowna Beer Deals 2026: From $3.75, by the Ounce",
    metaDescription:
      "Kelowna beer deals for December 2026: 20 draught prices compared by the ounce, from $3.75 for 14 oz to $6 pints, with times and BC's $5 floor.",
    publishedAt: "2026-12-14",
    excerpt: "Twenty Kelowna area draught deals compared by the ounce, starting at about 27 cents.",
    contentHtml: `
<p>Quick answer: the lowest draught price per ounce we found around Kelowna is Original Joe's $3.75 for 14 oz, about 27 cents, from 4-5 PM and 8-9 PM, among prices with a listed glass size. For a full 20 oz pint, Erica Jane charges $6. British Columbia's legal floor is $5 for that pint, before tax.</p>
<p>Last verified December 14, 2026, against each venue's own website or menu. Prices are before tax. Confirm before you go.</p>
<h2>20 draught deals compared by the ounce</h2>
<p>Glass sizes around town run from 315 ml to 20 oz, so the sticker price alone misleads. We divided each price by its glass size. Across the 20 places below, the middle deal costs about 35 cents an ounce, and 10 come in at 33 cents or less.</p>
<table><thead><tr><th>Venue</th><th>Price and size</th><th>Per ounce</th><th>When</th></tr></thead><tbody>
<tr><td><a href="/kelowna/venues/132">Original Joe's Pandosy</a></td><td>$3.75, 14 oz</td><td>27 cents</td><td>Every day 4-5 PM and 8-9 PM</td></tr>
<tr><td><a href="/kelowna/venues/8985">Original Joe's West Kelowna</a></td><td>$3.75, 14 oz</td><td>27 cents</td><td>Every day 4-5 PM and 8-9 PM</td></tr>
<tr><td><a href="/kelowna/venues/33">Erica Jane</a></td><td>$6.00, 20 oz</td><td>30 cents</td><td>All day Monday; 2-5 PM daily; 9-11 PM Sunday to Wednesday</td></tr>
<tr><td><a href="/kelowna/venues/45">Turtle Bay Pub</a></td><td>$5.00, 16 oz</td><td>31 cents</td><td>Daily 2-5 PM and 9 PM to close</td></tr>
<tr><td><a href="/kelowna/venues/38">Whiski-Jack's Pub</a></td><td>$5.00, 16 oz</td><td>31 cents</td><td>Daily 2-5 PM and 8 PM to close</td></tr>
<tr><td><a href="/kelowna/venues/155">The Office Brewery</a></td><td>$5.00, 16 oz</td><td>31 cents</td><td>Monday to Friday, 2-5 PM</td></tr>
<tr><td><a href="/kelowna/venues/150">Pretty Not Bad</a></td><td>$3.88, 12 oz</td><td>32 cents</td><td>Daily 4-5 PM and 10-11 PM; all day Sunday</td></tr>
<tr><td><a href="/kelowna/venues/9132">Frankie We Salute You</a></td><td>$6.00, 18 oz</td><td>33 cents</td><td>Tuesday to Saturday, 3-5 PM</td></tr>
<tr><td><a href="/kelowna/venues/39">Turtle Jack's</a></td><td>$6.00, 18 oz</td><td>33 cents</td><td>Mondays</td></tr>
<tr><td><a href="/kelowna/venues/40">Sammy J's</a></td><td>$6.00, 18 oz</td><td>33 cents</td><td>Every day 3-6 PM and 9 PM to close</td></tr>
<tr><td><a href="/kelowna/venues/9082">Shore Line Brewing</a></td><td>$5.50, 16 oz</td><td>34 cents</td><td>Monday to Thursday 3-5 PM; from 8 PM Sunday and Monday, 9 PM Tuesday to Saturday</td></tr>
<tr><td><a href="/kelowna/venues/35">Leopold's Tavern</a></td><td>$7.00, 20 oz</td><td>35 cents</td><td>All day Monday; 2-5 PM daily</td></tr>
<tr><td><a href="/kelowna/venues/131">Montana's</a></td><td>$4.99, 14 oz</td><td>36 cents</td><td>Every day</td></tr>
<tr><td><a href="/kelowna/venues/12">Cactus Club Banks Road</a></td><td>$5.00, 14 oz</td><td>36 cents</td><td>Every day 2-5 PM and 9 PM to close</td></tr>
<tr><td><a href="/kelowna/venues/20">JOEY Kelowna</a></td><td>$5.00, 14 oz</td><td>36 cents</td><td>Every day 3-6 PM; 9 PM to close Sunday to Thursday, 10 PM Friday and Saturday</td></tr>
<tr><td><a href="/kelowna/venues/135">The Canadian Brewhouse</a></td><td>$3.99, 315 ml</td><td>36 cents</td><td>Monday to Saturday 2-6 PM and 9 PM to close</td></tr>
<tr><td><a href="/kelowna/venues/9068">Copper Brewing Co.</a></td><td>$6.00, 16 oz</td><td>38 cents</td><td>Monday to Thursday 3-6 PM; Saturday 7-10 PM</td></tr>
<tr><td><a href="/kelowna/venues/9081">Bar One</a></td><td>$6.00, 16 oz</td><td>38 cents</td><td>Fridays; Thursday and Saturday 4 PM to close</td></tr>
<tr><td><a href="/kelowna/venues/9135">Table Nineteen</a></td><td>$6.50, 16 oz</td><td>41 cents</td><td>Every day 3-6 PM</td></tr>
<tr><td><a href="/kelowna/venues/3">Earls</a></td><td>$5.25, 12 oz</td><td>44 cents</td><td>Every day 3-6 PM and 9 PM to close</td></tr>
</tbody></table>
<h2>Pubs, breweries and local spots in Kelowna</h2>
<p>These are pubs, breweries and local favourites, from downtown to the Landmark District and the Mission.</p>
<ul>
<li><strong><a href="/kelowna/venues/33">Erica Jane</a> (1187 Sunset Dr)</strong>: $6.00 for 20 oz, about 30 cents an ounce. All day Monday; 2-5 PM daily; 9-11 PM Sunday to Wednesday. House pints.</li>
<li><strong><a href="/kelowna/venues/155">The Office Brewery</a> (890 Clement Ave)</strong>: $5.00 for 16 oz, about 31 cents an ounce. Monday to Friday, 2-5 PM. A 20 oz pour is $7.</li>
<li><strong><a href="/kelowna/venues/150">Pretty Not Bad</a> (740 Clement Ave)</strong>: $3.88 for 12 oz, about 32 cents an ounce. Daily 4-5 PM and 10-11 PM; all day Sunday. House lager, hazy or sour.</li>
<li><strong><a href="/kelowna/venues/9132">Frankie We Salute You</a> (1717 Harvey Ave)</strong>: $6.00 for 18 oz, about 33 cents an ounce. Tuesday to Saturday, 3-5 PM. All beers.</li>
<li><strong><a href="/kelowna/venues/9082">Shore Line Brewing</a> (3477 Lakeshore Rd)</strong>: $5.50 for 16 oz, about 34 cents an ounce. Monday to Thursday 3-5 PM; from 8 PM Sunday and Monday, 9 PM Tuesday to Saturday. Select draught.</li>
<li><strong><a href="/kelowna/venues/35">Leopold's Tavern</a> (279 Bernard Ave)</strong>: $7.00 for 20 oz, about 35 cents an ounce. All day Monday; 2-5 PM daily. Leo's Lager, dine-in.</li>
<li><strong><a href="/kelowna/venues/9068">Copper Brewing Co.</a> (1851 Kirschner Rd)</strong>: $6.00 for 16 oz, about 38 cents an ounce. Monday to Thursday 3-6 PM; Saturday 7-10 PM. Taps 1 to 8.</li>
<li><strong><a href="/kelowna/venues/9135">Table Nineteen</a> (3200 Via Centrale)</strong>: $6.50 for 16 oz, about 41 cents an ounce. Every day 3-6 PM. Dine-in; Stella Artois excluded.</li>
</ul>
<h2>Restaurant chains</h2>
<p>Chain prices can differ by location, so these are the figures listed for Kelowna or on the chain's own menu.</p>
<ul>
<li><strong><a href="/kelowna/venues/132">Original Joe's Pandosy</a> (2728 Pandosy St)</strong>: $3.75 for 14 oz, about 27 cents an ounce. Every day 4-5 PM and 8-9 PM. Blonde lager or red ale, dine-in.</li>
<li><strong><a href="/kelowna/venues/131">Montana's</a> (1500 Banks Rd)</strong>: $4.99 for 14 oz, about 36 cents an ounce. Every day. Domestic beers. Premium beers are $5.99.</li>
<li><strong><a href="/kelowna/venues/12">Cactus Club Banks Road</a> (1575 Banks Rd)</strong>: $5.00 for 14 oz, about 36 cents an ounce. Every day 2-5 PM and 9 PM to close. Longboard Lager, dine-in.</li>
<li><strong><a href="/kelowna/venues/20">JOEY Kelowna</a> (2475 Highway 97)</strong>: $5.00 for 14 oz, about 36 cents an ounce. Every day 3-6 PM; 9 PM to close Sunday to Thursday, 10 PM Friday and Saturday. Red Truck lager, in the lounge, bar and patio.</li>
<li><strong><a href="/kelowna/venues/135">The Canadian Brewhouse</a> (3030 Pandosy St)</strong>: $3.99 for 315 ml, about 36 cents an ounce. Monday to Saturday 2-6 PM and 9 PM to close. Stein of Bud Light, dine-in, chain-wide menu.</li>
<li><strong><a href="/kelowna/venues/9081">Bar One</a> (2130 Harvey Ave)</strong>: $6.00 for 16 oz, about 38 cents an ounce. Fridays; Thursday and Saturday 4 PM to close. House draft, dine-in.</li>
<li><strong><a href="/kelowna/venues/3">Earls</a> (211 Bernard Ave)</strong>: $5.25 for 12 oz, about 44 cents an ounce. Every day 3-6 PM and 9 PM to close. $3 off Rhino draught, listed at $8.25.</li>
</ul>
<h2>West Kelowna and Lake Country</h2>
<p>Across the bridge and up the lake, these are the listed draught deals.</p>
<ul>
<li><strong><a href="/kelowna/venues/8985">Original Joe's West Kelowna</a> (3000 Louie Dr, West Kelowna)</strong>: $3.75 for 14 oz, about 27 cents an ounce. Every day 4-5 PM and 8-9 PM. Blonde lager or red ale, dine-in.</li>
<li><strong><a href="/kelowna/venues/45">Turtle Bay Pub</a> (2850 Woodsdale Rd, Lake Country)</strong>: $5.00 for 16 oz, about 31 cents an ounce. Daily 2-5 PM and 9 PM to close. Select taps, including PBR, Phillips and Lighthouse.</li>
<li><strong><a href="/kelowna/venues/38">Whiski-Jack's Pub</a> (2442 Drought Rd, West Kelowna)</strong>: $5.00 for 16 oz, about 31 cents an ounce. Daily 2-5 PM and 8 PM to close. House draft and a winter ale.</li>
<li><strong><a href="/kelowna/venues/39">Turtle Jack's</a> (2569 Dobbin Rd, West Kelowna)</strong>: $6.00 for 18 oz, about 33 cents an ounce. Mondays. Molson Canadian or Coors Light, participating locations.</li>
<li><strong><a href="/kelowna/venues/40">Sammy J's</a> (525 Highway 97, West Kelowna)</strong>: $6.00 for 18 oz, about 33 cents an ounce. Every day 3-6 PM and 9 PM to close. Sammy's Lager, dine-in. A 14 oz sleeve is $5.</li>
</ul>
<h2>Where to drink late</h2>
<p>Late windows are where a lot of these deals hide. Whiski-Jack's starts again at 8 PM. <a href="/kelowna/venues/45">Turtle Bay Pub</a>, <a href="/kelowna/venues/12">Cactus Club</a>, <a href="/kelowna/venues/40">Sammy J's</a>, <a href="/kelowna/venues/3">Earls</a> and <a href="/kelowna/venues/135">The Canadian Brewhouse</a> run a second window from 9 PM to close. <a href="/kelowna/venues/33">Erica Jane</a> does $6 pints from 9 to 11 PM Sunday to Wednesday. <a href="/kelowna/venues/150">Pretty Not Bad</a> has a 10-11 PM hour. <a href="/kelowna/venues/35">Leopold's</a> lists a $5 Leo's Lager from 11 PM to close every night; that page does not give a glass size.</p>
<h2>All day Monday and Sunday</h2>
<p>Monday is the easiest day. Erica Jane and Leopold's run their happy hour all day, Turtle Jack's pours 18 oz for $6, <a href="/kelowna/venues/9130">DunnEnzies in the Mission</a> takes $1 off pints all day, and <a href="/kelowna/venues/9129">Curious Cafe</a> takes $2 off all taps all day. On Sunday, Pretty Not Bad keeps its $3.88 house beer going all day. See <a href="/kelowna/monday">today's Monday list</a> and <a href="/kelowna/sunday">Sunday list</a>.</p>
<h2>Deals that do not list a glass size</h2>
<p>These have a price but no size, so we left them out of the comparison.</p>
<ul>
<li><a href="/kelowna/venues/31">BNA Brewing</a> (1250 Ellis St): $5.49 BNA Lite or XPA and $5.99 for other BNA beers, daily 4-6 PM.</li>
<li><a href="/kelowna/venues/9138">Bernie's Supper Club</a> (353 Bernard Ave): $5 happy hour beers, daily 4-6 PM.</li>
<li><a href="/kelowna/venues/9087">Neighbour's Pub</a> (3099 Shannon Lake Rd): $6 draft, 2-5 PM.</li>
<li><a href="/kelowna/venues/330">Brandt's Creek Pub</a> (435 Glenmore Rd): $6 house brew sleeves on Tuesday, Thursday and Friday.</li>
</ul>
<h2>Money off instead of a set price</h2>
<ul>
<li><a href="/kelowna/venues/9130">DunnEnzies Mission</a> (4638 Lakeshore Rd): $1 off pints, daily 3-5 PM.</li>
<li><a href="/kelowna/venues/9129">Curious Cafe</a> (1423 Ellis St): $2 off taps, Tuesday to Saturday 2-5 PM.</li>
<li><a href="/kelowna/venues/338">Kelowna Beer Institute</a> (1346 Water St): $2 off craft beer, Monday to Friday 3-6 PM and 9-11 PM.</li>
</ul>
<h2>The legal floor, and what you pay at the till</h2>
<p>For draught servings under 50 oz, licensed venues cannot charge less than 25 cents an ounce before tax. That works out to $3 for a 12 oz sleeve and $5 for a 20 oz pint. The source is the province's <a href="https://www2.gov.bc.ca/assets/gov/employment-business-and-economic-development/business-management/liquor-regulation-licensing/guides-and-manuals/foodprimary-handbook.pdf">food primary licence handbook</a>, May 2026. The cheapest deal above, at about 27 cents, sits close to that line.</p>
<p>Tax comes on top. Liquor carries <a href="https://www2.gov.bc.ca/gov/content/taxes/sales-taxes/pst/publications/food-beverage-service-providers-retail-liquor-sellers">10% provincial sales tax</a> plus 5% GST, so a $5 beer costs $5.75 before any tip.</p>
<h2>Same $5, different glass</h2>
<table><thead><tr><th>Glass for $5</th><th>Per ounce</th></tr></thead><tbody>
<tr><td>12 oz</td><td>42 cents</td></tr><tr><td>14 oz</td><td>36 cents</td></tr><tr><td>16 oz</td><td>31 cents</td></tr><tr><td>18 oz</td><td>28 cents</td></tr><tr><td>20 oz</td><td>25 cents, the legal floor</td></tr></tbody></table>
<p>Ask what size the glass is before you order. "Sleeve" and "pint" do not mean the same amount everywhere.</p>
<h2>How we checked</h2>
<p>Each price was read from the venue's or chain's own page on December 14, 2026. This is a selection, not every bar in Kelowna: places that publish no price are not here, and a menu at the bar can be newer than the website. Per-ounce figures use the 28.4 ml ounce in the provincial handbook.</p>
<h2>Questions people ask</h2>
<h3>Where is the cheapest beer in Kelowna?</h3>
<p>By the ounce, the lowest we found is Original Joe's blonde lager or red ale at $3.75 for 14 oz, about 27 cents, during Power Hour from 4-5 PM and 8-9 PM. Both the Pandosy Street and West Kelowna locations list it, dine-in.</p>
<h3>Where can I get a 20 oz pint deal in Kelowna?</h3>
<p>Erica Jane lists $6 house pints all day Monday, 2-5 PM daily and 9-11 PM Sunday to Wednesday. Leopold's lists a 20 oz Leo's Lager at $7 all day Monday and 2-5 PM daily.</p>
<h3>What is the minimum price of a pint in BC?</h3>
<p>$5 before tax for a 20 oz draught pint, and $3 for a 12 oz sleeve. The province sets a floor of 25 cents an ounce for draught servings under 50 oz.</p>
<h3>Is there a late night happy hour in Kelowna?</h3>
<p>Yes. Turtle Bay Pub, Cactus Club, Sammy J's, Earls and The Canadian Brewhouse list a window from 9 PM to close. Whiski-Jack's starts at 8 PM, and Leopold's has a $5 lager from 11 PM.</p>
<h3>Which beer deals run on Monday?</h3>
<p>Erica Jane and Leopold's run happy hour all day Monday. Turtle Jack's in West Kelowna pours 18 oz for $6, and DunnEnzies Mission takes $1 off pints all day.</p>
<h3>How current are these prices?</h3>
<p>We read each venue's own page on December 14, 2026. Prices change, so confirm before you go and check the live Kelowna page for today.</p>
<p>More deals: <a href="/kelowna">today in Kelowna</a>, the <a href="/kelowna/blog/happy-hours-kelowna-2026">Kelowna happy hour guide</a>, <a href="/kelowna/blog/best-wing-nights-kelowna">wing nights by day</a>, <a href="/kelowna/friday">Friday</a>. Own a venue with a different price? <a href="/kelowna/submit">Tell us</a>.</p>
`,
  },
];

// A post with no `regions` is region-agnostic and visible everywhere; a post
// with `regions` is only visible under one of those region slugs -- see the
// BlogPost.regions comment for why this check exists at all.
function isVisibleInRegion(post: BlogPost, regionSlug: string): boolean {
  return post.regions === undefined || post.regions.includes(regionSlug);
}

// A region-agnostic post (no `regions`) still renders under every region's /blog so visitors never
// leave their region, but Google must see ONE copy. Until 2026-11-28 each of the ~98 copies declared
// itself canonical and all were in the sitemap; Search Console listed them as "Crawled - currently
// not indexed". Every copy now points its canonical here, and only this copy goes in the sitemap.
export const SITE_WIDE_POST_HOME_REGION = "kelowna";

export function blogCanonicalPath(post: BlogPost, regionSlug: string): string {
  const home = post.regions === undefined ? SITE_WIDE_POST_HOME_REGION : regionSlug;
  return `/${home}/blog/${post.slug}`;
}

// Whether this region's copy of the post belongs in the sitemap (only the canonical copy does).
export function isCanonicalBlogCopy(post: BlogPost, regionSlug: string): boolean {
  return blogCanonicalPath(post, regionSlug) === `/${regionSlug}/blog/${post.slug}`;
}

export function getBlogPost(slug: string, regionSlug: string): BlogPost | undefined {
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post || !isVisibleInRegion(post, regionSlug)) return undefined;
  return post;
}

// The date search engines should treat this post as last changed on.
export function blogLastModified(post: BlogPost): Date {
  return new Date(post.updatedAt ?? post.publishedAt);
}

export function getBlogPostsForRegion(regionSlug: string): BlogPost[] {
  return BLOG_POSTS.filter((p) => isVisibleInRegion(p, regionSlug));
}

// Whether a guide was written for this region. A region without one lists only the site-wide post,
// whose canonical copy lives under Kelowna, so its /blog index is a near-empty page: it is served
// noindex and left out of the sitemap (2026-12-17). It also decides which regions get an RSS feed.
export function hasOwnBlogPosts(regionSlug: string): boolean {
  return BLOG_POSTS.some((p) => p.regions?.includes(regionSlug));
}

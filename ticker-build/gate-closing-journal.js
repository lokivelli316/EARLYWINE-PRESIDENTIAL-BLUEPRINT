/* GATE CLOSING — SEALED EVIDENCE JOURNAL (gc-journal/1)
 * GENERATED deterministically from the journal JSON. Last scraper row: FETCH-002819 @ 2027-01-01T08:37:59.917Z.
 * DO NOT EDIT BY HAND. Append via the engine (appendEvent). Hash chain: 83 events, head db8a7f131d44d1f5f12a0f8261db8f3cda076284a08b2aea26ab11cf4a84f7ff
 * Live feed twin: gate-closing-journal.json (same content; the board polls it).
 * Verify any event: sha256(canonical({prev: prev_hash, event: <event without content_hash/prev_hash>})) — see engine.eventHashInput.
 */
window.GC_JOURNAL = {
 "meta": {
  "schema": "gc-journal/1",
  "semantics": "AR-AP-v2 (Rob spec 2026-09-05): WATCH · AR=provisional opening · AP=durable opening · POSTED=adjudicated restriction evidence on ledger · ASH=scoped universal closure · REOPEN=closure reversed, history kept",
  "title": "Gate Closing Stockboard Journal",
  "updated": "2026-10-30",
  "freeze": "2026-08-13",
  "protocol": "2026-08-30",
  "mainPage": "https://lokivelli316.github.io/EARLYWINE-PRESIDENTIAL-BLUEPRINT/gate-closing-build/gate-closing-preview.html",
  "repoHead": "7d3a6d5 (main, 2026-09-03 13:55 -0400)",
  "lineage": [
   "gate-closing-preview.html@main (G1)",
   "GATE_EVIDENCE_TERMINAL_PROTOTYPE.html (G2a, untracked)",
   "gate-closing-board-prototype.html (G2b, untracked)",
   "gate-closing-data.js 2026-09-04 (G3, untracked)"
  ],
  "note": "AP is where the thesis loses ground: a durable opening is a lane that did not close. An empty A/P book is a ledger defect, not a victory.",
  "live_feed": "gate-closing-journal.json",
  "last_batch": {
   "batch": "HUNT-2026-10-30 (90-day A/R·A/P hunt, 2026-08-01 → 2026-10-30)",
   "events": "EVT-0039 … EVT-0056",
   "audit_status": "all PROPOSED — weight 0 until Rob adjudicates",
   "by": "Claude (research seat, session 2026-10-30)",
   "head": "2edd3945b7976c09f02ef92dc84c6d95a703bcb5aa0b0fa16d054ee33c65176b"
  }
 },
 "mechanisms": [
  {
   "id": "MECH-LICENSING",
   "symbol": "GC:LICENSING",
   "name": "licensing"
  },
  {
   "id": "MECH-DISCLOSURE",
   "symbol": "GC:DISCLOSURE",
   "name": "disclosure requirements"
  },
  {
   "id": "MECH-IDENTITY",
   "symbol": "GC:IDENTITY",
   "name": "identity / verification"
  },
  {
   "id": "MECH-PROVENANCE",
   "symbol": "GC:PROVENANCE",
   "name": "provenance"
  },
  {
   "id": "MECH-EXPORT",
   "symbol": "GC:EXPORT",
   "name": "export restriction"
  },
  {
   "id": "MECH-VOLUME",
   "symbol": "GC:VOLUME",
   "name": "spam / volume controls"
  },
  {
   "id": "MECH-DISCOVERY",
   "symbol": "GC:DISCOVERY",
   "name": "discovery controls"
  },
  {
   "id": "MECH-MONETIZATION",
   "symbol": "GC:MONETIZATION",
   "name": "monetization controls"
  },
  {
   "id": "MECH-PUBLICATION",
   "symbol": "GC:PUBLICATION",
   "name": "publication controls"
  },
  {
   "id": "MECH-DISTRIBUTION",
   "symbol": "GC:DISTRIBUTION",
   "name": "distribution / platform access"
  },
  {
   "id": "MECH-COMPLIANCE",
   "symbol": "GC:COMPLIANCE",
   "name": "compliance cost"
  },
  {
   "id": "MECH-FILTERING",
   "symbol": "GC:FILTERING",
   "name": "institutional filtering"
  },
  {
   "id": "MECH-METERING",
   "symbol": "GC:METERING",
   "name": "metering / billing"
  },
  {
   "id": "MECH-API",
   "symbol": "GC:API",
   "name": "API access"
  },
  {
   "id": "MECH-MODERATION",
   "symbol": "GC:MODERATION",
   "name": "moderation"
  },
  {
   "id": "MECH-THROTTLING",
   "symbol": "GC:THROTTLING",
   "name": "throttling"
  },
  {
   "id": "MECH-AUTH",
   "symbol": "GC:AUTH",
   "name": "authentication"
  }
 ],
 "entities": [
  {
   "id": "ENT-SPOTIFY",
   "symbol": "GC:SPOTIFY",
   "name": "Spotify",
   "kind": "company",
   "market": "Music",
   "public_ticker": "SPOT (NYSE) — separate financial layer, not used here"
  },
  {
   "id": "ENT-UDIO",
   "symbol": "GC:UDIO",
   "name": "Udio",
   "kind": "company",
   "market": "Music"
  },
  {
   "id": "ENT-SUNO",
   "symbol": "GC:SUNO",
   "name": "Suno Inc.",
   "kind": "company",
   "market": "Music"
  },
  {
   "id": "ENT-STABILITY",
   "symbol": "GC:STABILITY",
   "name": "Stability AI (Stable Audio)",
   "kind": "company",
   "market": "Music"
  },
  {
   "id": "ENT-KDP",
   "symbol": "GC:KDP",
   "name": "Amazon KDP",
   "kind": "platform",
   "market": "Publishing",
   "public_ticker": "AMZN — separate financial layer, not used here"
  },
  {
   "id": "ENT-ACX",
   "symbol": "GC:ACX",
   "name": "Audible / ACX",
   "kind": "platform",
   "market": "Publishing"
  },
  {
   "id": "ENT-INGRAM",
   "symbol": "GC:INGRAM",
   "name": "IngramSpark",
   "kind": "platform",
   "market": "Publishing"
  },
  {
   "id": "ENT-ARXIV",
   "symbol": "GC:ARXIV",
   "name": "arXiv",
   "kind": "institution",
   "market": "Scholarly"
  },
  {
   "id": "ENT-ZENODO",
   "symbol": "GC:ZENODO",
   "name": "Zenodo",
   "kind": "institution",
   "market": "Scholarly"
  },
  {
   "id": "ENT-DIAMONDOA",
   "symbol": "GC:DIAMONDOA",
   "name": "Diamond Open Access journals",
   "kind": "market",
   "market": "Scholarly"
  },
  {
   "id": "ENT-EUAIACT",
   "symbol": "GC:EUAIACT",
   "name": "EU AI Act (Reg. 2024/1689)",
   "kind": "law",
   "market": "Cross-cutting"
  },
  {
   "id": "ENT-ANTHROPIC",
   "symbol": "GC:ANTHROPIC",
   "name": "Anthropic (as litigation target)",
   "kind": "company",
   "market": "Cross-cutting"
  },
  {
   "id": "ENT-MUSICFLOW",
   "symbol": "GC:MUSICFLOW",
   "name": "MusicFlow (trymusicflow.com)",
   "kind": "company",
   "market": "Music",
   "visibility": "internal",
   "note": "Entity exists only to carry the 2026-09-03 hunch freeze. Repo-only. Not for the public page."
  },
  {
   "id": "ENT-DEEZER",
   "symbol": "GC:DEEZER",
   "name": "Deezer",
   "kind": "company",
   "market": "Music",
   "note": "Added 2026-10-30 (research seat). New counterparty surfaced in the 90-day hunt; WATCH on all lanes."
  }
 ],
 "indices": [
  {
   "id": "IDX-MUSIC",
   "symbol": "GC:MUSIC",
   "name": "Music",
   "market": "Music"
  },
  {
   "id": "IDX-PUBLISHING",
   "symbol": "GC:PUBLISHING",
   "name": "Publishing",
   "market": "Publishing"
  },
  {
   "id": "IDX-ACADEMIC",
   "symbol": "GC:ACADEMIC",
   "name": "Scholarly",
   "market": "Scholarly"
  },
  {
   "id": "IDX-CROSS",
   "symbol": "GC:CROSS",
   "name": "Cross-cutting",
   "market": "Cross-cutting"
  },
  {
   "id": "IDX-AI",
   "symbol": "GC:AI",
   "name": "AI-generation lanes",
   "entity_ids": [
    "ENT-UDIO",
    "ENT-SUNO",
    "ENT-STABILITY",
    "ENT-ANTHROPIC",
    "ENT-SPOTIFY"
   ]
  }
 ],
 "sources": [
  {
   "id": "SRC-SPOT-NEWSROOM-20260811",
   "type": "primary-corporate",
   "title": "Spotify Newsroom — Introducing a New Label for AI-Generated Artist Identities",
   "url": "https://newsroom.spotify.com/2026-08-11/ai-persona-badges-transparency/",
   "published": "2026-08-11",
   "retrieved": "2026-09-05",
   "retrieved_by": "Claude",
   "quote": "\"By default, Spotify will not include AI Personas in any editorial or algorithmic recommendations.\" Rollout: mid-September 2026. The phrase \"Likely AI Persona\" does not appear."
  },
  {
   "id": "SRC-TC-20260811",
   "type": "secondary-press",
   "title": "TechCrunch — Spotify will label AI Persona profiles and exclude their music from recommendations",
   "url": "https://techcrunch.com/2026/08/11/spotify-will-label-ai-persona-profiles-and-exclude-their-music-from-recommendations/",
   "published": "2026-08-11",
   "retrieved": "2026-09-05",
   "retrieved_by": "Claude",
   "quote": "Determination: self-disclosure, profile review of \"photorealistic AI-generated identities\", audience thresholds, user reporting. No second-tier label mentioned."
  },
  {
   "id": "SRC-SUNO-TOS-20260810",
   "type": "primary-corporate",
   "title": "Suno — An update to our downloads policy and Terms of Service",
   "url": "https://suno.com/blog/suno-updates-tos",
   "published": "2026-08-10",
   "retrieved": "2026-09-05",
   "retrieved_by": "Claude",
   "quote": "Free: up to 7 (lifetime) trial downloads. Pro: 20/month. Premier: 60/month. Studio: no download limits. \"Limits apply to all downloads starting September 3, including songs created before that date.\" \"additional downloads will be available for purchase.\" \"Songs downloaded from Suno on paid plans remain yours to use commercially or personally.\" \"When the new models launch, all prior models will be retired.\""
  },
  {
   "id": "SRC-SUNO-HELP-13614785",
   "type": "primary-corporate",
   "title": "Suno Help — Upcoming Changes FAQ: Downloads, Models, and Terms of Service",
   "url": "https://help.suno.com/en/articles/13614785",
   "published": null,
   "retrieved": null,
   "retrieved_by": null,
   "note": "Located by search 2026-09-05; not opened. Capture pending."
  },
  {
   "id": "SRC-ARXIV-20260121",
   "type": "primary-institutional",
   "title": "arXiv blog — Attention Authors: updated endorsement policy",
   "url": "https://blog.arxiv.org/2026/01/21/attention-authors-updated-endorsement-policy/",
   "published": "2026-01-21",
   "retrieved": "2026-09-05",
   "retrieved_by": "Claude",
   "quote": "\"institutional email addresses are no longer a sufficient credential for determining minimum research competence or endorsement.\" Rationale: \"unsustainable increase in the number of non-scientific submissions.\" All categories."
  },
  {
   "id": "SRC-ARXIV-20251210",
   "type": "primary-institutional",
   "title": "arXiv blog — updated endorsement policy for arXiv Mathematics",
   "url": "https://blog.arxiv.org/2025/12/10/updated-endorsement-policy-for-arxiv-mathematics/",
   "published": "2025-12-10",
   "retrieved": null,
   "retrieved_by": null,
   "note": "Referenced by the 2026-01-21 post; not opened this seat."
  },
  {
   "id": "SRC-AUTHORCLIMB-KDP",
   "type": "secondary-blog",
   "title": "AuthorClimb — Amazon KDP Upload Limit: 10 Per Format, 30 Total Per Week",
   "url": "https://www.authorclimb.com/blog/amazon-kdp-upload-limit",
   "published": null,
   "retrieved": "2026-09-05",
   "retrieved_by": "Claude",
   "quote": "\"In late 2025, Amazon replaced the daily cap with the current weekly one: 10 new titles per book format each week.\" Cites KDP help G201857950."
  },
  {
   "id": "SRC-KDP-HELP-G201857950",
   "type": "primary-corporate",
   "title": "KDP Help — Title creation limit (G201857950)",
   "url": "https://kdp.amazon.com/en_US/help/topic/G201857950",
   "published": null,
   "retrieved": null,
   "retrieved_by": null,
   "note": "Cited via secondary. Primary snapshot with retrieval date still required before P-2 can carry primary weight."
  },
  {
   "id": "SRC-ROUTENOTE-20251124",
   "type": "secondary-press",
   "title": "RouteNote — Udio stops user downloads after UMG deal",
   "url": "https://routenote.com/blog/udio-stops-user-downloads-after-umg-deal-heres-why/",
   "published": "2025-11-24",
   "retrieved": "2026-09-05",
   "retrieved_by": "Claude",
   "quote": "\"As a temporary measure to ease tensions, Udio briefly reopened downloads for 48 hours.\" Window dates not stated. \"Udio users can no longer download their AI music creations at all.\""
  },
  {
   "id": "SRC-CHARTLEX-20260512",
   "type": "secondary-blog",
   "title": "Chartlex — Udio-UMG Walled Garden Explained 2026",
   "url": "https://www.chartlex.com/blog/business/udio-umg-walled-garden-explained-2026",
   "published": "2026-05-12",
   "retrieved": "2026-09-05",
   "retrieved_by": "Claude",
   "quote": "Settlement/JV announced 2025-10-29; WMG Nov 2025; Merlin Jan 2026; Kobalt 2026-04-09; \"As of May 2026, the platform has been in staged rollout.\" No local export of MP3/WAV/stems."
  },
  {
   "id": "SRC-BILLBOARD-UDIO-48H",
   "type": "secondary-press",
   "title": "Billboard — Udio Says Users Can Download AI Songs for 48 Hours After Backlash",
   "url": "https://www.billboard.com/pro/udio-deal-backlash-ai-users-download-ai-songs-48-hours/",
   "published": null,
   "retrieved": null,
   "retrieved_by": null,
   "note": "Fetch returned HTTP 402 (paywall) 2026-09-05. Headline only. Dates of the window remain [Unknown]."
  },
  {
   "id": "SRC-MARKTECHPOST-20260526",
   "type": "secondary-press",
   "title": "MarkTechPost — Stability AI Releases Stable Audio 3",
   "url": "https://www.marktechpost.com/2026/05/26/stability-ai-releases-stable-audio-3-a-family-of-fast-latent-diffusion-models-for-audio-generation-and-editing/",
   "published": "2026-05-26",
   "retrieved": null,
   "retrieved_by": "Claude (search result only)",
   "note": "Headline corroborated by multiple secondary sources; Stability primary post not captured this seat."
  },
  {
   "id": "SRC-TC-20260829",
   "type": "secondary-press",
   "title": "TechCrunch — Sony Music, Warner sue Anthropic",
   "url": "https://techcrunch.com/2026/08/29/sony-music-warner-sue-anthropic-alleging-a-brazen-campaign-of-intellectual-property-theft/",
   "published": "2026-08-29",
   "retrieved": null,
   "retrieved_by": "Claude (search result only)"
  },
  {
   "id": "SRC-MBW-20260828",
   "type": "secondary-press",
   "title": "Music Business Worldwide — Sony Music Publishing and Warner Chappell sue Anthropic",
   "url": "https://www.musicbusinessworldwide.com/now-sony-music-publishing-and-warner-chappell-sue-anthropic-in-multi-billion-dollar-lawsuit-one-of-the-largest-and-most-blatant-ongoing-thefts-of-intellectual-property-in-history/",
   "published": "2026-08-28",
   "retrieved": null,
   "retrieved_by": "Claude (search result only)"
  },
  {
   "id": "SRC-SPOTIFY-ROYALTY-2023",
   "type": "primary-corporate",
   "title": "Spotify for Artists — Modernizing our royalty system (1,000-stream threshold)",
   "url": null,
   "published": "2023-11-21",
   "retrieved": null,
   "note": "Cited on main. Not re-fetched 2026-09-05. Effective April 2024."
  },
  {
   "id": "SRC-SPOTIFY-AI-20251016",
   "type": "primary-corporate",
   "title": "Spotify Newsroom — artist-first AI products with major rights holders",
   "url": null,
   "published": "2025-10-16",
   "retrieved": null,
   "note": "Cited on main. Not re-fetched. Date [Estimate] to the month."
  },
  {
   "id": "SRC-KDP-AI-DISCLOSURE",
   "type": "primary-corporate",
   "title": "KDP Content Guidelines — AI-generated vs AI-assisted disclosure",
   "url": null,
   "published": "2023-09",
   "retrieved": null,
   "note": "Cited on main. Not re-fetched."
  },
  {
   "id": "SRC-ACX-AI-NARRATION",
   "type": "primary-corporate",
   "title": "Audible / ACX — AI narration and Voice Replica expansion",
   "url": null,
   "published": null,
   "retrieved": null,
   "note": "Cited on main. Not re-fetched. Dates [Unknown] beyond 2025–2026."
  },
  {
   "id": "SRC-ZENODO-POLICY",
   "type": "primary-institutional",
   "title": "Zenodo — policy on AI-generated deposits",
   "url": null,
   "published": "2026-04",
   "retrieved": null,
   "note": "Cited on main. Not re-fetched."
  },
  {
   "id": "SRC-EUAIACT-ART50",
   "type": "primary-law",
   "title": "Regulation (EU) 2024/1689, Art. 50 transparency obligations (applicable from 2026-08-02)",
   "url": "https://eur-lex.europa.eu/eli/reg/2024/1689/oj",
   "published": "2024-07-12",
   "retrieved": null,
   "note": "From knowledge; not fetched this seat."
  },
  {
   "id": "SRC-COURT-SONY-WARNER-V-ANTHROPIC",
   "type": "court-filing",
   "title": "Sony Music Publishing & Warner Chappell v. Anthropic — complaint",
   "url": null,
   "published": "2026-08-28",
   "retrieved": null,
   "note": "Filing itself not captured; date per press coverage. Allegations, not findings."
  },
  {
   "id": "SRC-MAIN-PREVIEW-7d3a6d5",
   "type": "derived",
   "title": "gate-closing-preview.html @ main 7d3a6d5 (records M-1…C-2, 8 receipts, verdict cards)",
   "url": "https://github.com/lokivelli316/EARLYWINE-PRESIDENTIAL-BLUEPRINT/blob/main/gate-closing-build/gate-closing-preview.html",
   "published": "2026-09-03",
   "retrieved": "2026-09-05",
   "retrieved_by": "Claude (git clone)",
   "hash": "file 46,912 bytes; commit 624adbb last touched"
  },
  {
   "id": "SRC-PROTOCOL-20260830",
   "type": "primary-internal",
   "title": "Gate Closing / AI Pincer — Prospective Failure + Resurrection Protocol",
   "url": "https://github.com/lokivelli316/EARLYWINE-PRESIDENTIAL-BLUEPRINT/blob/main/gate-closing-build/receipts/2026-08-30_failure-resurrection-protocol.md",
   "published": "2026-08-30",
   "retrieved": "2026-09-05",
   "retrieved_by": "Claude (git clone)"
  },
  {
   "id": "SRC-HUNCH-20260903",
   "type": "primary-internal",
   "title": "Gate Closing Receipt — Suno / MusicFlow Ownership Hunch Freeze",
   "url": "https://github.com/lokivelli316/EARLYWINE-PRESIDENTIAL-BLUEPRINT/blob/main/gate-closing-build/receipts/2026-09-03_suno-musicflow-ownership-hunch-freeze.md",
   "published": "2026-09-03",
   "retrieved": "2026-09-05",
   "retrieved_by": "Claude (git clone)",
   "visibility": "internal"
  },
  {
   "id": "SRC-STATUS-MD-20260824",
   "type": "derived",
   "title": "GATE_CLOSING_TAB_STATUS.md (2026-08-24) — IngramSpark mixed note",
   "url": "https://github.com/lokivelli316/EARLYWINE-PRESIDENTIAL-BLUEPRINT/blob/main/gate-closing-build/GATE_CLOSING_TAB_STATUS.md",
   "published": "2026-08-24",
   "retrieved": "2026-09-05",
   "retrieved_by": "Claude (git clone)",
   "quote": "\"IngramSpark is kept mixed because an upfront fee was removed while a backend fee was added.\""
  },
  {
   "id": "SRC-DATAJS-20260904",
   "type": "derived",
   "title": "gate-closing-data.js (Daily Board, meta.updated 2026-09-04)",
   "url": null,
   "published": "2026-09-04",
   "retrieved": "2026-09-05",
   "retrieved_by": "Claude (wire-up pack)",
   "hash": "sha256 f305e4078f9aa56f29c4698af18b1cfa1ce0c20bff9fc42f6d2303f41f9bb92e"
  },
  {
   "id": "SRC-G2A-TERMINAL",
   "type": "derived",
   "title": "GATE_EVIDENCE_TERMINAL_PROTOTYPE.html (untracked)",
   "url": null,
   "published": null,
   "retrieved": "2026-09-05",
   "hash": "sha256 10cb131cb61fdfb45a3b8df72048b3b168b59a655ae06efb78732a57b02c429e"
  },
  {
   "id": "SRC-G2B-BOARD",
   "type": "derived",
   "title": "gate-closing-board-prototype.html (untracked)",
   "url": null,
   "published": null,
   "retrieved": "2026-09-05",
   "hash": "sha256 c69743f3028a683509c8f11e589499598cbd2023f3e7f35c2e14c2fca23a04b9"
  },
  {
   "id": "SRC-SPOT-NEWSROOM-20261020",
   "type": "primary-corporate",
   "title": "Spotify Newsroom — One Year In: Putting Human Artistry First on Spotify",
   "url": "https://newsroom.spotify.com/2026-10-20/prioritizing-human-artistry/",
   "published": "2026-10-20",
   "retrieved": "2026-10-30",
   "retrieved_by": "Claude (research seat 2026-10-30)",
   "quote": "\"Thousands of AI Personas are now labeled… AI Personas are excluded from editorial or algorithmic recommendations by default, unless a listener follows an AI Persona.\" Also: \"This year alone, we've taken more than 50 million slop and spam tracks out of recommendations.\"",
   "note": "Bullet captured via search snippet; corroborated by MBW and Digital Music News 2026-10-20."
  },
  {
   "id": "SRC-TBIJ-20261015",
   "type": "secondary-press",
   "title": "The Bureau of Investigative Journalism — Spotify AI artist badge",
   "url": "https://www.thebureauinvestigates.com/stories/2026-10-15/spotify-ai-artist-badge-global-policy-after-bureau-investigation",
   "published": "2026-10-15",
   "retrieved": "2026-10-30",
   "retrieved_by": "Claude (research seat 2026-10-30)",
   "quote": "\"The badges have been rolling out over the last few weeks.\""
  },
  {
   "id": "SRC-DMN-20261020",
   "type": "secondary-press",
   "title": "Digital Music News — Spotify AI recommendations stats",
   "url": "https://www.digitalmusicnews.com/2026/10/20/spotify-ai-recommendations-stats/",
   "published": "2026-10-20",
   "retrieved": "2026-10-30",
   "retrieved_by": "Claude (research seat 2026-10-30)",
   "quote": "Reports the 2026-10-20 Spotify AI Persona labeling/exclusion statement."
  },
  {
   "id": "SRC-DMN-20260811",
   "type": "secondary-press",
   "title": "Digital Music News — Spotify AI Persona",
   "url": "https://www.digitalmusicnews.com/2026/08/11/spotify-ai-persona/",
   "published": "2026-08-11",
   "retrieved": "2026-10-30",
   "retrieved_by": "Claude (research seat 2026-10-30)",
   "quote": "Reports a Spotify-applied \"Likely AI Persona\" badge variant alongside self-disclosed \"AI Persona\".",
   "note": "Secondary. Primary badge text not captured."
  },
  {
   "id": "SRC-ROUTENOTE-AIPERSONA",
   "type": "secondary-blog",
   "title": "RouteNote — Spotify to label AI artists with new AI Persona badge",
   "url": "https://routenote.com/blog/spotify-to-label-ai-artists-with-new-ai-persona-badge/",
   "published": null,
   "retrieved": "2026-10-30",
   "retrieved_by": "Claude (research seat 2026-10-30)",
   "quote": "Reports \"Likely AI Persona\" variant."
  },
  {
   "id": "SRC-LUMIMUSIC-SUNO",
   "type": "secondary-blog",
   "title": "Lumimusic — Suno download limits",
   "url": "https://lumimusic.ai/blog/suno-download-limits",
   "published": null,
   "retrieved": "2026-10-30",
   "retrieved_by": "Claude (research seat 2026-10-30)",
   "quote": "Quotes Suno Help Centre: \"Download limits apply to all music on Suno starting September 3, including songs created before that date.\" Free up to 7 lifetime; Pro 20/mo; Premier 60/mo; Studio exports uncapped.",
   "note": "Competitor/vendor content. Primary Suno help page not fetched."
  },
  {
   "id": "SRC-MUBERT-SUNO",
   "type": "secondary-blog",
   "title": "Mubert — Suno download caps",
   "url": "https://mubert.com/blog/suno-download-caps",
   "published": null,
   "retrieved": "2026-10-30",
   "retrieved_by": "Claude (research seat 2026-10-30)",
   "quote": "Consistent with tiers above.",
   "note": "Competitor content."
  },
  {
   "id": "SRC-DMN-20261019",
   "type": "secondary-press",
   "title": "Digital Music News — Suno / Lightspeed subpoena dispute",
   "url": "https://www.digitalmusicnews.com/2026/10/19/suno-lightspeed-subpoena-dispute/",
   "published": "2026-10-19",
   "retrieved": "2026-10-30",
   "retrieved_by": "Claude (research seat 2026-10-30)",
   "quote": "UMG and Sony litigation continuing; documents sought from Suno investor Lightspeed, which moved to quash."
  },
  {
   "id": "SRC-TECHINSIDER-SUNO",
   "type": "secondary-blog",
   "title": "tech-insider — Suno v6, Warner, BMG licensing",
   "url": "https://tech-insider.org/suno-v6-warner-bmg-licensing-deal-2026/",
   "published": null,
   "retrieved": "2026-10-30",
   "retrieved_by": "Claude (research seat 2026-10-30)",
   "quote": "Reports a BMG license (Aug 2026).",
   "note": "Single source, unknown provenance. Low confidence."
  },
  {
   "id": "SRC-UNDETECTR-UDIO",
   "type": "secondary-blog",
   "title": "Undetectr — Udio download",
   "url": "https://undetectr.com/blog/udio-download",
   "published": null,
   "retrieved": "2026-10-30",
   "retrieved_by": "Claude (research seat 2026-10-30)",
   "quote": "Quotes Udio Help Centre: \"downloading of audio, video, and stems has been disabled\" (article updated 2026-02-17).",
   "note": "Vendor content."
  },
  {
   "id": "SRC-DYNAMOI-UDIO",
   "type": "secondary-blog",
   "title": "Dynamoi — Is Udio music still downloadable",
   "url": "https://dynamoi.com/learn/ai-music-distribution/is-udio-music-still-downloadable",
   "published": null,
   "retrieved": "2026-10-30",
   "retrieved_by": "Claude (research seat 2026-10-30)",
   "quote": "Rechecked 2026-09-25: still disabled, no return date; licensed UMG platform not launched.",
   "note": "Vendor content."
  },
  {
   "id": "SRC-STABILITY-SA3",
   "type": "primary-corporate",
   "title": "Stability AI — Meet Stable Audio 3",
   "url": "https://stability.ai/news-updates/meet-stable-audio-3-the-model-family-built-for-artistic-experimentation-with-open-weight-models",
   "published": "2026-05-20",
   "retrieved": "2026-10-30",
   "retrieved_by": "Claude (research seat 2026-10-30)",
   "quote": "\"Stable Audio 3.0 Small and Medium are available on Hugging Face.\" Community License; organizations above $1M annual revenue need an enterprise license."
  },
  {
   "id": "SRC-THEDECODER-SA3",
   "type": "secondary-press",
   "title": "The Decoder — Stability AI launches Stable Audio 3.0 with open weights",
   "url": "https://the-decoder.com/stability-ai-launches-stable-audio-3-0-with-up-to-six-minute-tracks-and-open-weights/",
   "published": "2026-05-20",
   "retrieved": "2026-10-30",
   "retrieved_by": "Claude (research seat 2026-10-30)",
   "quote": "Release dated 2026-05-20."
  },
  {
   "id": "SRC-TC-20261002",
   "type": "secondary-press",
   "title": "TechCrunch — Sean Parker is rebuilding Stability AI around music",
   "url": "https://techcrunch.com/2026/10/02/sean-parker-is-rebuilding-stability-ai-around-music/",
   "published": "2026-10-02",
   "retrieved": "2026-10-30",
   "retrieved_by": "Claude (research seat 2026-10-30)",
   "quote": "Stability \"has since released three new audio models\"; labels \"also licensed their catalogs for training as part of the deal.\""
  },
  {
   "id": "SRC-TNW-STABILITY",
   "type": "secondary-press",
   "title": "The Next Web — Stability AI $76M funding with Universal, Warner, Sony Music, EA",
   "url": "https://thenextweb.com/news/stability-ai-76m-funding-universal-warner-sony-music-ea",
   "published": "2026-08-25",
   "retrieved": "2026-10-30",
   "retrieved_by": "Claude (research seat 2026-10-30)",
   "quote": "$76M Series B; UMG, Sony Music Group, WMG new equity investors alongside EA, AMD Ventures. Valuation not disclosed."
  },
  {
   "id": "SRC-KDP-LIMIT-202609",
   "type": "secondary-blog",
   "title": "KDP Digital Publishers — KDP title creation limit",
   "url": "https://www.kdpdigitalpublishers.com/blogs/kdp-title-creation-limit/",
   "published": null,
   "retrieved": "2026-10-30",
   "retrieved_by": "Claude (research seat 2026-10-30)",
   "quote": "Quotes KDP Community \"Update on KDP Title Creation Limits\": \"Starting Monday, September 21, 2026, you can create up to 2 titles per format per week. Your weekly limit resets every Sunday at 12:00 AM UTC.\" [Update as of October 5, 2026]: submit up to 2 new titles per format per week, including drafts.",
   "note": "Primary KDP Community notice not captured directly."
  },
  {
   "id": "SRC-PRINTEDWORD-KDP",
   "type": "secondary-blog",
   "title": "Printed Word Reviews — KDP weekly limits on new title creation",
   "url": "https://www.printedwordreviews.com/articles/amazon-kdp-introduces-weekly-limits-on-new-title-creation-to-curb-spam-and-maintain-quality",
   "published": null,
   "retrieved": "2026-10-30",
   "retrieved_by": "Claude (research seat 2026-10-30)",
   "quote": "Corroborates the 2/format/week limit."
  },
  {
   "id": "SRC-ACX-ROYALTY",
   "type": "primary-corporate",
   "title": "ACX blog — Audible new royalty model",
   "url": "https://www.acx.com/mp/blog/audible-new-royalty-model",
   "published": "2026-05-26",
   "retrieved": "2026-10-30",
   "retrieved_by": "Claude (research seat 2026-10-30)",
   "quote": "Royalty = \"Member Value multiplied by your contractual royalty rate\"; 50% exclusive / 30% non-exclusive; legacy model discontinued by 2026-12-31."
  },
  {
   "id": "SRC-INKFLUENCE-ACX",
   "type": "secondary-blog",
   "title": "Inkfluence — AI narration Audible/ACX policy 2026",
   "url": "https://www.inkfluenceai.com/blog/ai-narration-audible-acx-policy-2026",
   "published": null,
   "retrieved": "2026-10-30",
   "retrieved_by": "Claude (research seat 2026-10-30)",
   "quote": "ACX requirements (updated 2026-04-15) require human narration \"unless otherwise authorized\"; Voice Replica beta and Virtual Voice still operating.",
   "note": "Vendor content."
  },
  {
   "id": "SRC-CYBERNEWS-ARXIV",
   "type": "secondary-press",
   "title": "Cybernews — arXiv limits researchers to two papers a month",
   "url": "https://cybernews.com/ai-news/arxiv-limits-researchers-to-two-papers-a-month/",
   "published": "2026-10-01",
   "retrieved": "2026-10-30",
   "retrieved_by": "Claude (research seat 2026-10-30)",
   "quote": "arXiv blog (Kat Boboris, 2026-10-01) as quoted: \"arXiv now limits submitters to up to two submissions per calendar month, with a limit of three total active submissions… as a stopgap\". September 2026: 40,363 submissions.",
   "note": "Primary arXiv blog post not captured directly."
  },
  {
   "id": "SRC-ZENODO-FAQ-20260427",
   "type": "primary-institutional",
   "title": "Zenodo — What content is not suitable for Zenodo",
   "url": "https://support.zenodo.org/help/en-gb/2-content/141-what-content-is-not-suitable-for-zenodo",
   "published": "2026-04-27",
   "retrieved": "2026-10-30",
   "retrieved_by": "Claude (research seat 2026-10-30)",
   "quote": "Excludes \"Content produced largely by generative AI tools… without a verifiable connection to legitimate research activity conducted by humans\"; \"AI tools cannot be listed as authors.\""
  },
  {
   "id": "SRC-GIBSONDUNN-OMNIBUS",
   "type": "secondary-press",
   "title": "Gibson Dunn — EU AI Act Omnibus agreement",
   "url": "https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/",
   "published": null,
   "retrieved": "2026-10-30",
   "retrieved_by": "Claude (research seat 2026-10-30)",
   "quote": "Digital Omnibus (Reg. (EU) 2026/1744) in force 2026-07-27; Annex III → 2027-12-02; Annex I → 2028-08-02; Art. 50(2) marking grace for systems already on the market → 2026-12-02.",
   "note": "Law-firm analysis. FPF reads Art. 50(2) postponement without the legacy qualifier (SOURCE CONFLICT)."
  },
  {
   "id": "SRC-BAKERBOTTS-ART50",
   "type": "secondary-press",
   "title": "Baker Botts — EU AI Act Article 50 transparency obligations go live",
   "url": "https://www.bakerbotts.com/thought-leadership/publications/2026/september/eu-ai-act-article-50-transparency-obligations-go-live",
   "published": "2026-09",
   "retrieved": "2026-10-30",
   "retrieved_by": "Claude (research seat 2026-10-30)",
   "quote": "Commission Art. 50 guidelines adopted 2026-07-20; voluntary Code of Practice on Transparency of AI-Generated Content published 2026-07-31."
  },
  {
   "id": "SRC-NBC-ELVIS-ANTHROPIC",
   "type": "secondary-press",
   "title": "NBC News — Elvis Presley's rights holders sue Anthropic",
   "url": "https://www.nbcnews.com/tech/tech-news/elvis-presleys-rights-holders-sue-anthropic-saying-trained-ai-music-rcna605551",
   "published": "2026-10-23",
   "retrieved": "2026-10-30",
   "retrieved_by": "Claude (research seat 2026-10-30)",
   "quote": "N.D. Cal.; 274 compositions."
  },
  {
   "id": "SRC-IPWATCHDOG-ELVIS",
   "type": "secondary-press",
   "title": "IPWatchdog — Rights holders of Elvis compositions file suit against Anthropic",
   "url": "https://ipwatchdog.com/2026/10/28/rights-holders-of-elvis-compositions-file-suit-against-anthropic-over-ai-training-and-lyrics-output/",
   "published": "2026-10-28",
   "retrieved": "2026-10-30",
   "retrieved_by": "Claude (research seat 2026-10-30)",
   "quote": "~$41.1M statutory damages sought; DMCA §1202 CMI-removal claims."
  },
  {
   "id": "SRC-MUBERT-DEEZER",
   "type": "secondary-blog",
   "title": "Mubert — Deezer AI toggle in search",
   "url": "https://mubert.com/blog/deezer-ai-toggle-search",
   "published": "2026-10-13",
   "retrieved": "2026-10-30",
   "retrieved_by": "Claude (research seat 2026-10-30)",
   "quote": "Listener toggle to exclude fully AI-generated tracks/albums/artists from search; global by end-2026. MBW (2026-10-13, as reported): \"nearly 90,000 fully AI-generated tracks every day\".",
   "note": "Vendor content; MBW original not fetched."
  },
  {
   "id": "SRC-INGRAM-USERGUIDE-V33",
   "type": "primary-corporate",
   "title": "IngramSpark User Guide v3.3",
   "url": "https://www.ingramspark.com/hubfs/downloads/user-guide.pdf",
   "published": "2026-08-24",
   "retrieved": "2026-10-30",
   "retrieved_by": "Claude (research seat 2026-10-30)",
   "quote": "Document dated August 24, 2026; read by one analyst as still describing a $25 revision charge after eproof approval."
  },
  {
   "id": "SRC-SELFPUB-INGRAM",
   "type": "secondary-blog",
   "title": "SelfPub Substack — IngramSpark confirms major policy",
   "url": "https://selfpub.substack.com/p/ingramspark-confirms-major-policy",
   "published": null,
   "retrieved": "2026-10-30",
   "retrieved_by": "Claude (research seat 2026-10-30)",
   "quote": "Setup fee removed 2023 → market access fee 1% of list at sale; 1.5% from 2025-04-01; 1.875% and revision fees removed from 2026-02-01."
  },
  {
   "id": "SRC-AUTO-FETCH-000043",
   "type": "observed-url",
   "title": "Hugging Face API — stabilityai stable-audio models (availability) — automated snapshot FETCH-000043",
   "url": "https://huggingface.co/api/models?author=stabilityai&search=stable-audio&full=true",
   "published": null,
   "retrieved": "2026-10-31T07:08:04.399Z",
   "retrieved_by": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
   "hash": "a41eb75dee31f5750a3e6e4744636d9d3122e92cea6d3d26b5ddcd4a1e814ca9",
   "snapshot": "snapshots/hf-stabilityai-stable-audio/a41eb75dee31f5750a3e6e4744636d9d3122e92cea6d3d26b5ddcd4a1e814ca9.json",
   "note": "Automated capture. normalized_sha256 00e8e7556ff9f3c418871bdc89fc26e2227ad6ddf72a1f573bac76a0de4927a7 · extractor gc-extract/1.0.0. Snapshot is in ticker-build/scraper/data/."
  },
  {
   "id": "SRC-AUTO-FETCH-000228",
   "type": "observed-url",
   "title": "EU AI Act Service Desk — Article 50 — automated snapshot FETCH-000228",
   "url": "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50",
   "published": null,
   "retrieved": "2026-11-03T20:11:53.865Z",
   "retrieved_by": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
   "hash": "a44b3017bdda958447a3d7b4d7a3a5e605c56149748e782905836a8e6b0040c7",
   "snapshot": "snapshots/eu-ai-act-article-50/a44b3017bdda958447a3d7b4d7a3a5e605c56149748e782905836a8e6b0040c7.html",
   "note": "Automated capture. normalized_sha256 1ae304f3c13bab1375d1b440c3334dec708b91057c2e03de2a047ccd705aa180 · extractor gc-extract/1.0.0. Snapshot is in ticker-build/scraper/data/."
  },
  {
   "id": "SRC-AUTO-FETCH-000270",
   "type": "observed-url",
   "title": "EU AI Act Service Desk — Article 50 — automated snapshot FETCH-000270",
   "url": "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50",
   "published": null,
   "retrieved": "2026-11-04T20:28:51.308Z",
   "retrieved_by": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
   "hash": "2bf384b5335be7723d1647c1760b4069b2657d7285e14c4e1fbc5c92987e816c",
   "snapshot": "snapshots/eu-ai-act-article-50/2bf384b5335be7723d1647c1760b4069b2657d7285e14c4e1fbc5c92987e816c.html",
   "note": "Automated capture. normalized_sha256 f4cba5b8a3e5665b4a588af3aaff8d40490a3d1c8559d46d8f4e24b63b5c7547 · extractor gc-extract/1.0.0. Snapshot is in ticker-build/scraper/data/."
  },
  {
   "id": "SRC-AUTO-FETCH-000272",
   "type": "observed-url",
   "title": "European Commission — Regulatory framework on AI — automated snapshot FETCH-000272",
   "url": "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai",
   "published": null,
   "retrieved": "2026-11-04T20:29:03.986Z",
   "retrieved_by": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
   "hash": "402ef0f27ea22499e01c266f9f8db5d44eafcf89903fc0805db29e6eaa1c6d22",
   "snapshot": "snapshots/eu-regulatory-framework-ai/402ef0f27ea22499e01c266f9f8db5d44eafcf89903fc0805db29e6eaa1c6d22.html",
   "note": "Automated capture. normalized_sha256 dbaf19b277d6e4ca0aac1aea4ddcf6ef6b11171548944cb4a94889f84233a9b8 · extractor gc-extract/1.0.0. Snapshot is in ticker-build/scraper/data/."
  },
  {
   "id": "SRC-AUTO-FETCH-000314",
   "type": "observed-url",
   "title": "European Commission — Regulatory framework on AI — automated snapshot FETCH-000314",
   "url": "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai",
   "published": null,
   "retrieved": "2026-11-05T20:44:49.757Z",
   "retrieved_by": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
   "hash": "52d64e5b6540c6c8a1172f28a1d3bd9ddafe510029e4c44938769aa4b4561535",
   "snapshot": "snapshots/eu-regulatory-framework-ai/52d64e5b6540c6c8a1172f28a1d3bd9ddafe510029e4c44938769aa4b4561535.html",
   "note": "Automated capture. normalized_sha256 4767ab8f2c5412bd9783399ddb090bc7adc0e9b97228aa22e78decb258aa6eff · extractor gc-extract/1.0.0. Snapshot is in ticker-build/scraper/data/."
  },
  {
   "id": "SRC-AUTO-FETCH-000522",
   "type": "observed-url",
   "title": "EU AI Act Service Desk — Article 50 — automated snapshot FETCH-000522",
   "url": "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50",
   "published": null,
   "retrieved": "2026-11-09T23:03:22.470Z",
   "retrieved_by": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
   "hash": "72e509794fd07e3a57829c36f27ab846345dd26ef24428d5986d9d0391cfd4a7",
   "snapshot": "snapshots/eu-ai-act-article-50/72e509794fd07e3a57829c36f27ab846345dd26ef24428d5986d9d0391cfd4a7.html",
   "note": "Automated capture. normalized_sha256 4b4b5d9b4573388e79b5888c06f883df117b7a358301ce75a83f3654a9a1fe50 · extractor gc-extract/1.0.0. Snapshot is in ticker-build/scraper/data/."
  },
  {
   "id": "SRC-AUTO-FETCH-000660",
   "type": "observed-url",
   "title": "Zenodo policies — automated snapshot FETCH-000660",
   "url": "https://about.zenodo.org/policies/",
   "published": null,
   "retrieved": "2026-11-12T21:00:17.895Z",
   "retrieved_by": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
   "hash": "18e0a54451152803056b2e65383b767164d09914676586c49efd49ddcf82499b",
   "snapshot": "snapshots/zenodo-policies/18e0a54451152803056b2e65383b767164d09914676586c49efd49ddcf82499b.html",
   "note": "Automated capture. normalized_sha256 0fc09bd4bbc27c2b10c7590883d46b128c6298ee00f21032bbea04eb80c7e688 · extractor gc-extract/1.0.0. Snapshot is in ticker-build/scraper/data/."
  },
  {
   "id": "SRC-AUTO-FETCH-000661",
   "type": "observed-url",
   "title": "Zenodo privacy policy — automated snapshot FETCH-000661",
   "url": "https://about.zenodo.org/privacy-policy/",
   "published": null,
   "retrieved": "2026-11-12T21:00:29.902Z",
   "retrieved_by": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
   "hash": "9e182341282223e4ab7612cea38e3cd6f6c141fa78ef65a2689b0cc732b715ac",
   "snapshot": "snapshots/zenodo-privacy/9e182341282223e4ab7612cea38e3cd6f6c141fa78ef65a2689b0cc732b715ac.html",
   "note": "Automated capture. normalized_sha256 0b46908f1d365aba089596aec07c91cbe5b60a82bc3b13420dbe8401b3e04093 · extractor gc-extract/1.0.0. Snapshot is in ticker-build/scraper/data/."
  },
  {
   "id": "SRC-AUTO-FETCH-000837",
   "type": "observed-url",
   "title": "EU AI Act Service Desk — Article 50 — automated snapshot FETCH-000837",
   "url": "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50",
   "published": null,
   "retrieved": "2026-11-16T22:57:34.013Z",
   "retrieved_by": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
   "hash": "7ae5db3e2dea6fdae4eeda55e1e56e347f2f33d40ee36796a19f3776ba313f17",
   "snapshot": "snapshots/eu-ai-act-article-50/7ae5db3e2dea6fdae4eeda55e1e56e347f2f33d40ee36796a19f3776ba313f17.html",
   "note": "Automated capture. normalized_sha256 8db1f25305449b445cea55af502a1719533be1fbf087801a8165853c1eb53fce · extractor gc-extract/1.0.0. Snapshot is in ticker-build/scraper/data/."
  },
  {
   "id": "SRC-AUTO-FETCH-000839",
   "type": "observed-url",
   "title": "European Commission — Regulatory framework on AI — automated snapshot FETCH-000839",
   "url": "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai",
   "published": null,
   "retrieved": "2026-11-16T22:57:46.172Z",
   "retrieved_by": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
   "hash": "6fe145c5aa75be77ecf8d747b1d849dc0980b24336d90f6eac422e8f6e755760",
   "snapshot": "snapshots/eu-regulatory-framework-ai/6fe145c5aa75be77ecf8d747b1d849dc0980b24336d90f6eac422e8f6e755760.html",
   "note": "Automated capture. normalized_sha256 cddb43ee84a3143cf83228660ce2227c152e0de41627ecd84d40abbd0507e2c7 · extractor gc-extract/1.0.0. Snapshot is in ticker-build/scraper/data/."
  },
  {
   "id": "SRC-AUTO-FETCH-000928",
   "type": "observed-url",
   "title": "Spotify Newsroom — One Year In: Human Artistry (2026-10-20) — automated snapshot FETCH-000928",
   "url": "https://newsroom.spotify.com/2026-10-20/prioritizing-human-artistry/",
   "published": null,
   "retrieved": "2026-11-18T21:30:19.557Z",
   "retrieved_by": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
   "hash": "423acab7e319dbd00373f5df6bb9d3872fabd677b244ceee37aa4a6a9e5e52cf",
   "snapshot": "snapshots/spotify-human-artistry-20261020/423acab7e319dbd00373f5df6bb9d3872fabd677b244ceee37aa4a6a9e5e52cf.html",
   "note": "Automated capture. normalized_sha256 079c88b629ea24a60c4d5c91e4106f59b8a455940bc7fb83ffb28782276a08fa · extractor gc-extract/1.0.0. Snapshot is in ticker-build/scraper/data/."
  },
  {
   "id": "SRC-AUTO-FETCH-001133",
   "type": "observed-url",
   "title": "European Commission — Regulatory framework on AI — automated snapshot FETCH-001133",
   "url": "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai",
   "published": null,
   "retrieved": "2026-11-24T01:02:57.572Z",
   "retrieved_by": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
   "hash": "66b343fcf27e824493b5af95f1ab6c54c4de4f4a2b3094648db2aa404a0da338",
   "snapshot": "snapshots/eu-regulatory-framework-ai/66b343fcf27e824493b5af95f1ab6c54c4de4f4a2b3094648db2aa404a0da338.html",
   "note": "Automated capture. normalized_sha256 7eb5a0cca98a1e0684a3896eb1fd0f7eae46110aa2d5372eef30fd1353a2a01a · extractor gc-extract/1.0.0. Snapshot is in ticker-build/scraper/data/."
  },
  {
   "id": "SRC-AUTO-FETCH-001175",
   "type": "observed-url",
   "title": "European Commission — Regulatory framework on AI — automated snapshot FETCH-001175",
   "url": "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai",
   "published": null,
   "retrieved": "2026-11-24T23:09:09.166Z",
   "retrieved_by": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
   "hash": "80bb97d5e5561f94806b74a6286330aba9dd24ef383b62660dc690197623fbfd",
   "snapshot": "snapshots/eu-regulatory-framework-ai/80bb97d5e5561f94806b74a6286330aba9dd24ef383b62660dc690197623fbfd.html",
   "note": "Automated capture. normalized_sha256 c814e857f9e79f8066b673cc6d31fe8b43695c04df9292e197ed21ac914a0cc4 · extractor gc-extract/1.0.0. Snapshot is in ticker-build/scraper/data/."
  },
  {
   "id": "SRC-AUTO-FETCH-001200",
   "type": "observed-url",
   "title": "Spotify Newsroom — AI Persona badges (2026-08-11) — automated snapshot FETCH-001200",
   "url": "https://newsroom.spotify.com/2026-08-11/ai-persona-badges-transparency/",
   "published": null,
   "retrieved": "2026-12-03T12:35:04.869Z",
   "retrieved_by": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
   "hash": "254f99a5cfd32b89f10a7653bfe7443ae409bd9583ae2b5cdf2866f68e24e8c4",
   "snapshot": "snapshots/spotify-ai-persona-20260811/254f99a5cfd32b89f10a7653bfe7443ae409bd9583ae2b5cdf2866f68e24e8c4.html",
   "note": "Automated capture. normalized_sha256 d79096fc7e9dd59447238cfaa0d0a870022ce8a75aabfc5af2f371d51ad8ba26 · extractor gc-extract/1.0.0. Snapshot is in ticker-build/scraper/data/."
  },
  {
   "id": "SRC-AUTO-FETCH-001201",
   "type": "observed-url",
   "title": "Spotify Newsroom — One Year In: Human Artistry (2026-10-20) — automated snapshot FETCH-001201",
   "url": "https://newsroom.spotify.com/2026-10-20/prioritizing-human-artistry/",
   "published": null,
   "retrieved": "2026-12-03T12:35:16.875Z",
   "retrieved_by": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
   "hash": "1e53edbfe7a00acd0329055774f74f5f81a0f05015bc2bc96ff7a5d911cbf732",
   "snapshot": "snapshots/spotify-human-artistry-20261020/1e53edbfe7a00acd0329055774f74f5f81a0f05015bc2bc96ff7a5d911cbf732.html",
   "note": "Automated capture. normalized_sha256 65b33a604aeb637e6c3cc5f278d407d3cd755676a1d02f4cb7be71b5d7e26d98 · extractor gc-extract/1.0.0. Snapshot is in ticker-build/scraper/data/."
  },
  {
   "id": "SRC-AUTO-FETCH-001381",
   "type": "observed-url",
   "title": "arXiv — moderation help page — automated snapshot FETCH-001381",
   "url": "https://info.arxiv.org/help/moderation/index.html",
   "published": null,
   "retrieved": "2026-12-08T19:38:59.990Z",
   "retrieved_by": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
   "hash": "25e171170333f56c82ed887223f76c965bba8f9ae4f9f12fd1459eca4b4b77cf",
   "snapshot": "snapshots/arxiv-moderation-help/25e171170333f56c82ed887223f76c965bba8f9ae4f9f12fd1459eca4b4b77cf.html",
   "note": "Automated capture. normalized_sha256 a0544cb4d7395dd3e1f3bf6dbdd0e73a80dc0c1a744de23d79e9ef7674c8986e · extractor gc-extract/1.0.0. Snapshot is in ticker-build/scraper/data/."
  },
  {
   "id": "SRC-AUTO-FETCH-001383",
   "type": "observed-url",
   "title": "EU AI Act Service Desk — Article 50 — automated snapshot FETCH-001383",
   "url": "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50",
   "published": null,
   "retrieved": "2026-12-08T19:39:12.187Z",
   "retrieved_by": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
   "hash": "3412ea108bb7bae4488c114d8a6c90bfe168bff01a0af81a938a76894cb6ba5e",
   "snapshot": "snapshots/eu-ai-act-article-50/3412ea108bb7bae4488c114d8a6c90bfe168bff01a0af81a938a76894cb6ba5e.html",
   "note": "Automated capture. normalized_sha256 95d94d01547c171c1038a8abe91e0a8965fef931c380f8c569383298b4a2fea3 · extractor gc-extract/1.0.0. Snapshot is in ticker-build/scraper/data/."
  },
  {
   "id": "SRC-AUTO-FETCH-001406",
   "type": "observed-url",
   "title": "European Commission — Regulatory framework on AI — automated snapshot FETCH-001406",
   "url": "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai",
   "published": null,
   "retrieved": "2026-12-09T12:59:28.413Z",
   "retrieved_by": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
   "hash": "701737bab4d3387f1b745fd9fcae56c5ea4d9ebb5584a1c5bc1e1bfc34192c0f",
   "snapshot": "snapshots/eu-regulatory-framework-ai/701737bab4d3387f1b745fd9fcae56c5ea4d9ebb5584a1c5bc1e1bfc34192c0f.html",
   "note": "Automated capture. normalized_sha256 9c3e553e667d4752b62fa166ff04a4fe72a0998bf3651a9ec8b8d24e1feda12b · extractor gc-extract/1.0.0. Snapshot is in ticker-build/scraper/data/."
  },
  {
   "id": "SRC-AUTO-FETCH-001469",
   "type": "observed-url",
   "title": "European Commission — Regulatory framework on AI — automated snapshot FETCH-001469",
   "url": "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai",
   "published": null,
   "retrieved": "2026-12-11T16:37:13.061Z",
   "retrieved_by": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
   "hash": "269e01a735969e3e651feb46099e0e04ba783307d3f76eb48256f12bfd937f87",
   "snapshot": "snapshots/eu-regulatory-framework-ai/269e01a735969e3e651feb46099e0e04ba783307d3f76eb48256f12bfd937f87.html",
   "note": "Automated capture. normalized_sha256 77b134b342c41acf0cb46a854815e2dd5ffe08368efb95312d6f0734bcbd02b4 · extractor gc-extract/1.0.0. Snapshot is in ticker-build/scraper/data/."
  },
  {
   "id": "SRC-AUTO-FETCH-001551",
   "type": "observed-url",
   "title": "EU AI Act Service Desk — Article 50 — automated snapshot FETCH-001551",
   "url": "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50",
   "published": null,
   "retrieved": "2026-12-14T15:53:50.483Z",
   "retrieved_by": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
   "hash": "2e86cdf60e2c4d6e90d97c1d9d58a4fcdac2ec87b83e812c64d001c6fb2750d0",
   "snapshot": "snapshots/eu-ai-act-article-50/2e86cdf60e2c4d6e90d97c1d9d58a4fcdac2ec87b83e812c64d001c6fb2750d0.html",
   "note": "Automated capture. normalized_sha256 179838f4229abf4c3cda8e40b550ab309a6bbe6305f35871c5740fcef2b09dce · extractor gc-extract/1.0.0. Snapshot is in ticker-build/scraper/data/."
  },
  {
   "id": "SRC-AUTO-FETCH-001572",
   "type": "observed-url",
   "title": "EU AI Act Service Desk — Article 50 — automated snapshot FETCH-001572",
   "url": "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50",
   "published": null,
   "retrieved": "2026-12-15T14:44:34.048Z",
   "retrieved_by": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
   "hash": "e788ce4e3c02a9de81cbd62a1368ac502074eb1a084e9d6b6ecd354e819e1c91",
   "snapshot": "snapshots/eu-ai-act-article-50/e788ce4e3c02a9de81cbd62a1368ac502074eb1a084e9d6b6ecd354e819e1c91.html",
   "note": "Automated capture. normalized_sha256 95d94d01547c171c1038a8abe91e0a8965fef931c380f8c569383298b4a2fea3 · extractor gc-extract/1.0.0. Snapshot is in ticker-build/scraper/data/."
  },
  {
   "id": "SRC-AUTO-FETCH-001635",
   "type": "observed-url",
   "title": "EU AI Act Service Desk — Article 50 — automated snapshot FETCH-001635",
   "url": "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50",
   "published": null,
   "retrieved": "2026-12-17T07:26:05.185Z",
   "retrieved_by": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
   "hash": "3ad565c2a8e462b411fa788a9e2bd46ff3e56538ed9b66ef4243632c3aba71a9",
   "snapshot": "snapshots/eu-ai-act-article-50/3ad565c2a8e462b411fa788a9e2bd46ff3e56538ed9b66ef4243632c3aba71a9.html",
   "note": "Automated capture. normalized_sha256 179838f4229abf4c3cda8e40b550ab309a6bbe6305f35871c5740fcef2b09dce · extractor gc-extract/1.0.0. Snapshot is in ticker-build/scraper/data/."
  },
  {
   "id": "SRC-AUTO-FETCH-001659",
   "type": "observed-url",
   "title": "European Commission — Regulatory framework on AI — automated snapshot FETCH-001659",
   "url": "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai",
   "published": null,
   "retrieved": "2026-12-17T17:08:54.874Z",
   "retrieved_by": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
   "hash": "0b7ea8a186e5d0a56e8fe769d534f663a50ccecfd49335e45fc65135b57b95b2",
   "snapshot": "snapshots/eu-regulatory-framework-ai/0b7ea8a186e5d0a56e8fe769d534f663a50ccecfd49335e45fc65135b57b95b2.html",
   "note": "Automated capture. normalized_sha256 409b2c8f17be0c39ddf78e616c8fb220bfc1dbae3dd5ee6aac61838b2d169db6 · extractor gc-extract/1.1.0. Snapshot is in ticker-build/scraper/data/."
  },
  {
   "id": "SRC-AUTO-FETCH-001670",
   "type": "observed-url",
   "title": "Spotify Newsroom — AI Persona badges (2026-08-11) — automated snapshot FETCH-001670",
   "url": "https://newsroom.spotify.com/2026-08-11/ai-persona-badges-transparency/",
   "published": null,
   "retrieved": "2026-12-17T17:10:31.318Z",
   "retrieved_by": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
   "hash": "a3871a778eec9fcb03b572b97c99542190c737f00a8bd60cfa7b6e4411ee032f",
   "snapshot": "snapshots/spotify-ai-persona-20260811/a3871a778eec9fcb03b572b97c99542190c737f00a8bd60cfa7b6e4411ee032f.html",
   "note": "Automated capture. normalized_sha256 0114a726f954ef7b07ca253d18db5999e43a8588f5525a2b95a4f24e7a0ac084 · extractor gc-extract/1.1.0. Snapshot is in ticker-build/scraper/data/."
  },
  {
   "id": "SRC-AUTO-FETCH-001671",
   "type": "observed-url",
   "title": "Spotify Newsroom — One Year In: Human Artistry (2026-10-20) — automated snapshot FETCH-001671",
   "url": "https://newsroom.spotify.com/2026-10-20/prioritizing-human-artistry/",
   "published": null,
   "retrieved": "2026-12-17T17:10:43.324Z",
   "retrieved_by": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
   "hash": "b856b9441f9d93347f7d892d774eeaa50b80b901d460dd18baae2c73834997eb",
   "snapshot": "snapshots/spotify-human-artistry-20261020/b856b9441f9d93347f7d892d774eeaa50b80b901d460dd18baae2c73834997eb.html",
   "note": "Automated capture. normalized_sha256 b0a3cf5fc32fc3e251c9c8542851d7130f3dd434963c2e2e4b9c140a5216ee88 · extractor gc-extract/1.1.0. Snapshot is in ticker-build/scraper/data/."
  },
  {
   "id": "SRC-AUTO-FETCH-002818",
   "type": "observed-url",
   "title": "Spotify Newsroom — AI Persona badges (2026-08-11) — automated snapshot FETCH-002818",
   "url": "https://newsroom.spotify.com/2026-08-11/ai-persona-badges-transparency/",
   "published": null,
   "retrieved": "2027-01-01T08:37:47.911Z",
   "retrieved_by": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
   "hash": "9f9fa8afde294c2ed572b43b7a0a069e7acb7f576c8a611014e5cf3b4be2e11d",
   "snapshot": "snapshots/spotify-ai-persona-20260811/9f9fa8afde294c2ed572b43b7a0a069e7acb7f576c8a611014e5cf3b4be2e11d.html",
   "note": "Automated capture. normalized_sha256 1dd77a346dc1a682d0a343ca352315312dec4f07dfb8369f972ded5bde22f651 · extractor gc-extract/1.1.0. Snapshot is in ticker-build/scraper/data/."
  },
  {
   "id": "SRC-AUTO-FETCH-002819",
   "type": "observed-url",
   "title": "Spotify Newsroom — One Year In: Human Artistry (2026-10-20) — automated snapshot FETCH-002819",
   "url": "https://newsroom.spotify.com/2026-10-20/prioritizing-human-artistry/",
   "published": null,
   "retrieved": "2027-01-01T08:37:59.917Z",
   "retrieved_by": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
   "hash": "bcec92ca6c18dc16882994dfcfe3699bc7c62a50fc92e7f7130b2946a24ee3ab",
   "snapshot": "snapshots/spotify-human-artistry-20261020/bcec92ca6c18dc16882994dfcfe3699bc7c62a50fc92e7f7130b2946a24ee3ab.html",
   "note": "Automated capture. normalized_sha256 3224b78d99f52056a7ed98b65b432d6d4166560e1c22354bd34a92571ddbd374 · extractor gc-extract/1.1.0. Snapshot is in ticker-build/scraper/data/."
  }
 ],
 "claims": [
  {
   "id": "CLM-HOSTED",
   "text": "Hosted / monetized convenient lanes become more governed (licensed, permissioned, metered, discoverability-controlled).",
   "kind": "mechanism-thesis",
   "created_at": "2026-08-13"
  },
  {
   "id": "CLM-CROSSMKT",
   "text": "Similar gating primitives recur across music, publishing and scholarly deposit — convergence, not coordination.",
   "kind": "observation",
   "created_at": "2026-08-13"
  },
  {
   "id": "CLM-AUTHORSHIP",
   "text": "Authorship / publishing gate: disclosure, volume, human-contribution and legitimacy gates predate the freeze and continue evolving.",
   "kind": "mechanism-thesis",
   "created_at": "2026-08-13"
  },
  {
   "id": "CLM-TECHCLOSURE",
   "text": "Universal technical closure — raw generative capability becomes unavailable.",
   "kind": "parent",
   "created_at": "2026-08-13"
  },
  {
   "id": "CLM-HOSTED-ASYMMETRY",
   "text": "Hosted-access asymmetry: raw capability can expand while convenient licensed, discoverable, monetized lanes tighten.",
   "kind": "descendant",
   "parent": "CLM-TECHCLOSURE",
   "created_at": "2026-08-30"
  },
  {
   "id": "CLM-CADENCE-INTERVAL",
   "text": "Gate Closing events recur on a roughly six-month interval.",
   "kind": "parent",
   "created_at": "2026-08-13"
  },
  {
   "id": "CLM-CADENCE-RECUR",
   "text": "Gate Closing events recur; timing may be irregular, clustered, trigger-driven or market-specific.",
   "kind": "descendant",
   "parent": "CLM-CADENCE-INTERVAL",
   "created_at": "2026-08-30"
  },
  {
   "id": "CLM-COORDINATION",
   "text": "A unified secret cross-market command structure explains the observed gates.",
   "kind": "hypothesis",
   "created_at": "2026-08-13"
  },
  {
   "id": "CLM-KDP-DISCOVERY",
   "text": "KDP discoverability becomes the next major gate.",
   "kind": "forward-expectation",
   "created_at": "2026-08-13"
  },
  {
   "id": "CLM-DISCOVERYMODE",
   "text": "Spotify Discovery Mode suppresses non-participants.",
   "kind": "hypothesis",
   "created_at": "2026-08-13"
  },
  {
   "id": "CLM-NULL-VOLUME",
   "text": "NULL HYPOTHESIS (adversarial, added by Claude): volume/spam floods raise moderation cost and platforms add friction — this alone explains M-1, M-5, P-2, S-1, S-2 without any Gate Closing thesis.",
   "kind": "null-hypothesis",
   "created_at": "2026-09-05",
   "proposed_by": "Claude"
  }
 ],
 "predictions": [
  {
   "prediction_id": "PRED-001",
   "exact_claim": "A significant AI-music company loses practical independence by roughly mid-2028.",
   "entity": "IDX-AI",
   "market": "Music",
   "mechanism": "MECH-LICENSING",
   "created_at": "2026-08-13",
   "frozen_at": "2026-08-13",
   "prediction_horizon": "2 years",
   "expected_window": {
    "start": "2026-08-13",
    "end": "2028-06-30"
   },
   "initial_confidence": null,
   "initial_confidence_note": "No numeric confidence was stated at freeze. Do not backfill one.",
   "success_condition": "Acquisition, control rights, asset transfer, insolvency/displacement, or practical exclusive-license dependency.",
   "falsification_condition": "No such event by the window end; or durable independence of the tracked companies through the window.",
   "known_evidence_at_freeze": [
    "Udio–UMG settlement/JV (2025-10-29) and WMG deal (Nov 2025) — PRE-FREEZE; arguably already satisfies \"practical exclusive-license dependency\" (see PRED-001-R1 draft)"
   ],
   "source_refs": [
    "SRC-MAIN-PREVIEW-7d3a6d5"
   ],
   "author": "Rob (Lokivelli)",
   "claim_refs": [
    "CLM-HOSTED"
   ],
   "content_hash": "40385da6577ffe8b114c59d2e3318604616dbff1c0fc99c36831547264fbaf85"
  },
  {
   "prediction_id": "PRED-001-R1",
   "parent": "PRED-001",
   "exact_claim": "DRAFT DESCENDANT (not frozen): Excluding Udio (dependency pre-dates the freeze), at least one of {Suno, Stability AI, or another AI-music generator with a material user base} enters an acquisition, controlling investment, or exclusive-license dependency with a major rights holder by 2028-06-30.",
   "entity": "IDX-AI",
   "market": "Music",
   "mechanism": "MECH-LICENSING",
   "created_at": "2026-09-05",
   "frozen_at": null,
   "prediction_horizon": "≈22 months",
   "expected_window": {
    "start": "2026-09-05",
    "end": "2028-06-30"
   },
   "initial_confidence": null,
   "success_condition": "Public disclosure of acquisition / controlling investment / exclusive-license dependency of a named non-Udio AI-music company.",
   "falsification_condition": "None of the named class by 2028-06-30.",
   "known_evidence_at_freeze": [],
   "source_refs": [],
   "author": "Claude (proposed) — requires Rob to freeze",
   "claim_refs": [
    "CLM-HOSTED"
   ],
   "content_hash": null
  },
  {
   "prediction_id": "PRED-002",
   "exact_claim": "Where a meaningful pressure release occurs on a governed platform, at least some major governed platforms will later restore or replace that pressure with a stronger, broader, more consequential or differently positioned gate.",
   "entity": null,
   "market": "Cross-cutting",
   "mechanism": null,
   "created_at": "2026-08-30",
   "frozen_at": "2026-08-30",
   "prediction_horizon": "long range",
   "expected_window": null,
   "initial_confidence": null,
   "success_condition": "RECEIPT A (release, logged as AR) followed by RECEIPT B (stronger gate) on the same lane.",
   "falsification_condition": "Predicted second-stage tightening never follows a logged release; durable opposite pattern dominates.",
   "known_evidence_at_freeze": [
    "Udio 48-hour window (Nov 2025) — pre-freeze; calibration only"
   ],
   "source_refs": [
    "SRC-PROTOCOL-20260830"
   ],
   "author": "Rob (Lokivelli)",
   "claim_refs": [
    "CLM-HOSTED",
    "CLM-CADENCE-RECUR"
   ],
   "content_hash": "ea34149122a882ff222c148f2c6f68ab1f76987512469c978b37d8bbf35f813c"
  },
  {
   "prediction_id": "PRED-003",
   "exact_claim": "KDP discoverability becomes the next major gate.",
   "entity": "ENT-KDP",
   "market": "Publishing",
   "mechanism": "MECH-DISCOVERY",
   "created_at": "2026-08-13",
   "frozen_at": "2026-08-13",
   "prediction_horizon": null,
   "expected_window": null,
   "initial_confidence": null,
   "success_condition": "Official or strongly evidenced KDP ranking / discovery / eligibility rule tied to AI disclosure or provenance.",
   "falsification_condition": "Not stated at freeze. (Cannot miss as written — see A-5 in the 2026-09-05 audit.)",
   "known_evidence_at_freeze": [],
   "source_refs": [
    "SRC-MAIN-PREVIEW-7d3a6d5"
   ],
   "author": "Rob (Lokivelli)",
   "claim_refs": [
    "CLM-KDP-DISCOVERY"
   ],
   "content_hash": "a4460653874435f2136b10d0d0b33618c9ea543963b49c4b4057d91001f8c2a6"
  },
  {
   "prediction_id": "PRED-CADENCE-ORIG",
   "exact_claim": "Gate Closing events recur on a roughly six-month interval.",
   "entity": null,
   "market": "Cross-cutting",
   "mechanism": null,
   "created_at": "2026-08-13",
   "frozen_at": "2026-08-13",
   "prediction_horizon": "6 months",
   "expected_window": {
    "start": "2026-08-13",
    "end": "2027-02-13"
   },
   "initial_confidence": null,
   "success_condition": "Next cluster of gate events lands ~6 months after the prior cluster.",
   "falsification_condition": "Interval does not hold.",
   "known_evidence_at_freeze": [],
   "source_refs": [
    "SRC-MAIN-PREVIEW-7d3a6d5"
   ],
   "author": "Rob (Lokivelli)",
   "claim_refs": [
    "CLM-CADENCE-INTERVAL"
   ],
   "content_hash": "fe05a86c1877ea029fcac655386f482ef298531a4c84c8a982d5d9c8983143a4"
  },
  {
   "prediction_id": "PRED-TECHCLOSURE",
   "exact_claim": "Universal technical closure: raw generative audio capability becomes unavailable outside licensed lanes.",
   "entity": null,
   "market": "Music",
   "mechanism": "MECH-DISTRIBUTION",
   "created_at": "2026-08-13",
   "frozen_at": "2026-08-13",
   "prediction_horizon": null,
   "expected_window": null,
   "initial_confidence": null,
   "success_condition": "No open-weight / self-hosted generation remains practically available.",
   "falsification_condition": "Open-weight or self-hosted audio generation remains available.",
   "known_evidence_at_freeze": [
    "Stable Audio 3.0 open weights (2026-05-26) — pre-freeze; the parent was already dead at freeze and was adjudicated ASH on main"
   ],
   "source_refs": [
    "SRC-MAIN-PREVIEW-7d3a6d5"
   ],
   "author": "Rob (Lokivelli)",
   "claim_refs": [
    "CLM-TECHCLOSURE"
   ],
   "content_hash": "f2d9e5bb381dc0f0ee1f388cd424de3bb3f0845373bab274bcef32860bc75542"
  },
  {
   "prediction_id": "PRED-005-HUNCH",
   "visibility": "internal",
   "exact_claim": "There may be a hidden common-ownership or control relationship worth investigating because a portability-restricting change at Suno coincided with a highly relevant MusicFlow advertisement, while MusicFlow itself appears to share pricing fingerprints with other Flow-branded AI products. No Suno-to-MusicFlow ownership bridge has been demonstrated as of the freeze date.",
   "entity": "ENT-MUSICFLOW",
   "market": "Music",
   "mechanism": "MECH-EXPORT",
   "created_at": "2026-09-03",
   "frozen_at": "2026-09-03",
   "prediction_horizon": null,
   "expected_window": null,
   "initial_confidence": null,
   "success_condition": "Corporate filing, shared controlling officers/investors, disclosed acquisition/subsidiary/DBA, matching merchant entities, or first-party disclosure.",
   "falsification_condition": "Unrelated legal owner; template pricing; ad fully explained by ordinary targeting; no bridge after reasonable trace.",
   "known_evidence_at_freeze": [
    "Suno limits effective 2026-09-03",
    "MusicFlow $49.99/$179.99 = CinemaFlow / InteriorFlow pricing",
    "gclid-tracked ad encounter"
   ],
   "source_refs": [
    "SRC-HUNCH-20260903"
   ],
   "author": "Rob (Lokivelli)",
   "claim_refs": [],
   "content_hash": "425e36bc12ad160a6161993b0622316fea590573d8293034d5bf24cf41b614dc"
  }
 ],
 "legacy_records": [
  {
   "id": "M-1",
   "market": "Music",
   "mechanism": "Monetization threshold",
   "claim": "Spotify: 1,000 trailing annual streams required for recorded royalty eligibility.",
   "date": "Observed · Apr 2024",
   "direction": "supports",
   "state": "VERIFIED",
   "note": "Does not establish anti-creator intent; does not affect publishing royalties."
  },
  {
   "id": "M-2",
   "market": "Music",
   "mechanism": "Licensed-lane construction",
   "claim": "Spotify + major rights holders announced artist-first generative-AI collaboration under opt-in licensing structures.",
   "date": "Observed · Oct 2025",
   "direction": "supports",
   "state": "VERIFIED",
   "note": "Direct coordination inside music; not evidence of cross-market command."
  },
  {
   "id": "M-3",
   "market": "Music",
   "mechanism": "Export restriction",
   "claim": "Udio downloads remained disabled during the UMG transition.",
   "date": "Confirmed · Feb 2026",
   "direction": "supports",
   "state": "VERIFIED",
   "note": "Strong creation-side pincer example; later reversals should be preserved separately."
  },
  {
   "id": "M-4",
   "market": "Music",
   "mechanism": "Open technical counter",
   "claim": "Stable Audio 3.0 released open-weight models.",
   "date": "Observed · May 2026",
   "direction": "weakens",
   "state": "VERIFIED",
   "note": "Counterexample to a universal technical-closure claim."
  },
  {
   "id": "M-5",
   "market": "Music",
   "mechanism": "Discovery restriction",
   "claim": "AI-persona profiles announced for default exclusion from recommendations.",
   "date": "Announced · Aug 2026",
   "direction": "supports",
   "state": "VERIFIED",
   "note": "Targets AI-persona identity rather than all AI-assisted music."
  },
  {
   "id": "P-1",
   "market": "Publishing",
   "mechanism": "AI disclosure",
   "claim": "KDP requires disclosure of AI-generated text, images or translations; AI-assisted work is exempt.",
   "date": "Since · Sep 2023",
   "direction": "supports",
   "state": "VERIFIED",
   "note": "Disclosure is not itself a customer-facing ban."
  },
  {
   "id": "P-2",
   "market": "Publishing",
   "mechanism": "Volume gate",
   "claim": "KDP current help limits title creation to 10 titles per book format each week.",
   "date": "Snapshot · Aug 2026",
   "direction": "supports",
   "state": "VERIFIED",
   "note": "Prototype record; confirm source/date whenever the live docket is updated."
  },
  {
   "id": "P-3",
   "market": "Publishing",
   "mechanism": "Authorized AI expansion",
   "claim": "Audible and ACX expand AI narration / voice-replica use inside authorized and labeled channels.",
   "date": "Observed · 2025–2026",
   "direction": "weakens",
   "state": "VERIFIED",
   "note": "Counterexample to a simple anti-AI ratchet."
  },
  {
   "id": "S-1",
   "market": "Scholarly",
   "mechanism": "Verification",
   "claim": "arXiv endorsement requirements increased friction for new or unaffiliated submitters.",
   "date": "Observed · 2025–2026",
   "direction": "supports",
   "state": "VERIFIED",
   "note": "Does not by itself establish generative AI as the cause."
  },
  {
   "id": "S-2",
   "market": "Scholarly",
   "mechanism": "Human-basis policy",
   "claim": "Zenodo permits AI as a tool but rejects raw AI-only or bulk AI deposits without verifiable human research basis.",
   "date": "Observed · Apr 2026",
   "direction": "supports",
   "state": "VERIFIED",
   "note": "Tightening with permitted use, not a blanket ban."
  },
  {
   "id": "C-1",
   "market": "Cross-cutting",
   "mechanism": "Provenance / transparency",
   "claim": "EU AI Act transparency obligations began applying to covered synthetic media/content.",
   "date": "Observed · Aug 2026",
   "direction": "supports",
   "state": "VERIFIED",
   "note": "Regulatory pressure; not evidence of private cross-market coordination."
  },
  {
   "id": "C-2",
   "market": "Cross-cutting",
   "mechanism": "Acquisition / provenance litigation",
   "claim": "Sony Music Publishing and Warner Chappell sued Anthropic alleging unlawful acquisition of copyrighted works for Claude development.",
   "date": "Filed · Aug 28 2026",
   "direction": "supports",
   "state": "VERIFIED",
   "note": "Allegations are not a judgment; treat only as a post-freeze receipt."
  }
 ],
 "events": [
  {
   "event_id": "EVT-0001",
   "kind": "evidence",
   "title": "Spotify: 1,000-stream royalty eligibility threshold",
   "entity_id": "ENT-SPOTIFY",
   "mechanism_id": "MECH-MONETIZATION",
   "market": "Music",
   "date": "2024-04-01",
   "date_precision": "month",
   "posted_at": "2026-08-13",
   "direction": "supports",
   "magnitude": "1,000 trailing annual streams",
   "magnitude_method": "stated policy threshold",
   "previous_state": "WATCH",
   "new_state": "POSTED",
   "transition_reason": "Adjudicated restriction evidence on the public ledger (M-1).",
   "source_refs": [
    "SRC-SPOTIFY-ROYALTY-2023"
   ],
   "counterevidence_refs": [],
   "claim_refs": [
    "CLM-HOSTED",
    "CLM-NULL-VOLUME"
   ],
   "legacy_ref": "M-1",
   "proposed_by": {
    "actor": "legacy ledger drafting seat [Unknown]",
    "role": "model"
   },
   "adjudicated_by": {
    "actor": "Rob (Lokivelli) — published verdict on gate-closing-preview.html",
    "role": "human"
   },
   "audit_status": "POSTED",
   "note": "Does not establish anti-creator intent. Also fully consistent with the null hypothesis (payout-fraud / de-minimis cost).",
   "seq": 1,
   "prev_hash": null,
   "content_hash": "5bac4559bf0bb94ea737861f980b7501e31d0dc4ff7b0afe41ee370694fe4952"
  },
  {
   "event_id": "EVT-0002",
   "kind": "evidence",
   "title": "Spotify + majors: opt-in licensed generative-AI lane",
   "entity_id": "ENT-SPOTIFY",
   "mechanism_id": "MECH-LICENSING",
   "market": "Music",
   "date": "2025-10-16",
   "date_precision": "month",
   "posted_at": "2026-08-13",
   "direction": "supports",
   "magnitude": "structural",
   "magnitude_method": "qualitative",
   "previous_state": "WATCH",
   "new_state": "POSTED",
   "transition_reason": "Adjudicated (M-2).",
   "source_refs": [
    "SRC-SPOTIFY-AI-20251016"
   ],
   "counterevidence_refs": [],
   "claim_refs": [
    "CLM-HOSTED",
    "CLM-CROSSMKT"
   ],
   "legacy_ref": "M-2",
   "proposed_by": {
    "actor": "legacy ledger drafting seat [Unknown]",
    "role": "model"
   },
   "adjudicated_by": {
    "actor": "Rob (Lokivelli) — published verdict on gate-closing-preview.html",
    "role": "human"
   },
   "audit_status": "POSTED",
   "note": "Direct coordination INSIDE music. Not cross-market command.",
   "seq": 2,
   "prev_hash": "5bac4559bf0bb94ea737861f980b7501e31d0dc4ff7b0afe41ee370694fe4952",
   "content_hash": "38c33326ea3cb78cf90dcaa069f86e99e3b77306af69ef4f91a63ebe13d16700"
  },
  {
   "event_id": "EVT-0003",
   "kind": "evidence",
   "title": "Udio disables user downloads after UMG settlement / JV",
   "entity_id": "ENT-UDIO",
   "mechanism_id": "MECH-EXPORT",
   "market": "Music",
   "date": "2025-10-29",
   "date_precision": "day",
   "posted_at": "2026-08-13",
   "direction": "supports",
   "magnitude": "downloads disabled",
   "magnitude_method": "binary capability",
   "previous_state": "WATCH",
   "new_state": "POSTED",
   "transition_reason": "Adjudicated (M-3). Creation-side pincer: export closed as a condition of the licensed lane.",
   "source_refs": [
    "SRC-ROUTENOTE-20251124",
    "SRC-CHARTLEX-20260512"
   ],
   "counterevidence_refs": [],
   "claim_refs": [
    "CLM-HOSTED",
    "CLM-HOSTED-ASYMMETRY"
   ],
   "legacy_ref": "M-3",
   "counterpart": {
    "entity": "Universal Music Group (rights holder)",
    "effect": "gains licensed control of a generation lane",
    "mechanism": "MECH-LICENSING",
    "ledger_side": "opening for rights holders / bite for users"
   },
   "proposed_by": {
    "actor": "legacy ledger drafting seat [Unknown]",
    "role": "model"
   },
   "adjudicated_by": {
    "actor": "Rob (Lokivelli) — published verdict on gate-closing-preview.html",
    "role": "human"
   },
   "audit_status": "POSTED",
   "seq": 3,
   "prev_hash": "38c33326ea3cb78cf90dcaa069f86e99e3b77306af69ef4f91a63ebe13d16700",
   "content_hash": "bc9a9dc048db821958966935dff2d86c8cd658b3529ca6df6b0c7353f248d74a"
  },
  {
   "event_id": "EVT-0004",
   "kind": "transition",
   "title": "Udio 48-hour download window (RELEASE)",
   "entity_id": "ENT-UDIO",
   "mechanism_id": "MECH-EXPORT",
   "market": "Music",
   "date": "2025-11-01",
   "date_precision": "unknown-within-Nov-2025",
   "posted_at": "2026-09-05",
   "direction": "weakens",
   "magnitude": "48 hours",
   "magnitude_method": "stated duration",
   "previous_state": "POSTED",
   "new_state": "AR",
   "transition_reason": "A release occurred. Release alone = AR. Durability not shown. This is the first complete BITE→RELEASE→BITE case in the corpus and it PRE-DATES the freeze; it calibrates the machine, it does not score PRED-002.",
   "source_refs": [
    "SRC-ROUTENOTE-20251124",
    "SRC-BILLBOARD-UDIO-48H"
   ],
   "counterevidence_refs": [],
   "claim_refs": [
    "CLM-HOSTED"
   ],
   "prediction_refs": [],
   "proposed_by": {
    "actor": "Claude (re-entry seat, session 2026-09-05)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "note": "Referenced in the M-3 note on main (\"temporary reversals are retained separately\") but never ledgered. Window dates [Unknown].",
   "seq": 4,
   "prev_hash": "bc9a9dc048db821958966935dff2d86c8cd658b3529ca6df6b0c7353f248d74a",
   "content_hash": "eb6f31d432733227de057217f1fd009790f1d2fe67b0447dd4c721c194cc283d"
  },
  {
   "event_id": "EVT-0005",
   "kind": "transition",
   "title": "Udio downloads disabled again after window (second BITE)",
   "entity_id": "ENT-UDIO",
   "mechanism_id": "MECH-EXPORT",
   "market": "Music",
   "date": "2025-11-03",
   "date_precision": "unknown-within-Nov-2025",
   "posted_at": "2026-09-05",
   "direction": "supports",
   "magnitude": "downloads disabled (persisting through May 2026 staged rollout)",
   "magnitude_method": "binary capability",
   "previous_state": "AR",
   "new_state": "POSTED",
   "transition_reason": "Release lasted 48 hours; export remains closed per 2025-11-24 and 2026-05-12 sources. AR → POSTED: the opening was not durable.",
   "source_refs": [
    "SRC-ROUTENOTE-20251124",
    "SRC-CHARTLEX-20260512"
   ],
   "counterevidence_refs": [],
   "claim_refs": [
    "CLM-HOSTED",
    "CLM-CADENCE-RECUR"
   ],
   "parent_event_id": "EVT-0004",
   "proposed_by": {
    "actor": "Claude (re-entry seat, session 2026-09-05)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "seq": 5,
   "prev_hash": "eb6f31d432733227de057217f1fd009790f1d2fe67b0447dd4c721c194cc283d",
   "content_hash": "5a7f59ae82d0c297ad28bde1c04b388b36c63206597dacd6643b1a6072ab0a5c"
  },
  {
   "event_id": "EVT-0006",
   "kind": "evidence",
   "title": "arXiv Mathematics: endorsement policy tightened",
   "entity_id": "ENT-ARXIV",
   "mechanism_id": "MECH-IDENTITY",
   "market": "Scholarly",
   "date": "2025-12-10",
   "date_precision": "day",
   "posted_at": "2026-09-05",
   "direction": "supports",
   "magnitude": "endorsement gate (Math)",
   "magnitude_method": "policy scope",
   "source_refs": [
    "SRC-ARXIV-20251210"
   ],
   "counterevidence_refs": [],
   "claim_refs": [
    "CLM-CROSSMKT",
    "CLM-NULL-VOLUME"
   ],
   "proposed_by": {
    "actor": "Claude (re-entry seat, session 2026-09-05)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "note": "Primary date recovered this seat. Precedes and is extended by EVT-0007.",
   "seq": 6,
   "prev_hash": "5a7f59ae82d0c297ad28bde1c04b388b36c63206597dacd6643b1a6072ab0a5c",
   "content_hash": "458e38b486445ed2f9cf2a42a4cca13aad785708273fa4f3ed92ad3b1d8cef91"
  },
  {
   "event_id": "EVT-0007",
   "kind": "evidence",
   "title": "arXiv: institutional email no longer sufficient for endorsement (all categories)",
   "entity_id": "ENT-ARXIV",
   "mechanism_id": "MECH-IDENTITY",
   "market": "Scholarly",
   "date": "2026-01-21",
   "date_precision": "day",
   "posted_at": "2026-08-13",
   "direction": "supports",
   "magnitude": "endorsement gate (all categories)",
   "magnitude_method": "policy scope",
   "previous_state": "WATCH",
   "new_state": "POSTED",
   "transition_reason": "Adjudicated (S-1).",
   "source_refs": [
    "SRC-ARXIV-20260121"
   ],
   "counterevidence_refs": [],
   "claim_refs": [
    "CLM-CROSSMKT",
    "CLM-NULL-VOLUME"
   ],
   "legacy_ref": "S-1",
   "parent_event_id": "EVT-0006",
   "proposed_by": {
    "actor": "legacy ledger drafting seat [Unknown]",
    "role": "model"
   },
   "adjudicated_by": {
    "actor": "Rob (Lokivelli) — published verdict on gate-closing-preview.html",
    "role": "human"
   },
   "audit_status": "POSTED",
   "note": "arXiv states the rationale as \"non-scientific submissions\", not AI. The ledger correctly declines to attribute cause.",
   "seq": 7,
   "prev_hash": "458e38b486445ed2f9cf2a42a4cca13aad785708273fa4f3ed92ad3b1d8cef91",
   "content_hash": "d57bc125a20416fa650ee7c97e008330819edf7142c2aecbb86504c2a8aca001"
  },
  {
   "event_id": "EVT-0008",
   "kind": "evidence",
   "title": "Zenodo: human research basis required; raw/bulk AI deposits rejected",
   "entity_id": "ENT-ZENODO",
   "mechanism_id": "MECH-PUBLICATION",
   "market": "Scholarly",
   "date": "2026-04-01",
   "date_precision": "month",
   "posted_at": "2026-08-13",
   "direction": "supports",
   "magnitude": "human basis required",
   "magnitude_method": "policy scope",
   "previous_state": "WATCH",
   "new_state": "POSTED",
   "transition_reason": "Adjudicated (S-2).",
   "source_refs": [
    "SRC-ZENODO-POLICY"
   ],
   "counterevidence_refs": [],
   "claim_refs": [
    "CLM-CROSSMKT",
    "CLM-AUTHORSHIP",
    "CLM-NULL-VOLUME"
   ],
   "legacy_ref": "S-2",
   "proposed_by": {
    "actor": "legacy ledger drafting seat [Unknown]",
    "role": "model"
   },
   "adjudicated_by": {
    "actor": "Rob (Lokivelli) — published verdict on gate-closing-preview.html",
    "role": "human"
   },
   "audit_status": "POSTED",
   "note": "Tightening with permitted use, not a blanket ban.",
   "seq": 8,
   "prev_hash": "d57bc125a20416fa650ee7c97e008330819edf7142c2aecbb86504c2a8aca001",
   "content_hash": "b56b07afe7486c36795c1ca29f925e206382b9dca471fd1a9fac45e29f3ad4c4"
  },
  {
   "event_id": "EVT-0009",
   "kind": "transition",
   "title": "Stable Audio 3.0 released with open weights (OPENING)",
   "entity_id": "ENT-STABILITY",
   "mechanism_id": "MECH-DISTRIBUTION",
   "market": "Music",
   "date": "2026-05-26",
   "date_precision": "day",
   "posted_at": "2026-08-13",
   "direction": "weakens",
   "magnitude": "open weights",
   "magnitude_method": "binary capability",
   "previous_state": "WATCH",
   "new_state": "AR",
   "transition_reason": "Adjudicated as counter-evidence (M-4): kills the universal technical-closure parent. Under AR-AP-v2 an opening enters as AR until durability is shown.",
   "source_refs": [
    "SRC-MARKTECHPOST-20260526"
   ],
   "counterevidence_refs": [],
   "claim_refs": [
    "CLM-TECHCLOSURE",
    "CLM-HOSTED-ASYMMETRY"
   ],
   "prediction_refs": [
    "PRED-TECHCLOSURE"
   ],
   "legacy_ref": "M-4",
   "proposed_by": {
    "actor": "legacy ledger drafting seat [Unknown]",
    "role": "model"
   },
   "adjudicated_by": {
    "actor": "Rob (Lokivelli) — published verdict on gate-closing-preview.html",
    "role": "human"
   },
   "audit_status": "POSTED",
   "note": "Note wording on main: \"Kills universal technical-closure parent claim.\" G3 softened it; see EVT-0037 (lineage).",
   "seq": 9,
   "prev_hash": "b56b07afe7486c36795c1ca29f925e206382b9dca471fd1a9fac45e29f3ad4c4",
   "content_hash": "abee613bec8d53364d2ffbc38759c73d42aecce7ca566fe3b5e64cc441d58497"
  },
  {
   "event_id": "EVT-0010",
   "kind": "transition",
   "title": "Stable Audio 3.0 open weights — AP candidate (durability)",
   "entity_id": "ENT-STABILITY",
   "mechanism_id": "MECH-DISTRIBUTION",
   "market": "Music",
   "date": "2026-09-05",
   "date_precision": "day",
   "posted_at": "2026-09-05",
   "direction": "weakens",
   "magnitude": "≈3.4 months open",
   "magnitude_method": "elapsed time since release",
   "previous_state": "AR",
   "new_state": "AP",
   "transition_reason": "Weights remain publicly available ~3.4 months after release with no withdrawal observed. Proposing AP; Rob decides whether 3.4 months is \"durable\".",
   "durability_evidence": "No retraction observed 2026-05-26 → 2026-09-05 [Claude search 2026-09-05]. Weak: no primary Stability post captured.",
   "source_refs": [
    "SRC-MARKTECHPOST-20260526"
   ],
   "counterevidence_refs": [],
   "claim_refs": [
    "CLM-HOSTED-ASYMMETRY"
   ],
   "proposed_by": {
    "actor": "Claude (re-entry seat, session 2026-09-05)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "seq": 10,
   "prev_hash": "abee613bec8d53364d2ffbc38759c73d42aecce7ca566fe3b5e64cc441d58497",
   "content_hash": "77c979c51d7dc3618adee437d6ef959a460f4027b9bc59fee2bd43e5d5efaffd"
  },
  {
   "event_id": "EVT-0011",
   "kind": "evidence",
   "title": "KDP requires disclosure of AI-generated content; AI-assisted exempt",
   "entity_id": "ENT-KDP",
   "mechanism_id": "MECH-DISCLOSURE",
   "market": "Publishing",
   "date": "2023-09-01",
   "date_precision": "month",
   "posted_at": "2026-08-13",
   "direction": "supports",
   "magnitude": "disclosure gate",
   "magnitude_method": "policy scope",
   "previous_state": "WATCH",
   "new_state": "POSTED",
   "transition_reason": "Adjudicated (P-1).",
   "source_refs": [
    "SRC-KDP-AI-DISCLOSURE"
   ],
   "counterevidence_refs": [],
   "claim_refs": [
    "CLM-AUTHORSHIP",
    "CLM-CROSSMKT"
   ],
   "legacy_ref": "P-1",
   "proposed_by": {
    "actor": "legacy ledger drafting seat [Unknown]",
    "role": "model"
   },
   "adjudicated_by": {
    "actor": "Rob (Lokivelli) — published verdict on gate-closing-preview.html",
    "role": "human"
   },
   "audit_status": "POSTED",
   "note": "Disclosure is not a customer-facing ban.",
   "seq": 11,
   "prev_hash": "77c979c51d7dc3618adee437d6ef959a460f4027b9bc59fee2bd43e5d5efaffd",
   "content_hash": "457953fb8b8ea0c89481614174a7b23d5aa70235f7ae3c364e61a24df0f25be0"
  },
  {
   "event_id": "EVT-0012",
   "kind": "evidence",
   "title": "KDP title-creation limit: 10 per book format per week (replaces 3/day)",
   "entity_id": "ENT-KDP",
   "mechanism_id": "MECH-VOLUME",
   "market": "Publishing",
   "date": "2025-11-01",
   "date_precision": "quarter [Estimate: \"late 2025\" per secondary]",
   "posted_at": "2026-08-13",
   "direction": "supports",
   "magnitude": "10/week/format (30/week total)",
   "magnitude_method": "stated policy threshold",
   "source_refs": [
    "SRC-AUTHORCLIMB-KDP",
    "SRC-KDP-HELP-G201857950"
   ],
   "counterevidence_refs": [],
   "claim_refs": [
    "CLM-AUTHORSHIP",
    "CLM-NULL-VOLUME"
   ],
   "legacy_ref": "P-2",
   "proposed_by": {
    "actor": "legacy ledger drafting seat [Unknown]",
    "role": "model"
   },
   "adjudicated_by": {
    "actor": "Rob (Lokivelli) — published verdict on gate-closing-preview.html",
    "role": "human"
   },
   "audit_status": "POSTED",
   "note": "Primary snapshot with retrieval date still pending; weight currently carried by a secondary source.",
   "seq": 12,
   "prev_hash": "457953fb8b8ea0c89481614174a7b23d5aa70235f7ae3c364e61a24df0f25be0",
   "content_hash": "dbe24bb2950cc66a159595cdb3623bd0cfa6e4c76372cb13862e5047baf821c7"
  },
  {
   "event_id": "EVT-0013",
   "kind": "transition",
   "title": "Audible / ACX expand AI narration and Voice Replica inside authorized channels (OPENING)",
   "entity_id": "ENT-ACX",
   "mechanism_id": "MECH-LICENSING",
   "market": "Publishing",
   "date": "2025-06-01",
   "date_precision": "year-range 2025–2026",
   "posted_at": "2026-08-13",
   "direction": "weakens",
   "magnitude": "authorized lane",
   "magnitude_method": "qualitative",
   "previous_state": "WATCH",
   "new_state": "AR",
   "transition_reason": "Adjudicated as counter-evidence (P-3). Governance expanded AI use inside an authorized, labeled channel.",
   "source_refs": [
    "SRC-ACX-AI-NARRATION"
   ],
   "counterevidence_refs": [],
   "claim_refs": [
    "CLM-AUTHORSHIP",
    "CLM-HOSTED-ASYMMETRY"
   ],
   "legacy_ref": "P-3",
   "proposed_by": {
    "actor": "legacy ledger drafting seat [Unknown]",
    "role": "model"
   },
   "adjudicated_by": {
    "actor": "Rob (Lokivelli) — published verdict on gate-closing-preview.html",
    "role": "human"
   },
   "audit_status": "POSTED",
   "note": "Opening inside a licensed lane is simultaneously evidence FOR the governed-lane pattern. Double-sided by nature; kept as counter per main.",
   "seq": 13,
   "prev_hash": "dbe24bb2950cc66a159595cdb3623bd0cfa6e4c76372cb13862e5047baf821c7",
   "content_hash": "66e5be0b80752d405a71aa24921241b17656241ddc6299971fe2360edb21ca9e"
  },
  {
   "event_id": "EVT-0014",
   "kind": "transition",
   "title": "ACX authorized AI narration — AP candidate",
   "entity_id": "ENT-ACX",
   "mechanism_id": "MECH-LICENSING",
   "market": "Publishing",
   "date": "2026-09-05",
   "date_precision": "day",
   "posted_at": "2026-09-05",
   "direction": "weakens",
   "magnitude": ">12 months",
   "magnitude_method": "elapsed time",
   "previous_state": "AR",
   "new_state": "AP",
   "transition_reason": "Program has persisted across 2025–2026 per main. Proposing AP.",
   "durability_evidence": "Persistence across 2025–2026 per the public ledger; no primary re-fetch this seat.",
   "source_refs": [
    "SRC-ACX-AI-NARRATION"
   ],
   "counterevidence_refs": [],
   "claim_refs": [
    "CLM-HOSTED-ASYMMETRY"
   ],
   "proposed_by": {
    "actor": "Claude (re-entry seat, session 2026-09-05)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "seq": 14,
   "prev_hash": "66e5be0b80752d405a71aa24921241b17656241ddc6299971fe2360edb21ca9e",
   "content_hash": "08a7f11b6d34feaa5e9bb300caa6d7f8c2d933591c9bfbdd43ef47d72fe8e709"
  },
  {
   "event_id": "EVT-0015",
   "kind": "transition",
   "title": "Diamond Open Access journals — durable no-APC lane (AP candidate)",
   "entity_id": "ENT-DIAMONDOA",
   "mechanism_id": "MECH-PUBLICATION",
   "market": "Scholarly",
   "date": "2026-08-13",
   "date_precision": "as-of",
   "posted_at": "2026-09-05",
   "direction": "weakens",
   "magnitude": "large journal population, no APC",
   "magnitude_method": "qualitative per main counter-evidence section",
   "previous_state": "WATCH",
   "new_state": "AP",
   "transition_reason": "Main lists Diamond OA as strong counterevidence to universal scholarly closure. It is durable by any standard (years). Entering directly as AP candidate — the A/P book must not be born empty.",
   "durability_evidence": "Multi-year persistence; DOAJ population. Not fetched this seat — LOW until a primary count is captured.",
   "source_refs": [
    "SRC-MAIN-PREVIEW-7d3a6d5"
   ],
   "counterevidence_refs": [],
   "claim_refs": [
    "CLM-CROSSMKT",
    "CLM-HOSTED-ASYMMETRY"
   ],
   "proposed_by": {
    "actor": "Claude (re-entry seat, session 2026-09-05)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "seq": 15,
   "prev_hash": "08a7f11b6d34feaa5e9bb300caa6d7f8c2d933591c9bfbdd43ef47d72fe8e709",
   "content_hash": "25132f874b2f7f149244f9b4ad1a643bacce658697ce81bcb5ca7a35aea3cac2"
  },
  {
   "event_id": "EVT-0016",
   "kind": "evidence",
   "title": "EU AI Act Art. 50 transparency obligations apply",
   "entity_id": "ENT-EUAIACT",
   "mechanism_id": "MECH-PROVENANCE",
   "market": "Cross-cutting",
   "date": "2026-08-02",
   "date_precision": "day",
   "posted_at": "2026-08-13",
   "direction": "supports",
   "magnitude": "transparency gate",
   "magnitude_method": "statutory scope",
   "previous_state": "WATCH",
   "new_state": "POSTED",
   "transition_reason": "Adjudicated (C-1).",
   "source_refs": [
    "SRC-EUAIACT-ART50"
   ],
   "counterevidence_refs": [],
   "claim_refs": [
    "CLM-CROSSMKT"
   ],
   "legacy_ref": "C-1",
   "causal_link": "regulatory-common-cause",
   "proposed_by": {
    "actor": "legacy ledger drafting seat [Unknown]",
    "role": "model"
   },
   "adjudicated_by": {
    "actor": "Rob (Lokivelli) — published verdict on gate-closing-preview.html",
    "role": "human"
   },
   "audit_status": "POSTED",
   "note": "ROOT of a regulatory common cause. Any downstream EU-driven disclosure record must link here or provenance will be triple-counted.",
   "seq": 16,
   "prev_hash": "25132f874b2f7f149244f9b4ad1a643bacce658697ce81bcb5ca7a35aea3cac2",
   "content_hash": "bd2ce4c19e8fec20a8c9731c4371bc38f0d275a4a623e1b8181e36bf1114db47"
  },
  {
   "event_id": "EVT-0017",
   "kind": "observation",
   "title": "Suno announces download limits (effective 2026-09-03)",
   "entity_id": "ENT-SUNO",
   "mechanism_id": "MECH-EXPORT",
   "market": "Music",
   "date": "2026-08-10",
   "date_precision": "day",
   "posted_at": "2026-09-05",
   "direction": "supports",
   "magnitude": "announced: Free 7 lifetime · Pro 20/mo · Premier 60/mo · Studio unlimited · retroactive · paid overage",
   "magnitude_method": "stated policy thresholds",
   "source_refs": [
    "SRC-SUNO-TOS-20260810"
   ],
   "counterevidence_refs": [],
   "claim_refs": [
    "CLM-HOSTED",
    "CLM-CADENCE-RECUR"
   ],
   "proposed_by": {
    "actor": "Claude (re-entry seat, session 2026-09-05)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "note": "Announcement, pre-effect. Counter-note preserved: \"Songs downloaded from Suno on paid plans remain yours.\" Ownership is not removed; export is metered.",
   "seq": 17,
   "prev_hash": "bd2ce4c19e8fec20a8c9731c4371bc38f0d275a4a623e1b8181e36bf1114db47",
   "content_hash": "67e8d3fe4932ca6ac2a826f8837a4a55a38145c48e18fbf96988b9f5c0615367"
  },
  {
   "event_id": "EVT-0018",
   "kind": "transition",
   "title": "Suno download limits take effect; export metered and monetized",
   "entity_id": "ENT-SUNO",
   "mechanism_id": "MECH-EXPORT",
   "market": "Music",
   "date": "2026-09-03",
   "date_precision": "day",
   "posted_at": "2026-09-05",
   "direction": "supports",
   "magnitude": "Free 7 lifetime · Pro 20/mo · Premier 60/mo · applies to pre-existing songs",
   "magnitude_method": "stated policy thresholds",
   "previous_state": "WATCH",
   "new_state": "POSTED",
   "transition_reason": "Post-freeze bite on the export lane. Replicates the Udio export pattern (EVT-0003) through a DIFFERENT causal path: Udio was settlement-driven; Suno is ToS/business-driven. Counts to MECH-EXPORT confidence, not to Udio.",
   "source_refs": [
    "SRC-SUNO-TOS-20260810"
   ],
   "counterevidence_refs": [],
   "claim_refs": [
    "CLM-HOSTED",
    "CLM-CADENCE-RECUR",
    "CLM-HOSTED-ASYMMETRY"
   ],
   "prediction_refs": [],
   "replication_of": "EVT-0003",
   "causal_link": "independent-adoption",
   "causal_link_confidence": "[Inference] — no evidence of copied policy or shared cause; different trigger",
   "parent_event_id": "EVT-0017",
   "counterpart": {
    "entity": "Suno users with pre-existing libraries; portability tools (demand created)",
    "effect": "lose free export of existing work; alternative-channel demand appears",
    "mechanism": "MECH-METERING",
    "ledger_side": "bite for users; opening for substitutes"
   },
   "proposed_by": {
    "actor": "Claude (re-entry seat, session 2026-09-05)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "note": "Second mechanism on same event: MECH-METERING / MECH-MONETIZATION (paid overage). Recorded on the export lane; matrix shows metering via counterpart.",
   "seq": 18,
   "prev_hash": "67e8d3fe4932ca6ac2a826f8837a4a55a38145c48e18fbf96988b9f5c0615367",
   "content_hash": "78314ef8faa87caf4883a4d162ec63a0ca625b17b35985b06018bcddf9913a98"
  },
  {
   "event_id": "EVT-0019",
   "kind": "evidence",
   "title": "Spotify announces AI Persona label; default exclusion from recommendations (rollout mid-Sept 2026)",
   "entity_id": "ENT-SPOTIFY",
   "mechanism_id": "MECH-IDENTITY",
   "market": "Music",
   "date": "2026-08-11",
   "date_precision": "day",
   "posted_at": "2026-08-13",
   "direction": "supports",
   "magnitude": "default discovery exclusion (announced)",
   "magnitude_method": "stated policy",
   "source_refs": [
    "SRC-SPOT-NEWSROOM-20260811",
    "SRC-TC-20260811"
   ],
   "counterevidence_refs": [],
   "claim_refs": [
    "CLM-HOSTED",
    "CLM-DISCOVERYMODE",
    "CLM-NULL-VOLUME"
   ],
   "legacy_ref": "M-5",
   "proposed_by": {
    "actor": "legacy ledger drafting seat [Unknown]",
    "role": "model"
   },
   "adjudicated_by": {
    "actor": "Rob (Lokivelli) — published verdict on gate-closing-preview.html",
    "role": "human"
   },
   "audit_status": "POSTED",
   "note": "ANNOUNCED, NOT IN FORCE as of 2026-09-05. Lane stays WATCH until observed after rollout. Recorded on the IDENTITY lane because determination is by identity review, with DISCOVERY as the effect. Opt-in via follow preserved as a counter-detail.",
   "seq": 19,
   "prev_hash": "78314ef8faa87caf4883a4d162ec63a0ca625b17b35985b06018bcddf9913a98",
   "content_hash": "66d73c63f8e6218276f7cc1d493049bb8c8d616aa5f95d4b13f657e080d74e00"
  },
  {
   "event_id": "EVT-0020",
   "kind": "correction",
   "title": "CORRECTION: \"Likely AI Persona\" wording in M-5 is unsourced",
   "entity_id": "ENT-SPOTIFY",
   "mechanism_id": "MECH-IDENTITY",
   "market": "Music",
   "date": "2026-09-05",
   "date_precision": "day",
   "posted_at": "2026-09-05",
   "parent_event_id": "EVT-0019",
   "source_refs": [
    "SRC-SPOT-NEWSROOM-20260811",
    "SRC-TC-20260811"
   ],
   "counterevidence_refs": [],
   "claim_refs": [],
   "proposed_by": {
    "actor": "Claude (re-entry seat, session 2026-09-05)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "note": "main / G2a / G2b say \"AI Persona / Likely AI Persona\". Neither Spotify newsroom nor TechCrunch contains \"Likely AI Persona\". G3 dropped it silently. Origin [Unknown]. This correction does not delete EVT-0019; it annotates it. Rob to adjudicate whether the phrase has a source.",
   "seq": 20,
   "prev_hash": "66d73c63f8e6218276f7cc1d493049bb8c8d616aa5f95d4b13f657e080d74e00",
   "content_hash": "4419ca7563db4c319bcda4f242e8462942786fa84bbf42fc361c9004ae9f771f"
  },
  {
   "event_id": "EVT-0021",
   "kind": "prediction-freeze",
   "title": "Prediction freeze 2026-08-13 (AI-Music Pincer)",
   "entity_id": null,
   "mechanism_id": null,
   "market": "Cross-cutting",
   "date": "2026-08-13",
   "date_precision": "day",
   "posted_at": "2026-08-13",
   "source_refs": [
    "SRC-MAIN-PREVIEW-7d3a6d5"
   ],
   "prediction_refs": [
    "PRED-001",
    "PRED-003",
    "PRED-CADENCE-ORIG",
    "PRED-TECHCLOSURE"
   ],
   "claim_refs": [],
   "proposed_by": {
    "actor": "Rob (Lokivelli) — published verdict on gate-closing-preview.html",
    "role": "human"
   },
   "adjudicated_by": {
    "actor": "Rob (Lokivelli) — published verdict on gate-closing-preview.html",
    "role": "human"
   },
   "audit_status": "POSTED",
   "note": "Frozen text: \"The gates will not close all at once. They will remain open just long enough to teach the crowd the road. Then the tolls will rise, the keys will change hands, and permission will masquerade as progress.\" Rhetoric; the scoreable content is in the prediction instruments.",
   "seq": 21,
   "prev_hash": "4419ca7563db4c319bcda4f242e8462942786fa84bbf42fc361c9004ae9f771f",
   "content_hash": "d5f32954ce5f50f3bb0fe1d85ba03c359aef7206a7e8d75efe780a6cbc46108e"
  },
  {
   "event_id": "EVT-0022",
   "kind": "evidence",
   "title": "Sony Music Publishing + Warner Chappell v. Anthropic filed",
   "entity_id": "ENT-ANTHROPIC",
   "mechanism_id": "MECH-PROVENANCE",
   "market": "Cross-cutting",
   "date": "2026-08-28",
   "date_precision": "day",
   "posted_at": "2026-08-30",
   "direction": "supports",
   "magnitude": "post-freeze receipt (allegation)",
   "magnitude_method": "qualitative",
   "previous_state": "WATCH",
   "new_state": "POSTED",
   "transition_reason": "Adjudicated (C-2) as consistent with an acquisition/provenance/licensing gate — not proof of the thesis.",
   "source_refs": [
    "SRC-COURT-SONY-WARNER-V-ANTHROPIC",
    "SRC-MBW-20260828",
    "SRC-TC-20260829"
   ],
   "counterevidence_refs": [],
   "claim_refs": [
    "CLM-HOSTED"
   ],
   "legacy_ref": "C-2",
   "counterpart": {
    "entity": "Sony Music Publishing; Warner Chappell",
    "effect": "assert licensing/provenance control over training corpus acquisition",
    "mechanism": "MECH-LICENSING",
    "ledger_side": "pressure applied by rights holders"
   },
   "proposed_by": {
    "actor": "legacy ledger drafting seat [Unknown]",
    "role": "model"
   },
   "adjudicated_by": {
    "actor": "Rob (Lokivelli) — published verdict on gate-closing-preview.html",
    "role": "human"
   },
   "audit_status": "POSTED",
   "note": "Filed 15 days after freeze. Allegations are not a judgment.",
   "seq": 22,
   "prev_hash": "d5f32954ce5f50f3bb0fe1d85ba03c359aef7206a7e8d75efe780a6cbc46108e",
   "content_hash": "cd4a164e73875ab3004e249e3812a380bf396cdec33fabc3c4698b1a482825d6"
  },
  {
   "event_id": "EVT-0023",
   "kind": "prediction-freeze",
   "title": "Protocol freeze 2026-08-30: failure/resurrection rules; PRED-002 frozen",
   "entity_id": null,
   "mechanism_id": null,
   "market": "Cross-cutting",
   "date": "2026-08-30",
   "date_precision": "day",
   "posted_at": "2026-08-30",
   "source_refs": [
    "SRC-PROTOCOL-20260830"
   ],
   "prediction_refs": [
    "PRED-002"
   ],
   "claim_refs": [
    "CLM-CADENCE-RECUR",
    "CLM-HOSTED-ASYMMETRY"
   ],
   "proposed_by": {
    "actor": "Rob (Lokivelli) — 2026-08-30 failure/resurrection protocol",
    "role": "human"
   },
   "adjudicated_by": {
    "actor": "Rob (Lokivelli) — 2026-08-30 failure/resurrection protocol",
    "role": "human"
   },
   "audit_status": "POSTED",
   "note": "Two-receipt rule frozen prospectively. \"No later event may alter the text or date of an earlier frozen prediction.\"",
   "seq": 23,
   "prev_hash": "cd4a164e73875ab3004e249e3812a380bf396cdec33fabc3c4698b1a482825d6",
   "content_hash": "1141441496dbc31032ed2c84168ab6c98c6d0d4a9c977a96e76d09cb79c8b4cd"
  },
  {
   "event_id": "EVT-0024",
   "kind": "prediction-resolution",
   "title": "PRED-CADENCE-ORIG (six-month interval) — FALSIFIED → GRAVEYARD",
   "entity_id": null,
   "mechanism_id": null,
   "market": "Cross-cutting",
   "date": "2026-08-30",
   "date_precision": "day",
   "posted_at": "2026-08-30",
   "resolution": "FALSIFIED",
   "source_refs": [
    "SRC-PROTOCOL-20260830",
    "SRC-MAIN-PREVIEW-7d3a6d5"
   ],
   "prediction_refs": [
    "PRED-CADENCE-ORIG"
   ],
   "claim_refs": [
    "CLM-CADENCE-INTERVAL"
   ],
   "current_confidence": null,
   "proposed_by": {
    "actor": "Rob (Lokivelli) — 2026-08-30 failure/resurrection protocol",
    "role": "human"
   },
   "adjudicated_by": {
    "actor": "Rob (Lokivelli) — 2026-08-30 failure/resurrection protocol",
    "role": "human"
   },
   "audit_status": "POSTED",
   "note": "Main: \"Original interval estimate: roughly six months — failed.\" Descendant CLM-CADENCE-RECUR survives (and, as written, cannot miss — audit A-5).",
   "seq": 24,
   "prev_hash": "1141441496dbc31032ed2c84168ab6c98c6d0d4a9c977a96e76d09cb79c8b4cd",
   "content_hash": "90d3d006aa94ab895267c3ac60142d6e04478d50ab2b89cc163f2f2f1c265edd"
  },
  {
   "event_id": "EVT-0025",
   "kind": "prediction-resolution",
   "title": "PRED-TECHCLOSURE (universal technical closure) — FALSIFIED / ASH → descendant",
   "entity_id": null,
   "mechanism_id": null,
   "market": "Music",
   "date": "2026-08-30",
   "date_precision": "day",
   "posted_at": "2026-08-30",
   "resolution": "FALSIFIED",
   "source_refs": [
    "SRC-MAIN-PREVIEW-7d3a6d5",
    "SRC-MARKTECHPOST-20260526"
   ],
   "prediction_refs": [
    "PRED-TECHCLOSURE"
   ],
   "claim_refs": [
    "CLM-TECHCLOSURE"
   ],
   "proposed_by": {
    "actor": "Rob (Lokivelli) — published verdict on gate-closing-preview.html",
    "role": "human"
   },
   "adjudicated_by": {
    "actor": "Rob (Lokivelli) — published verdict on gate-closing-preview.html",
    "role": "human"
   },
   "audit_status": "POSTED",
   "note": "Main: \"universal technical closure remains ash.\" Descendant: hosted-access asymmetry (CLM-HOSTED-ASYMMETRY).",
   "seq": 25,
   "prev_hash": "90d3d006aa94ab895267c3ac60142d6e04478d50ab2b89cc163f2f2f1c265edd",
   "content_hash": "b51681980dd4df9cd22016cda2ffc96cf74f122b51f84ecbcac26785ba69dc9f"
  },
  {
   "event_id": "EVT-0026",
   "kind": "adjudication",
   "title": "CLM-HOSTED — HOLDS (INSTINCT SHOWN — STRONG)",
   "entity_id": null,
   "mechanism_id": null,
   "market": "Cross-cutting",
   "date": "2026-08-30",
   "date_precision": "approx [Inference: receipts section cites the 08-30 protocol]",
   "posted_at": "2026-08-30",
   "claim_status": "SURVIVING",
   "source_refs": [
    "SRC-MAIN-PREVIEW-7d3a6d5"
   ],
   "claim_refs": [
    "CLM-HOSTED"
   ],
   "proposed_by": {
    "actor": "legacy ledger drafting seat [Unknown]",
    "role": "model"
   },
   "adjudicated_by": {
    "actor": "Rob (Lokivelli) — published verdict on gate-closing-preview.html",
    "role": "human"
   },
   "audit_status": "POSTED",
   "note": "Main receipt: \"Udio/Suno/Spotify/publishing controls and the Sony/Warner v. Anthropic acquisition/provenance pressure are consistent with a more governed convenient lane.\"",
   "seq": 26,
   "prev_hash": "b51681980dd4df9cd22016cda2ffc96cf74f122b51f84ecbcac26785ba69dc9f",
   "content_hash": "98535b27a05b12fd50669dbc78a31949755cbd3ed6351543c4f3736904615a43"
  },
  {
   "event_id": "EVT-0027",
   "kind": "adjudication",
   "title": "CLM-CROSSMKT — HOLDS — NARROWED",
   "entity_id": null,
   "mechanism_id": null,
   "market": "Cross-cutting",
   "date": "2026-08-30",
   "date_precision": "approx",
   "posted_at": "2026-08-30",
   "claim_status": "SURVIVING",
   "source_refs": [
    "SRC-MAIN-PREVIEW-7d3a6d5"
   ],
   "claim_refs": [
    "CLM-CROSSMKT"
   ],
   "proposed_by": {
    "actor": "legacy ledger drafting seat [Unknown]",
    "role": "model"
   },
   "adjudicated_by": {
    "actor": "Rob (Lokivelli) — published verdict on gate-closing-preview.html",
    "role": "human"
   },
   "audit_status": "POSTED",
   "note": "\"Similar primitives recur; unified secret coordination is not established.\"",
   "seq": 27,
   "prev_hash": "98535b27a05b12fd50669dbc78a31949755cbd3ed6351543c4f3736904615a43",
   "content_hash": "ad6b1e7d6518b8721ac5730c48521712ea282f1e73dfba8c95e6a3fea849d936"
  },
  {
   "event_id": "EVT-0028",
   "kind": "adjudication",
   "title": "CLM-AUTHORSHIP — INSTINCT SHOWN — ALREADY UNDERWAY",
   "entity_id": null,
   "mechanism_id": null,
   "market": "Publishing",
   "date": "2026-08-30",
   "date_precision": "approx",
   "posted_at": "2026-08-30",
   "claim_status": "SURVIVING",
   "source_refs": [
    "SRC-MAIN-PREVIEW-7d3a6d5"
   ],
   "claim_refs": [
    "CLM-AUTHORSHIP"
   ],
   "proposed_by": {
    "actor": "legacy ledger drafting seat [Unknown]",
    "role": "model"
   },
   "adjudicated_by": {
    "actor": "Rob (Lokivelli) — published verdict on gate-closing-preview.html",
    "role": "human"
   },
   "audit_status": "POSTED",
   "note": "This receipt was DROPPED from gate-closing-data.js (G3). Restored here from main.",
   "seq": 28,
   "prev_hash": "ad6b1e7d6518b8721ac5730c48521712ea282f1e73dfba8c95e6a3fea849d936",
   "content_hash": "8eab1c483e9615d88c8553d490a89e9807aad9488d8a03799a1fa718bca87a87"
  },
  {
   "event_id": "EVT-0029",
   "kind": "adjudication",
   "title": "CLM-COORDINATION — NOT ESTABLISHED",
   "entity_id": null,
   "mechanism_id": null,
   "market": "Cross-cutting",
   "date": "2026-08-30",
   "date_precision": "approx",
   "posted_at": "2026-08-30",
   "claim_status": "NOT ESTABLISHED",
   "source_refs": [
    "SRC-MAIN-PREVIEW-7d3a6d5"
   ],
   "claim_refs": [
    "CLM-COORDINATION"
   ],
   "proposed_by": {
    "actor": "legacy ledger drafting seat [Unknown]",
    "role": "model"
   },
   "adjudicated_by": {
    "actor": "Rob (Lokivelli) — published verdict on gate-closing-preview.html",
    "role": "human"
   },
   "audit_status": "POSTED",
   "note": "\"Direct coordination exists inside music. No direct evidence here establishes a single command structure spanning music, publishing and scholarly deposit systems.\" DROPPED from G3; restored.",
   "seq": 29,
   "prev_hash": "8eab1c483e9615d88c8553d490a89e9807aad9488d8a03799a1fa718bca87a87",
   "content_hash": "f0695f0ea346655f3a3631897886006546ee48e9224bdb66fcc881b8c9166870"
  },
  {
   "event_id": "EVT-0030",
   "kind": "adjudication",
   "title": "CLM-CADENCE-INTERVAL — FALSIFIED (REVISED / REOPENED as CLM-CADENCE-RECUR)",
   "entity_id": null,
   "mechanism_id": null,
   "market": "Cross-cutting",
   "date": "2026-08-30",
   "date_precision": "day",
   "posted_at": "2026-08-30",
   "claim_status": "FALSIFIED",
   "source_refs": [
    "SRC-PROTOCOL-20260830"
   ],
   "claim_refs": [
    "CLM-CADENCE-INTERVAL"
   ],
   "proposed_by": {
    "actor": "Rob (Lokivelli) — 2026-08-30 failure/resurrection protocol",
    "role": "human"
   },
   "adjudicated_by": {
    "actor": "Rob (Lokivelli) — 2026-08-30 failure/resurrection protocol",
    "role": "human"
   },
   "audit_status": "POSTED",
   "note": "DROPPED from G3; restored.",
   "seq": 30,
   "prev_hash": "f0695f0ea346655f3a3631897886006546ee48e9224bdb66fcc881b8c9166870",
   "content_hash": "9233f345a35e2390b016a52a9ee56879a97cce2ae48e9ed6700118fdd5a55163"
  },
  {
   "event_id": "EVT-0031",
   "kind": "adjudication",
   "title": "CLM-TECHCLOSURE — ASH → DESCENDANT",
   "entity_id": null,
   "mechanism_id": null,
   "market": "Music",
   "date": "2026-08-30",
   "date_precision": "day",
   "posted_at": "2026-08-30",
   "claim_status": "FALSIFIED",
   "source_refs": [
    "SRC-MAIN-PREVIEW-7d3a6d5"
   ],
   "claim_refs": [
    "CLM-TECHCLOSURE"
   ],
   "proposed_by": {
    "actor": "Rob (Lokivelli) — published verdict on gate-closing-preview.html",
    "role": "human"
   },
   "adjudicated_by": {
    "actor": "Rob (Lokivelli) — published verdict on gate-closing-preview.html",
    "role": "human"
   },
   "audit_status": "POSTED",
   "note": "DROPPED from G3; restored.",
   "seq": 31,
   "prev_hash": "9233f345a35e2390b016a52a9ee56879a97cce2ae48e9ed6700118fdd5a55163",
   "content_hash": "aeabc3ed4b1997ffbafca30321eab51d4cc488e7947b0752daeef5644dbea47e"
  },
  {
   "event_id": "EVT-0032",
   "kind": "adjudication",
   "title": "CLM-CADENCE-RECUR — descendant, REVISED, live",
   "entity_id": null,
   "mechanism_id": null,
   "market": "Cross-cutting",
   "date": "2026-08-30",
   "date_precision": "day",
   "posted_at": "2026-08-30",
   "claim_status": "UNRESOLVED",
   "source_refs": [
    "SRC-PROTOCOL-20260830"
   ],
   "claim_refs": [
    "CLM-CADENCE-RECUR"
   ],
   "proposed_by": {
    "actor": "Rob (Lokivelli) — 2026-08-30 failure/resurrection protocol",
    "role": "human"
   },
   "adjudicated_by": {
    "actor": "Rob (Lokivelli) — 2026-08-30 failure/resurrection protocol",
    "role": "human"
   },
   "audit_status": "POSTED",
   "note": "Surviving cadence claim has no stated window. Cannot miss as written.",
   "seq": 32,
   "prev_hash": "aeabc3ed4b1997ffbafca30321eab51d4cc488e7947b0752daeef5644dbea47e",
   "content_hash": "457bd6d7d6ef1cd72c786ccd6c84ef40ce2394bf751751f60181d947397202a3"
  },
  {
   "event_id": "EVT-0033",
   "kind": "adjudication",
   "title": "CLM-HOSTED-ASYMMETRY — descendant, live",
   "entity_id": null,
   "mechanism_id": null,
   "market": "Music",
   "date": "2026-08-30",
   "date_precision": "day",
   "posted_at": "2026-08-30",
   "claim_status": "SURVIVING",
   "source_refs": [
    "SRC-MAIN-PREVIEW-7d3a6d5"
   ],
   "claim_refs": [
    "CLM-HOSTED-ASYMMETRY"
   ],
   "proposed_by": {
    "actor": "Rob (Lokivelli) — published verdict on gate-closing-preview.html",
    "role": "human"
   },
   "adjudicated_by": {
    "actor": "Rob (Lokivelli) — published verdict on gate-closing-preview.html",
    "role": "human"
   },
   "audit_status": "POSTED",
   "seq": 33,
   "prev_hash": "457bd6d7d6ef1cd72c786ccd6c84ef40ce2394bf751751f60181d947397202a3",
   "content_hash": "8f510bbee32febe70e3a970740731fad4eb6df2016de40a4d13773e9dd229c14"
  },
  {
   "event_id": "EVT-0034",
   "kind": "adjudication",
   "title": "CLM-KDP-DISCOVERY / CLM-DISCOVERYMODE — OPEN / VULNERABLE, not publishable as fact",
   "entity_id": null,
   "mechanism_id": null,
   "market": "Publishing",
   "date": "2026-08-30",
   "date_precision": "approx",
   "posted_at": "2026-08-30",
   "claim_status": "UNRESOLVED",
   "source_refs": [
    "SRC-MAIN-PREVIEW-7d3a6d5"
   ],
   "claim_refs": [
    "CLM-KDP-DISCOVERY",
    "CLM-DISCOVERYMODE"
   ],
   "proposed_by": {
    "actor": "legacy ledger drafting seat [Unknown]",
    "role": "model"
   },
   "adjudicated_by": {
    "actor": "Rob (Lokivelli) — published verdict on gate-closing-preview.html",
    "role": "human"
   },
   "audit_status": "POSTED",
   "note": "G2a posted \"KDP discoverability descendant\" as an ACCOUNTS RECEIVABLE receipt. On main it is a vulnerable claim, not a receipt. The G2a receipt has no upstream source.",
   "seq": 34,
   "prev_hash": "8f510bbee32febe70e3a970740731fad4eb6df2016de40a4d13773e9dd229c14",
   "content_hash": "216ab66932e5f141f0b2280d2131f712082c486748702dd65dd0f7919bd16e07"
  },
  {
   "event_id": "EVT-0035",
   "kind": "evidence",
   "title": "Suno / MusicFlow ownership hunch frozen (INTERNAL)",
   "visibility": "internal",
   "entity_id": "ENT-MUSICFLOW",
   "mechanism_id": "MECH-EXPORT",
   "market": "Music",
   "date": "2026-09-03",
   "date_precision": "day",
   "posted_at": "2026-09-03",
   "direction": "open",
   "magnitude": "hunch — unverified",
   "magnitude_method": "n/a",
   "source_refs": [
    "SRC-HUNCH-20260903"
   ],
   "counterevidence_refs": [],
   "claim_refs": [],
   "prediction_refs": [
    "PRED-005-HUNCH"
   ],
   "proposed_by": {
    "actor": "Rob (Lokivelli) — published verdict on gate-closing-preview.html",
    "role": "human"
   },
   "adjudicated_by": {
    "actor": "Rob (Lokivelli) — published verdict on gate-closing-preview.html",
    "role": "human"
   },
   "audit_status": "POSTED",
   "note": "Repository evidence only. Not approved for the public page. Hidden unless INTERNAL view is enabled.",
   "seq": 35,
   "prev_hash": "216ab66932e5f141f0b2280d2131f712082c486748702dd65dd0f7919bd16e07",
   "content_hash": "a6d458afae17a5ebe4baf5a55cdbd00cdaaba044c94edd78256029ce1a1a8d3a"
  },
  {
   "event_id": "EVT-0036",
   "kind": "counterpart",
   "title": "IngramSpark: upfront fee removed (opening) / backend fee added (bite) — double-entry pair",
   "entity_id": "ENT-INGRAM",
   "mechanism_id": "MECH-MONETIZATION",
   "market": "Publishing",
   "date": "2026-08-24",
   "date_precision": "as-of status file [Unknown actual dates]",
   "posted_at": "2026-09-05",
   "direction": "open",
   "magnitude": "mixed",
   "magnitude_method": "qualitative",
   "source_refs": [
    "SRC-STATUS-MD-20260824"
   ],
   "counterevidence_refs": [],
   "claim_refs": [
    "CLM-AUTHORSHIP"
   ],
   "counterpart": {
    "entity": "IngramSpark authors",
    "effect": "front-loaded cost removed; back-loaded cost added",
    "mechanism": "MECH-MONETIZATION",
    "ledger_side": "opening AND bite on the same entity"
   },
   "proposed_by": {
    "actor": "Claude (re-entry seat, session 2026-09-05)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "note": "Source is a derived repo status note (LOW). Needs primary IngramSpark pricing pages with dates before any state transition is proposed.",
   "seq": 36,
   "prev_hash": "a6d458afae17a5ebe4baf5a55cdbd00cdaaba044c94edd78256029ce1a1a8d3a",
   "content_hash": "4521729ef343e3b70da8d946a117b331d659704f1db8b4c571642c75056094ba"
  },
  {
   "event_id": "EVT-0037",
   "kind": "lineage",
   "title": "LINEAGE: gate-closing-data.js (2026-09-04) dropped 4 of 8 main receipts and softened two notes",
   "entity_id": null,
   "mechanism_id": null,
   "market": "Cross-cutting",
   "date": "2026-09-04",
   "date_precision": "day",
   "posted_at": "2026-09-05",
   "source_refs": [
    "SRC-DATAJS-20260904",
    "SRC-MAIN-PREVIEW-7d3a6d5"
   ],
   "claim_refs": [],
   "proposed_by": {
    "actor": "Claude (re-entry seat, session 2026-09-05)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "note": "Dropped: Cadence REVISED; Technical closure ASH→DESCENDANT; Authorship gate; Unified coordination NOT ESTABLISHED. Softened: M-4 note (\"Kills…\" → \"Counterexample…\"); M-3 note. Restored above as EVT-0028…0032 with legacy_ref to main. G3 file itself is preserved verbatim in legacy_records.",
   "seq": 37,
   "prev_hash": "4521729ef343e3b70da8d946a117b331d659704f1db8b4c571642c75056094ba",
   "content_hash": "d89acb321302161023f7b70890d7bf28f0d4119a1fee99caf157631941d1d39d"
  },
  {
   "event_id": "EVT-0038",
   "kind": "lineage",
   "title": "LINEAGE: G2a terminal prototype posts three receipts with no upstream source",
   "entity_id": null,
   "mechanism_id": null,
   "market": "Cross-cutting",
   "date": "2026-09-05",
   "date_precision": "day",
   "posted_at": "2026-09-05",
   "source_refs": [
    "SRC-G2A-TERMINAL"
   ],
   "claim_refs": [],
   "proposed_by": {
    "actor": "Claude (re-entry seat, session 2026-09-05)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "note": "\"OPEN SOURCE WATCH — Hugging Face / open model governance\", \"HIGH SUPPORT — Plan-and-meter control plane\", \"ACCOUNTS RECEIVABLE — KDP discoverability descendant\". Also: survival percentages (84/66/18/12/58/28) and status strip (4/4/5/2/1/3) are literals with no derivation. Not imported. Flagged.",
   "seq": 38,
   "prev_hash": "d89acb321302161023f7b70890d7bf28f0d4119a1fee99caf157631941d1d39d",
   "content_hash": "76c1f1563ec18a9af746ebbc1f0ba201c0561f1be12f33205f211cac1fcd9900"
  },
  {
   "date_precision": "day",
   "posted_at": "2026-10-30",
   "counterevidence_refs": [],
   "claim_refs": [
    "CLM-HOSTED",
    "CLM-NULL-VOLUME"
   ],
   "prediction_refs": [],
   "proposed_by": {
    "actor": "Claude (research seat, session 2026-10-30)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "event_id": "EVT-0039",
   "kind": "evidence",
   "title": "Spotify AI Persona badges live; default exclusion from editorial/algorithmic recommendations in effect",
   "entity_id": "ENT-SPOTIFY",
   "mechanism_id": "MECH-DISCOVERY",
   "market": "Music",
   "date": "2026-10-20",
   "direction": "supports",
   "magnitude": "\"Thousands of AI Personas are now labeled\"",
   "magnitude_method": "first-party statement",
   "parent_event_id": "EVT-0019",
   "source_refs": [
    "SRC-SPOT-NEWSROOM-20261020",
    "SRC-TBIJ-20261015",
    "SRC-DMN-20261020"
   ],
   "note": "Confirms EVT-0019 rollout. Exact first-live date not found; best bracket \"over the last few weeks\" before 2026-10-15. Listener-reporting feature ANNOUNCED-NOT-YET-EFFECTIVE. Null test: partial — spam stats co-announced, but the mechanism checks identity, not rate.",
   "seq": 39,
   "prev_hash": "76c1f1563ec18a9af746ebbc1f0ba201c0561f1be12f33205f211cac1fcd9900",
   "content_hash": "dc6adf06eac53cec5380b14af7cfe1b512cbbe374cef28056e0fe8d457737c87"
  },
  {
   "date_precision": "day",
   "posted_at": "2026-10-30",
   "counterevidence_refs": [],
   "claim_refs": [],
   "prediction_refs": [],
   "proposed_by": {
    "actor": "Claude (research seat, session 2026-10-30)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "event_id": "EVT-0040",
   "kind": "correction",
   "title": "CORRECTION-OF-CORRECTION: \"Likely AI Persona\" wording is secondary-sourced, not unsourced",
   "entity_id": "ENT-SPOTIFY",
   "mechanism_id": "MECH-IDENTITY",
   "market": "Music",
   "date": "2026-08-11",
   "parent_event_id": "EVT-0020",
   "source_refs": [
    "SRC-DMN-20260811",
    "SRC-ROUTENOTE-AIPERSONA"
   ],
   "note": "SOURCE CONFLICT. Trade press (DMN 2026-08-11, RouteNote, Electronic Groove, iMusician) reports a Spotify-applied \"Likely AI Persona\" variant. Primary badge text not captured. Proposes EVT-0020 be read as \"secondary-sourced, primary pending\". Rob adjudicates.",
   "seq": 40,
   "prev_hash": "dc6adf06eac53cec5380b14af7cfe1b512cbbe374cef28056e0fe8d457737c87",
   "content_hash": "3fedd9789f8122bb238d3db7fae3edb3ea644354edce6f2dd9798e12e10205e5"
  },
  {
   "date_precision": "day",
   "posted_at": "2026-10-30",
   "counterevidence_refs": [],
   "claim_refs": [
    "CLM-HOSTED",
    "CLM-HOSTED-ASYMMETRY"
   ],
   "prediction_refs": [],
   "proposed_by": {
    "actor": "Claude (research seat, session 2026-10-30)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "event_id": "EVT-0041",
   "kind": "evidence",
   "title": "Suno download limits in effect, retroactive; unchanged through v6",
   "entity_id": "ENT-SUNO",
   "mechanism_id": "MECH-METERING",
   "market": "Music",
   "date": "2026-09-03",
   "direction": "supports",
   "magnitude": "Free ≤7 lifetime (personal use) · Pro 20/mo · Premier 60/mo · Suno Studio exports uncapped (Premier)",
   "magnitude_method": "stated policy thresholds (secondary quotes of Suno Help Centre)",
   "parent_event_id": "EVT-0018",
   "source_refs": [
    "SRC-LUMIMUSIC-SUNO",
    "SRC-MUBERT-SUNO"
   ],
   "note": "Supports EVT-0018 WATCH→POSTED (still PROPOSED; Rob rules). Accounts created on/after 2026-09-03 get only occasional trial downloads. v6 (2026-09-09) left caps unchanged as of 2026-10-20. Null test: FAILS — meters export, not intake; settlement-linked per second-hand MBW citation.",
   "seq": 41,
   "prev_hash": "3fedd9789f8122bb238d3db7fae3edb3ea644354edce6f2dd9798e12e10205e5",
   "content_hash": "6b90ab87587c01c4d1454f4c83eee813f71abd8b8ba2f5351fd1949e06f4c135"
  },
  {
   "date_precision": "day",
   "posted_at": "2026-10-30",
   "counterevidence_refs": [],
   "claim_refs": [
    "CLM-HOSTED"
   ],
   "prediction_refs": [],
   "proposed_by": {
    "actor": "Claude (research seat, session 2026-10-30)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "event_id": "EVT-0042",
   "kind": "observation",
   "title": "Udio downloads (audio, video, stems) still disabled; licensed UMG platform not launched",
   "entity_id": "ENT-UDIO",
   "mechanism_id": "MECH-EXPORT",
   "market": "Music",
   "date": "2026-09-25",
   "direction": "supports",
   "source_refs": [
    "SRC-UNDETECTR-UDIO",
    "SRC-DYNAMOI-UDIO"
   ],
   "note": "Continuing closure, no AR. 2026-10-05 → 10-30 unconfirmed (no primary Udio/UMG statement found). Vendor sources only — medium-high confidence.",
   "seq": 42,
   "prev_hash": "6b90ab87587c01c4d1454f4c83eee813f71abd8b8ba2f5351fd1949e06f4c135",
   "content_hash": "289f00869f35e92342c60d6b5b86a305c7feac6220806a11c64feaca543f54d5"
  },
  {
   "date_precision": "day",
   "posted_at": "2026-10-30",
   "counterevidence_refs": [],
   "claim_refs": [
    "CLM-HOSTED-ASYMMETRY"
   ],
   "prediction_refs": [
    "PRED-001-R1"
   ],
   "proposed_by": {
    "actor": "Claude (research seat, session 2026-10-30)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "event_id": "EVT-0043",
   "kind": "evidence",
   "title": "Stability AI $76M Series B: UMG, Sony Music Group, WMG take minority equity; catalogs licensed for training",
   "entity_id": "ENT-STABILITY",
   "mechanism_id": "MECH-LICENSING",
   "market": "Music",
   "date": "2026-08-25",
   "direction": "open",
   "source_refs": [
    "SRC-TNW-STABILITY",
    "SRC-TC-20261002"
   ],
   "note": "Relevant to PRED-001-R1, NOT triggering: minority, non-controlling equity; valuation undisclosed. [Inference] R1's \"exclusive-license dependency\" prong needs an operational definition before Rob can rule.",
   "seq": 43,
   "prev_hash": "289f00869f35e92342c60d6b5b86a305c7feac6220806a11c64feaca543f54d5",
   "content_hash": "531e34b46d3390c699c9d71fa90990083e5845295200bf1796b64d854fb8fff2"
  },
  {
   "date_precision": "day",
   "posted_at": "2026-10-30",
   "counterevidence_refs": [],
   "claim_refs": [
    "CLM-HOSTED-ASYMMETRY"
   ],
   "prediction_refs": [],
   "proposed_by": {
    "actor": "Claude (research seat, session 2026-10-30)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "event_id": "EVT-0044",
   "kind": "observation",
   "title": "Stable Audio 3.0 open weights: no withdrawal observed ~5.3 months post-release; lane governed by revocable Community License",
   "entity_id": "ENT-STABILITY",
   "mechanism_id": "MECH-DISTRIBUTION",
   "market": "Music",
   "date": "2026-10-30",
   "direction": "weakens",
   "magnitude": "≈5.3 months open (from 2026-05-20)",
   "magnitude_method": "elapsed time since release",
   "parent_event_id": "EVT-0010",
   "source_refs": [
    "SRC-STABILITY-SA3",
    "SRC-TC-20261002"
   ],
   "note": "Strengthens the EVT-0010 AR→AP candidate. The license ends for commercial users above $1M revenue. Recommend HOLD EVT-0010 as PROPOSED pending a weights-availability check at 6 months (2026-11-20). Rob decides durability.",
   "seq": 44,
   "prev_hash": "531e34b46d3390c699c9d71fa90990083e5845295200bf1796b64d854fb8fff2",
   "content_hash": "a815c8bcbf47d8d428c969866b7a0c754ee065d38185fdf8bd2f4bb907144774"
  },
  {
   "date_precision": "day",
   "posted_at": "2026-10-30",
   "counterevidence_refs": [],
   "claim_refs": [
    "CLM-NULL-VOLUME",
    "CLM-AUTHORSHIP"
   ],
   "prediction_refs": [
    "PRED-002",
    "PRED-003"
   ],
   "proposed_by": {
    "actor": "Claude (research seat, session 2026-10-30)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "event_id": "EVT-0045",
   "kind": "evidence",
   "title": "KDP title-creation limit cut to 2 titles per format per week (from 10)",
   "entity_id": "ENT-KDP",
   "mechanism_id": "MECH-VOLUME",
   "market": "Publishing",
   "date": "2026-09-21",
   "direction": "supports",
   "magnitude": "10 → 2 per format per week; resets Sunday 12:00 AM UTC; existing titles unaffected",
   "magnitude_method": "stated policy threshold",
   "source_refs": [
    "SRC-KDP-LIMIT-202609",
    "SRC-PRINTEDWORD-KDP"
   ],
   "note": "PRED-002 candidate: 3/day → 10/format/week (2025-11-01, partial release) → 2/format/week (2026-09-21). Update 2026-10-05: submissions also capped at 2/format/week incl. drafts. CLM-NULL-VOLUME strongly consistent (Amazon cites publishing experience, not AI). PRED-003: no discoverability footprint — the gate moved on volume.",
   "seq": 45,
   "prev_hash": "a815c8bcbf47d8d428c969866b7a0c754ee065d38185fdf8bd2f4bb907144774",
   "content_hash": "6a37a5ddbeece84e54c7781bc58c26cc2329bd983ff2f9065af4f789bb2fa181"
  },
  {
   "date_precision": "day",
   "posted_at": "2026-10-30",
   "counterevidence_refs": [],
   "claim_refs": [
    "CLM-HOSTED"
   ],
   "prediction_refs": [],
   "proposed_by": {
    "actor": "Claude (research seat, session 2026-10-30)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "event_id": "EVT-0046",
   "kind": "evidence",
   "title": "ACX pooled \"Member Value\" royalty model; legacy model discontinued by 2026-12-31",
   "entity_id": "ENT-ACX",
   "mechanism_id": "MECH-MONETIZATION",
   "market": "Publishing",
   "date": "2026-05-26",
   "direction": "supports",
   "magnitude": "50% exclusive (from 40%) / 30% non-exclusive (from 25%) × Member Value",
   "magnitude_method": "stated royalty terms",
   "source_refs": [
    "SRC-ACX-ROYALTY"
   ],
   "note": "Tier/terms migration. Legacy end date 2026-12-31 is ANNOUNCED-NOT-YET-EFFECTIVE. Reports of 30–40% royalty drops are ALLEGATION, unverified. Null test: n/a (not a volume response).",
   "seq": 46,
   "prev_hash": "6a37a5ddbeece84e54c7781bc58c26cc2329bd983ff2f9065af4f789bb2fa181",
   "content_hash": "9d7cea0a18c1b6c8b7ded49ce8446498c4efa64165fa9410f4461d28370bb2a5"
  },
  {
   "date_precision": "day",
   "posted_at": "2026-10-30",
   "counterevidence_refs": [],
   "claim_refs": [
    "CLM-HOSTED-ASYMMETRY"
   ],
   "prediction_refs": [],
   "proposed_by": {
    "actor": "Claude (research seat, session 2026-10-30)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "event_id": "EVT-0047",
   "kind": "observation",
   "title": "ACX authorized AI narration still operating, but only as narrow authorized lanes",
   "entity_id": "ENT-ACX",
   "mechanism_id": "MECH-LICENSING",
   "market": "Publishing",
   "date": "2026-10-30",
   "direction": "weakens",
   "parent_event_id": "EVT-0014",
   "source_refs": [
    "SRC-INKFLUENCE-ACX"
   ],
   "note": "COUNTER (narrow). Voice Replica beta (invited US narrators) + KDP Virtual Voice (invite-only). Requirements updated 2026-04-15: human narration \"unless otherwise authorized\". Recommend ACX remain AR; do not post EVT-0014 as AP.",
   "seq": 47,
   "prev_hash": "9d7cea0a18c1b6c8b7ded49ce8446498c4efa64165fa9410f4461d28370bb2a5",
   "content_hash": "76d945e53aec0d7bce0664e2f85493de4a14db5b3b04374dfed21158f7d7c44c"
  },
  {
   "date_precision": "day",
   "posted_at": "2026-10-30",
   "counterevidence_refs": [],
   "claim_refs": [
    "CLM-NULL-VOLUME",
    "CLM-AUTHORSHIP"
   ],
   "prediction_refs": [],
   "proposed_by": {
    "actor": "Claude (research seat, session 2026-10-30)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "event_id": "EVT-0048",
   "kind": "evidence",
   "title": "arXiv: 2 new submissions per submitter per calendar month, all categories",
   "entity_id": "ENT-ARXIV",
   "mechanism_id": "MECH-VOLUME",
   "market": "Scholarly",
   "date": "2026-10-01",
   "direction": "supports",
   "magnitude": "2 new/month + 3 active cap; rejected papers count; temporary, no end date",
   "magnitude_method": "stated policy threshold",
   "source_refs": [
    "SRC-CYBERNEWS-ARXIV"
   ],
   "note": "Stated driver: 40,363 submissions Sept 2026 vs 20,569 Sept 2024; ~9,000 support tickets. CLM-NULL-VOLUME strongly consistent — do not count as independent support beyond the null.",
   "seq": 48,
   "prev_hash": "76d945e53aec0d7bce0664e2f85493de4a14db5b3b04374dfed21158f7d7c44c",
   "content_hash": "78d3bd942faa3b4b5d6d99db921850f8f4a02ebf410376476e7421749ee0acc2"
  },
  {
   "date_precision": "day",
   "posted_at": "2026-10-30",
   "counterevidence_refs": [],
   "claim_refs": [
    "CLM-HOSTED"
   ],
   "prediction_refs": [],
   "proposed_by": {
    "actor": "Claude (research seat, session 2026-10-30)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "event_id": "EVT-0049",
   "kind": "evidence",
   "title": "Digital Omnibus in force; Art. 50 not deferred except Art. 50(2) marking for legacy systems → 2026-12-02",
   "entity_id": "ENT-EUAIACT",
   "mechanism_id": "MECH-PROVENANCE",
   "market": "Cross-cutting",
   "date": "2026-07-27",
   "direction": "supports",
   "parent_event_id": "EVT-0016",
   "source_refs": [
    "SRC-GIBSONDUNN-OMNIBUS",
    "SRC-BAKERBOTTS-ART50"
   ],
   "note": "Narrows C-1. Guidelines 2026-07-20; Code of Practice 2026-07-31. SOURCE CONFLICT: FPF reads 50(2) postponement without the legacy qualifier; majority reading taken. 2026-12-02 is ANNOUNCED-NOT-YET-EFFECTIVE.",
   "seq": 49,
   "prev_hash": "78d3bd942faa3b4b5d6d99db921850f8f4a02ebf410376476e7421749ee0acc2",
   "content_hash": "70f96eb7f6832e5e36481dd5c388edb071c2d0f56c93d2139d60b71eb8991d99"
  },
  {
   "date_precision": "day",
   "posted_at": "2026-10-30",
   "counterevidence_refs": [],
   "claim_refs": [
    "CLM-HOSTED"
   ],
   "prediction_refs": [],
   "proposed_by": {
    "actor": "Claude (research seat, session 2026-10-30)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "event_id": "EVT-0050",
   "kind": "evidence",
   "title": "Elvis Presley rights holders sue Anthropic (N.D. Cal.) over 274 compositions",
   "entity_id": "ENT-ANTHROPIC",
   "mechanism_id": "MECH-PROVENANCE",
   "market": "Cross-cutting",
   "date": "2026-10-23",
   "direction": "supports",
   "magnitude": "~$41.1M statutory damages sought; DMCA §1202 CMI claims",
   "magnitude_method": "complaint (ALLEGATION)",
   "source_refs": [
    "SRC-NBC-ELVIS-ANTHROPIC",
    "SRC-IPWATCHDOG-ELVIS"
   ],
   "note": "ALLEGATION. Separate from C-2 (Sony MP + Warner Chappell, 2026-08-28). No in-window docket rulings found for either case — PACER/CourtListener check outstanding.",
   "seq": 50,
   "prev_hash": "70f96eb7f6832e5e36481dd5c388edb071c2d0f56c93d2139d60b71eb8991d99",
   "content_hash": "30e95117b9afc32f0222b3e87f24f0fb3563fd61d2537215791f0114c658efa7"
  },
  {
   "date_precision": "day",
   "posted_at": "2026-10-30",
   "counterevidence_refs": [],
   "claim_refs": [
    "CLM-HOSTED",
    "CLM-NULL-VOLUME",
    "CLM-CROSSMKT"
   ],
   "prediction_refs": [],
   "proposed_by": {
    "actor": "Claude (research seat, session 2026-10-30)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "event_id": "EVT-0051",
   "kind": "evidence",
   "title": "Deezer: listener toggle to exclude fully AI-generated tracks/albums/artists from search",
   "entity_id": "ENT-DEEZER",
   "mechanism_id": "MECH-DISCOVERY",
   "market": "Music",
   "date": "2026-10-13",
   "direction": "supports",
   "source_refs": [
    "SRC-MUBERT-DEEZER"
   ],
   "note": "User-controlled, not platform-default. Global by end-2026 (ANNOUNCED-NOT-YET-EFFECTIVE). 42M+ AI tracks excluded from recs Jan 2025–Aug 2026 (as reported). CLM-NULL-VOLUME mostly consistent: ~90,000 fully AI tracks/day, >50% of deliveries on peak days but 1–3% of streams.",
   "seq": 51,
   "prev_hash": "30e95117b9afc32f0222b3e87f24f0fb3563fd61d2537215791f0114c658efa7",
   "content_hash": "604b1605342969dfaa0cf02436f4b8becf4d2fcfe2c9d4e12b882f93c1984c1e"
  },
  {
   "date_precision": "day",
   "posted_at": "2026-10-30",
   "counterevidence_refs": [],
   "claim_refs": [],
   "prediction_refs": [],
   "proposed_by": {
    "actor": "Claude (research seat, session 2026-10-30)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "event_id": "EVT-0052",
   "kind": "correction",
   "title": "CORRECTION: EVT-0036 date is the User Guide v3.3 document date; IngramSpark fee chronology 2023 → 2026-02-01",
   "entity_id": "ENT-INGRAM",
   "mechanism_id": "MECH-MONETIZATION",
   "market": "Publishing",
   "date": "2026-08-24",
   "parent_event_id": "EVT-0036",
   "source_refs": [
    "SRC-INGRAM-USERGUIDE-V33",
    "SRC-SELFPUB-INGRAM"
   ],
   "note": "SOURCE CONFLICT. Setup fee removed 2023 + 1% market-access fee → 1.5% (2025-04-01) → 1.875% (2026-02-01); revision fees removed 2026-02-01, yet User Guide v3.3 (2026-08-24) still reads as describing a $25 revision charge. The opening/bite pair is real; its dates are not 2026-08-24.",
   "seq": 52,
   "prev_hash": "604b1605342969dfaa0cf02436f4b8becf4d2fcfe2c9d4e12b882f93c1984c1e",
   "content_hash": "3b724b0ad76719fe3b2e13563b5fc3ecc8c18c22d7fd70bf4e3e6efa0c78cd77"
  },
  {
   "date_precision": "day",
   "posted_at": "2026-10-30",
   "counterevidence_refs": [],
   "claim_refs": [
    "CLM-AUTHORSHIP"
   ],
   "prediction_refs": [],
   "proposed_by": {
    "actor": "Claude (research seat, session 2026-10-30)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "event_id": "EVT-0053",
   "kind": "observation",
   "title": "Zenodo: no new policy change in window; human-research-basis rule continuing",
   "entity_id": "ENT-ZENODO",
   "mechanism_id": "MECH-PUBLICATION",
   "market": "Scholarly",
   "date": "2026-10-30",
   "direction": "open",
   "source_refs": [
    "SRC-ZENODO-FAQ-20260427"
   ],
   "note": "No footprint 2026-08-01 → 10-30. Weak operating evidence: a dated GitHub record (2026-10-25) shows a depositor withdrawing automated deposits under this policy. A 2026-06-19 termination allegation (interested party) is outside window and unverified.",
   "seq": 53,
   "prev_hash": "3b724b0ad76719fe3b2e13563b5fc3ecc8c18c22d7fd70bf4e3e6efa0c78cd77",
   "content_hash": "838539e2d42c7b32b875aa6f039a9d2715a9485b65c3ef5140b18864749a9129"
  },
  {
   "date_precision": "day",
   "posted_at": "2026-10-30",
   "counterevidence_refs": [],
   "claim_refs": [],
   "prediction_refs": [
    "PRED-001-R1"
   ],
   "proposed_by": {
    "actor": "Claude (research seat, session 2026-10-30)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "event_id": "EVT-0054",
   "kind": "observation",
   "title": "Suno: UMG + Sony litigation continuing (Lightspeed subpoena dispute); additional licensors reported",
   "entity_id": "ENT-SUNO",
   "mechanism_id": "MECH-LICENSING",
   "market": "Music",
   "date": "2026-10-19",
   "direction": "open",
   "source_refs": [
    "SRC-DMN-20261019",
    "SRC-TECHINSIDER-SUNO"
   ],
   "note": "BMG license (Aug 2026) and Believe/TuneCore opt-in partnership (Sept 2026) are single-source, low confidence. Suno acting as acquirer (Songkick from WMG), not target. PRED-001-R1 not triggered.",
   "seq": 54,
   "prev_hash": "838539e2d42c7b32b875aa6f039a9d2715a9485b65c3ef5140b18864749a9129",
   "content_hash": "29ab9460f544cc48d38cf8227aa3de5c30c0444dcda99e5d5bf9ab1cff1c728f"
  },
  {
   "date_precision": "day",
   "posted_at": "2026-10-30",
   "counterevidence_refs": [],
   "claim_refs": [],
   "prediction_refs": [],
   "proposed_by": {
    "actor": "Claude (research seat, session 2026-10-30)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "event_id": "EVT-0055",
   "kind": "correction",
   "title": "CORRECTION: Udio download window dates — disabled 2025-10-29/30; window ran 2025-11-03 → 11-05",
   "entity_id": "ENT-UDIO",
   "mechanism_id": "MECH-EXPORT",
   "market": "Music",
   "date": "2025-11-03",
   "parent_event_id": "EVT-0004",
   "source_refs": [
    "SRC-BILLBOARD-UDIO-48H"
   ],
   "note": "SOURCE CONFLICT with EVT-0004 (2025-11-01) and EVT-0005 (2025-11-03). Billboard: a window \"starting Monday\" — 3 Nov 2025 was a Monday. Recommend re-dating both. Annotates; deletes nothing.",
   "seq": 55,
   "prev_hash": "29ab9460f544cc48d38cf8227aa3de5c30c0444dcda99e5d5bf9ab1cff1c728f",
   "content_hash": "ec76bbf490055b70f649ca9eb4ebed3ec5d84a987ad61d291625585bd7788809"
  },
  {
   "date_precision": "day",
   "posted_at": "2026-10-30",
   "counterevidence_refs": [],
   "claim_refs": [],
   "prediction_refs": [],
   "proposed_by": {
    "actor": "Claude (research seat, session 2026-10-30)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "event_id": "EVT-0056",
   "kind": "correction",
   "title": "CORRECTION: Stable Audio 3.0 release date is 2026-05-20, not 2026-05-26",
   "entity_id": "ENT-STABILITY",
   "mechanism_id": "MECH-DISTRIBUTION",
   "market": "Music",
   "date": "2026-05-20",
   "parent_event_id": "EVT-0009",
   "source_refs": [
    "SRC-STABILITY-SA3",
    "SRC-THEDECODER-SA3"
   ],
   "note": "2026-05-26 matches the MarkTechPost article date (SRC-MARKTECHPOST-20260526). Correcting lengthens the durability clock for EVT-0010 by six days.",
   "seq": 56,
   "prev_hash": "ec76bbf490055b70f649ca9eb4ebed3ec5d84a987ad61d291625585bd7788809",
   "content_hash": "2edd3945b7976c09f02ef92dc84c6d95a703bcb5aa0b0fa16d054ee33c65176b"
  },
  {
   "event_id": "EVT-0057",
   "kind": "observation",
   "title": "AUTO: Hugging Face API — stabilityai stable-audio models (availability) changed (+0 / −0 lines)",
   "entity_id": "ENT-STABILITY",
   "mechanism_id": "MECH-DISTRIBUTION",
   "market": "Music",
   "date": null,
   "date_precision": null,
   "flags": [
    "NEEDS_HUMAN_DATE",
    "AUTO_SCRAPED"
   ],
   "observed_at": "2026-10-31T07:08:04.399Z",
   "posted_at": "2026-10-31",
   "direction": "open",
   "source_refs": [
    "SRC-AUTO-FETCH-000043"
   ],
   "counterevidence_refs": [],
   "claim_refs": [],
   "prediction_refs": [],
   "fetch_id": "FETCH-000043",
   "date_candidates": [],
   "proposed_by": {
    "actor": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "note": "Automated hash change on a watched source. This is NOT evidence of direction and carries no date: a human must read the snapshot, decide what (if anything) happened, and when. Dates found in the document are listed in date_candidates as DOCUMENT dates only.\n",
   "seq": 57,
   "prev_hash": "2edd3945b7976c09f02ef92dc84c6d95a703bcb5aa0b0fa16d054ee33c65176b",
   "content_hash": "f005f280387ec4d83e2bf120b0cc7ede6e1953d64839153164fee8f1b1540d35"
  },
  {
   "event_id": "EVT-0058",
   "kind": "observation",
   "title": "AUTO: EU AI Act Service Desk — Article 50 changed (+2 / −0 lines)",
   "entity_id": "ENT-EUAIACT",
   "mechanism_id": "MECH-PROVENANCE",
   "market": "Cross-cutting",
   "date": null,
   "date_precision": null,
   "flags": [
    "NEEDS_HUMAN_DATE",
    "AUTO_SCRAPED"
   ],
   "observed_at": "2026-11-03T20:11:53.865Z",
   "posted_at": "2026-11-03",
   "direction": "open",
   "source_refs": [
    "SRC-AUTO-FETCH-000228"
   ],
   "counterevidence_refs": [],
   "claim_refs": [],
   "prediction_refs": [],
   "fetch_id": "FETCH-000228",
   "date_candidates": [],
   "proposed_by": {
    "actor": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "note": "Automated hash change on a watched source. This is NOT evidence of direction and carries no date: a human must read the snapshot, decide what (if anything) happened, and when. Dates found in the document are listed in date_candidates as DOCUMENT dates only.\n+ This site is managed by:\n+ Directorate-General for Communications Networks, Content and Technology",
   "seq": 58,
   "prev_hash": "f005f280387ec4d83e2bf120b0cc7ede6e1953d64839153164fee8f1b1540d35",
   "content_hash": "f028cf84fe5e1372ee1c0891927e67d1d45c27a0ab6b9eb80008ab75232416b2"
  },
  {
   "event_id": "EVT-0059",
   "kind": "observation",
   "title": "AUTO: EU AI Act Service Desk — Article 50 changed (+4 / −4 lines)",
   "entity_id": "ENT-EUAIACT",
   "mechanism_id": "MECH-PROVENANCE",
   "market": "Cross-cutting",
   "date": null,
   "date_precision": null,
   "flags": [
    "NEEDS_HUMAN_DATE",
    "AUTO_SCRAPED"
   ],
   "observed_at": "2026-11-04T20:28:51.308Z",
   "posted_at": "2026-11-04",
   "direction": "open",
   "source_refs": [
    "SRC-AUTO-FETCH-000270"
   ],
   "counterevidence_refs": [],
   "claim_refs": [],
   "prediction_refs": [],
   "fetch_id": "FETCH-000270",
   "date_candidates": [],
   "proposed_by": {
    "actor": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "note": "Automated hash change on a watched source. This is NOT evidence of direction and carries no date: a human must read the snapshot, decide what (if anything) happened, and when. Dates found in the document are listed in date_candidates as DOCUMENT dates only.\n+ es Español\n+ de Deutsch\n+ fr Français\n+ pl Polski\n− es Spanish\n− de German\n− fr French\n− pl Polish",
   "seq": 59,
   "prev_hash": "f028cf84fe5e1372ee1c0891927e67d1d45c27a0ab6b9eb80008ab75232416b2",
   "content_hash": "bfdda4f74fc7029e00f0b5cbfaad9ef99b2cca0b32124147d04ab027886720ae"
  },
  {
   "event_id": "EVT-0060",
   "kind": "observation",
   "title": "AUTO: European Commission — Regulatory framework on AI changed (+2 / −2 lines)",
   "entity_id": "ENT-EUAIACT",
   "mechanism_id": "MECH-PROVENANCE",
   "market": "Cross-cutting",
   "date": null,
   "date_precision": null,
   "flags": [
    "NEEDS_HUMAN_DATE",
    "AUTO_SCRAPED"
   ],
   "observed_at": "2026-11-04T20:29:03.986Z",
   "posted_at": "2026-11-04",
   "direction": "open",
   "source_refs": [
    "SRC-AUTO-FETCH-000272"
   ],
   "counterevidence_refs": [],
   "claim_refs": [],
   "prediction_refs": [],
   "fetch_id": "FETCH-000272",
   "date_candidates": [
    {
     "field": "text:starting",
     "value": "2 December 2027",
     "context": "atic processes (e.g. AI solutions to prepare court rulings) ⏎ Starting on 2 December 2027, high-risk AI systems will be subject to strict obligations",
     "kind": "document-date (NOT the event date)"
    }
   ],
   "proposed_by": {
    "actor": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "note": "Automated hash change on a watched source. This is NOT evidence of direction and carries no date: a human must read the snapshot, decide what (if anything) happened, and when. Dates found in the document are listed in date_candidates as DOCUMENT dates only.\n+ 04-11-2026\n+ Executive Vice-President Virkkunen updates Council and Parliament on simplification, implementation and enforcement of the digital rulebook\n− 13-07-2026\n− New feasibility study for introducing an EU-level registry of Text and Data Mining opt-out",
   "seq": 60,
   "prev_hash": "bfdda4f74fc7029e00f0b5cbfaad9ef99b2cca0b32124147d04ab027886720ae",
   "content_hash": "6614580a8cc3cd61e604815b2126fcf140cd2158c897c87e58b2ce4e821aa600"
  },
  {
   "event_id": "EVT-0061",
   "kind": "observation",
   "title": "AUTO: European Commission — Regulatory framework on AI changed (+2 / −2 lines)",
   "entity_id": "ENT-EUAIACT",
   "mechanism_id": "MECH-PROVENANCE",
   "market": "Cross-cutting",
   "date": null,
   "date_precision": null,
   "flags": [
    "NEEDS_HUMAN_DATE",
    "AUTO_SCRAPED"
   ],
   "observed_at": "2026-11-05T20:44:49.757Z",
   "posted_at": "2026-11-05",
   "direction": "open",
   "source_refs": [
    "SRC-AUTO-FETCH-000314"
   ],
   "counterevidence_refs": [],
   "claim_refs": [],
   "prediction_refs": [],
   "fetch_id": "FETCH-000314",
   "date_candidates": [
    {
     "field": "text:starting",
     "value": "2 December 2027",
     "context": "atic processes (e.g. AI solutions to prepare court rulings) ⏎ Starting on 2 December 2027, high-risk AI systems will be subject to strict obligations",
     "kind": "document-date (NOT the event date)"
    }
   ],
   "proposed_by": {
    "actor": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "note": "Automated hash change on a watched source. This is NOT evidence of direction and carries no date: a human must read the snapshot, decide what (if anything) happened, and when. Dates found in the document are listed in date_candidates as DOCUMENT dates only.\n+ | 05 November 2026\n+ Commission launches Education and Skills package to tackle declining basic skills, rapid digital change and teacher shortages\n− | 30 September 2026\n− Three in four EU employees faced cyber threats at work, new Eurobarometer finds",
   "seq": 61,
   "prev_hash": "6614580a8cc3cd61e604815b2126fcf140cd2158c897c87e58b2ce4e821aa600",
   "content_hash": "35c897973b4b97d21e246efe6633f0e8141f12126272f6192116f898c4b830fe"
  },
  {
   "event_id": "EVT-0062",
   "kind": "observation",
   "title": "AUTO: EU AI Act Service Desk — Article 50 changed (+0 / −1 lines)",
   "entity_id": "ENT-EUAIACT",
   "mechanism_id": "MECH-PROVENANCE",
   "market": "Cross-cutting",
   "date": null,
   "date_precision": null,
   "flags": [
    "NEEDS_HUMAN_DATE",
    "AUTO_SCRAPED"
   ],
   "observed_at": "2026-11-09T23:03:22.470Z",
   "posted_at": "2026-11-09",
   "direction": "open",
   "source_refs": [
    "SRC-AUTO-FETCH-000522"
   ],
   "counterevidence_refs": [],
   "claim_refs": [],
   "prediction_refs": [],
   "fetch_id": "FETCH-000522",
   "date_candidates": [],
   "proposed_by": {
    "actor": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "note": "Automated hash change on a watched source. This is NOT evidence of direction and carries no date: a human must read the snapshot, decide what (if anything) happened, and when. Dates found in the document are listed in date_candidates as DOCUMENT dates only.\n− Digital Omnibus Disclaimer",
   "seq": 62,
   "prev_hash": "35c897973b4b97d21e246efe6633f0e8141f12126272f6192116f898c4b830fe",
   "content_hash": "e5c8d1506032e9588ce0873d7abdd1c37832f9c157fde407a709ae4524567692"
  },
  {
   "event_id": "EVT-0063",
   "kind": "observation",
   "title": "AUTO: Zenodo policies changed (+0 / −1 lines)",
   "entity_id": "ENT-ZENODO",
   "mechanism_id": "MECH-PUBLICATION",
   "market": "Scholarly",
   "date": null,
   "date_precision": null,
   "flags": [
    "NEEDS_HUMAN_DATE",
    "AUTO_SCRAPED"
   ],
   "observed_at": "2026-11-12T21:00:17.895Z",
   "posted_at": "2026-11-12",
   "direction": "open",
   "source_refs": [
    "SRC-AUTO-FETCH-000660"
   ],
   "counterevidence_refs": [],
   "claim_refs": [],
   "prediction_refs": [],
   "fetch_id": "FETCH-000660",
   "date_candidates": [],
   "proposed_by": {
    "actor": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "note": "Automated hash change on a watched source. This is NOT evidence of direction and carries no date: a human must read the snapshot, decide what (if anything) happened, and when. Dates found in the document are listed in date_candidates as DOCUMENT dates only.\n− FAQ",
   "seq": 63,
   "prev_hash": "e5c8d1506032e9588ce0873d7abdd1c37832f9c157fde407a709ae4524567692",
   "content_hash": "5a7de03b186add155a5854cd9786516d5c9bb35195fc34bc613ee257c7f13ef2"
  },
  {
   "event_id": "EVT-0064",
   "kind": "observation",
   "title": "AUTO: Zenodo privacy policy changed (+0 / −1 lines)",
   "entity_id": "ENT-ZENODO",
   "mechanism_id": "MECH-PUBLICATION",
   "market": "Scholarly",
   "date": null,
   "date_precision": null,
   "flags": [
    "NEEDS_HUMAN_DATE",
    "AUTO_SCRAPED"
   ],
   "observed_at": "2026-11-12T21:00:29.902Z",
   "posted_at": "2026-11-12",
   "direction": "open",
   "source_refs": [
    "SRC-AUTO-FETCH-000661"
   ],
   "counterevidence_refs": [],
   "claim_refs": [],
   "prediction_refs": [],
   "fetch_id": "FETCH-000661",
   "date_candidates": [],
   "proposed_by": {
    "actor": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "note": "Automated hash change on a watched source. This is NOT evidence of direction and carries no date: a human must read the snapshot, decide what (if anything) happened, and when. Dates found in the document are listed in date_candidates as DOCUMENT dates only.\n− FAQ",
   "seq": 64,
   "prev_hash": "5a7de03b186add155a5854cd9786516d5c9bb35195fc34bc613ee257c7f13ef2",
   "content_hash": "8be7a3cb6f0cad9d540578bb06638566771f3e75864558cbd44e6a02e666052c"
  },
  {
   "event_id": "EVT-0065",
   "kind": "observation",
   "title": "AUTO: EU AI Act Service Desk — Article 50 changed (+2 / −3 lines)",
   "entity_id": "ENT-EUAIACT",
   "mechanism_id": "MECH-PROVENANCE",
   "market": "Cross-cutting",
   "date": null,
   "date_precision": null,
   "flags": [
    "NEEDS_HUMAN_DATE",
    "AUTO_SCRAPED"
   ],
   "observed_at": "2026-11-16T22:57:34.013Z",
   "posted_at": "2026-11-16",
   "direction": "open",
   "source_refs": [
    "SRC-AUTO-FETCH-000837"
   ],
   "counterevidence_refs": [],
   "claim_refs": [],
   "prediction_refs": [],
   "fetch_id": "FETCH-000837",
   "date_candidates": [],
   "proposed_by": {
    "actor": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "note": "Automated hash change on a watched source. This is NOT evidence of direction and carries no date: a human must read the snapshot, decide what (if anything) happened, and when. Dates found in the document are listed in date_candidates as DOCUMENT dates only.\n+ it Italiano\n+ Digital Omnibus Disclaimer\n− it Italian\n− This site is managed by:\n− Directorate-General for Communications Networks, Content and Technology",
   "seq": 65,
   "prev_hash": "8be7a3cb6f0cad9d540578bb06638566771f3e75864558cbd44e6a02e666052c",
   "content_hash": "8d42cc07ac8ec650ab56d18e77ff1f574e4232b1cf4f14c384c1ff8799e5334a"
  },
  {
   "event_id": "EVT-0066",
   "kind": "observation",
   "title": "AUTO: European Commission — Regulatory framework on AI changed (+3 / −3 lines)",
   "entity_id": "ENT-EUAIACT",
   "mechanism_id": "MECH-PROVENANCE",
   "market": "Cross-cutting",
   "date": null,
   "date_precision": null,
   "flags": [
    "NEEDS_HUMAN_DATE",
    "AUTO_SCRAPED"
   ],
   "observed_at": "2026-11-16T22:57:46.172Z",
   "posted_at": "2026-11-16",
   "direction": "open",
   "source_refs": [
    "SRC-AUTO-FETCH-000839"
   ],
   "counterevidence_refs": [],
   "claim_refs": [],
   "prediction_refs": [],
   "fetch_id": "FETCH-000839",
   "date_candidates": [
    {
     "field": "text:starting",
     "value": "2 December 2027",
     "context": "atic processes (e.g. AI solutions to prepare court rulings) ⏎ Starting on 2 December 2027, high-risk AI systems will be subject to strict obligations",
     "kind": "document-date (NOT the event date)"
    }
   ],
   "proposed_by": {
    "actor": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "note": "Automated hash change on a watched source. This is NOT evidence of direction and carries no date: a human must read the snapshot, decide what (if anything) happened, and when. Dates found in the document are listed in date_candidates as DOCUMENT dates only.\n+ | 16 November 2026\n+ Commission hosts Apply AI Summit to boost Europe’s AI innovation and uptake\n+ PRESS RELEASE\n− DIGIBYTE\n− | 01 October 2026\n− EDIC for Agri-Food launched to support digital innovation across Europe’s food and agriculture sector",
   "seq": 66,
   "prev_hash": "8d42cc07ac8ec650ab56d18e77ff1f574e4232b1cf4f14c384c1ff8799e5334a",
   "content_hash": "f5972cea4b19f5486a8e88a679a08ce741209cdd78125d0377b9c52b3fbcd431"
  },
  {
   "event_id": "EVT-0067",
   "kind": "observation",
   "title": "AUTO: Spotify Newsroom — One Year In: Human Artistry (2026-10-20) changed (+1 / −0 lines)",
   "entity_id": "ENT-SPOTIFY",
   "mechanism_id": "MECH-DISCOVERY",
   "market": "Music",
   "date": null,
   "date_precision": null,
   "flags": [
    "NEEDS_HUMAN_DATE",
    "AUTO_SCRAPED"
   ],
   "observed_at": "2026-11-18T21:30:19.557Z",
   "posted_at": "2026-11-18",
   "direction": "open",
   "source_refs": [
    "SRC-AUTO-FETCH-000928"
   ],
   "counterevidence_refs": [],
   "claim_refs": [],
   "prediction_refs": [],
   "fetch_id": "FETCH-000928",
   "date_candidates": [
    {
     "field": "jsonld:dateModified",
     "value": "2026-11-18T17:19:49+00:00",
     "context": "JSON-LD",
     "kind": "document-date (NOT the event date)"
    },
    {
     "field": "jsonld:datePublished",
     "value": "2026-10-20T11:57:54+00:00",
     "context": "JSON-LD",
     "kind": "document-date (NOT the event date)"
    },
    {
     "field": "meta:article:modified_time",
     "value": "2026-11-18T17:19:49+00:00",
     "context": "HTML meta tag",
     "kind": "document-date (NOT the event date)"
    },
    {
     "field": "meta:article:published_time",
     "value": "2026-10-20T11:57:54+00:00",
     "context": "HTML meta tag",
     "kind": "document-date (NOT the event date)"
    }
   ],
   "proposed_by": {
    "actor": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "note": "Automated hash change on a watched source. This is NOT evidence of direction and carries no date: a human must read the snapshot, decide what (if anything) happened, and when. Dates found in the document are listed in date_candidates as DOCUMENT dates only.\n+ Update: As of November 17, all artists can turn on Artist Profile Protection via their Settings in Spotify for Artists.",
   "seq": 67,
   "prev_hash": "f5972cea4b19f5486a8e88a679a08ce741209cdd78125d0377b9c52b3fbcd431",
   "content_hash": "01d4f4e8ac7b1432dfac5cfa1f99d862743669b3db38e229dd89764d4dbfdf04"
  },
  {
   "event_id": "EVT-0068",
   "kind": "observation",
   "title": "AUTO: European Commission — Regulatory framework on AI changed (+2 / −2 lines)",
   "entity_id": "ENT-EUAIACT",
   "mechanism_id": "MECH-PROVENANCE",
   "market": "Cross-cutting",
   "date": null,
   "date_precision": null,
   "flags": [
    "NEEDS_HUMAN_DATE",
    "AUTO_SCRAPED"
   ],
   "observed_at": "2026-11-24T01:02:57.572Z",
   "posted_at": "2026-11-24",
   "direction": "open",
   "source_refs": [
    "SRC-AUTO-FETCH-001133"
   ],
   "counterevidence_refs": [],
   "claim_refs": [],
   "prediction_refs": [],
   "fetch_id": "FETCH-001133",
   "date_candidates": [
    {
     "field": "text:starting",
     "value": "2 December 2027",
     "context": "atic processes (e.g. AI solutions to prepare court rulings) ⏎ Starting on 2 December 2027, high-risk AI systems will be subject to strict obligations",
     "kind": "document-date (NOT the event date)"
    }
   ],
   "proposed_by": {
    "actor": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "note": "Automated hash change on a watched source. This is NOT evidence of direction and carries no date: a human must read the snapshot, decide what (if anything) happened, and when. Dates found in the document are listed in date_candidates as DOCUMENT dates only.\n+ | 23 November 2026\n+ Commission welcomes European Citizens' Panel recommendations on Democratic Resilience\n− | 05 October 2026\n− Commission holds special meeting of Scientific panel on frontier AI safety and risks",
   "seq": 68,
   "prev_hash": "01d4f4e8ac7b1432dfac5cfa1f99d862743669b3db38e229dd89764d4dbfdf04",
   "content_hash": "45c6f74a4c1bd07986f040c51d185236de6a06bfc230a100fe60116da9b4aa5d"
  },
  {
   "event_id": "EVT-0069",
   "kind": "observation",
   "title": "AUTO: European Commission — Regulatory framework on AI changed (+12 / −12 lines)",
   "entity_id": "ENT-EUAIACT",
   "mechanism_id": "MECH-PROVENANCE",
   "market": "Cross-cutting",
   "date": null,
   "date_precision": null,
   "flags": [
    "NEEDS_HUMAN_DATE",
    "AUTO_SCRAPED"
   ],
   "observed_at": "2026-11-24T23:09:09.166Z",
   "posted_at": "2026-11-24",
   "direction": "open",
   "source_refs": [
    "SRC-AUTO-FETCH-001175"
   ],
   "counterevidence_refs": [],
   "claim_refs": [],
   "prediction_refs": [],
   "fetch_id": "FETCH-001175",
   "date_candidates": [
    {
     "field": "text:starting",
     "value": "2 December 2027",
     "context": "atic processes (e.g. AI solutions to prepare court rulings) ⏎ Starting on 2 December 2027, high-risk AI systems will be subject to strict obligations",
     "kind": "document-date (NOT the event date)"
    }
   ],
   "proposed_by": {
    "actor": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "note": "Automated hash change on a watched source. This is NOT evidence of direction and carries no date: a human must read the snapshot, decide what (if anything) happened, and when. Dates found in the document are listed in date_candidates as DOCUMENT dates only.\n+ Press release\n+ 23 November 2026\n+ Press release\n+ 16 November 2026\n+ Press release\n+ 05 November 2026\n+ Digibyte\n+ 30 October 2026\n− PRESS RELEASE\n− | 23 November 2026\n− PRESS RELEASE\n− | 16 November 2026\n− PRESS RELEASE\n− | 05 November 2026\n− DIGIBYTE\n− | 30 October 2026",
   "seq": 69,
   "prev_hash": "45c6f74a4c1bd07986f040c51d185236de6a06bfc230a100fe60116da9b4aa5d",
   "content_hash": "51e9a473be5b90677cac4aa9b67241ed956b1d8eaa807f8b8a27759b3d21efd4"
  },
  {
   "event_id": "EVT-0070",
   "kind": "observation",
   "title": "AUTO: Spotify Newsroom — AI Persona badges (2026-08-11) changed (+2 / −2 lines)",
   "entity_id": "ENT-SPOTIFY",
   "mechanism_id": "MECH-IDENTITY",
   "market": "Music",
   "date": null,
   "date_precision": null,
   "flags": [
    "NEEDS_HUMAN_DATE",
    "AUTO_SCRAPED"
   ],
   "observed_at": "2026-12-03T12:35:04.869Z",
   "posted_at": "2026-12-03",
   "direction": "open",
   "source_refs": [
    "SRC-AUTO-FETCH-001200"
   ],
   "counterevidence_refs": [],
   "claim_refs": [],
   "prediction_refs": [],
   "fetch_id": "FETCH-001200",
   "date_candidates": [
    {
     "field": "jsonld:datePublished",
     "value": "2026-08-11T13:00:51+00:00",
     "context": "JSON-LD",
     "kind": "document-date (NOT the event date)"
    },
    {
     "field": "meta:article:published_time",
     "value": "2026-08-11T13:00:51+00:00",
     "context": "HTML meta tag",
     "kind": "document-date (NOT the event date)"
    }
   ],
   "proposed_by": {
    "actor": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "note": "Automated hash change on a watched source. This is NOT evidence of direction and carries no date: a human must read the snapshot, decide what (if anything) happened, and when. Dates found in the document are listed in date_candidates as DOCUMENT dates only.\n+ 2026 Wrapped\n+ 2026 Wrapped\n− 2025 Wrapped\n− 2025 Wrapped",
   "seq": 70,
   "prev_hash": "51e9a473be5b90677cac4aa9b67241ed956b1d8eaa807f8b8a27759b3d21efd4",
   "content_hash": "05c50d0b68653daadabb898c133535e065c5861e16f0a1d62ae3b3aed8cab3f4"
  },
  {
   "event_id": "EVT-0071",
   "kind": "observation",
   "title": "AUTO: Spotify Newsroom — One Year In: Human Artistry (2026-10-20) changed (+2 / −2 lines)",
   "entity_id": "ENT-SPOTIFY",
   "mechanism_id": "MECH-DISCOVERY",
   "market": "Music",
   "date": null,
   "date_precision": null,
   "flags": [
    "NEEDS_HUMAN_DATE",
    "AUTO_SCRAPED"
   ],
   "observed_at": "2026-12-03T12:35:16.875Z",
   "posted_at": "2026-12-03",
   "direction": "open",
   "source_refs": [
    "SRC-AUTO-FETCH-001201"
   ],
   "counterevidence_refs": [],
   "claim_refs": [],
   "prediction_refs": [],
   "fetch_id": "FETCH-001201",
   "date_candidates": [
    {
     "field": "jsonld:dateModified",
     "value": "2026-11-18T17:19:49+00:00",
     "context": "JSON-LD",
     "kind": "document-date (NOT the event date)"
    },
    {
     "field": "jsonld:datePublished",
     "value": "2026-10-20T11:57:54+00:00",
     "context": "JSON-LD",
     "kind": "document-date (NOT the event date)"
    },
    {
     "field": "meta:article:modified_time",
     "value": "2026-11-18T17:19:49+00:00",
     "context": "HTML meta tag",
     "kind": "document-date (NOT the event date)"
    },
    {
     "field": "meta:article:published_time",
     "value": "2026-10-20T11:57:54+00:00",
     "context": "HTML meta tag",
     "kind": "document-date (NOT the event date)"
    }
   ],
   "proposed_by": {
    "actor": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "note": "Automated hash change on a watched source. This is NOT evidence of direction and carries no date: a human must read the snapshot, decide what (if anything) happened, and when. Dates found in the document are listed in date_candidates as DOCUMENT dates only.\n+ 2026 Wrapped\n+ 2026 Wrapped\n− 2025 Wrapped\n− 2025 Wrapped",
   "seq": 71,
   "prev_hash": "05c50d0b68653daadabb898c133535e065c5861e16f0a1d62ae3b3aed8cab3f4",
   "content_hash": "84c7da74de8328cf7183ca2efdc45696fa8ee9cdbe3b31da554139449a6b7a08"
  },
  {
   "event_id": "EVT-0072",
   "kind": "observation",
   "title": "AUTO: arXiv — moderation help page changed (+1 / −1 lines)",
   "entity_id": "ENT-ARXIV",
   "mechanism_id": "MECH-PUBLICATION",
   "market": "Scholarly",
   "date": null,
   "date_precision": null,
   "flags": [
    "NEEDS_HUMAN_DATE",
    "AUTO_SCRAPED"
   ],
   "observed_at": "2026-12-08T19:38:59.990Z",
   "posted_at": "2026-12-08",
   "direction": "open",
   "source_refs": [
    "SRC-AUTO-FETCH-001381"
   ],
   "counterevidence_refs": [],
   "claim_refs": [],
   "prediction_refs": [],
   "fetch_id": "FETCH-001381",
   "date_candidates": [],
   "proposed_by": {
    "actor": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "note": "Automated hash change on a watched source. This is NOT evidence of direction and carries no date: a human must read the snapshot, decide what (if anything) happened, and when. Dates found in the document are listed in date_candidates as DOCUMENT dates only.\n+ Each author may submit up to two new submissions per calendar month based on the UTC time zone. There is a limit of three new active submissions at a time. For replacements , there is a one per week r…\n− Each author may submit up to two new submissions per calendar month with a limit of three active submissions. For replacements , there is a one per week rate limit after version 5.",
   "seq": 72,
   "prev_hash": "84c7da74de8328cf7183ca2efdc45696fa8ee9cdbe3b31da554139449a6b7a08",
   "content_hash": "5237f342b6c3f680951ea5d73d74cb6bfe642f16a1777367e2876d19ef460bf1"
  },
  {
   "event_id": "EVT-0073",
   "kind": "observation",
   "title": "AUTO: EU AI Act Service Desk — Article 50 changed (+0 / −1 lines)",
   "entity_id": "ENT-EUAIACT",
   "mechanism_id": "MECH-PROVENANCE",
   "market": "Cross-cutting",
   "date": null,
   "date_precision": null,
   "flags": [
    "NEEDS_HUMAN_DATE",
    "AUTO_SCRAPED"
   ],
   "observed_at": "2026-12-08T19:39:12.187Z",
   "posted_at": "2026-12-08",
   "direction": "open",
   "source_refs": [
    "SRC-AUTO-FETCH-001383"
   ],
   "counterevidence_refs": [],
   "claim_refs": [],
   "prediction_refs": [],
   "fetch_id": "FETCH-001383",
   "date_candidates": [],
   "proposed_by": {
    "actor": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "note": "Automated hash change on a watched source. This is NOT evidence of direction and carries no date: a human must read the snapshot, decide what (if anything) happened, and when. Dates found in the document are listed in date_candidates as DOCUMENT dates only.\n− Digital Omnibus Disclaimer",
   "seq": 73,
   "prev_hash": "5237f342b6c3f680951ea5d73d74cb6bfe642f16a1777367e2876d19ef460bf1",
   "content_hash": "409660e6216fc1360119cd840281f38133999df5d75f9addd369cbbaa31d6a9b"
  },
  {
   "event_id": "EVT-0074",
   "kind": "observation",
   "title": "AUTO: European Commission — Regulatory framework on AI changed (+2 / −2 lines)",
   "entity_id": "ENT-EUAIACT",
   "mechanism_id": "MECH-PROVENANCE",
   "market": "Cross-cutting",
   "date": null,
   "date_precision": null,
   "flags": [
    "NEEDS_HUMAN_DATE",
    "AUTO_SCRAPED"
   ],
   "observed_at": "2026-12-09T12:59:28.413Z",
   "posted_at": "2026-12-09",
   "direction": "open",
   "source_refs": [
    "SRC-AUTO-FETCH-001406"
   ],
   "counterevidence_refs": [],
   "claim_refs": [],
   "prediction_refs": [],
   "fetch_id": "FETCH-001406",
   "date_candidates": [
    {
     "field": "text:starting",
     "value": "2 December 2027",
     "context": "atic processes (e.g. AI solutions to prepare court rulings) ⏎ Starting on 2 December 2027, high-risk AI systems will be subject to strict obligations",
     "kind": "document-date (NOT the event date)"
    }
   ],
   "proposed_by": {
    "actor": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "note": "Automated hash change on a watched source. This is NOT evidence of direction and carries no date: a human must read the snapshot, decide what (if anything) happened, and when. Dates found in the document are listed in date_candidates as DOCUMENT dates only.\n+ 09-12-2026\n+ A report evaluates manipulation risks by AI models\n− 29-09-2026\n− Study on the EU's strategic digital technologies for the next EU research & innovation programme",
   "seq": 74,
   "prev_hash": "409660e6216fc1360119cd840281f38133999df5d75f9addd369cbbaa31d6a9b",
   "content_hash": "068ba1db77ae9c20ea1a053a756d72cdfa40ffb67789fbf2a9a25aed8ba2b851"
  },
  {
   "event_id": "EVT-0075",
   "kind": "observation",
   "title": "AUTO: European Commission — Regulatory framework on AI changed (+3 / −3 lines)",
   "entity_id": "ENT-EUAIACT",
   "mechanism_id": "MECH-PROVENANCE",
   "market": "Cross-cutting",
   "date": null,
   "date_precision": null,
   "flags": [
    "NEEDS_HUMAN_DATE",
    "AUTO_SCRAPED"
   ],
   "observed_at": "2026-12-11T16:37:13.061Z",
   "posted_at": "2026-12-11",
   "direction": "open",
   "source_refs": [
    "SRC-AUTO-FETCH-001469"
   ],
   "counterevidence_refs": [],
   "claim_refs": [],
   "prediction_refs": [],
   "fetch_id": "FETCH-001469",
   "date_candidates": [
    {
     "field": "text:starting",
     "value": "2 December 2027",
     "context": "atic processes (e.g. AI solutions to prepare court rulings) ⏎ Starting on 2 December 2027, high-risk AI systems will be subject to strict obligations",
     "kind": "document-date (NOT the event date)"
    }
   ],
   "proposed_by": {
    "actor": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "note": "Automated hash change on a watched source. This is NOT evidence of direction and carries no date: a human must read the snapshot, decide what (if anything) happened, and when. Dates found in the document are listed in date_candidates as DOCUMENT dates only.\n+ 11 December 2026\n+ Commission launches challenge on AI-powered cybersecurity\n+ Press release\n− Digibyte\n− 30 October 2026\n− First Virtual Worlds Partnership Annual Forum to take place in Valencia",
   "seq": 75,
   "prev_hash": "068ba1db77ae9c20ea1a053a756d72cdfa40ffb67789fbf2a9a25aed8ba2b851",
   "content_hash": "52dbb9b258a24c83441186b53fa24e994a726f85faf9194fcf146680855e77f0"
  },
  {
   "event_id": "EVT-0076",
   "kind": "observation",
   "title": "AUTO: EU AI Act Service Desk — Article 50 changed (+2 / −0 lines)",
   "entity_id": "ENT-EUAIACT",
   "mechanism_id": "MECH-PROVENANCE",
   "market": "Cross-cutting",
   "date": null,
   "date_precision": null,
   "flags": [
    "NEEDS_HUMAN_DATE",
    "AUTO_SCRAPED"
   ],
   "observed_at": "2026-12-14T15:53:50.483Z",
   "posted_at": "2026-12-14",
   "direction": "open",
   "source_refs": [
    "SRC-AUTO-FETCH-001551"
   ],
   "counterevidence_refs": [],
   "claim_refs": [],
   "prediction_refs": [],
   "fetch_id": "FETCH-001551",
   "date_candidates": [],
   "proposed_by": {
    "actor": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "note": "Automated hash change on a watched source. This is NOT evidence of direction and carries no date: a human must read the snapshot, decide what (if anything) happened, and when. Dates found in the document are listed in date_candidates as DOCUMENT dates only.\n+ This site is managed by:\n+ Directorate-General for Communications Networks, Content and Technology",
   "seq": 76,
   "prev_hash": "52dbb9b258a24c83441186b53fa24e994a726f85faf9194fcf146680855e77f0",
   "content_hash": "30b02524bb929dcb77991fca86c4d7daaee4134a978ae423c4fbf77078a2d000"
  },
  {
   "event_id": "EVT-0077",
   "kind": "observation",
   "title": "AUTO: EU AI Act Service Desk — Article 50 changed (+0 / −2 lines)",
   "entity_id": "ENT-EUAIACT",
   "mechanism_id": "MECH-PROVENANCE",
   "market": "Cross-cutting",
   "date": null,
   "date_precision": null,
   "flags": [
    "NEEDS_HUMAN_DATE",
    "AUTO_SCRAPED"
   ],
   "observed_at": "2026-12-15T14:44:34.048Z",
   "posted_at": "2026-12-15",
   "direction": "open",
   "source_refs": [
    "SRC-AUTO-FETCH-001572"
   ],
   "counterevidence_refs": [],
   "claim_refs": [],
   "prediction_refs": [],
   "fetch_id": "FETCH-001572",
   "date_candidates": [],
   "proposed_by": {
    "actor": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "note": "Automated hash change on a watched source. This is NOT evidence of direction and carries no date: a human must read the snapshot, decide what (if anything) happened, and when. Dates found in the document are listed in date_candidates as DOCUMENT dates only.\n− This site is managed by:\n− Directorate-General for Communications Networks, Content and Technology",
   "seq": 77,
   "prev_hash": "30b02524bb929dcb77991fca86c4d7daaee4134a978ae423c4fbf77078a2d000",
   "content_hash": "a3e98dae6ce7de2fea83ef942c890983d7f6b58cc64a1c3d5a7661beec5776c2"
  },
  {
   "event_id": "EVT-0078",
   "kind": "observation",
   "title": "AUTO: EU AI Act Service Desk — Article 50 changed (+2 / −0 lines)",
   "entity_id": "ENT-EUAIACT",
   "mechanism_id": "MECH-PROVENANCE",
   "market": "Cross-cutting",
   "date": null,
   "date_precision": null,
   "flags": [
    "NEEDS_HUMAN_DATE",
    "AUTO_SCRAPED"
   ],
   "observed_at": "2026-12-17T07:26:05.185Z",
   "posted_at": "2026-12-17",
   "direction": "open",
   "source_refs": [
    "SRC-AUTO-FETCH-001635"
   ],
   "counterevidence_refs": [],
   "claim_refs": [],
   "prediction_refs": [],
   "fetch_id": "FETCH-001635",
   "date_candidates": [],
   "proposed_by": {
    "actor": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "note": "Automated hash change on a watched source. This is NOT evidence of direction and carries no date: a human must read the snapshot, decide what (if anything) happened, and when. Dates found in the document are listed in date_candidates as DOCUMENT dates only.\n+ This site is managed by:\n+ Directorate-General for Communications Networks, Content and Technology",
   "seq": 78,
   "prev_hash": "a3e98dae6ce7de2fea83ef942c890983d7f6b58cc64a1c3d5a7661beec5776c2",
   "content_hash": "813c8b283b65eb804ab43c6b40f257a54c737d37a2c04e54327c6150b3e5adc5"
  },
  {
   "event_id": "EVT-0079",
   "kind": "observation",
   "title": "AUTO: European Commission — Regulatory framework on AI changed (+0 / −156 lines)",
   "entity_id": "ENT-EUAIACT",
   "mechanism_id": "MECH-PROVENANCE",
   "market": "Cross-cutting",
   "date": null,
   "date_precision": null,
   "flags": [
    "NEEDS_HUMAN_DATE",
    "AUTO_SCRAPED"
   ],
   "observed_at": "2026-12-17T17:08:54.874Z",
   "posted_at": "2026-12-17",
   "direction": "open",
   "source_refs": [
    "SRC-AUTO-FETCH-001659"
   ],
   "counterevidence_refs": [],
   "claim_refs": [],
   "prediction_refs": [],
   "fetch_id": "FETCH-001659",
   "date_candidates": [
    {
     "field": "text:starting",
     "value": "2 December 2027",
     "context": "atic processes (e.g. AI solutions to prepare court rulings) ⏎ Starting on 2 December 2027, high-risk AI systems will be subject to strict obligations",
     "kind": "document-date (NOT the event date)"
    }
   ],
   "proposed_by": {
    "actor": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "note": "Automated hash change on a watched source. This is NOT evidence of direction and carries no date: a human must read the snapshot, decide what (if anything) happened, and when. Dates found in the document are listed in date_candidates as DOCUMENT dates only.\n− Skip to main content\n− en\n− Select your language\n− Close\n− bg български\n− es español\n− cs čeština\n− da dansk",
   "seq": 79,
   "prev_hash": "813c8b283b65eb804ab43c6b40f257a54c737d37a2c04e54327c6150b3e5adc5",
   "content_hash": "be728b0fcce8bc365f0e79bf79ec2cbaa90a912bf82b4931db56d6feb99a07df"
  },
  {
   "event_id": "EVT-0080",
   "kind": "observation",
   "title": "AUTO: Spotify Newsroom — AI Persona badges (2026-08-11) changed (+0 / −2 lines)",
   "entity_id": "ENT-SPOTIFY",
   "mechanism_id": "MECH-IDENTITY",
   "market": "Music",
   "date": null,
   "date_precision": null,
   "flags": [
    "NEEDS_HUMAN_DATE",
    "AUTO_SCRAPED"
   ],
   "observed_at": "2026-12-17T17:10:31.318Z",
   "posted_at": "2026-12-17",
   "direction": "open",
   "source_refs": [
    "SRC-AUTO-FETCH-001670"
   ],
   "counterevidence_refs": [],
   "claim_refs": [],
   "prediction_refs": [],
   "fetch_id": "FETCH-001670",
   "date_candidates": [
    {
     "field": "jsonld:datePublished",
     "value": "2026-08-11T13:00:51+00:00",
     "context": "JSON-LD",
     "kind": "document-date (NOT the event date)"
    },
    {
     "field": "meta:article:published_time",
     "value": "2026-08-11T13:00:51+00:00",
     "context": "HTML meta tag",
     "kind": "document-date (NOT the event date)"
    }
   ],
   "proposed_by": {
    "actor": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "note": "Automated hash change on a watched source. This is NOT evidence of direction and carries no date: a human must read the snapshot, decide what (if anything) happened, and when. Dates found in the document are listed in date_candidates as DOCUMENT dates only.\n− 2026 Wrapped\n− 2026 Wrapped",
   "seq": 80,
   "prev_hash": "be728b0fcce8bc365f0e79bf79ec2cbaa90a912bf82b4931db56d6feb99a07df",
   "content_hash": "9a3b5e034df41c5a5bd8d68afdff20ebd896077bf15a1451abecacbb13657640"
  },
  {
   "event_id": "EVT-0081",
   "kind": "observation",
   "title": "AUTO: Spotify Newsroom — One Year In: Human Artistry (2026-10-20) changed (+0 / −2 lines)",
   "entity_id": "ENT-SPOTIFY",
   "mechanism_id": "MECH-DISCOVERY",
   "market": "Music",
   "date": null,
   "date_precision": null,
   "flags": [
    "NEEDS_HUMAN_DATE",
    "AUTO_SCRAPED"
   ],
   "observed_at": "2026-12-17T17:10:43.324Z",
   "posted_at": "2026-12-17",
   "direction": "open",
   "source_refs": [
    "SRC-AUTO-FETCH-001671"
   ],
   "counterevidence_refs": [],
   "claim_refs": [],
   "prediction_refs": [],
   "fetch_id": "FETCH-001671",
   "date_candidates": [
    {
     "field": "jsonld:dateModified",
     "value": "2026-11-18T17:19:49+00:00",
     "context": "JSON-LD",
     "kind": "document-date (NOT the event date)"
    },
    {
     "field": "jsonld:datePublished",
     "value": "2026-10-20T11:57:54+00:00",
     "context": "JSON-LD",
     "kind": "document-date (NOT the event date)"
    },
    {
     "field": "meta:article:modified_time",
     "value": "2026-11-18T17:19:49+00:00",
     "context": "HTML meta tag",
     "kind": "document-date (NOT the event date)"
    },
    {
     "field": "meta:article:published_time",
     "value": "2026-10-20T11:57:54+00:00",
     "context": "HTML meta tag",
     "kind": "document-date (NOT the event date)"
    }
   ],
   "proposed_by": {
    "actor": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "note": "Automated hash change on a watched source. This is NOT evidence of direction and carries no date: a human must read the snapshot, decide what (if anything) happened, and when. Dates found in the document are listed in date_candidates as DOCUMENT dates only.\n− 2026 Wrapped\n− 2026 Wrapped",
   "seq": 81,
   "prev_hash": "9a3b5e034df41c5a5bd8d68afdff20ebd896077bf15a1451abecacbb13657640",
   "content_hash": "6ed0ce73b67d8e0be60f578bf318f12bac4cf47bd3670ef5432252de7ec1307e"
  },
  {
   "event_id": "EVT-0082",
   "kind": "observation",
   "title": "AUTO: Spotify Newsroom — AI Persona badges (2026-08-11) changed (+1 / −1 lines)",
   "entity_id": "ENT-SPOTIFY",
   "mechanism_id": "MECH-IDENTITY",
   "market": "Music",
   "date": null,
   "date_precision": null,
   "flags": [
    "NEEDS_HUMAN_DATE",
    "AUTO_SCRAPED"
   ],
   "observed_at": "2027-01-01T08:37:47.911Z",
   "posted_at": "2027-01-01",
   "direction": "open",
   "source_refs": [
    "SRC-AUTO-FETCH-002818"
   ],
   "counterevidence_refs": [],
   "claim_refs": [],
   "prediction_refs": [],
   "fetch_id": "FETCH-002818",
   "date_candidates": [
    {
     "field": "jsonld:datePublished",
     "value": "2026-08-11T13:00:51+00:00",
     "context": "JSON-LD",
     "kind": "document-date (NOT the event date)"
    },
    {
     "field": "meta:article:published_time",
     "value": "2026-08-11T13:00:51+00:00",
     "context": "HTML meta tag",
     "kind": "document-date (NOT the event date)"
    }
   ],
   "proposed_by": {
    "actor": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "note": "Automated hash change on a watched source. This is NOT evidence of direction and carries no date: a human must read the snapshot, decide what (if anything) happened, and when. Dates found in the document are listed in date_candidates as DOCUMENT dates only.\n+ &copy; 2027 Spotify AB .\n− &copy; 2026 Spotify AB .",
   "seq": 82,
   "prev_hash": "6ed0ce73b67d8e0be60f578bf318f12bac4cf47bd3670ef5432252de7ec1307e",
   "content_hash": "a26bb9b04f4e1a3012384d5042fa5c6b14c7b9dc8ca8058b4630a1b46374d73b"
  },
  {
   "event_id": "EVT-0083",
   "kind": "observation",
   "title": "AUTO: Spotify Newsroom — One Year In: Human Artistry (2026-10-20) changed (+1 / −1 lines)",
   "entity_id": "ENT-SPOTIFY",
   "mechanism_id": "MECH-DISCOVERY",
   "market": "Music",
   "date": null,
   "date_precision": null,
   "flags": [
    "NEEDS_HUMAN_DATE",
    "AUTO_SCRAPED"
   ],
   "observed_at": "2027-01-01T08:37:59.917Z",
   "posted_at": "2027-01-01",
   "direction": "open",
   "source_refs": [
    "SRC-AUTO-FETCH-002819"
   ],
   "counterevidence_refs": [],
   "claim_refs": [],
   "prediction_refs": [],
   "fetch_id": "FETCH-002819",
   "date_candidates": [
    {
     "field": "jsonld:dateModified",
     "value": "2026-11-18T17:19:49+00:00",
     "context": "JSON-LD",
     "kind": "document-date (NOT the event date)"
    },
    {
     "field": "jsonld:datePublished",
     "value": "2026-10-20T11:57:54+00:00",
     "context": "JSON-LD",
     "kind": "document-date (NOT the event date)"
    },
    {
     "field": "meta:article:modified_time",
     "value": "2026-11-18T17:19:49+00:00",
     "context": "HTML meta tag",
     "kind": "document-date (NOT the event date)"
    },
    {
     "field": "meta:article:published_time",
     "value": "2026-10-20T11:57:54+00:00",
     "context": "HTML meta tag",
     "kind": "document-date (NOT the event date)"
    }
   ],
   "proposed_by": {
    "actor": "gc-scraper/1 (automated fetch-hash-diff; not an adjudicator)",
    "role": "model"
   },
   "audit_status": "PROPOSED",
   "note": "Automated hash change on a watched source. This is NOT evidence of direction and carries no date: a human must read the snapshot, decide what (if anything) happened, and when. Dates found in the document are listed in date_candidates as DOCUMENT dates only.\n+ &copy; 2027 Spotify AB .\n− &copy; 2026 Spotify AB .",
   "seq": 83,
   "prev_hash": "a26bb9b04f4e1a3012384d5042fa5c6b14c7b9dc8ca8058b4630a1b46374d73b",
   "content_hash": "db8a7f131d44d1f5f12a0f8261db8f3cda076284a08b2aea26ab11cf4a84f7ff"
  }
 ]
};

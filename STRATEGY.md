# Strategy — A Poem for the Last Message You Never Sent

## Goal
Win a pairwise AI-poetry judged bounty ($2, winner takes all) by making the
judge *feel* the unsent message. The judge weighs, in order: (1) feeling of
the unsent message, (2) craft — imagery, rhythm, language, (3) originality,
(4) fit to theme. Every choice below serves that order.

## Approach: one scene, not a summary
The poem stages a single concrete moment — 2:13 a.m., a phone lighting the
ceiling — instead of explaining the feeling of unsent words in the abstract.
One vivid scene beats ten abstractions: the reader watches the thumb hover
over send, the period get deleted, the box go empty. The unsent message is
never quoted as a thesis; it is *enacted*.

## Imagery: specific objects, specific hours
- The hour is exact (2:13 a.m.), the light is a "small moon" — the phone as
  a celestial object the speaker keeps waking.
- The coat left on the chair: a physical stand-in for the person, something
  the thumb is "afraid to touch, afraid to let go" of — the same fear that
  stops the send.
- The drafts folder as an archive of cowardice and care: "happy birthday,
  typed twice and never sent", "I'm sorry", "come home" — three real unsent
  texts every reader recognizes, each one a different kind of love.
- Small ambient sounds (a truck, a dog dreaming) keep the night real and
  unhurried; the poem never rushes to its point.

## Form and voice
Free verse, four stanzas, plain diction with one sharp metaphor per stanza
(moon, blinking heart, folded words, bravest sentences). The voice is
first-person, present tense, honest — no greeting-card lines, no "I miss you"
as a refrain. The line "I delete the period. I delete the you." does the
emotional work by subtraction: the message shrinks as the speaker's courage
does.

## Ending
The last stanza turns deletion into the poem's thesis: the bravest sentences
live unsent. "Unsent, unfinished, and entirely true" closes on a paradox the
judge can feel — the message is truest precisely because it was never sent.

## Constraints
- Entry must be 1–1000 characters (gate); the poem is 974 characters.
- Program is deterministic: the poem is a literal string, written
  byte-for-byte to `$MAKEFUN_OUTPUT_DIR/entry.txt` on every run. No network,
  no randomness, no extra files.

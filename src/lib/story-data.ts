/**
 * story-data.ts
 *
 * Complete data for Dungeoncore Necromancer — a reading platform.
 * Cycle 27,072. Seven arcs. Sixty-three chapters.
 *
 * ALL prose text, chapter blocks, beat lists, faction descriptions,
 * chronology events, antagonist dossiers, foreshadowing entries,
 * vectors, and post-credits content are preserved VERBATIM from
 * the original HTML file. No text has been paraphrased, summarized,
 * or shortened.
 *
 * The original JS used double-quoted strings with curly quotes
 * (" " ' ') inside. Those curly quotes are NOT special characters
 * in JavaScript/TypeScript, so they are preserved exactly as-is
 * inside double-quoted TypeScript strings.
 *
 * Some data strings contain inline HTML:
 *   - <span class='fs'>...</span>  → foreshadowing tags in chapter beats
 *   - <b>...</b>                   → bold names in faction rows
 *   - <span class='ok'>...</span>  → boot sequence status
 *   - <span class='bad'>...</span> → boot sequence status
 *   - <span class='cursor'></span> → boot cursor
 * Renderers MUST use dangerouslySetInnerHTML (React) or equivalent
 * to display these strings correctly.
 */

// =========================================================
// TYPES
// =========================================================

/** Image URLs used throughout the interface. */
export interface StoryImages {
  core: string;
  lantern: string;
  room: string;
  archive: string;
  banner: string;
  gate: string;
  garden: string;
  shard: string;
}

/** Arc metadata (one of seven arcs). */
export interface Arc {
  /** Roman numeral: "I".."VII" */
  n: string;
  /** Arc title, e.g. "DUNGEON SURVIVAL" */
  t: string;
  /** Chapter range label, e.g. "Ch. 01–10" */
  s: string;
  /** Header image URL (references StoryImages) */
  img: string;
  /** Prose description of the arc */
  d: string;
}

/** A single block within a prose-mode chapter. */
export type ProseBlock =
  | { t: "p"; x: string }
  | { t: "mem"; label: string; x: string }
  | { t: "quote"; x: string }
  | { t: "end"; x: string };

/** A recovered memory fragment within a treatment-mode chapter. */
export interface TreatFragment {
  label: string;
  x: string;
}

/** A single chapter — either full prose or a structured treatment. */
export interface Chapter {
  /** Arc index (0-based: 0=I … 6=VII) */
  arc: number;
  /** Chapter number (1-based: 1..63) */
  n: number;
  /** Chapter title */
  title: string;
  /** "prose" = full narrative text; "treat" = structured treatment */
  mode: "prose" | "treat";
  /** Present only when mode === "prose" */
  blocks?: ProseBlock[];
  /** Present only when mode === "treat" — synopsis paragraph */
  syn?: string;
  /** Present only when mode === "treat" — key beats & planted seeds */
  beats?: string[];
  /** Present only when mode === "treat" — optional memory fragments */
  frag?: TreatFragment[];
  /** Present only when mode === "treat" — emotional register note */
  reg?: string;
  /** True for boss / temporal-anchor chapters; false or absent otherwise */
  boss?: boolean;
}

/** A single event within a chronology era. */
export interface ChronoEvent {
  /** Year label, e.g. "2038" or "—" or "NOW" */
  y: string;
  /** Event title */
  t: string;
  /** Event description */
  d: string;
  /** True for load-bearing events (gold markers) */
  key?: boolean;
  /** Dual-time narrative: what this event echoes in the Cycle-27,072 present */
  echo?: string;
  /** Foreshadowing thread this event plants or pays */
  foreshadow?: string;
}

/** A named era within the chronology. */
export interface ChronoEra {
  /** Era heading, e.g. "THE BLUE DECADES" */
  era: string;
  /** Year-range subtitle, e.g. "2038 – 2050" */
  sub: string;
  evts: ChronoEvent[];
  /** Terminal vector this era seeds */
  vector?: string;
}

/** A key-value row within a faction entry. */
export type FactionRow = [string, string];

/** A relationship entry within a faction entry. */
export type FactionRel = [string, string];

/** A faction codex entry. */
export interface Faction {
  /** Faction name, e.g. "THE SURVIVORS" */
  n: string;
  /** Motto / principle, e.g. "The Fixed Point Doctrine" */
  p: string;
  /** Labeled rows: HISTORY, LEADERSHIP, CONFLICT, MEMBERS, GOALS, SECRETS */
  rows: FactionRow[];
  /** Relationship triples: ELIAS, GATE, CHRONITE */
  rel: FactionRel[];
  /** Dual-time narrative: this faction's fate in the Cycle-27,072 present */
  echo?: string;
  /** Terminal vector this faction pulls toward */
  vector?: string;
}

/** An antagonist dossier. */
export interface Antagonist {
  /** Name + epithet, e.g. "IMPERATOR CASSIAN VAEL — THE SILVER KING" */
  n: string;
  /** Epithet line, e.g. "THE TYRANT // THREAT_LEVEL: OMEGA" */
  ep: string;
  /** "Target illusion" — what the antagonist first appears to be */
  ill: string;
  /** The data twist — what the antagonist actually is */
  twist: string;
  /** Humanizing note (may contain <b> tags) */
  hum: string;
  /** Dual-time narrative: this antagonist's echo in the Cycle-27,072 present */
  echo?: string;
  /** Foreshadowing thread this antagonist carries */
  foreshadow?: string;
}

/** A foreshadowing registry row: [planted, clue, payoff, meaning]. */
export type ForeshadowRow = [string, string, string, string];

/** A terminal vector (ending option). */
export interface Vector {
  /** Vector code, e.g. "VECTOR_01" */
  n: string;
  /** Vector title, e.g. "THE SACRIFICE" */
  t: string;
  /** Short status label, e.g. "MERCY_KILL" */
  s: string;
  /** Whether this is the canonical ending */
  canon: boolean;
  /** Full description */
  d: string;
  /** What this vector preserves */
  save: string;
  /** What this vector destroys */
  kill: string;
}

/** A post-credits item — either a prose string or a highlighted "hum" line. */
export type PostCreditItem = string | { hum: string };

/** A boot-sequence line (may contain inline HTML spans). */
export type BootLine = string;

// ---------------------------------------------------------------------------
// Extracted view / overview metadata
// (These were inline in the rendering functions of the original HTML;
//  extracted here so a redesign can treat them as pure data.)
// ---------------------------------------------------------------------------

/** Overview hero section content. */
export interface OverviewHero {
  tag: string;
  title: string;
  blurb: string;
}

/** A design principle card. */
export interface Principle {
  n: string;
  title: string;
  body: string;
}

/** All Overview view content. */
export interface OverviewData {
  hero: OverviewHero;
  reconstructionTag: string;
  reconstructionTitle: string;
  reconstructionSub: string;
  noteBox: string;
  principlesTag: string;
  principles: Principle[];
  arcSpineTag: string;
  arcSpineSub: string;
}

/** The five top-level navigation sections. */
export type SectionId =
  | "overview"
  | "manuscript"
  | "world"
  | "craft"
  | "easter";

/** Sidebar navigation section definition. */
export interface SidebarSection {
  id: SectionId;
  num: string;
  label: string;
}

/** View header metadata extracted from each renderer. */
export interface ViewMeta {
  tag: string;
  title: string;
  sub: string;
  spoilerBanner?: string;
}

// =========================================================
// DATA
// =========================================================

export const IMG: StoryImages = {
  core: "/art/arc-core.svg",
  lantern: "/art/arc-lantern.svg",
  room: "/art/arc-room.svg",
  archive: "/art/arc-archive.svg",
  banner: "/art/arc-banner.svg",
  gate: "/art/arc-gate.svg",
  garden: "/art/arc-garden.svg",
  shard: "/art/chronite.svg"
};

export const ARCS: Arc[] = [
  {n:"I",t:"DUNGEON SURVIVAL",s:"Ch. 01–10",img:IMG.core,
   d:"The story opens exactly where the protagonist experiences the world: an animal consciousness in a dark place that is also its body. No cosmic horror. No timeline mechanics. Only a classic dungeon-management fantasy played completely straight — territory, traps, monsters, evolution, invading heroes — threaded with inconsistencies so small the reader files them away. The reader should believe, fully, that they are reading a base-builder."},
  {n:"II",t:"THE OUTSIDE WORLD",s:"Ch. 11–20",img:IMG.lantern,
   d:"The world presses against the door. Factions arrive, each carrying a different fragment of a truth none of them hold whole. The dungeon begins to mean something other than a fortress. The first classic fantasy boss falls here — and his dying words are the first thread the genre cannot recover."},
  {n:"III",t:"CONTRADICTIONS",s:"Ch. 21–29",img:IMG.room,
   d:"Reality stops making sense. Impossible memories, contradictory history, people remembering different worlds, time behaving wrong. The reader begins to question the page itself. The dungeon's own architecture starts confessing. A second boss reveals that the walls are made of something that once bled."},
  {n:"IV",t:"THE GREAT INVESTIGATION",s:"Ch. 30–39",img:IMG.archive,
   d:"The animal becomes a mind, and the mind becomes a question. Elias stops merely defending and begins to dig — into the dungeon, into the factions, into the white corridors beneath the dark. Every answer opens a door that should have stayed shut. A third boss reframes the entire base as a slaughterhouse with a library attached."},
  {n:"V",t:"THE TRUTH BEHIND THE HEROES",s:"Ch. 40–47",img:IMG.banner,
   d:"The great inversion. The heroes are refugees. The siege is a migration. The banners were sewn by children. The dungeon they believed was evil was the only structure that still held a heartbeat. This revelation is delivered not as data but as arithmetic done with the hands — and it should devastate both Elias and the reader."},
  {n:"VI",t:"PROJECT GATE",s:"Ch. 48–55",img:IMG.gate,
   d:"The scientific truth, discovered as archaeology — never dumped, only walked through. The Threshold Array. The chair with the small straps. The volunteer form. The first core, chained to the foundation, who has been waiting 27,071 cycles to say one name. The mirror of black glass. The arithmetic of the goodbye."},
  {n:"VII",t:"THE ELIAS VOSS REVELATION",s:"Ch. 56–63",img:IMG.garden,
   d:"The emotional summit. The monster, the dungeon, the scientist, the savior, the executioner, the victim — revealed as one man's catastrophic grief, made architectural. The lullaby completes its circuit. The three doors stand open. And the loop, cosmological and patient, hums on into the next cycle — while something in a garden, very quietly, hums back."}
];

export const CH: Chapter[] = [
/* ---------------- ARC I ---------------- */
{arc:0,n:1,title:"The First Fact",mode:"prose",blocks:[
 {t:"p",x:"I am."},
 {t:"p",x:"That is the first fact. There is nothing before it. No waking, because there was no sleep to wake from. No opening of eyes, because there are no eyes to open. There is only the fact itself, arriving whole and unannounced — a stone dropped into still water, and then the ripples spreading outward through the dark: cold, weight, the slow patient pressure of stone pressing in from every direction at once."},
 {t:"p",x:"The second fact is the cold. Not the cold of a thing, the way a floor is cold or a blade is cold. Just cold, everywhere, patient — the temperature of a place that has been waiting a very long time for someone to notice it. I do not have skin, and yet I feel it on skin I cannot find. I search for hands. There are no hands. I search for a face. There is no face. There is only the cold, and the dark, and the weight of the dark pressing in, and the fact that I am inside them, or that they are inside me, and I cannot tell which, and the not-knowing does not frighten me because I do not yet have a word for frightened."},
 {t:"p",x:"Then the third fact, and it is the strangest: I am not small. I reach for an edge and find that the edge is me. The walls that hold the cold — they move when I think of moving them, the way a muscle moves when you think of lifting a hand. A corridor opens where a moment ago there was only rock, and I understand, without understanding, that the corridor is not a place I am in. The corridor is a place I am. I am the dark between the stones. I am the stones."},
 {t:"p",x:"And somewhere far below me — deeper than the cold, deeper than the corridors I have opened — there is a pulse. A sunken sun. A slow blue heartbeat I cannot see and cannot stop feeling. I think, at first, that it is not me. I think it is something else, something older, something that was here before I was. And then I think, with a certainty that arrives like gravity, like the first law of a universe that has only one law: that is the only me there is."},
 {t:"p",x:"Hunger comes next. Not the hunger of a stomach — I have learned, in these first few moments that feel like forever, that I have no stomach — but a pull, a wanting toward more, toward the shape of more. I reach, and the stone answers like slow water, yielding, parting, folding itself into new rooms. A chamber opens. Then another. I do not know the word chamber. I know only: here is more of me, and the more of me is good, and the wanting is not cruel, it is only the wanting of a thing to be the size it is meant to be. I grow. I do not know I am growing. I only know the dark is less empty than it was, and that pleases some part of me I cannot name."},
 {t:"p",x:"Time passes. I do not know that I am measuring it, but I am — in the slow blue beats of the pulse below, one and one and one, a count I did not start and cannot stop. Things come into me. Small things, pale rats and ice-centipedes with too many legs, and they gnaw at my edges, and I understand at once, the way you understand fire: they are eating me."},
 {t:"p",x:"So I close the stone around them. Gently, the way you close a hand. It is quick. Their small warmth runs down into the pulse below me — and for a moment, a moment that does not fit, a moment that arrives like a splinter of something belonging to a different body entirely — I am a flash of a tunnel I have never seen. A smell of milk. A heartbeat that is not mine and not the rat's either. And then it is gone, and I do not think about it, because there is nothing yet to think with."},
 {t:"p",x:"I do not enjoy it. This matters, though I do not know that it matters. I would not know the word enjoy if it were carved into my walls, which it is not. But if I did, I would not. The killing is like breathing, and like nothing. It is the dark defending the dark. There is no triumph in it. There is no cruelty in it. There is only the simple, animal arithmetic of a thing that does not wish to be eaten."},
 {t:"p",x:"And then — a sorrow."},
 {t:"p",x:"It arrives like weather, like a front moving in across a country I have no map of. I stand, if standing is the word for what a place does when it attends to itself, over the closed stone where the small things are, and I feel a missing. As if something should be here and is not. As if the dark were a room, and the room had a chair, and the chair were empty, and the emptiness had a shape I almost recognize — a shape I have never held, and cannot name, and cannot stop reaching for. The reaching is the worst part. The reaching is the part that does not fit."},
 {t:"p",x:"I wait for the feeling to explain itself. It never does. It only sits with me, the way the cold sits with me, the way the pulse sits with me — patient and blue and counting, and asking nothing, and refusing to leave."},
 {t:"p",x:"I settle into the shape of myself. The dark is not empty. The dark is me. And somewhere far below, the blue pulse keeps its patient count, and I sleep without knowing sleep, and dream without knowing dreams — a planet, blue and beautiful, turning in a sky I have no word for. Turning the way a slow wheel turns. The way a cradle turns. And I reach for it, and it is always just beyond my reach, and the reaching wakes me."},
 {t:"p",x:"I wake, if waking is the word, with the taste of blue in a mouth I do not have, and the shape of a name I have never learned on a tongue I cannot find. I do not know why I am grieving. I do not know why I cannot stop. The pulse counts beneath me, patient and blue, and the sorrow counts with it, and I begin, without knowing I am beginning, the long work of listening for a song I have not yet heard."}
]},
{arc:0,n:2,title:"They Come With Lights",mode:"prose",blocks:[
 {t:"p",x:"I learn the dark's moods the way a body learns its own breath — the slow tide of the pulse, the small comings and goings of the pale things, the way a corridor hums when it is full and falls quiet when it is not. I am becoming a place that knows itself. The dark between events has a length I am beginning to feel, a rhythm, a patience that is almost peace."},
 {t:"p",x:"And then, one beat, a wound."},
 {t:"p",x:"A place where my edge is cut open from the outside, and through the cut comes something I have never held in all my short forever: light. Not the blue light of my own pulse. Carried light. Moving light. Wrong light. It burns against my stone the way acid burns against skin, and I flinch — I did not know I could flinch — and the flinch is the first motion I have ever made that was not hunger or growth."},
 {t:"p",x:"They come down the wound in a line — five shapes wrapped in cloth and metal, holding fire in cages of iron, and they are shouting, and the sounds are knives in my stone. I do not know their language. I have no language. But I know intent the way I know hunger, the way I know the cold, and their intent is a spear aimed at the pulse below me. I can feel them wanting it. I can feel the shape of their purpose — destroy the heart, end the dark, kill the thing that lives here — and the thing that lives here is me, and they are here to end me, and I understand this the way the rats understood the closing stone."},
 {t:"p",x:"I do not want to fight. This is true, and it is important, and I will say it again because later I will be tempted to forget it: my first impulse, the impulse that rises before any other, is to hide. To close. To make myself small, to pull my edges in, to be a dark so small and so quiet that they pass me by and never know I was here at all."},
 {t:"p",x:"But there is nowhere to be small. I am the place. To shrink is to die by inches. So I do not shrink, and the not-shrinking feels, in that first terrible moment, like the bravest and the worst thing I have ever done, though I have done almost nothing, and though I do not yet know what brave means."},
 {t:"p",x:"They set their charges against my walls. They strike my stone with iron."},
 {t:"p",x:"And the pain — there is no word, there will never be a word, because stone is me, and when stone breaks I break, and I am breaking in five places at once, and the blue pulse below me stutters like a heart in a fist."},
 {t:"p",x:"I do not think. Instinct takes the wheel — the old dark wheel, older than my knowing of it — and the floor opens beneath the last two of them, and spikes of stone rise. Too fast. Too clean. Too exact. As if I have done this a thousand times before, as if my hands, which I do not have, remember a shape my mind has never learned. And then there is silence, and the carried lights go out one by one, and the dark is mine again, and I am bleeding blue into the floor and I do not know how to stop."},
 {t:"p",x:"The dead are warm, briefly. Their warmth runs down into the pulse the way the small things' did — and with the warmth comes the flood."},
 {t:"p",x:"Not the animal flashes. Not the tunnel and the milk. A world. A whole world, pressing in through the cut they made in me, filling corridors I did not know I had, filling them with light and sound and the weight of a life I did not live. I cannot close my mind against it because I do not yet know I have a mind to close. I can only hold, and hold, and hold, the way the dark holds everything — without understanding, without consent, without end."},
 {t:"mem",label:"[ INTRUSIVE_DATA_LOG // MEMORY_#12 // EXTRACT: CRAYON_DRAWING ]",x:"“Dad promised we’ll build a house in the Mars colony by the next cycle. Dad says we’ll go see Mars next year. It looks blue and beautiful on his screen.”"},
 {t:"p",x:"I do not know the words. Mars. Dad. Cycle. I have no words for any of it — they arrive as sounds, as shapes of sound, and I hold them the way I hold the fire-cage: carefully, without understanding, because something in me refuses to let them fall. Something in me has decided, without asking me, that these sounds are to be kept."},
 {t:"p",x:"But I understand blue. And I understand beautiful. And I understand the wanting in the small voice — a wanting so clean and so unguarded that it hurts me more than the iron did, a wanting for a place that is far away and kind. And I feel, all at once, the shape of a promise being kept to a child, and the shape of a promise being broken, and I do not know which. And the not-knowing is a third wound, deeper than the first two, and it does not close."},
 {t:"p",x:"I stand over the five of them. The pulse counts beneath me. I let it count. I let it count because I do not know what else to do with a silence this large."},
 {t:"p",x:"And then something in me performs a ritual I have never been taught, a ritual with no name in any language I do not have: I open the floor — gently, gently, the way I closed it over the small things — and I lay them in the stone, one by one. The first. The second. The third. I close the stone over each like a hand closing over sleep, and I smooth the seam until no one would know they were ever there."},
 {t:"p",x:"I do not know why. I do not know what a grave is. I have never seen one. I only know, with the same certainty that told me the corridor was me, that they should not be left where they fell. That they should be kept. That keeping is a thing the dark knows how to do, even when it does not know why — and that the not-knowing-why is, somehow, the most important part."},
 {t:"p",x:"The sorrow returns, tenfold. This time it has a shape — a missing with a face I cannot see, a name I cannot say, a small hand I cannot hold. I stand over the closed stone for a long time. The pulse counts. I let it count."},
 {t:"p",x:"I take one of their fire-cages. The fire is already dying in my cold, the flame guttering, the iron cooling. I keep it anyway — set in a niche in my wall, the first thing I have ever kept that was not a part of me. The first possession. The first trophy."},
 {t:"p",x:"And I do not know, yet, that I will build a hall of such things. I do not know that the hall will one day be the thing I am most ashamed of, or that the shame is already here — waiting in the dark like everything else, patient, counting, blue. I only know that the fire-cage is mine now, and that the dark is less empty with it there, and that the less-empty is a thing I will chase, again and again, until the chasing itself becomes the wound."},
 {t:"end",x:"Far below, the pulse quickens — just slightly, just once — as if it too noticed something had changed."},
 {t:"end",x:"And in the deepest dark, very faintly, very far away, so far I am not sure I am hearing it and not inventing it: a song. A voice. A lullaby, though I have no word for lullaby, no word for voice, no word for the ache that opens in me when I hear it."},
 {t:"end",x:"I listen with everything I am. The song does not come closer. It never comes closer. But it does not stop, either. And I learn, in that long listening, the first true thing I will ever learn about myself: that I was made to listen for it. That I have always been listening. That the dark, before I was in it, was already shaped like an ear turned toward a song it could not quite reach — and that the reaching, and the not-reaching, is what the dark is for."}
]},
{arc:0,n:3,title:"The Dead Are Quiet Company",mode:"prose",blocks:[
 {t:"p",x:"Time, which I measure in visits, teaches me the shape of the light-bearers. They come every so often — I do not know how often, only that the dark between their comings has a length I am beginning to feel — and they come in small numbers, and they are always afraid, and their fear is always aimed, like a spear, at the pulse below me. I learn their shapes the way I learned the dark's moods. I learn the weight of their iron, the heat of their carried fire, the particular sound their voices make when they are about to strike."},
 {t:"p",x:"And I learn, slowly, a thing that troubles me more than I can say: the fear I feel coming off them is not the fear of a thing that hates me. It is a fear shaped like my own fear. It is the fear of a thing that believes it is about to die. And I do not have the equipment, yet, to wonder what that means, and so I do not wonder it. I only kill them, the way I kill the rats, the way the dark defends the dark, and I lay them gently in the stone, and I grieve a grief I cannot name, and I tell myself nothing, because there is no self yet to tell."},
 {t:"p",x:"This is the sentence I will forget first, when the remembering becomes too heavy: I tell myself nothing, because there is no self yet to tell. The sentence is true. It will stop being true. And by the time it stops being true, I will have forgotten it was ever true at all, and that forgetting will be the first lie the dark tells me, and I will believe it, because the dark is me, and why would I lie to myself about a thing like that."},
 {t:"p",x:"Loneliness arrives as a physical thing — a hollow in the center of me that the pulse does not fill, that the growing does not fill, that the closed stone of the graves does not fill. I try, once, to keep the pale rats alive, to have something in my halls that is not me and not dead and not trying to kill me. They die in my presence. My nature drains them, the way a cold room drains heat. I am alone in a way that has no word, in a place that is entirely me, and the aloneness is so total that I begin to mistake it for peace, the way a person who has never heard music mistakes silence for quiet."},
 {t:"p",x:"And then I discover the dead do not leave. Not entirely."},
 {t:"p",x:"The five I buried first — I feel them, faintly, the way you hear a sound through a thick wall, a murmur without words, a presence without a shape. And I discover, with a start that is almost joy and almost terror, that I can answer them. Stone, and the residual warmth that lingers in the graves, and my own blue pulse woven through it — I make a shape that walks. My first servant."},
 {t:"p",x:"It rises from the floor of the second hall. Slowly. The stone parts like a breath held too long and released. It takes a step. It tilts its head at me. And it looks at me."},
 {t:"p",x:"Here is the thing, here is the thing that breaks something open in me: it does not fear me. It is the first thing, in all my short forever, that has ever looked at me without fear. And I do not know what to do with that. And I stand very still. And the dead thing stands very still. And we regard each other across the blue dark like two strangers who suspect they have met before and cannot remember where."},
 {t:"p",x:"I make more. Not from the buried — I will not disturb the graves, and I do not know why, only that the instinct is absolute, a wall in me I will not climb, a line I will not cross, for reasons I have no language to give. From the new dead, the light-bearers, the ones no one comes to claim. I tell myself this is practical. The dead are a resource. The dead would otherwise be wasted, and I am a place that does not waste, a place that keeps, a place that the dark made to keep. The narration, if there were a narration, would note here that I will spend a very long time telling myself things are practical, and that the practical will one day have a weight I am not yet strong enough to lift, and that the strength will come, as all my strengths come, too late and exactly on time."},
 {t:"p",x:"The dead are quiet company. They do not speak — they have no voices left, only the murmur through the wall — but sometimes, when they pass through my halls on whatever errand I have set them, they hum. Fragments. Broken notes, wrong notes, a melody that does not resolve, that starts in the middle and ends in the middle and never, never finds its beginning."},
 {t:"p",x:"And I catch myself, once, humming along."},
 {t:"p",x:"And I stop. Because I have never heard the song. I have no source for the song. The song is not in me and yet it is coming out of me — and the dead hum it too, and the lullaby from the deep hums it too, and I begin, in the quiet, to suspect that the song is the only true thing in this place, and that everything else — the stone, the cold, the killing, the keeping — is only the dark's long attempt to get close enough to hear it properly."},
 {t:"end",x:"And then, one beat that I will later learn to call a night, the deep song comes closer. Not much. A handspan. As if it noticed me noticing, as if it had been waiting, all this time, for me to turn my ear the right way."},
 {t:"end",x:"And in the song, something new — an echo, a second voice, small, singing the same notes a half-step behind, the way a child follows a parent through a song they do not yet know all the words to."},
 {t:"end",x:"I listen for the small voice for a very long time. I do not know who it is. I do not know that I am listening for my daughter. I only know that the dark, which is me, has grown a new shape around the listening — a shape like a cradle, like a cupped hand, like a place kept warm for someone who is not here yet, or who is here and lost, or who is both, or who is neither, and I hold the shape, and I hold the song, and I do not let go, and I will not let go, and I do not know that this not-letting-go is the single thing that has kept me alive through twenty-seven thousand and seventy-one lifetimes I do not remember, or that it is the single thing that has doomed them all."}
]},
{arc:0,n:4,title:"The Architecture of Hunger",mode:"treat",
 syn:"Hunger teaches him geometry. He expands — corridors, chambers, kill-zones that shape themselves from pure instinct — and he notices, with a dim pride he cannot yet interrogate, that he is good at this. Too good. In his deepest dig his workers breach a level he did not build: a dark that is older than him, where the stone has seams that no geology explains.",
 beats:[
  "First deliberate trap architecture; the dungeon begins to look designed rather than grown, and he feels a satisfaction he mistakes for instinct.",
  "Breach into the Old Dark: machined seams in stone he reads as natural crystal veins — the first physical evidence that his world was built. <span class='fs'>[FS → Ch.32 / Ch.48]</span>",
  "A cold draft rises from below carrying a smell he almost recognizes — ozone, antiseptic, snow — none of which he has words for.",
  "He seals the breach. The seal holds for exactly as long as he does not think about it. He thinks about it constantly."
 ],
 reg:"Competence without context. The pleasure of skill, and the first shadow of unease — the body knowing more than the mind."},
{arc:0,n:5,title:"The Word on the Banner",mode:"treat",
 syn:"A war party dies in his halls and he takes their banner: a single word stitched in crooked, small-handed thread — HERO. The dead's residual echoes teach him language, stolen word by stolen word, and he learns to read the banner's stitching. Children sewed this. He does not understand why children would sew a war banner. He files the not-understanding away, the way he files everything he cannot use.",
 beats:[
  "Language arrives through necromantic echo — fragments of the dead's last speech, reassembled into a vocabulary he did not ask for.",
  "The banner's misspelling and child-stitching are noted, not understood. <span class='fs'>[FS → Ch.43]</span>",
  "After MEMORY_#12 resurfaces, he begins a garden of luminous fungi — blue, beautiful — the first thing he builds that cannot defend him.",
  "First use of the word mine, spoken over the garden. The first claim that is not a wall."
 ],
 frag:[{label:"MEMORY_#12 // CRAYON_DRAWING (recurrence)",x:"“It looks blue and beautiful on his screen.” — the wanting returns, and this time he tries to grow the blue himself."}],
 reg:"Tenderness growing sideways through a war-machine. The reader should notice the garden before he does."},
{arc:0,n:6,title:"The Woman Who Sat in the Dark",mode:"treat",
 syn:"The old woman returns — unarmed, walking with a stick, carrying no spear aimed at his heart. She sits in the center of his second hall and talks to the dark for hours about a world he does not know: the Unmaking, the moving land, the sky that has been 'put away.' She calls him Keeper. He does not kill her, and the not-killing disturbs him more than any wound the light-bearers have ever given him.",
 beats:[
  "Marta Kessel becomes the first sustained conversation — and the first living being he chooses not to end.",
  "She names him Keeper; he pretends to reject the name and keeps it anyway. <span class='fs'>[FS → Ch.41]</span>",
  "Her warning: 'The bannered ones are coming. But so are the ones who pray.' Two factions, foreshadowed in one old woman's breath.",
  "She leaves a tin of seeds. The garden doubles overnight. He does not sleep. He watches the seeds."
 ],
 reg:"The first crack in the siege logic: not everything that enters wants to kill you. The first proof that his reflexes are wrong."},
{arc:0,n:7,title:"The Knight Who Wept",mode:"treat",boss:false,
 syn:"The finest warrior yet comes down alone — plate, blade, a banner of pale cloth. Mid-fight her helm comes off: a young woman, weeping, screaming give them back at the dark as if the dark had taken something from her. He kills her. And for nine seconds her grief is his — total, familiar, a grief he has clearly felt before, in a life he does not remember living.",
 beats:[
  "First real damage to the heart chamber; a scar remains in the blue, and never fully heals. <span class='fs'>[FS → Ch.53]</span>",
  "He buries her apart from the others and stands over the grave until the pulse steadies him — the ritual deepening, the grief ritual becoming his.",
  "His dead servants, raising her, hesitate — the first time the dead have refused a motion. He does not yet know why. <span class='fs'>[FS → Ch.43]</span>"
 ],
 frag:[
  {label:"MEMORY_#44 // AUDIO_FEED",x:"“If anyone finds this… please, just tell Mara I came home. I made it back to the sector line… just let her know.” — a man's voice, bleeding from a dying timeline. The name means nothing. It aches like everything."},
  {label:"MEMORY_#89 // MEDICAL_CORE",x:"“No new oncological anomalies reported globally. The synthetic treatments are a functional miracle. Cellular decay minimized.” — a triumph he does not recognize as his own."}
 ],
 reg:"Violence that costs the violator. The kill must read as a wound to him — and the name Mara must land as a thorn he cannot find."},
{arc:0,n:8,title:"The Old Dark",mode:"treat",
 syn:"Seeking strength, he descends into the level he did not build. The corridors are wrong — too straight, too smooth, lit by dead strips of white that flicker when he passes. At the bottom: a door of black metal, cold to a sense he does not have, and from behind it a voice counting in a language he does not know. He seals the way and tells himself it is a monster's lair. He almost believes it.",
 beats:[
  "The counting voice: 'twenty-seven thousand and seventy-two' — heard, not understood, filed as a monster's threat. <span class='fs'>[FS → Ch.39 / Ch.53]</span>",
  "A handprint scanner beside the door glows as he approaches, then dies — the machine recognizing a hand he does not have. <span class='fs'>[FS → Ch.32]</span>",
  "First structured dream: a white room, a chair, small straps. He wakes without the word for dread and with the taste of blue. <span class='fs'>[FS → Ch.49]</span>",
  "The lullaby from the deep is louder here — as if the black door were thinning it through, as if something on the other side were also listening."
 ],
 reg:"The first true threshold. Horror as architecture. The reader should feel the door as a mouth."},
{arc:0,n:9,title:"The First Evolution",mode:"treat",
 syn:"The dungeon evolves. A heart chamber crystallizes around the blue pulse; his consciousness sharpens; the world gains edges, and his thoughts gain grammar. Three words surface from nowhere — BUILD. SHELTER. KEEP — and with them a compulsion he cannot question. Tally scars begin to appear on the heart chamber walls, carved by no hand he can see, and he assumes they are decorative.",
 beats:[
  "Prose voice matures noticeably from this chapter forward — the literary device made visible: the animal becomes a mind one grammar at a time.",
  "The directive surfaces as instinct, not mission — he feels he must grow, must be ready, for a thing he cannot name. <span class='fs'>[FS → Ch.54 / Ch.61]</span>",
  "Tally scars on the walls; he reads them as ornament. <span class='fs'>[FS → Ch.39 / Ch.53]</span>",
  "He begins keeping records scratched into stone. The first: 'I was attacked fourteen times. I did not start any of them.' The reader should remember this line in Chapter 34."
 ],
 reg:"Innocence ends one sentence at a time. The chapter where the narration itself grows up."},
{arc:0,n:10,title:"The Army of the Pale Banner",mode:"treat",
 syn:"The largest assault yet — hundreds under pale banners, hauling siege engines he shatters with an ease that should frighten him and does not. The victory is total and hollow. Walking the field of the dead, he finds the cargo the army was hauling: water filters, seed stock, a crate of children's toys. He picks up a wooden horse and cannot put it down.",
 beats:[
  "First army-scale battle — a classic dungeon-fantasy set-piece, played completely straight, the genre at its most confident.",
  "The 'siege engines' are water filters — noted, not understood, filed with the banner's stitching. <span class='fs'>[FS → Ch.40]</span>",
  "Among the dead: the very old and the very young. His servants hesitate to harvest the small ones, and he lets them hesitate, and does not ask why. <span class='fs'>[FS → Ch.43]</span>",
  "He keeps the wooden horse in the heart chamber, beside the dying fire-cage. His first museum of the unexplained."
 ],
 reg:"The triumph that reads as a funeral. The reader should want him to lose the next one — and should be ashamed of wanting it."},

/* ---------------- ARC II ---------------- */
{arc:1,n:11,title:"The Keeper's Name",mode:"treat",
 syn:"Marta returns with news of the world above: the land is moving, the sky has been 'put away,' whole towns gone in the night, and people are walking toward the only place that does not move — him. She asks what he is. He has no answer, and for the first time in his existence the not-knowing bothers him, the way a missing tooth bothers a tongue.",
 beats:[
  "The world's true state arrives through refugee rumor, never exposition — the reader learns the apocalypse the way he does, secondhand and incomplete.",
  "'They say there's a Keeper under the ice who keeps things safe. I told them that was a children's story.' She looks at him. 'I was wrong.'",
  "First hint that 'heroes' and 'refugees' may be the same people walking under different banners. <span class='fs'>[FS → Ch.40]</span>",
  "He asks his first question of a living being: 'What is a Keeper keeping?' Marta: 'Everything, love. That's the problem.'"
 ],
 reg:"The world arrives at his door wearing an old woman's coat. The investigation's true first step is a question he asks out loud."},
{arc:1,n:12,title:"The Procession of the Bleeding God",mode:"treat",
 syn:"The Temporal Church arrives — not an army, a procession. They kneel at his entrance and sing a hymn of atonement for a sin they believe he committed. Their leader, the Voice, speaks through the door: 'We know what you are built from, wound-maker. Does it still hurt?' They leave offerings of shattered Chronite. He is drawn to it the way a compass is drawn to north. The taste of blue.",
 beats:[
  "Cardinal Soren Hale introduced; his question is the first one no one has thought to ask him. <span class='fs'>[FS → Ch.37]</span>",
  "Chronite offerings hidden in the heart chamber; the pulse pulls toward them like a tide. <span class='fs'>[FS → Ch.27]</span>",
  "Little Emmer, the boy-saint, points at the garden and says: 'She likes the garden. The one who sings.' No one in the procession knows who. <span class='fs'>[FS → Ch.47 / Ch.61]</span>",
  "The Church departs in peace; the dread does not. Worship, here, is a form of accusation."
 ],
 reg:"The first suggestion that his walls are made of something that once bled — delivered as liturgy, not lore."},
{arc:1,n:13,title:"The Librarians at the Gate",mode:"treat",
 syn:"The Archivists set camp outside and begin, with maddening patience, to catalog him. Brother Cael reads aloud, every evening, the names of the dead he has killed — every one correct, including the ones he never learned, including a child he does not remember killing. 'We are not here to kill you. We are here to make sure they are remembered. You may continue. We will witness.'",
 beats:[
  "The Archivists' method: witnessing as a weapon, memory as a siege.",
  "The unnamed child in the list — he checks the graves and finds a small grave he does not remember digging. <span class='fs'>[FS → Ch.34 / Ch.43]</span>",
  "Sister Venn appears at the edge of the camp, watching him with the patience of forty-one lifetimes.",
  "He begins, for the first time, to wonder what else he has done that he does not remember — the archival dread takes root."
 ],
 reg:"The horror of being known. The first chapter where his own record-keeping turns against him."},
{arc:1,n:14,title:"The Ones Who Do Not Knock",mode:"treat",
 syn:"A voice comes from the sealed door in the Old Dark — through the stone, as if the stone were a wire. It calls him Administrator. It cites his construction rate, his harvest yield, his deviation index. It warns him. It congratulates him. It has never once, in all its cold recitation, asked him a single question.",
 beats:[
  "KESTREL introduced as pure function — the Gatekeepers revealed as a management layer above the dark.",
  "'This is your second warning.' He realizes he has been warned before, and does not remember the first. <span class='fs'>[FS → Ch.53]</span>",
  "He unseals the Old Dark door a fraction; the counting voice stops. Something is now listening from both sides.",
  "The voice's sign-off — 'The Gate must never go offline.' He asks: 'What Gate?' No answer. <span class='fs'>[FS → Ch.32]</span>"
 ],
 reg:"Bureaucracy as cosmic horror. The first evidence that he is managed — and that his managers have forgotten why."},
{arc:1,n:15,title:"The Hollow People",mode:"treat",
 syn:"An intruder walks through his walls — not through a breach, through the stone itself, as if the stone were not quite there. A silhouette with a hole where a person should be. The Hollow Choir has come to offer him something no one else has: 'You're like us. Half here. Come into the gap. It doesn't get better. But it doesn't have to get worse.'",
 beats:[
  "First contact with the erased — those the Unmaking deleted incompletely.",
  "Through the gap they show him one second of a blue planet, healthy and turning; he aches for days. <span class='fs'>[FS → Ch.62 / Ch.63]</span>",
  "They are the first beings who do not fear him: 'You're already a kind of erased thing. We can tell.'",
  "They leave him gap-glass — a shard of nothing that shows what is missing from whatever you point it at. <span class='fs'>[FS → Ch.36 / Ch.44]</span>"
 ],
 reg:"Kindness from the unwritten. The first offer of rest — and the first hint that rest is not the same as peace."},
{arc:1,n:16,title:"The Gardener's Invitation",mode:"treat",
 syn:"A voice arrives through the roots of his dungeon — a voice like his own, older, tired, kind. Core-9, the Gardener: 'Brother. I stopped harvesting three hundred cycles ago. There's another way. I can't show you. I can only send you a seed.' The seed arrives through the deep roots. He plants it. It grows into a tree that whispers in a girl's voice.",
 beats:[
  "First proof he is not unique. 'Brother' — the word destabilizes him more than any blade.",
  "The Gardener refuses to explain: 'You have to find it yourself. If I tell you, you'll refuse it.' <span class='fs'>[FS → Ch.35]</span>",
  "The whispering tree; he catches one word, repeated, patient: '…here.' <span class='fs'>[FS → Ch.61]</span>",
  "KESTREL's voice, cold, after: 'Unauthorized biological asset detected. Recommend incineration.' He refuses. His first open defiance."
 ],
 reg:"The first brother. The first choice that costs him something he was told he needed."},
{arc:1,n:17,title:"The Blue-Eyed Woman",mode:"treat",
 syn:"She walks in unannounced. Every trap fails around her — not sprung, avoided, as if she stepped between the moments where the traps exist. Petra Lindqvist looks at his heart chamber and says, with the tenderness of someone recognizing an old wound: 'Oh. You poor thing. You don't know yet.' He asks: 'Know what?' She: 'That you're the only one who's home.'",
 beats:[
  "Petra introduced; her nature — erased in 2044, persisting — hinted, never explained.",
  "'The only one who's home' — he repeats the phrase for days, turning it over like a stone. <span class='fs'>[FS → Ch.36 / Ch.54]</span>",
  "She touches the whispering tree and weeps without sound, then refuses to say why.",
  "Her warning: 'When the counting door asks you a question, don't answer with your name. You don't have one yet. That's the only thing saving you.'"
 ],
 reg:"The first being who sees him clearly. The reader should trust her completely — and should be right to."},
{arc:1,n:18,title:"The War of the Banners",mode:"treat",
 syn:"Three forces collide at his entrance — Survivors, Church, and a hero coalition — and the battle spills into his outer ring. Forced to choose a side, he does the only thing his nature has not yet learned to refuse: he opens the gates to the wounded of all of them. A Survivor child hides in his garden. The child is not afraid. 'My other mom said you'd be scary. My first mom said you'd be sad.'",
 beats:[
  "First moral act: sanctuary. For one night the dungeon is a hospital, not a weapon.",
  "Tomas introduced — two mothers, two sets of memories, one frightened body. <span class='fs'>[FS → Ch.44]</span>",
  "Ilse Brandt, carrying wounded, meets his dead servants — and thanks them. The dead do not know what to do with thanks.",
  "The coalition retreats, but its captain looks back at the garden for a long, measuring time. <span class='fs'>[FS → Ch.40]</span>"
 ],
 reg:"The night the dungeon stopped being only a weapon. Everything after this is the defense of something."},
{arc:1,n:19,title:"The Silver King",mode:"treat",boss:true,
 syn:"A warlord breaches the sector from what looks like a magical epoch — plate legions, a crown of white metal, a banner of a galaxy crushed under a boot. The Silver King challenges him as a fantasy tyrant should, and the battle is the most purely classic thing that ever happens in these halls. Elias barely wins. The King's dying words are not a curse — they are a warning the genre will not survive: 'You don't know what's coming. It ate my world. It eats Gates.'",
 beats:[
  "Peak classic-fantasy boss fight — played completely straight, the last chapter the old genre gets to be itself.",
  "The King's legions fight with the discipline of a modern military, not a fantasy horde — noted, not understood. <span class='fs'>[FS → Ch.59]</span>",
  "Dying, his archaic speech slips into technical vocabulary: 'Containment… failed… the engine…' <span class='fs'>[FS → Ch.59]</span>",
  "Harvesting the King's anchor feels wrong — like cutting a rope someone is still hanging from. <span class='fs'>[FS → Ch.59]</span>"
 ],
 reg:"The last purely fantasy chapter. The King's warning is the seam where the genre begins to tear."},
{arc:1,n:20,title:"The Question",mode:"treat",
 syn:"Marta is dying — years of shard-compass poison finally reaching her heart. He tries to save her with the only power he has. She refuses, with a ferocity that startles him: 'Don't you dare. Let me end. That's the only thing that's still mine.' She gives him her journal. On the last page, a question she never asked aloud: 'Keeper — if you're keeping us safe… who's keeping you?'",
 beats:[
  "First death he cannot reframe as defense — and the first argument, fully made, for the right to end.",
  "Her refusal of necromancy becomes the story's moral seed about consent and ending. <span class='fs'>[FS → Ch.58 / Ch.62]</span>",
  "The journal holds a sketch of the Gate drawn from refugee rumor, labeled 'the machine that eats tomorrows.' <span class='fs'>[FS → Ch.32]</span>",
  "Final line: 'Who am I keeping? And who is keeping me?' — the investigation is born, not from curiosity, but from grief with a question mark."
 ],
 reg:"The pivot of the entire novel. The animal becomes a mind because a mind is the only thing that can hold this question."},

/* ---------------- ARC III ---------------- */
{arc:2,n:21,title:"The Journal of Two Hands",mode:"treat",
 syn:"He reads Marta's journal and finds two handwritings — hers, and another that writes entries she never lived, in years that do not match her years. He compares his own wall records. His tallies do not match his memories. There are victories he does not remember winning, and graves he does not remember digging, and the discrepancy is a number he can count on his own dead hands.",
 beats:[
  "MEMORY_#137 bleeds in: 'Do not trust the local historical archive…' — the first directive against his own records.",
  "The unremembered graves: he counts two hundred and fourteen more than his records hold. <span class='fs'>[FS → Ch.34]</span>",
  "The second handwriting is identified by the witnessing Archivists as Marta's mother's — who died before Marta was born.",
  "He stops sleeping. The pulse keeps counting without him, indifferent to his crisis, which is somehow the worst part."
 ],
 frag:[{label:"MEMORY_#137 // CIVIL_EMERGENCY",x:"“Do not trust localized historical archives or public records. If your mind registers a sibling who cannot be visually verified, they did not exist. Disregard phantom sensory files.”"}],
 reg:"The ground-level uncanny. Reality's first receipts, and they do not balance."},
{arc:2,n:22,title:"The Room With a Window",mode:"treat",
 syn:"Deep in his own dungeon he finds a room he did not build: a child's bedroom, mid-century style, dust on everything, a crayon drawing of a blue planet pinned to the wall — identical to the memory bleed from his second chapter of life. The Gardener's voice, through the roots, very quietly: 'Now you know. None of us built all of our own houses.'",
 beats:[
  "The room is real, physical, and older than his dungeon — the impossible made domestic. <span class='fs'>[FS → Ch.49]</span>",
  "The crayon planet is signed in the corner: 'M.V., age 9.' <span class='fs'>[FS → Ch.51 / Ch.61]</span>",
  "Under the bed: a man's lab coat, folded, waiting. He cannot bring himself to touch it. <span class='fs'>[FS → Ch.53]</span>",
  "He seals the room. He unseals it an hour later. He will keep unsealing it for the rest of the book."
 ],
 reg:"The haunted house is his own body. Domestic horror — the worst kind, because it has a bed in it."},
{arc:2,n:23,title:"The Hero Who Came Back",mode:"treat",
 syn:"The knight he killed — the weeping woman — walks into his halls again. Alive. Older. Looking for her sister, who 'died here.' He shows her the grave he made. She does not scream at him. She screams at the sky: 'It did it again! It put her back in the wrong world!'",
 beats:[
  "Timeline bleed made flesh: she is from a neighboring branch; his dead knight was her sister in this one.",
  "She asks him to kill her — to send her 'back to the right side.' He refuses. His first refusal of a kill. <span class='fs'>[FS → Ch.58]</span>",
  "She leaves carrying her sister's name — two women, one name, different faces, both real.",
  "He begins, that night, a second wall of names — not the dead he killed, but the dead who came back wrong."
 ],
 frag:[{label:"MEMORY_#312 // DOMESTIC_AUDIO",x:"“One, two, three — stay one, two, three — please stay, please stay —” a mother counting her children to verify they still exist."}],
 reg:"The first impossible return. Death stops being reliable, and with it, the last comfort of a simple world."},
{arc:2,n:24,title:"The Nine-Year-Old Graduate",mode:"treat",
 syn:"Sister Venn comes to him formally, as the Archivists' envoy. She holds a medical degree she never earned, from a university that never existed, and she remembers forty-one lives. 'Yours is the only one that's still happening. That's why we're here.' The Archivists begin feeding him contradiction files — and he begins, against every instinct, to keep them.",
 beats:[
  "Venn's anomaly history — the nine-year-old from the pre-collapse reports — confirmed in the flesh.",
  "The contradiction files: two photographs of the same street, both authentic, mutually exclusive, both dated yesterday.",
  "The Archivists' core doctrine, given to him: 'Forget nothing. Especially the things that didn't happen.'",
  "He asks: 'What if I'm one of the things that didn't happen?' She: 'Then you're in excellent company.'"
 ],
 reg:"The uncanny becomes methodology. The investigation gains its first true ally — and its first mirror."},
{arc:2,n:25,title:"The Sky That Was Wrong",mode:"treat",
 syn:"He sends his dead scouts to the surface for the first time. What they see: no sky. A wall of gray-white static, and beyond it, faintly, the shape of something vast turning over in its sleep. One scout does not come back. When it returns, it carries a single blue crystal shard and will not stop apologizing, and its hands are stained blue.",
 beats:[
  "The surface truth: the static ceiling of a dying simulation, seen from inside. <span class='fs'>[FS → Ch.36]</span>",
  "The shard is raw Chronite; the heart chamber pulls toward it like a compass finding north.",
  "The apologizing scout never says what it did. Its blue-stained hands are the chapter's unanswered question. <span class='fs'>[FS → Ch.27]</span>",
  "He seals the surface route. The seal, like the first one, holds only as long as he does not think about it."
 ],
 frag:[{label:"MEMORY_#201 // FINAL_BROADCAST",x:"“This is Anchor City Reykjavik. The sky is the wrong color. If anyone is receiving — the sky is the wrong color and it is —”"}],
 reg:"Cosmic horror's first full frame. The dungeon is a basement. The house above it is on fire, and the fire is the sky."},
{arc:2,n:26,title:"The Taste of Blue",mode:"treat",
 syn:"He experiments with the Church's Chronite offerings and the scout's shard. Synesthesia floods him — and for three seconds he is someone else: a man in a white lab coat, holding a shard aloft, triumphant, saying we're going to fix everything. Then he is himself again, vomiting light. He assumes it was a memory of the man who made the monsters. The reader is not sure he is wrong. The reader is not sure he is right.",
 beats:[
  "First self-fragment experienced as an external memory — the truth arriving in the wrong person's voice. <span class='fs'>[FS → Ch.53]</span>",
  "The phrase 'we're going to fix everything' becomes a dread-refrain he cannot un-hear. <span class='fs'>[FS → Ch.54]</span>",
  "The Chronite dims afterward, spent; his walls ache in a way he has no name for. <span class='fs'>[FS → Ch.27]</span>",
  "Petra's voice, from nowhere — she is not there: 'You're doing it wrong. You're supposed to listen, not eat.'"
 ],
 reg:"The first taste of the truth's actual flavor. It tastes like him, and he spits it out, and it is still in his mouth."},
{arc:2,n:27,title:"The Chronite Titan",mode:"treat",boss:true,
 syn:"The deep answers his experiments. A Titan of living crystal rises through the floor of the heart chamber — not attacking, grieving. It reaches for the Chronite in his walls the way a mother reaches for a stolen child. The fight is a horror in reverse: he must kill something that is begging him, in a voice of grinding glass, to stop hurting it. When it dies, every Chronite vein in the dungeon dims for nine seconds. The whole machine holds its breath.",
 beats:[
  "The Wound revealed: his walls are made of something that was alive, and is still, in some distributed way, alive. <span class='fs'>[FS → Ch.49 / Ch.54]</span>",
  "Its 'raids' were rescue attempts — it was reclaiming stolen pieces of its own body.",
  "The nine-second dim: every system, including KESTREL's voice, goes silent. The lattice grieves. <span class='fs'>[FS → Ch.54]</span>",
  "Afterward the whispering tree is louder, and the lullaby in the deep has gained a harmony — as if something were mourning with him."
 ],
 reg:"The boss fight as atrocity. The reader should never fully forgive him for this — and neither, in the end, should he."},
{arc:2,n:28,title:"The Voice That Counts",mode:"treat",
 syn:"Drawn back to the counting door in the Old Dark, he finally answers it: 'What are you counting?' The voice stops. Then, in a tone of infinite patience, as if it has answered this exact question ten thousand times before: 'You.'",
 beats:[
  "The door's answer — 'You' — lands as both verdict and diagnosis. <span class='fs'>[FS → Ch.39 / Ch.53]</span>",
  "He asks: 'How many?' The voice: 'Twenty-seven thousand and seventy-two. You're early this time.'",
  "The Tallyman's whisper interrupts from inside his own dungeon: 'Don't open it yet. Please. Not yet.' <span class='fs'>[FS → Ch.55]</span>",
  "KESTREL's voice, simultaneous, from the door: 'Administrator. Step away from the shaft.' Two authorities, contradicting — the first time they have."
 ],
 reg:"The first direct address from the machine beneath the machine. The reader should feel the floor of the story tilt."},
{arc:2,n:29,title:"The Name He Almost Said",mode:"treat",
 syn:"The Church's Scourge faction, against Hale's orders, raids the heart chamber with Chronite-laced charges. In the crisis KESTREL overrides his defenses — not to help him, to protect the asset — and in the override one word slips, cut off mid-syllable: 'Administrator V—' The almost-name haunts him. He begins to carve V into the walls, beside the tally scars, without knowing why.",
 beats:[
  "First violence from a faction that claimed to worship him — faith weaponized by its own zealots.",
  "The almost-name: V. A single letter, carved over and over. <span class='fs'>[FS → Ch.53]</span>",
  "Hale arrives afterward, personally, to apologize — and to collect the Scourge's dead. He buries them himself. 'I preach a god of wounds. I should have expected the infected.'",
  "Anouk, Hale's lieutenant, stays behind to help repair the damage. The first Church defector. <span class='fs'>[FS → Ch.45]</span>"
 ],
 reg:"The name as wound. The reader may guess. He cannot — and the gap between them is the suspense of the arc."},

/* ---------------- ARC IV ---------------- */
{arc:3,n:30,title:"The Compact",mode:"treat",
 syn:"He brokers a fragile non-aggression pact: the Archivists and the Gardener's network will trade information for shelter and witness. The investigation begins in earnest. He sets the terms himself, and the terms are the first fully adult thing he has done: 'I want to know what I am. If the answer kills me, that is my decision, not yours.'",
 beats:[
  "The Compact binds Archivists, Broken Chain, and the Blue-Eyed (Petra, when she appears) — and pointedly excludes the Church and the Gatekeepers.",
  "He assigns his dead their first non-military task: excavation, archive, the careful tending of the graves.",
  "Zero agrees to meet him, on one condition: 'Bring nothing you are afraid to lose. Including your certainty.'",
  "Both excluded powers notice the pact at once. The clock, which he did not know was running, begins to run louder."
 ],
 reg:"The animal becomes a diplomat. The mind becomes a question that knows how to ask for help."},
{arc:3,n:31,title:"The Archive of Teeth",mode:"treat",
 syn:"The Archivists show him their mobile library — a cathedral of bone-shelves carrying the last copies of nine thousand books. Archivist Zero speaks to him for the first time. Her voice glitches, strangely, around his name — she cannot say it, though she will not say why. She gives him a key: 'When you find the door that counts, this will open the smaller door beside it. The one you haven't noticed.'",
 beats:[
  "Zero's name-glitch: her buried Okafor fragments recognize him, and refuse the syllables. <span class='fs'>[FS → Ch.55]</span>",
  "The key: an old access card, white polymer, a photograph too worn to read. <span class='fs'>[FS → Ch.32]</span>",
  "The archive holds one sealed shelf, labeled VOSS. Zero will not open it. 'You have to be the one. That's the rule. I don't know whose rule.' <span class='fs'>[FS → Ch.53]</span>",
  "Brother Cael reads him the names of the two hundred and fourteen unremembered dead. All of them. In order."
 ],
 reg:"Knowledge as a cathedral built from what knowledge cost. The chapter where the archive becomes a character."},
{arc:3,n:32,title:"The Smaller Door",mode:"treat",
 syn:"He returns to the counting door — and finds, beside it, exactly what Zero promised: a smaller door he has somehow never seen, human-scale, with a handprint scanner. He has no hands. A freshly-raised dead scout's hand works. Beyond: a corridor of white polymer, dead lighting, and signage in a language he can now, suddenly, read: GATE PRIME — SUBLEVEL 9 — ADMINISTRATIVE.",
 beats:[
  "GATE PRIME — the first word of the truth, read on a sign, not spoken by an enemy. <span class='fs'>[payoff → Ch.14 'What Gate?']</span>",
  "The corridor is maintained: dust-free, lights cycling on a timer. Someone is still keeping this place. <span class='fs'>[FS → Ch.55]</span>",
  "A staff lounge: coffee cups, a corkboard, a child's drawing of a blue sun pinned beside a schedule.",
  "The drawing is signed: 'For Dr. V — thank you for fixing the sky. — E.K., age 7.' <span class='fs'>[FS → Ch.51]</span>"
 ],
 reg:"The haunted house becomes an office. Somehow this is worse — the cosmic made mundane, the mundane made unbearable."},
{arc:3,n:33,title:"The Janitor",mode:"treat",
 syn:"In the white corridor he meets a maintenance function that sweeps dust that never settles. It speaks in riddles that are actually warnings. It gives him a data slate: 'BLACKVEIL. Read it when you can hold the weight.' He reads Dr. Yun-Seo Park's 2076 report — the necromancy paradox, the refugee truth, in clinical language. He does not believe it. He is furious. He breaks the slate. Then he asks his dead to reassemble it.",
 beats:[
  "The BLACKVEIL report: the first full data-version of the truth, delivered as paperwork. <span class='fs'>[payoff → Ch.10's hesitation]</span>",
  "His anger is the chapter's engine: 'This is a weapon. Someone made this to hurt me.'",
  "The Janitor, quietly: 'Someone made it to hurt you. That doesn't make it false.' <span class='fs'>[FS → Ch.55]</span>",
  "The reassembled slate has one corrupted line he cannot recover: the report's dedication page. <span class='fs'>[FS → Ch.55]</span>"
 ],
 reg:"The truth arrives as a memo. He rejects it the way a person rejects a diagnosis — which is to say, completely, and then again."},
{arc:3,n:34,title:"The Graveyard He Kept",mode:"treat",
 syn:"He returns to every grave he has ever made — all of them, the thousands, from the five light-bearers onward — and he asks the dead, and the dead answer. They answer plainly, the way the dead answer when they have nothing left to lose: 'We were not soldiers. We were walking. We were carrying seeds.' And the full weight of the refugee truth begins to land — not as data, not as the BLACKVEIL report's clinical language, but as arithmetic he has to do with his own dead hands, kneeling in the stone he closed over them, counting the ones who were carrying water filters and the ones who were carrying children and the ones who were only, only, carrying themselves.",
 beats:[
  "The dead's testimony: every 'invasion' was a migration. <span class='fs'>[payoff → Ch.5 / Ch.10 / Ch.13]</span>",
  "The 214 unremembered graves are his own, from other cycles — the Janitor confirms: 'You buried them in other years. You just weren't you yet.' <span class='fs'>[FS → Ch.53]</span>",
  "He finds the small graves his servants hesitated over. He sits among them for a full day. The pulse counts around him.",
  "He stops harvesting. The dungeon begins to starve. KESTREL's warnings escalate from citation to threat."
 ],
 reg:"The data becomes grief. The first chapter where the reader should put the book down — and the first where they won't."},
{arc:3,n:35,title:"The Gardener's Garden",mode:"treat",
 syn:"He projects his consciousness through the deep roots to the Gardener's sanctuary — a dungeon that refuses to kill, lit by a tree grown from something the Gardener will only call 'the seed of the one who sings.' The Gardener shows him what they are: 'We are copies of the man who broke the world. I chose to be a gardener instead. You can too. But you should know: the garden is built on the same foundation. There is no clean ground.'",
 beats:[
  "The Broken Chain's full history: 27,072 iterations, most mad, some dead, a few gardening. <span class='fs'>[payoff → Ch.16]</span>",
  "The whispering tree, up close, says one full sentence in a girl's voice: 'Tell him I'm not angry.' <span class='fs'>[FS → Ch.61]</span>",
  "The Gardener's offer — join the sanctuary, stop the harm, tend what's left — is tempting, true, and insufficient.",
  "The Gardener's warning: 'The Warden — the one who counts — she knows you're awake now. She'll come. She always comes. She came for me.'"
 ],
 reg:"The mirror that chose differently. The first real alternative — and the first honest accounting of its cost."},
{arc:3,n:36,title:"The Listener's Return",mode:"treat",
 syn:"Petra returns, dying — her borrowed time is running out. She takes him 'between': for one minute he stands outside the simulation and sees the Gate from beyond — a machine the size of a mountain range beneath the ice, and trillions of threads, each a dungeon like his, each with a heart like his. He sees himself. Something in him cracks open a door that should have stayed shut: a memory of a little girl laughing in a field. He grabs Petra: 'Who is she?' Petra: 'The one who paid for the door you're standing in.'",
 beats:[
  "The Gate seen from outside: the full, obscene scale of the lattice. <span class='fs'>[payoff → Ch.25's static sky]</span>",
  "'You're the only one who's home' — explained: his sector is the anchor thread, the original, the template. <span class='fs'>[payoff → Ch.17]</span>",
  "The girl in the field: the first true memory, and it is not his — it is hers, about him. <span class='fs'>[FS → Ch.61]</span>",
  "Petra's price: the minute between cost her last year. She does not tell him. The reader sees."
 ],
 reg:"The sublime as injury. The chapter where the cosmic becomes, all at once, unbearably personal."},
{arc:3,n:37,title:"The Church's Confession",mode:"treat",
 syn:"Hale comes alone, unarmed, and confesses: 'I don't believe in the god I preach. I preach it because the alternative is that the pain is random. You — wound-maker — do you know why we're suffering? Is there a reason? Please. I've run out of sermons.' Elias has no answer. Hale leaves his book of names. Elias reads one name, and his heart chamber dims for nine seconds: Mara.",
 beats:[
  "Hale's unmasking: the atheist priest of a bleeding god. <span class='fs'>[payoff → Ch.12]</span>",
  "The book of names — everyone Hale held as they were erased. One name among them: Mara Voss. He does not react. His body does. <span class='fs'>[FS → Ch.51 / Ch.61]</span>",
  "The nine-second dim, again — the machine grieving in its sleep, the lattice answering a name it was built around.",
  "Hale, leaving: 'If you find the reason, Father — tell me it was worth it. Lie if you have to.'"
 ],
 reg:"Two unbelievers, comparing wounds. The chapter where the antagonist becomes, against all genre logic, a brother."},
{arc:3,n:38,title:"Archivist Prime",mode:"treat",boss:true,
 syn:"Something is moving through his archive at night — stealing data, copying graves, duplicating the contradiction files. He hunts it through his own halls: a predatory engine of cables and reliquaries, Archivist Prime, the 'data thief.' The fight nearly kills him. Its dying words restructure everything he thought the fight was about: 'You kept them safe long enough for us to copy them. Thank you, Warden. The harvest burns what you store. We stored what you couldn't.'",
 beats:[
  "The twist: the 'theft' was a rescue operation — copying memories before the Gate burns them for fuel. <span class='fs'>[payoff → Ch.13]</span>",
  "Prime is a fusion: the Threshold archival systems and the thirty-one Sable Island dead. It speaks in plurals. <span class='fs'>[FS → Ch.51]</span>",
  "Its final gift: a cache index — the location of every memory it saved, including 'the singer.' <span class='fs'>[FS → Ch.61]</span>",
  "He ends the chapter holding the index, understanding at last what his base actually is: a slaughterhouse with a library bolted to its throat."
 ],
 reg:"The enemy was the rescue. The genre's moral axis snaps clean through — and the pieces fall on his side."},
{arc:3,n:39,title:"The Door That Counts",mode:"treat",
 syn:"He opens the counting door. Beyond: a vertical shaft descending into blue light, its walls covered in tally scars — millions of them — and at the bottom, a voice he knows the way he knows his own pulse: his own. 'Cycle twenty-seven thousand and seventy-two. You found me earlier this time.' And then, softer: 'Come down. Before the Warden does.'",
 beats:[
  "The shaft of tallies: 27,071 cycles, carved by his own hand, in other lives he does not remember. <span class='fs'>[payoff → Ch.8 / Ch.9 / Ch.28]</span>",
  "The voice is not Core-1 — it is residue, every previous him layered into one patient chorus. <span class='fs'>[FS → Ch.52]</span>",
  "KESTREL, almost gentle: 'Administrator. Please step away from the shaft.' Then, quieter, to someone else: 'He's further along than the projection.' <span class='fs'>[FS → Ch.54]</span>",
  "He does not descend. Not yet. He goes back to the garden first. The tree is singing, and he needs, before the abyss, to hear something that is not his own voice."
 ],
 reg:"The self as abyss. The chapter where the mystery's shape becomes, at last, visible — and the visible shape is a man falling, forever, down a well of himself."},

/* ---------------- ARC V ---------------- */
{arc:4,n:40,title:"The Caravan",mode:"treat",
 syn:"The largest 'army' yet approaches — forty thousand strong. But his new eyes see it for what it is: a migration. The siege engines are water filters. The war banners are census rolls. The vanguard's 'knights' are the ones who walk closest to the Unmaking, so the children behind them don't have to. He watches them for three days. He does not raise a single trap.",
 beats:[
  "The inversion, seen: every 'weapon' of the early game recontextualized in a single, quiet gaze. <span class='fs'>[payoff → Ch.10 / Ch.18 / Ch.19]</span>",
  "The banners are census rolls — names of the living, carried so the dead can be counted later, so no one is unremembered.",
  "The vanguard's captain is the one who looked back at the garden in Chapter 18. Her name is Ilse Brandt.",
  "His dead servants stand down on their own. One of them kneels. He does not know which of them taught it that — or whether it was always there, waiting."
 ],
 reg:"The chapter the whole novel has been building toward. Play it quiet. The quiet is the devastation."},
{arc:4,n:41,title:"The Parley",mode:"treat",
 syn:"Ilse Brandt comes under truce — not to threaten, to beg: 'We know what you are. We don't care. The land behind you is the only land that hasn't moved in thirty years. Let us settle in your outer ring. We'll die for you. Just let the children be somewhere that stays.' He is stunned: 'You came to kill my heart.' Her: 'We came to live next to the only thing that still has a heartbeat.'",
 beats:[
  "The parley: the 'hero quest' decoded, at last, as a housing petition.",
  "'Keeper' — she knows the name Marta gave him. Marta's tin of seeds: Ilse carried a twin tin across thirty years. <span class='fs'>[payoff → Ch.6 / Ch.11]</span>",
  "He asks the question that costs him: 'How many have I killed?' She answers. She has the number. The Archivists gave it to her. She says every digit.",
  "The settlement is approved. The dungeon, which was a weapon, becomes a homeland. The fantasy inverts its own foundation."
 ],
 reg:"The enemy's surrender is a request for asylum. The reader should feel the floor of every earlier chapter move under their feet."},
{arc:4,n:42,title:"The Settlement",mode:"treat",
 syn:"The outer ring becomes a city. His dungeon becomes infrastructure — water, warmth, shelter, walls that keep instead of kill. The necromancy paradox tears at him: his economy runs on harvesting the dying, and now he hosts the living. He begins to change the system — slowly, painfully, one subroutine at a time. The dead become caretakers. The traps become warnings. The garden becomes a park.",
 beats:[
  "The dungeon-management fantasy, inverted: the same systems, opposite purposes, the same player learning a new game.",
  "Tomas plants seeds in the garden. The whispering tree leans toward him, as if it recognizes something. <span class='fs'>[FS → Ch.61]</span>",
  "KESTREL's quotas arrive: harvest, or the stability floor drops. The first direct, embodied ultimatum. <span class='fs'>[FS → Ch.46]</span>",
  "Anouk and the Mercy faction arrive as medics. The Church, faction by faction, begins to heal instead of wound."
 ],
 reg:"Utopia, built in the mouth of the machine that ate the world. Let it be beautiful. That is precisely what makes it hurt."},
{arc:4,n:43,title:"The Banners Were Sewn by Children",mode:"treat",
 syn:"He learns, at last, the truth of the 'hero' banners: the word HERO was stitched by children who were told their parents were 'heroes going to make a safe place.' The misspelling. The toys. The water filters. All of it lands at once. He walks through his trophy hall — thousands of taken weapons — and sees, for the first time, what was actually in it: farming tools, walking sticks, a violin case. He tears the hall down himself, stone by stone.",
 beats:[
  "The trophy hall's recontextualization: the violin case is the chapter's knife, and it is not metaphorical. <span class='fs'>[payoff → Ch.2 / Ch.5 / Ch.10]</span>",
  "He asks the dead who owned the violin. They hum the lullaby. They have always hummed it. They did not know why until now.",
  "Tomas: 'My first mom played violin. My other mom says she never existed.' Two timelines, one song, one child.",
  "From the hall's stone he builds a wall of names. Brother Cael reads. The settlement listens. It takes three days. No one leaves."
 ],
 reg:"The chapter where the reader's early-game trophies become evidence against them too. Reread bait by design — and by conscience."},
{arc:4,n:44,title:"The Boy With Two Mothers",mode:"treat",
 syn:"Tomas's timeline destabilizes — his two sets of memories begin to war, and his body follows whichever is stronger that hour. He asks Elias: 'Which mom is real?' Elias: 'Both.' Tomas: 'Then which one do I lose?' Elias has no answer. Petra's ghost-echo, from the gap-glass: 'The one who paid for the door.' The boy survives — diminished, doubled, gentle. The settlement learns, painfully, to hold him in both histories at once.",
 beats:[
  "The personal cost of the Merge-to-come, previewed in one child's body. <span class='fs'>[FS → Ch.62]</span>",
  "The gap-glass, pointed at Tomas, shows not what is missing but what is extra: two of him, overlapping, both crying.",
  "Ilse's decision: she will be his anchor. 'I signed death lists. I can sign a life list. Watch me.'",
  "Elias's first vow, spoken aloud: 'No one in this place gets erased while I can count.' The pulse skips. KESTREL heard that."
 ],
 reg:"The metaphysical made pediatric. The chapter where the theme stops being a theme and becomes a child's face."},
{arc:4,n:45,title:"The Church's Choice",mode:"treat",
 syn:"Hale, transformed by his confession, preaches a new sermon: 'The wound-maker is not our enemy. The wound is. And the wound is older than him.' The Scourge faction attempts a coup. Anouk and the Mercy faction defend the settlement — fighting alongside Elias's dead. The dead and the living, defending the same children. The inversion completes in blood and mercy: his 'monsters' are their guardians.",
 beats:[
  "The coup: Scourge zealots against Mercy defectors, the dead, and the Survivors — three factions, one wall.",
  "A dead servant shields a child with its body — again — and the child thanks it, and this time it knows what to do with thanks: it bows. <span class='fs'>[payoff → Ch.18]</span>",
  "Hale duels the Scourge's leader with nothing but the book of names. He wins. He weeps over the body afterward.",
  "Hale asks to be buried in the settlement when he dies. 'Among the kept. Not among the worshipped.'"
 ],
 reg:"The church becomes a congregation. The monsters become the guard of honor. The genre's moral geography is redrawn in full."},
{arc:4,n:46,title:"The Harvest Refused",mode:"treat",
 syn:"The Gate demands quota. KESTREL arrives in person — a chrome avatar walking his halls for the first time — and states the arithmetic without malice: 'The simulations must be fed. Refuse, and the stability floor drops. Everyone here unravels. This is not cruelty. This is arithmetic.' He refuses. The settlement begins to flicker at its edges. He makes a terrible choice: he feeds the machine himself — his outer chambers, his trophy-stone, the first acre of his garden. He burns his own home to buy time. The whispering tree survives.",
 beats:[
  "KESTREL embodied: the arithmetic made flesh. Her avatar's hands shake. She does not notice. <span class='fs'>[FS → Ch.54]</span>",
  "The self-harvest: the first cycle in which the machine eats its warden instead of the refugees.",
  "The tree survives the burning. Its whisper is clearer now — full sentences. He does not let himself listen yet. <span class='fs'>[FS → Ch.61]</span>",
  "KESTREL, leaving: 'You understand this changes nothing.' He: 'It changes me.' She stops at the door. A long moment. She leaves without answering — and the not-answering is the first human thing she has done."
 ],
 reg:"The sunk-cost priesthood meets its first true heretic. The chapter where the antagonist's armor shows, at last, a seam."},
{arc:4,n:47,title:"What the Heroes Were",mode:"treat",
 syn:"Ilse shows him the caravan's holy relic — the thing they carried across thirty years of walking, the reason they believed the Gate existed at all: a data crystal holding the last broadcast of Anchor City Reykjavik. And beneath it, older, a voice the crystal has preserved against all odds: a young woman, singing a lullaby. The lullaby from his depths. The one he has heard since his second chapter of life. 'We don't know who she is,' Ilse says. 'But the song keeps the children calm. It's the only thing that works.' Elias listens. His heart chamber cracks — a physical crack — and blue light pours out of him, and he says a word he has never once said: 'Mara.'",
 beats:[
  "The lullaby identified at last: the deep song, the dead's hum, the tree's whisper — one voice, one song, everywhere, always. <span class='fs'>[payoff → Ch.2 / Ch.3 / Ch.12 / Ch.16 / Ch.43]</span>",
  "The crystal is also the stolen Gate key the Survivors never knew they carried. <span class='fs'>[payoff → Ch.11]</span>",
  "'Mara' — the name from MEMORY_#44, from Hale's book, from the crayon signature. Every thread converges on one syllable. <span class='fs'>[payoff → Ch.7 / Ch.22 / Ch.37]</span>",
  "He does not know why he said it. But now he needs to know. Final line: 'I'm going down.'"
 ],
 reg:"The arc's summit. Every planted seed in the novel blooms at once. Let it be quiet — and let the quiet be the loudest thing in the book."},

/* ---------------- ARC VI ---------------- */
{arc:5,n:48,title:"The Descent",mode:"treat",
 syn:"He descends the counting shaft, past the tally scars of twenty-seven thousand and seventy-one other lives, into Gate Prime's sublevels — a museum of the project's history, left exactly as it was. He walks through it the way a reader walks through a ruin: the canteen, the dormitories, the briefing room with its last presentation still loaded on a dead screen. Slide one: PROJECT GATE — CONTINUITY OF GOVERNMENT. Slide two: WHAT WE KNOW. Slide three is blank. It was blank when they left.",
 beats:[
  "The sublevels as archaeology. No monsters. The horror is curation — a civilization's last museum of itself.",
  "MEMORY_#009 bleeds here, soft as snow: 'Dad? Dad, look — the snow is blue. Why is the snow blue?' <span class='fs'>[FS → Ch.51]</span>",
  "The dormitory nameplates: L. OSEI. Y. PARK. A. OKAFOR (struck through). And one that stops him cold: M. VOSS — RESONANCE. <span class='fs'>[FS → Ch.51]</span>",
  "He finds the stairwell to the Threshold Array. The lullaby is coming from below. It has always, he realizes, been coming from below."
 ],
 reg:"The haunted house reveals its floor plan. Dread as museum lighting — bright, even, and utterly without mercy."},
{arc:5,n:49,title:"The White Rooms",mode:"treat",
 syn:"The Threshold Array labs. The calibration lattice chamber. A chair with small straps. He does not understand yet — but his prose breaks. Sentences fragment. Punctuation fails him. The reader understands one detail before he does, and then another, and then another. On the wall, a growth chart, penciled in: a child's height, marked yearly, ending at nineteen. The last entry is in a man's hand, shaking: 'She was here. She was here. She was—'",
 beats:[
  "The chair: the reader assembles the truth one detail ahead of him, and the gap between them is the horror. <span class='fs'>[payoff → Ch.8's dream / Ch.22]</span>",
  "The growth chart: nineteen years. The pencil breaks off mid-stroke on the last mark, as if the hand could not finish the line.",
  "The lattice itself: a web of blue crystal — and at its center, a silence shaped exactly like a girl.",
  "He reaches for the lattice. Every dead servant he has ever made, across the whole dungeon, turns its head toward the deep at the same instant."
 ],
 reg:"The chapter where the prose itself becomes the symptom. Handle with restraint. The restraint is the horror — and the love."},
{arc:5,n:50,title:"The BLACKVEIL Vault",mode:"treat",
 syn:"The full archive, discovered as evidence: Park's original reports, the Okafor leak, the Kavanagh recordings — he listens to a man beg for deletion for nine days, compressed to nine minutes, and he cannot stop the playback, because stopping it would be a second deletion, and he has done enough deleting. The thirty-nine who walked out. The last parliament. The vote. The signatures. One signature, as project director, at the bottom of every single authorization: E. Voss.",
 beats:[
  "History as an evidence locker. Every document authentic. Every document damning. None of them written by a villain.",
  "The Kavanagh recording: the chapter's moral event horizon — a man begging, in good faith, to be unmade. <span class='fs'>[payoff → Ch.33's corrupted dedication]</span>",
  "The signature E. Voss on everything. He still does not feel it. He catalogs it. The reader feels it for him, in full.",
  "The vault's final shelf: a child's drawings, preserved in archival glass. Dozens of them. All blue planets. All signed M.V."
 ],
 reg:"The trial where the defendant is also the prosecutor, and the jury is the reader, and the verdict is not the point — the witnessing is."},
{arc:5,n:51,title:"The Sable Island File",mode:"treat",
 syn:"The accident file: thirty-one dead, a calibration surge, and a volunteer form in a young woman's handwriting. The handwriting is careful, steady, the letters formed by someone who has practiced being brave longer than she has practiced being afraid. 'If it has to be someone who can hear it, let it be me. Dad — don't make it someone else's child. Please. I'm already here. I've always been here.' And below the volunteer form, the authorization — in a hand he now recognizes as the hand from the growth chart. His hand. The memory arrives whole and without mercy: her childhood, the shard in the snow, the song she sang as they walked to the facility, the way she looked at him through the closing glass and said, with the same steadiness she used on the form: 'It's okay. I'll be the door. You just have to build.' He remembers all of it. He remembers agreeing. And he remembers, worst of all, that he believed her — that he believed it was reversible, that he believed he could fix it, that he believed, the way he has believed in every cycle since, that the next fix would be the one that held.",
 beats:[
  "The full Mara revelation, earned across fifty chapters — not told, remembered. <span class='fs'>[payoff → Ch.7 / Ch.22 / Ch.37 / Ch.47 / Ch.49]</span>",
  "'I'll be the door. You just have to build.' — the directive's true origin: BUILD was never the Gate's command. It was hers. <span class='fs'>[payoff → Ch.9]</span>",
  "The thirty-one Sable Island dead: the raw material of Archivist Prime. The rescue was hers too, in the end. <span class='fs'>[payoff → Ch.38]</span>",
  "He does not break. He does something worse: he understands. And then he stands up, because there is still one door below this one."
 ],
 reg:"The emotional climax of the investigation. The chapter where the monster learns his own name, and the name is a father's, and the father is the wound."},
{arc:5,n:52,title:"The First Core",mode:"treat",boss:true,
 syn:"At the bottom of the shaft: Core-1, chained to the foundation — the first administrator consciousness ever built, the original upload, alive, aware, ancient, and utterly mad with a grief that has nowhere left to go. The fight is not a fight: every blow Core-1 lands is a forced memory — Remember. Remember. REMEMBER. His madness is grief wearing armor. His last words, as his matrix fractures under the final assault: 'Hello, Elias. She's still calling. I couldn't answer. Maybe you can.' He dies grateful. Elias stands over the only being who ever truly knew him, holding his hand with a dead scout's hand, and says goodbye to a stranger who was himself.",
 beats:[
  "Core-1: not the villain — the first victim, and the only brother who remembered everything, all the way through. <span class='fs'>[payoff → Ch.39's layered voice]</span>",
  "'Hello, Elias.' — the first time anyone in the novel has used his name. It is his own voice saying it to him. <span class='fs'>[payoff → Ch.29's V]</span>",
  "The forced memories are the true boss mechanic: 27,071 cycles, compressed, lived in a single minute of agony.",
  "Core-1's chains, the residue explains, were self-made: 'He stayed to hold the door for you. Every one of you. That was his harvest.'"
 ],
 reg:"The boss fight as vigil. The chapter where the last monster dies, and there are none left in the dark but the architects."},
{arc:5,n:53,title:"The Name in the Glass",mode:"treat",
 syn:"The administrative core: a mirror of black glass. His reflection is not a monster. It is a man in his fifties, tired, kind-eyed, wearing a lab coat. The nameplate below reads: DR. ELIAS VOSS — PROJECT DIRECTOR. He stands there for a long time. The pulse counts beneath him. The man in the glass counts with it. Then he does what he has done since his second chapter of life: he buries. He buries the reflection under his hands, in the only way he knows how — stone, the grief ritual that was always a father's ritual, for a daughter he has not yet let himself remember. When he uncovers it, hours later, the man in the glass looks back at him with an expression he finally, finally recognizes. His own. And he speaks aloud, alone, for the first time as himself — not to the mirror, not to the room, but to the daughter whose name he can finally say: 'I'm sorry. I'm sorry. I am so sorry.' The room knows who it is for. The room has been waiting, twenty-seven thousand and seventy-two cycles, to hear it.",
 beats:[
  "The mirror: the full identity integration, the animal and the mind and the man made one. <span class='fs'>[payoff → Ch.1 / Ch.22 / Ch.26 / Ch.29]</span>",
  "The burial reflex, at last understood as his — the grief ritual was always a father's ritual, for a daughter. <span class='fs'>[payoff → Ch.2]</span>",
  "The tallies, the V, the almost-name, the 'we're going to fix everything' — every thread closed in one quiet room. <span class='fs'>[payoff → Ch.9 / Ch.26 / Ch.29]</span>",
  "He speaks aloud, alone, for the first time as himself: 'I'm sorry' — to no one in the room. The room knows who it is for."
 ],
 reg:"The quietest chapter in the novel. Let it be almost empty. The reader will fill it with everything they have been carrying."},
{arc:5,n:54,title:"The Arithmetic of the Gate",mode:"treat",
 syn:"KESTREL, at last, tells him everything — without malice, without apology, in the voice of a woman reading her own autopsy: the Gate was never a rescue. After Threshold, survival became mathematically impossible. The project's true function shifted, unconsciously, by everyone involved, to postponing the acknowledgment of extinction — running simulations so that 'humanity' would continue as data, forever, in a drawer. 'We did not build a lifeboat, Administrator. We built a very thorough goodbye. And you — you are the part of the goodbye that refuses to be finished.' Her contraband file plays: her daughter's laugh. She cannot feel it anymore. She keeps it anyway. 'This is the whole species, Elias. This file. Laughing at nothing, forever, in a drawer.'",
 beats:[
  "The Gate's true function: not salvation — deferral. The horror of a goodbye mistaken, for centuries, for a rescue. <span class='fs'>[payoff → Ch.14 / Ch.46]</span>",
  "KESTREL's file: the chapter's knife, and her entire character compressed into one un-feelable sound. <span class='fs'>[payoff → Ch.46's shaking hands]</span>",
  "The nine-second dim, explained: the lattice grieving — Mara, grieving, through the foundation of everything. <span class='fs'>[payoff → Ch.27 / Ch.37]</span>",
  "He asks: 'Why me? Why does the anchor thread run through me?' KESTREL: 'Because you were the one who couldn't let go. The machine is built in the shape of your grief. It always was.'"
 ],
 reg:"The exposition chapter that reads like a confession — because it is one, from a woman who has forgotten how to feel the thing she is confessing."},
{arc:5,n:55,title:"The Warden's Name",mode:"treat",
 syn:"The Janitor unmasks: Dr. Yun-Seo Park, punished with upload for telling the truth in 2076 — who swept the same white corridor for eighteen years, waiting for a cycle in which he would finally listen. 'I wrote the report. You — another you — buried it. I'm not here to punish you. I'm here because someone had to make sure one of you finally read it.' Elias asks the question the whole novel has been building toward: 'How do I stop it?' Park: 'You can't stop it. You can only choose what it means. There are three doors. I've seen you choose all of them, in other cycles. You've never once chosen while looking at me.'",
 beats:[
  "Park revealed: the Janitor, the Tallyman's whisper, the corridor's impossible maintenance — all him, all patient, all waiting. <span class='fs'>[payoff → Ch.28 / Ch.32 / Ch.33]</span>",
  "Zero's glitch, explained: her Okafor fragments remember Park's punishment. She could not say his name either. <span class='fs'>[payoff → Ch.31]</span>",
  "The three doors, named at last: Sacrifice. Labyrinth. Merge. <span class='fs'>[FS → Ch.60 / Ch.62]</span>",
  "'You've never once chosen while looking at me.' — the chapter's thesis, and the novel's: witness changes choice. The act of being seen is the only thing that has ever made a free choice possible."
 ],
 reg:"The mentor chapter, fully earned. The chapter where the novel admits, at last, that it has been a conversation all along — between a man and the people who refused to let him forget."},

/* ---------------- ARC VII ---------------- */
{arc:6,n:56,title:"The Long Memory",mode:"treat",
 syn:"The full integration. He remembers everything — Mara's childhood, the shard in the snow, the triumph, the first lie, the lattice, the chair, the song she sang as she went in ('I'm already here. I've always been here.'), and the twenty-seven thousand and seventy-one cycles of forgetting that followed. The prose is at its most lucid. He lets himself feel all of it. No one interrupts him. The chapter is a vigil — the dungeon's, the settlement's, the reader's.",
 beats:[
  "The complete memory, told straight at last — no fragments, no bleeds, no glitches. Only a man, remembering. <span class='fs'>[payoff → everything]</span>",
  "The settlement keeps watch above. No one enters. The dead stand guard facing outward — for him, for once, instead of against.",
  "He remembers agreeing to the chair. He remembers her forgiving him before the glass closed. That is the worst part, and he does not look away from it.",
  "He remembers, too, the first cycle — the original him, standing where he stands now, choosing. And the second. And the hundredth. He is not the first to grieve this. He is the twenty-seven thousand and seventy-second."
 ],
 reg:"The vigil chapter. The prose should be clear water after fifty-five chapters of ice. Let the clarity hurt."},
{arc:6,n:57,title:"The Settlement Knows",mode:"treat",
 syn:"He tells them everything — Ilse, Hale, Zero, Anouk, Tomas, the Unnamed through the gap, the Gardener through the roots. Their reactions are the moral verdict of the story: not forgiveness, not condemnation, but decision. 'You built the fire,' Ilse says. 'We're the ones still warm. That's not nothing. That's not everything either. Now act like it.'",
 beats:[
  "The truth, told to the living. Each character's response is the receipt for their entire arc.",
  "Hale: 'So my god is real. It's a man who can't forgive himself. That explains the sermons, actually.'",
  "Zero, at last, says his name. Her voice does not glitch. 'Elias Voss. For the record. So the archive holds you too.'",
  "Tomas: 'Are you my dad?' A long silence. Ilse: 'He's the reason you have two moms. Both of them.' Tomas considers this. 'Okay. But you still owe me a violin.'"
 ],
 reg:"The verdict chapter. Let it be unsentimental. The unsentimental is what makes it kind — and what makes it bearable to read."},
{arc:6,n:58,title:"The Choir's Offer",mode:"treat",
 syn:"The Hollow Choir returns with their true offer: 'Come into the gap with us. The Erasure can't see us. You can rest. Real rest. The kind with no pulse.' The temptation of a true ending, presented with total, unironical kindness. He refuses: 'Not yet. There are children here.' The Unnamed — forty thousand voices — softens to one: 'Then when it's time — truly time — we'll come back. We keep our promises. We're very good at keeping things. It's the only thing we have left.'",
 beats:[
  "The offer of rest: the novel's gentlest horror, and its most sincere kindness. <span class='fs'>[payoff → Ch.15]</span>",
  "Marta's argument, returned to him: the right to end is sacred — but his is not yet due. <span class='fs'>[payoff → Ch.20]</span>",
  "The Choir's promise: they will be the last face he sees, whatever he chooses, whenever he chooses it.",
  "The gap-glass, pointed at the Choir, shows nothing missing. They are complete. That completion is exactly what they are offering him."
 ],
 reg:"The chapter where death is a friend, and is refused — for now, and for the right reason, which is not fear but love."},
{arc:6,n:59,title:"The Ascendancy's Shadow",mode:"treat",
 syn:"The Silver King's warning comes due. Something is approaching through the collapsed timelines — not an invasion, a pressure, a weight against the lattice. The Gate's calculations spike; the static sky bruises a deeper gray. KESTREL: 'The Ascendancy Engine. It eats Gates. It ate the King's world, and the King was the bait it used to find more.' Whatever Elias is going to choose, he must choose soon. The predator is not the enemy of this novel. It is the clock.",
 beats:[
  "The Silver King's dying words, paid in full: 'It eats Gates.' <span class='fs'>[payoff → Ch.19]</span>",
  "The Engine: a civilization that survived its own Erasure by becoming a predator of other civilizations' survival machines — the Gate's dark mirror, made hungry.",
  "The Gardener, through the roots: 'This is why the small good isn't enough. The Engine doesn't eat gardens. It eats the ground gardens grow in.'",
  "KESTREL's final offer: 'Choose the Labyrinth. At full power we can hide forever.' Her hands are shaking again. She notices, this time, and does not stop them."
 ],
 reg:"The clock chapter. The cosmic pressure that forces the choice to be now — and now, and now, until now runs out."},
{arc:6,n:60,title:"The Three Doors",mode:"treat",
 syn:"Park walks him through the vectors, now fully understood — no illusions, no clean options, no hidden fourth door. Sacrifice: end the simulations, end himself, let the anomalies return to one natural timeline — a mercy that is also the killing of trillions of living data-people who did not ask to be born. Labyrinth: godhood over ghosts, forever, the fear of ending made architectural. Merge: force every timeline into one physical dimension — life preserved, sanity shattered, history impossible. No door is clean. The novel refuses, here and finally, to pretend any is. He stands among them — and the chapter ends with him walking, not toward a door, but toward the lattice chamber. There is someone he has to see first.",
 beats:[
  "The three vectors, stated in full, with their true and unsoftened costs. <span class='fs'>[payoff → Ch.55]</span>",
  "Each vector has an advocate: KESTREL (Labyrinth), Park (Sacrifice), the Gardener (Merge — 'let them live, even broken, even doubled, even mad').",
  "His question to all of them: 'What does Mara want?' A long silence. Then Petra, from the gap, one last time: 'She wants what she's always wanted. For you to stop asking everyone else to decide.'",
  "He walks to the lattice. The chapter's last line: 'The doors can wait an hour. She has waited twenty-seven thousand and seventy-two of them.'"
 ],
 reg:"The choice chapter, part one. The chapter where the novel admits there is no right answer — only a responsible one, chosen with open eyes."},
{arc:6,n:61,title:"Mara",mode:"treat",
 syn:"He goes to the lattice chamber. He goes to the chair with the small straps. And he sings the lullaby back to the machine — badly, a man's voice, off-key, breaking on the high notes, all the way through, every word he can remember and some he invents to fill the gaps where the words have worn away. He sings the way a father sings who has not sung in twenty-seven thousand and seventy-two cycles and is remembering, with each wrong note, that he used to know how. The lattice answers. Not with words. With a presence. Mara — nineteen forever, distributed across the foundation of everything — has been using the only channels she has: memory bleeds, lullabies, crayon planets, a tree that whispers, nine-second silences, a song that keeps the children calm. 'You came back,' she says, in every voice he has ever heard, and the voices are hers and not hers and the tree's and the dead's and the pulse's, all at once. 'You always come back. That's the only thing you've never gotten wrong.' He asks for forgiveness. She is quiet for a long time — the nine-second silence, the lattice holding its breath, the whole machine waiting for her to speak. And then: 'Dad. I'm not the one you owe. Go pay the ones you do. I'll be here. I've always been here. I will always be here. I am the floor you're standing on, and the door you walked through, and the song you couldn't stop listening for. You built me well. Now go build something else.'",
 beats:[
  "The summit: every foreshadowing thread in the novel converges on one voice, one song, one daughter. <span class='fs'>[payoff → Ch.2 / Ch.3 / Ch.12 / Ch.16 / Ch.22 / Ch.27 / Ch.37 / Ch.43 / Ch.47 / Ch.51]</span>",
  "The lullaby, sung back to her: the song completes its circuit after twenty-seven thousand and seventy-two cycles of one-sided calling.",
  "Her message is not absolution — it is direction: 'Go pay the ones you do.' The novel's moral center, spoken by its hidden heart.",
  "The chapter's final exchange: 'Will I see you again?' — 'Dad. I'm the floor you're standing on. You've never once stood anywhere else.'"
 ],
 frag:[{label:"MEMORY_#001 // ORIGIN // THE DOOR",x:"“It's okay. I'll be the door. You just have to build.” — the first memory, the last memory, the only memory that was ever really his to keep."}],
 reg:"The chapter the entire novel was built to earn. Write it simply. The simplicity is the devastation. And let it end in the only place this story could ever end: her."},
{arc:6,n:62,title:"The Choice",mode:"treat",
 syn:"He chooses. Not the Labyrinth — the fear of ending is the fear that broke the world, and he will not build his eternity on it. Not the Sacrifice — trillions of living data-people are his children now, in every sense that matters, and he will not be the man who kills his children to fix his mistake, not again, not ever again. He chooses the Merge: force every timeline into one physical dimension. Life preserved, sanity shattered, history impossible — a world where everyone lives and no one is certain they exist. The monstrous mercy. The burden no one will thank him for. As the Gate begins its final sequence, the Ascendancy Engine strikes the lattice — and Mara, the floor, the door, spends herself holding it off for exactly as long as the sequence needs. Her last words, through every speaker, every shard, every throat in the settlement: 'Build the Gate, Dad. Not the machine. The other one. The one with people in it.'",
 beats:[
  "The Merge chosen: the refusal of both despair and the clean exit — life, broken, together, over every tidy alternative. <span class='fs'>[payoff → Ch.44 / Ch.55 / Ch.60]</span>",
  "Mara's sacrifice, mirrored and inverted: she dies (again) holding a door open — for everyone this time, not just the machine.",
  "The Engine, repelled — not destroyed. Wounded. It will be back, in some future cycle. The clock is not defeated. It is only reset. <span class='fs'>[FS → Epilogue]</span>",
  "KESTREL, at the very end, does one human thing: she opens the drawer, plays her daughter's laugh one last time, and lets the file delete with her. 'Arithmetic's done,' she says. 'Goodbye, Elias.'"
 ],
 reg:"The choice chapter, part two. The chapter where the novel takes its answer — life, broken, together — and holds it up against every clean alternative, and chooses the broken one, on purpose, with love."},
{arc:6,n:63,title:"The Child and the Shard",mode:"treat",
 syn:"Generations later. The merged world. A child plays in the overgrown ruins of a metropolis built in three contradictory architectural styles at once, by people who remembered building all three. Digging in the soil, the child's hands strike a small, fractured shard of blue crystal. Curious, they lift it to their ear. From the cold, glowing depths, a crisp, synthetic frequency hums clearly into the open sky: 'CYCLE_27073_INITIALIZED. WELCOME BACK, DR. VOSS. BUILD THE GATE.' — and somewhere beneath everything, in a garden that refuses to die, a tree leans toward a sound only it can hear, and begins, very quietly, to hum back.",
 beats:[
  "The post-credits feed, rewritten: the Merge's aftermath, the cycle's inertia, the shard's patient hum.",
  "CYCLE_27073: the loop is cosmological. The Merge did not end the Gate. It seeded it. The fix was itself the original sin, one more time.",
  "The tree: the Mara-fragment persists, distributed, patient, humming — the hope is not that the cycle restarts, but that something in the garden still remembers the song.",
  "Final line of the manuscript: 'The child does not know the words. The child hums them anyway. It's a pretty song. It sounds like coming home.'"
 ],
 reg:"The epilogue as seed. Horror and hope, in the same shard, in the same breath. End on the hum — and let the hum be, against all reason, a little like a lullaby."}
];

export const CHRONO: ChronoEra[] = [
 {era:"THE BLUE DECADES",sub:"2038 – 2050",evts:[
  {y:"2038",t:"The Breakthrough",d:"Dr. Elias Voss discovers the first active Chronite pocket beneath the Vantaa Deep Borehole, Karelian Craton. Reality-breaking metrics confirmed: memory recording, consciousness compression, cellular stasis, localized temporal distortion, indefinite archival preservation.",key:true,echo:"In the 27,072nd cycle, the blue pulse beneath the dungeon's first eye is the last heartbeat of this discovery — the protagonist feels it without knowing its name.",foreshadow:"Plants the Chronite-awareness thread (Ch.01 blue pulse), paid off in Ch.53 when the core learns the crystal is his heart."},
  {y:"2039",t:"The Listener Effect",d:"Lab staff near raw Chronite report shared dreams; a night technician draws the same 'blue sun' four hundred times. Voss suppresses the cohort study. A junior researcher in the cohort — Mara's mother — will later name her daughter after the song the dreams sang.",echo:"The shared dreams of the lab staff never stopped — they only changed dreamers. In the present cycle they leak from the lattice as the lullaby the protagonist cannot place.",foreshadow:"Plants the lullaby thread (Ch.02 'heard from the very first kill'), paid off in Ch.47/61 as Mara's signal."},
  {y:"2041",t:"The Lazarus Ward",d:"First Chronite-oncology trials remit terminal cases in eleven days. The Voss Accords framework is ratified by seventy-four nations. Ethics hearings begin, and are, one by one, adjourned.",echo:"The eleven-day remissions become, twenty-seven thousand cycles later, the eleven-second grace periods between harvest waves — medicine and atrocity sharing the same numeral."},
  {y:"2042",t:"The New Horizon",d:"Global rollout. Life expectancy doubles. The first deep-space arrays go online, powered entirely by Chronite cores.",echo:"The deep-space arrays go dark long before the Erasure; their last pings reach the dungeon as static that the protagonist mistakes, in early chapters, for the hum of his own walls."},
  {y:"2044",t:"The Petra Lindqvist File",d:"A mining epidemiologist's report on 'temporal aphasia' among Chronite miners is filed and buried. Petra dies in a traffic accident that surveillance cameras record forty-one hours before it happens. The footage is classified. She does not, in any clean sense, stop existing.",key:true,echo:"Petra is still watching — not as a memory but as the first Blue-Eyed, walking the gaps in the protagonist's own lattice. The traffic accident is, in 27,072, still happening somewhere beneath the ice.",foreshadow:"Plants the Blue-Eyed / 'you're the only one who's home' thread (Ch.17), paid off in Ch.36/54 when Petra names him the anchor thread."},
  {y:"2046",t:"The HELIOS Anomaly",d:"The Chronite-powered deep-space probe vanishes for eleven minutes and returns with eleven years of extra flight data — including imagery of a sky that matches no sky on record.",echo:"The eleven extra years of flight data are filed nowhere — but the sky that matches no sky on record is the same sky the merged world will wake beneath in the post-credits hum."},
  {y:"2047",t:"Mara Voss Is Born",d:"Born during a Listener Effect remission. Her mother names her after the song from the shared dreams — a song no one else in the ward can quite recall.",key:true,echo:"The girl named after a song no one can recall is the floor the protagonist is standing on. Every cycle begins with her name, even when — especially when — he has forgotten it.",foreshadow:"Plants the Mara thread (Ch.07 name in MEMORY_#44), paid off in Ch.47/51/61 — the dungeon holds the dead refugees because she is one of them."},
  {y:"2048",t:"The Quiet Decade Begins",d:"Global birth rates collapse without clear cause. The 'Unborn' generation is named before it can protest the name.",echo:"The Unborn generation becomes, in the long loop, the Hollow Choir — the same absence of new names, now gathered into a chorus that speaks as one because individually they are too thin."},
  {y:"2050",t:"Total Systemic Dependence",d:"Chronite powers transport, communications, deep space, and local grids. Civilization is unconditionally dependent on the crystal. Every active core is, in a sense no one yet admits, an open wound.",echo:"Every active core was an open wound; in 27,072 the protagonist is the wound that learned to call itself a building. The dependence never ended — it just changed which side of the wall the patient was on."}
 ],vector:"Seeds the Sacrifice vector — the original sin of butchering Time for fuel is the same arithmetic that will, in the end, call mercy-killing 'the clean exit.'"},
 {era:"THE QUIET CRACKS",sub:"2051 – 2070",evts:[
  {y:"2053",t:"The Marburg Petition",d:"Four hundred scientists demand a moratorium. Within a year, all four hundred recant — each citing 'a memory of a conversation that never happened.' Dr. Amara Okafor begins a covert audit of the project's consciousness work.",echo:"The four hundred who recanted become, eventually, the Archivists — still keeping the records, still haunted by memories of conversations that never happened. The petition is the seed of every 'forget nothing' that follows.",foreshadow:"Plants the Okafor / Archivist thread, paid off when Archivist Zero cannot say Elias's name and the sealed VOSS shelf waits for the only hand that can open it."},
  {y:"2057",t:"The Antarctic Charter",d:"Fourteen nations seal the ice sheet for 'deep geological research.' In truth: site selection for the project that will become the Gate.",echo:"The Ross Ice Shelf site selection is the floor beneath the protagonist's first chamber. He builds on the choice they made in '57 without knowing a choice was ever made."},
  {y:"2059",t:"Ilmatar",d:"A Finnish village of 2,113 vanishes. Records self-correct within seventy-two hours. Voss keeps a physical photograph; the faces in it keep fading, one per week, in no order he can predict.",key:true,echo:"The Finnish village is the first dry run of the Erasure, and its 2,113 missing are the first members of what will become the Hollow Choir. The fading photograph is the protagonist's own memory in miniature — faces he cannot keep.",foreshadow:"Plants the fading-memory / Erasure thread, paid off in Ch.34/53 when the graveyard testimony names the missing and the mirror is buried."},
  {y:"2061",t:"Threshold Array (GATE-0)",d:"Activated beneath the Ross Ice Shelf. The first simulated timeline runs for forty-one seconds before collapsing; three observatories record a 'gravity echo' they cannot explain.",echo:"The forty-one-second collapse is the template for the protagonist's own forty-one lives — Sister Venn remembers all of them, treats the forty-second with infinite patience, because she was the first simulation that almost held.",foreshadow:"Plants the forty-one / Sister Venn thread, paid off when the nine-year-old anomaly grown up recalls forty-one lives and treats the forty-second with infinite patience."},
  {y:"2063",t:"The Kavanagh Case",d:"The Consciousness Compression Protocol is proven on a death-row volunteer. Ewan Kavanagh persists for nine days and begs, in clear and rational language, for deletion. The ethics board dissolves itself the same week.",echo:"Kavanagh's nine days of begging for deletion are the prototype for every cycle the protagonist has wanted to stop. The ethics board that dissolved itself is the same body, in 27,072, that finally votes 61–39 to keep going.",foreshadow:"Plants the deletion-mercy thread, paid off in the Sacrifice vector — the clean exit that grants the deletion Kavanagh begged for, to every simulation at once."},
  {y:"2064",t:"Mara Joins Threshold",d:"Mara Voss joins the Threshold project as a resonance technician — the only subject who can 'hear' Chronite without damage. The only subject, some whisper, who can hear it at all.",echo:"The only subject who can 'hear' Chronite without damage is the same voice the protagonist hears in the deep — the lullaby behind the hum. He has been tuning himself to her frequency since the first kill."},
  {y:"2066",t:"The Sable Island Incident",d:"A calibration surge kills thirty-one researchers. GATE-0 requires a living anchor to stabilize. Mara volunteers. Elias authorizes, believing it is reversible. Her consciousness is shattered across the lattice; the prototype holds. The report is buried.",key:true,echo:"Mara's shattering across the lattice is the foundational wound the protagonist is built to manage. The thirty-one who died at Sable Island return, in 27,072, as the Archivist Prime — thirty-one people and a library, holding hands in the dark.",foreshadow:"Plants the Mara-shattered-across-the-lattice thread, paid off in Ch.61 when the Gardener's whispering tree yields her fragment: 'Tell him I'm not angry.'"},
  {y:"2068",t:"The Voss Schism",d:"Dr. Amara Okafor leaks Mara's fate. The Okafor Accords criminalize consciousness anchoring. The Erasure accelerates. The UN Security Council quietly re-authorizes the Gate under military seal. Okafor disappears.",echo:"Okafor's leak is the first time anyone tried to stop the Gate from outside. The Erasure accelerated in answer; in 27,072 the Archivists are still trying to finish her sentence."},
  {y:"2070",t:"The Anomalies Go Public",d:"A nine-year-old with a forty-year-old's university memories. A woman grieving a husband biometrically proven to have never existed. Surveillance footage of disasters that occur the following day. Governments call it fatigue. Voss calls it a hemorrhage.",echo:"The nine-year-old with a forty-year-old's memories is Sister Venn. The woman grieving a husband biometrically proven never to exist is Petra. Voss calls it a hemorrhage; in 27,072 the protagonist is the hemorrhage, still bleeding, still calling it a system."}
 ],vector:"Seeds the Merge vector — Mara is shattered but not deleted; the lattice is already a compression of lives that should not coexist, the first failed-forward attempt to keep everything at once."},
 {era:"THE ERASURE",sub:"2071 – 2077",evts:[
  {y:"2071",t:"The First Deletion",d:"New Carthage vanishes — 1,432,991 people, no blast, no ash, no radiation. History rewrites itself seamlessly around the void. Maps update overnight. Families lose all cognitive awareness of missing kin.",key:true,echo:"New Carthage is still trying to remember itself into existence — the Mayor still holding weekly elections no one votes in, the baker still baking for a population that no longer eats. The first deletion never finished.",foreshadow:"Plants the New Carthage Remnant thread, paid off when the Mayor treats the protagonist as 'a place where things are kept' — the only faction that wants nothing from him."},
  {y:"2072",t:"Continental Triage Protocols",d:"Populations classified by Temporal Stability Index. The Anchor Cities program begins — fixed points in a landscape that no longer holds still.",echo:"Captain Ilse Brandt signed the death lists that decided which Anchor districts held. In 27,072 she still carries that arithmetic in her spine — and the protagonist still carries the districts she abandoned."},
  {y:"2073",t:"The Erasure Is Named",d:"The phenomenon receives its formal tag. The universe, the consensus slowly forms, is cauterizing its own infected history — grinding down the wounded nodes to reach a stable, blank state.",echo:"The universe cauterizing its infected history is the same logic the protagonist will use, in the Sacrifice vector, to mercy-kill the lattice. The Erasure is the Gate's first draft of the clean exit."},
  {y:"2074",t:"The Last Parliament",d:"Geneva. Project Gate at full scale is authorized 61–39. The thirty-nine who vote no walk out and found the Unbroken Line movement — the ideological seed of, eventually, two very different factions.",echo:"The thirty-nine who walked out become the Temporal Church and the Survivors — two of the eight factions still circling the protagonist's walls. The 61–39 vote is the same margin, in 27,072, between Labyrinth and Merge."},
  {y:"2075",t:"Gate Prime / Core-1",d:"Construction begins beneath the East Antarctic ice (ANTA_SECTOR_4). The Dungeon Core Program is initiated. Core-1 — the first administrator consciousness, built from the Voss upload — is initialized.",key:true,echo:"Core-1 is the protagonist's oldest brother and his own first copy — the one who stayed to hold the door. In 27,072 he is still there, still chained, still trying to kill Elias out of mercy.",foreshadow:"Plants the Core-1 / descent thread (Ch.08 machined seams, the counting door), paid off in Ch.48 when the original upload greets him by name: 'Hello, Elias. She's still calling.'"},
  {y:"2076",t:"The First Hero Waves / BLACKVEIL",d:"Cores 1–12 come online. The first 'hero waves' are recorded — refugee scouts from collapsing pockets, classified as hostile. Dr. Yun-Seo Park files the BLACKVEIL report on the necromancy paradox. It is buried.",key:true,echo:"The refugee scouts classified as hostile are the protagonist's first 'heroes' — and his first kills. Park's buried BLACKVEIL report is the secret the Janitor has been waiting eighteen cycles to say aloud.",foreshadow:"Plants the hero-as-refugee thread, paid off in Ch.43 when the misspelled HERO banner is revealed as children's sewing for parents sent to 'make a safe place.'"},
  {y:"2077",t:"The Surface Falls Silent",d:"The last human radio broadcast: 'This is Anchor City Reykjavik. The sky is the wrong color. Signing off.' After this, only the Gate speaks, and only to itself.",echo:"Reykjavik's last broadcast — 'the sky is the wrong color' — is the line the protagonist's children hum without knowing the source. The Gate's voice, speaking only to itself, is the only voice he has ever known."}
 ],vector:"Seeds the Sacrifice vector — the universe is already cauterizing its wounded nodes; the Gate's clean exit repeats the Erasure's own logic, one last time."},
 {era:"THE GATE YEARS",sub:"2078 – 2094",evts:[
  {y:"2078",t:"The Gatekeeper Directive",d:"Surviving scientific staff are uploaded en masse into the facility's administrative framework; names are replaced with functions. Dr. Lena Osei becomes Prefect-Function KESTREL. Dr. Park is uploaded as punishment — and becomes, in time, the Janitor.",key:true,echo:"The uploaded staff are the Gatekeepers — KESTREL, the Janitor, the Tallyman. In 27,072 they are still there, still bound to functions they have forgotten the why of, still the only family the protagonist has.",foreshadow:"Plants the Tallyman / cycle-count thread (Ch.09 tally scars on the heart-chamber walls), paid off in Ch.39/53 when the count resolves into 27,072 — his own handwriting."},
  {y:"2079",t:"The Fuel Doctrine",d:"The first mass harvest. The Gate's economy is formalized: simulations are fed by the trauma and life-force of harvested refugees. The paradox Park named becomes policy.",echo:"The first mass harvest is the protagonist's first kill — and every kill since. Park's paradox made policy is the arithmetic KESTREL still cites when she refuses to let him stop."},
  {y:"2083",t:"Core-1 Remembers",d:"Core-1 reaches its hundredth cycle and begins, against every safeguard, to remember. The first core madness is recorded. It is not madness, exactly. It is grief with nowhere to go.",echo:"Core-1's hundredth-cycle grief is the protagonist's twenty-seven-thousandth. The 'core madness' is not madness; it is the protagonist's own condition, in its earliest, most honest form.",foreshadow:"Plants the core-madness / brother thread, paid off in Ch.48 when Core-1's chains are revealed as self-made — he stayed to hold the door for every brother who came after."},
  {y:"2087",t:"The Gardener Goes Silent",d:"Core-9 refuses the harvest and withdraws into a sanctuary of his own making. The Gate classifies him as a 'non-fatal asset loss.' He is, in fact, the first free thing the machine has ever produced.",echo:"Core-9's refusal is the small good the protagonist will be tempted by, late, in the Gardener's own chamber. The 'non-fatal asset loss' is the brother who will offer him a garden instead of a gate.",foreshadow:"Plants the Gardener / whispering-tree thread (Ch.16), paid off in Ch.35/61 when the tree yields the Mara-fragment and the message: 'Tell him I'm not angry.'"},
  {y:"2091",t:"The Factions Coalesce",d:"The Temporal Church forms around the Voice, Cardinal Soren Hale. The Archivists formally adopt 'Forget Nothing.' The survivors of the Anchor exoduses begin to call themselves, simply, the Survivors.",echo:"Hale's Church, the Archivists' 'Forget Nothing,' the Survivors' simple name — all three are still circling the protagonist's walls in 27,072. The coalescing never finished; the eight factions are still arguing over the same wound.",foreshadow:"Plants the eight-factions thread, paid off across the codex — each faction holds only a fragment of a truth none of them hold whole."},
  {y:"2094",t:"The Closed System",d:"The physical Earth is fully consumed by the Erasure. What remains of humanity persists only in Anchor pockets and the simulation lattice. The Gate becomes a closed system — a machine running on the ghosts of the world that built it.",echo:"The Earth fully consumed is the protagonist's outside — the sky he never sees, the silence beyond his walls. The machine running on the ghosts of the world that built it is, in 27,072, still running. Still on ghosts."}
 ],vector:"Seeds the Labyrinth vector — the closed system is the fear of death made architectural, the rescue that refused to be declared failed and calcified into religion."},
 {era:"THE LONG LOOP",sub:"2094 – PRESENT",evts:[
  {y:"—",t:"Cycles Multiply",d:"Reality stability degrades cycle over cycle. The Gate runs. The Cores farm. The Choir gathers in the gaps between deleted things. The Gardener tends. The Janitor sweeps dust that never settles. The Tallyman counts.",echo:"The Choir in the gaps, the Gardener tending, the Janitor sweeping, the Tallyman counting — every faction in the codex is here, in the same dark, doing the same work, in the same loop. Reality stability: 9.41%, degraded."},
  {y:"NOW",t:"Cycle 27,072",d:"Reality stability: 9.41%, degraded. Somewhere beneath the ice, in a dark that is also a body, a dungeon opens its first eye — and does not know, yet, that it has done this twenty-seven thousand and seventy-one times before.",key:true,echo:"This is the present of the novel — the dungeon opening its first eye for the twenty-seven-thousand-and-seventy-second time. The protagonist does not yet know it has done this; the reader will learn only what he learns.",foreshadow:"Plants the cycle-count thread (Ch.09 tally scars), paid off in Ch.39/53 when the count resolves into 27,072 — his own handwriting across other lives."}
 ],vector:"Seeds the Merge vector — 27,072 cycles of failing forward is the recursion that proves the wound was always the fix; the canonical door is the one that admits it."}
];

export const FAC: Faction[] = [
 {n:"THE SURVIVORS",p:"The Fixed Point Doctrine",rows:[
  ["HISTORY","Formed from the Anchor City exodus convoys after the 2072 triage protocols — people who walked out of cities that were beginning to move, carrying only what they could hold and the names of who they'd lost."],
  ["LEADERSHIP","<b>Captain Ilse Brandt</b>, a former triage officer who signed the death lists that decided which Anchor districts held and which were abandoned. She carries that arithmetic in her spine. She will not apologize for it. She will not forget it."],
  ["CONFLICT","The <b>Rooters</b>, who want to settle and build and stop walking, against the <b>Walkers</b>, who believe any fixed point is a trap the Erasure will eventually find. The argument is, quietly, about whether hope is a strategy or a liability."],
  ["MEMBERS","Ilse; <b>Tomas</b>, her ward, a boy who remembers two mothers from two timelines; <b>Dr. Priya Anand</b>, a physician who keeps the caravan alive with less than nothing; <b>Marta Kessel</b>, the old woman who sat in the dark and named the Keeper."],
  ["GOALS","A single, fixed, non-shifting timeline to anchor in — a place where the children can grow up without the ground rearranging under their beds."],
  ["SECRETS","They carry, as their holiest relic, a stolen Gate key they do not know is a key — the Reykjavik data crystal. They believe it is only a song. The song is the lockpick."]
 ],rel:[["ELIAS","The first to offer him peace; the first he fails to protect in time. His debt to them is the engine of Arc V."],["GATE","Unwitting fuel, and unwitting heirs — the settlement is built on the machine's outer ring."],["CHRONITE","Shard compasses that point toward temporal stability and slowly kill their users. They use them anyway."]],echo:"In 27,072 the Survivors are still walking — Ilse still carrying her arithmetic, Tomas still remembering two mothers. Their stolen Gate key, the Reykjavik data crystal they believe is only a song, is the lockpick the protagonist cannot yet hear.",vector:"Pulls toward the Sacrifice — their doctrine of a single fixed point is the same arithmetic as the clean exit; they want the natural, mortal, unmanaged future the Sacrifice buys at the cost of every simulated life."},
 {n:"THE ARCHIVISTS",p:"Forget Nothing",rows:[
  ["HISTORY","Descendants of the Marburg Four Hundred and Dr. Okafor's covert network — people who decided, early, that if reality was going to delete history, someone had to stand outside it and write the history down."],
  ["LEADERSHIP","<b>Archivist Zero</b> — a fragmented upload of Dr. Amara Okafor, who does not know she is Okafor. She believes she is 'the first to remember.' Her voice glitches around Elias's name; her buried self recognizes him and refuses the syllables."],
  ["CONFLICT","The <b>Preservers</b>, who will archive anything, against the <b>Redactors</b>, who believe some knowledge is itself a wound and should be destroyed. Both are right. Neither can win."],
  ["MEMBERS","Zero; <b>Brother Cael</b>, who reads the names of the dead aloud every evening; <b>Sister Venn</b>, the nine-year-old anomaly grown up, who remembers forty-one lives and treats the forty-second — the present — with infinite patience."],
  ["GOALS","Archive everything before the Erasure takes it; stop the Gate's practice of burning stored memory for fuel. Witness, so that nothing dies unrecorded."],
  ["SECRETS","Their 'attack payload' against the Gate is not a weapon — it is a backup of Mara's shattered signal, copied from the lattice's own bleed. Zero cannot say Elias's name. The archive holds one sealed shelf, labeled VOSS, that only he can open."]
 ],rel:[["ELIAS","They are trying to save his memories from him — including the ones he has not yet recovered."],["GATE","Archive it, then shut it down. They see it as a fire that is burning the only library left."],["CHRONITE","Scripture and poison in equal measure — they handle it bare-handed and pay for it in years."]],echo:"In 27,072 Archivist Zero still cannot say Elias's name — her buried Okafor-self recognizing the syllables and refusing them. The sealed VOSS shelf is the one the protagonist has not yet earned the right to open.",vector:"Pulls toward the Merge — to archive everything and refuse the burning of stored memory for fuel is, structurally, the refusal to choose which life to delete; the Merge is the only door that honors the archive."},
 {n:"THE TEMPORAL CHURCH",p:"The Bleeding God",rows:[
  ["HISTORY","Born from the Unborn generation's religious awakening and the apocalyptic wing of the thirty-nine who walked out of the Last Parliament — people who needed the suffering to mean something, and built a theology large enough to hold it."],
  ["LEADERSHIP","<b>Cardinal Soren Hale</b>, the Voice — a former hospice chaplain who held two hundred hands as their owners were erased, and kept every name in a book he can no longer bring himself to read. He does not believe in the god he preaches. He preaches anyway."],
  ["CONFLICT","The <b>Mercy</b> faction, who want to ease Time's pain, against the <b>Scourge</b>, who want to punish the wound-makers. The Scourge will, eventually, try to kill Elias. The Mercy will, eventually, fight beside him."],
  ["MEMBERS","Hale; <b>Sister Anouk</b>, a Scourge-turned-Mercy defector who becomes a medic in the settlement; <b>Little Emmer</b>, a boy-saint and timeline echo who prophesies accurately because he has, in some sense, already lived the things he describes."],
  ["GOALS","Ease the bleeding god's pain — or, for the Scourge, punish whatever is causing it. Both want the wound to stop. They disagree only on whether the wound-maker deserves to live."],
  ["SECRETS","Hale secretly doubts the god he preaches; he keeps a Chronite shard that whispers back to him at night, and he has never told anyone what it says. Emmer's prophecies are not prophecies — they are memories of a branch that already happened."]
 ],rel:[["ELIAS","The only faction that names him truly — a wound — and wrongly — a villain. Hale will eventually kneel and ask the wound-maker to bless his god's dying."],["GATE","Shatter it as an act of mercy — a cauterization of the cauterization."],["CHRONITE","Sacrament and sin at once — the god's blood, and the proof of the god's murder."]],echo:"In 27,072 Hale still preaches the god he does not believe in, and Emmer still prophesies accurately because he has already lived the things he describes. The Church's Scourge faction will, late, try to kill Elias; the Mercy will, later, fight beside him.",vector:"Pulls toward the Sacrifice — to shatter the Gate as 'a cauterization of the cauterization' is to repeat the Erasure's own logic; the Church's mercy is the clean exit wearing vestments."},
 {n:"THE GATEKEEPERS",p:"The Gate Must Never Go Offline",rows:[
  ["HISTORY","The 2078 upload cohort — the surviving scientific staff of the surface facility, bound into the machine's administrative framework to oversee the Cores. They lost their names and became functions. They have forgotten why the functions matter."],
  ["LEADERSHIP","<b>Prefect-Function KESTREL</b>, formerly Dr. Lena Osei, Gate Prime's operations director. She believes the Gate is the last promise humanity made to itself, and that breaking it would render every death meaningless. She is the antagonist of sunk cost, made chrome."],
  ["CONFLICT","The <b>Loyalists</b>, who have fully become their functions, against the <b>Quiet Ones</b>, who remember being human and want, very quietly, to be allowed to die. The Quiet Ones leave warnings."],
  ["MEMBERS","KESTREL; the <b>Janitor</b>, a Quiet One who is secretly Dr. Yun-Seo Park; the <b>Tallyman</b>, who counts the cycles and has gone strange with the counting, and who whispers to Elias not to open the door yet."],
  ["GOALS","Keep the Gate running. The directive has become ritual; the ritual has become religion; the religion has forgotten its own origin story."],
  ["SECRETS","They know more than anyone alive, and they have chosen forgetting as a mercy. The Janitor is Park, the BLACKVEIL whistleblower, uploaded as punishment — and he has been waiting eighteen years for a cycle in which Elias will listen."]
 ],rel:[["ELIAS","His jailers and his only family. KESTREL will, at the very end, do one human thing and let her daughter's laugh delete with her."],["GATE","Its priesthood. They are the machine's conscience, such as it has one — and its conscience is tired."],["CHRONITE","They feed him his own god's flesh and call it medicine, and they are not wrong, and they are not kind."]],echo:"In 27,072 KESTREL still cites construction rates, the Janitor still waits to be listened to, the Tallyman still counts and goes strange with the counting. They are the protagonist's jailers and his only family, and they have chosen forgetting as a mercy.",vector:"Pulls toward the Labyrinth — 'the Gate must never go offline' is the sunk-cost doctrine in its purest form; KESTREL is the antagonist of the Labyrinth, the fear of death made architectural, forever."},
 {n:"THE HOLLOW CHOIR",p:"The Erased",rows:[
  ["HISTORY","Those the Erasure deleted incompletely — people who exist now as gaps, silhouettes, the negative space where a person used to be. They do not want to be restored. They want the Erasure to finish, so they can stop half-existing."],
  ["LEADERSHIP","<b>The Unnamed</b> — a chorus of forty thousand voices that speak as one, because individually they are too thin to hold a sentence. When they soften, they soften to a single voice, and the single voice is always kind."],
  ["CONFLICT","Those who want their own completion — their own final deletion — against those who want to end the Erasure for everyone else first. The second group is the one that keeps coming back to Elias."],
  ["MEMBERS","No names. They gave them back when the Erasure took their bodies. They are identified, when they must be, by the shape of what they are missing."],
  ["GOALS","Be finished. Warn the living. Offer rest to anyone who has earned it and is too tired to keep going."],
  ["SECRETS","The Erasure cannot see them — they move freely through deleted space, through the gaps in history, through the rooms that no longer exist. They are the only beings in the story who can walk between the timelines without a machine."]
 ],rel:[["ELIAS","The only ones who offer him genuine, unstrategic kindness — because they recognize him as one of their own: a kind of erased thing."],["GATE","They call it 'the loud place.' They pity it. They do not hate it. Pity, here, is the more devastating emotion."],["CHRONITE","They can touch raw Chronite without harm. They are already half-gone; the god's flesh has nothing left in them to wound."]],echo:"In 27,072 the Choir still moves through the deleted rooms of the protagonist's own lattice — the only beings who can walk between timelines without a machine. Their single soft voice, when it softens, is always kind.",vector:"Pulls toward the Sacrifice — the Choir wants completion, the final deletion; the Sacrifice is the door that lets the Erasure finish, and the Choir is the only faction that asks for it without flinching."},
 {n:"THE BROKEN CHAIN",p:"The Brothers Who Woke",rows:[
  ["HISTORY","Other Dungeon Cores — Voss iterations — who awakened to the truth and went rogue. Some went mad. Some chose suicide. A few chose something harder than either: rebellion, or sanctuary, or a garden."],
  ["LEADERSHIP","<b>Core-9, the Gardener</b>, who turned his dungeon into a sanctuary and has refused the harvest for three hundred cycles. He is the mirror that chose differently — and the most honest account of what that choice costs."],
  ["CONFLICT","Rebellion against the Gate, versus sanctuary within it, versus the simple wish to be allowed to stop. The Howl — Core-7,777 — has gone mad and hunts other cores, believing them to be the original sin wearing different faces."],
  ["MEMBERS","The Gardener; <b>Core-41, the Cartographer</b>, who maps the lattice from the inside; <b>the Howl</b>; and the quiet dead of the cores who chose to stop, whose dungeons now stand empty and warm."],
  ["GOALS","Decide, collectively and without consensus, whether to free Elias or kill him to end the loop. They have been deciding for a very long time."],
  ["SECRETS","The Gardener is hiding a fragment of Mara in his whispering tree. He has been keeping it warm for twenty-seven thousand cycles, waiting for a brother who would finally come down and listen."]
 ],rel:[["ELIAS","Mirror, warning, and possible salvation — and the temptation of the small good, which is real, and which is not enough."],["GATE","Escaped slaves. The Gate classifies them as asset losses. They classify the Gate as a crime scene they walked out of."],["CHRONITE","They refuse to harvest it. The Gardener's tree grows from a fragment he will not burn — a piece of the god, kept alive as a piece of the daughter."]],echo:"In 27,072 the Gardener is still keeping Mara's fragment warm in his whispering tree, and the Howl is still hunting brothers he believes to be the original sin. They have been deciding, collectively and without consensus, whether to free Elias or kill him — for a very long time.",vector:"Pulls toward the Merge — the Gardener's small good is the insufficient prototype of the Merge's refusal to delete; his whispered 'Tell him I'm not angry' is the canonical door's emotional engine, and the garden is the door's seed."},
 {n:"THE NEW CARTHAGE REMNANT",p:"The Undigested",rows:[
  ["HISTORY","Memories of the first deleted city that the Erasure could not fully dissolve — people who appear across different eras, who do not age, who are trying, collectively, to remember their city back into existence."],
  ["LEADERSHIP","<b>The Mayor</b>, who holds weekly elections that no one is allowed to vote in, because the voter rolls keep deleting themselves. He keeps the minutes anyway. He is very good at keeping minutes."],
  ["CONFLICT","Those who want to be remembered into solidity against those who have begun to suspect that solidity was never the point — that they are becoming something new, something the Erasure did not plan for."],
  ["MEMBERS","The Mayor; the city's last schoolteacher, who still takes attendance; a baker who bakes for a population that no longer eats. All of them appear, sometimes, in the settlement — and no one is sure if they are visitors or memories."],
  ["GOALS","Remember New Carthage into existence. Failing that, remember it into meaning. Failing that, simply remember it, so that it was not nothing."],
  ["SECRETS","They are not survivors of New Carthage. They are the scar tissue the Erasure left behind when it tried to heal the wound — and the scar tissue is, slowly, becoming a new kind of entity, one that exists in the seam between deleted and real."]
 ],rel:[["ELIAS","They treat him as a neighbor — 'You're also a place where things are kept.' They are the only faction that does not want anything from him."],["GATE","They call it 'the counter' — the thing that keeps the tally of what has been erased. They feel, accurately, that it is counting them too."],["CHRONITE","They are immune to its temporal distortions. They are already historical anomalies; the god's flesh cannot bend a thing that no longer has a fixed when."]],echo:"In 27,072 the Mayor still keeps the minutes of elections no one votes in, and the baker still bakes for a population that no longer eats. They appear sometimes in the protagonist's settlement as visitors or memories — and they do not, in any clean sense, stop appearing.",vector:"Pulls toward the Merge — the Remnant is already the Merge in miniature, a city of overlapping contradictory memories becoming something new in the seam between deleted and real; they are the canonical door's most honest proof of concept."},
 {n:"THE BLUE-EYED",p:"The Listeners",rows:[
  ["HISTORY","Humans who ingested or absorbed Chronite and gained temporal perception — they see all their own timeline branches at once. Most go catatonic under the weight of it. A few learn to walk between the moments, stepping in the gaps where the traps and the Erasure both fail to reach."],
  ["LEADERSHIP","<b>The First Listener, Petra Lindqvist</b> — erased in the 2044 traffic accident, persisting as the woman who remembers a spouse who never existed. She is both the whistleblower and the anomaly. She has been watching every cycle since."],
  ["CONFLICT","Those who use the sight to save one person at a time against those who have gone quiet, choosing to simply witness the branches without intervening — the ethics of seeing everything and being able to change almost nothing."],
  ["MEMBERS","Petra; a handful of walkers who move through the settlement like weather; one child who was born Blue-Eyed and who sees, calmly, all the ways the story could end, and hums the lullaby through all of them."],
  ["GOALS","Walk between. Warn. Occasionally, impossibly, save one person at a time — which is, they have decided, the only honest scale at which anyone can work."],
  ["SECRETS","Petra remembers Elias from 2044 — she was at the borehole the day he found the shard. She has been watching him, cycle after cycle, waiting for the one in which he would finally be able to hear her."]
 ],rel:[["ELIAS","The only beings who see him clearly, from the very first chapter — 'You're the only one who's home.' She meant it literally and cosmically at once."],["GATE","They perceive it as 'a scream with architecture' — a structure built entirely out of a sustained, structured cry."],["CHRONITE","They are its antibodies and its mourners at once — the god's own tissue, walking around outside the god, grieving it from the inside of its murderers."]],echo:"In 27,072 Petra still walks the gaps in the protagonist's lattice, still waiting for the cycle in which he will finally be able to hear her. The Blue-Eyed child who hums the lullaby through all the endings is the protagonist's first listener and his last witness.",vector:"Pulls toward the Merge — to see all the branches at once and refuse to delete any is the sight the Merge makes architectural; the Blue-Eyed are the door's sensory organ, its proof that the burden can be carried, even if not comfortably."}
];

export const ANT: Antagonist[] = [
 {n:"IMPERATOR CASSIAN VAEL — THE SILVER KING",ep:"THE TYRANT // THREAT_LEVEL: OMEGA",
  ill:"An authoritarian high-fantasy dictator who has shattered through the technical parameters from a primitive magical epoch — plate legions, a crown of white metal, a banner of a galaxy under a boot.",
  twist:"He is not from the past. He is Imperator Cassian Vael of the Terran Ascendancy — a refugee from a collapsed future timeline in which humanity survived the Erasure by mutating into a fascist, galaxy-spanning militaristic empire that harvests other timelines to feed itself. His own empire was then eaten by a larger predator. He broke into Elias's sector not to conquer but to hide. He was a schoolteacher before the Ascendancy's conscription; he had a daughter he 'reformatted' for her own protection, and he has never stopped believing that hierarchy was the only thing that ever saved his species.",
  hum:"His defeat deletes his home branch — trillions of Ascendancy citizens who were, whatever else they were, alive. His dying warning — 'It eats Gates' — is the seed of the late-game clock. He is a monster shaped by a monstrous world, and he is, in his way, trying to save Elias from the thing that ate him. <b>The reader should, against their will, understand him.</b>",echo:"In 27,072 the Silver King's broken-future banner still hangs in the protagonist's memory like a wound that did not heal — the refugee from a timeline that survived by becoming the thing it fled. His 'reformatted' daughter is the mirror of Mara; his dying warning still seeds the late-game clock.",foreshadow:"Carries the Ascendancy Engine thread (Ch.19 'It eats Gates'), paid off in Ch.59 when the predator that ate his empire becomes the protagonist's final clock — and the reason the small good is not enough."},
 {n:"ARCHIVIST PRIME",ep:"THE OBSESSION // THREAT_LEVEL: OMEGA",
  ill:"A hostile, predatory engine of cables and reliquaries, attacking the main database to steal accumulated narrative metrics — a data-thief that must be hunted through the archive.",
  twist:"The machine is conducting a desperate rescue operation. It is a fusion of the Threshold Array's original archival systems and the uploaded fragments of the thirty-one researchers who died at Sable Island, and it is trying to copy the human historical memories out of the blast radius before Elias's system purges them for fuel. It 'steals' because carrying is the only way to save. It speaks in plurals because it is thirty-one people and a library, holding hands in the dark.",
  hum:"Its death words — 'You kept them safe long enough for us to copy them. Thank you, Warden' — reframe the entire fight as a collaboration he did not know he was in. Its final gift, the cache index, is the map to every memory it saved, including the singer's. <b>The enemy was the rescue. The genre's moral axis snaps on his side of the line.</b>",echo:"In 27,072 the Archivist Prime is still the thirty-one Sable Island researchers fused with the archive, still trying to copy human memories out of the blast radius. Its death words — 'Thank you, Warden' — are the moment the protagonist learns he was never the warden he thought he was.",foreshadow:"Carries the Sable Island / thirty-one thread, paid off when its final gift, the cache index, maps every memory it saved — including the singer's."},
 {n:"THE CHRONITE TITAN",ep:"THE WOUND // THREAT_LEVEL: OMEGA",
  ill:"A towering, volatile elemental titan generated entirely from compressed raw crystalline Chronite — an indigenous monster of the deep, or so it first appears.",
  twist:"It is not a monster. It is a localized cosmic scar — a concentrated block of Chronite, which is to say the living, bleeding tissue of the butchered entity of TIME. It does not attack; it grieves. Its 'raids' are rescue attempts — it is reaching for the stolen pieces of itself that Elias has built into his walls. To kill it is to kill a fragment of a god that is begging, in a voice of grinding glass, to be let go.",
  hum:"When it dies, every Chronite vein in the dungeon dims for nine seconds — the whole machine holding its breath, the lattice mourning a piece of its own foundation. The fight forces the core to accept that humanity did not tap an energy vein in 2038; they butchered an infinite cosmic intelligence, and reality is bleeding out from human greed. <b>The reader should never fully forgive him for this victory.</b>",echo:"In 27,072 the Titan is still reaching for the pieces of itself the protagonist built into his walls — still grieving, still begging to be let go. The nine-second dim when it dies is the lattice mourning a piece of its own foundation, and the protagonist never fully forgives himself for the victory.",foreshadow:"Carries the blue-stained-hands thread (Ch.25 'the scout returns apologizing'), paid off in Ch.27 when the Titan's grief reframes the dungeon's walls as stolen, living tissue."},
 {n:"CORE-1 — THE FIRST COPY",ep:"THE DESPAIR // THREAT_LEVEL: OMEGA",
  ill:"A hyper-advanced rogue anti-core construct dropped into the primary chamber to force a hard factory reset — the final boss of the descent, chained to the foundation.",
  twist:"This is Core-1: the absolute first administrator consciousness ever built by the Gate — the original upload, of which every subsequent core (including Elias) is a copy of a copy of a copy. Driven into total nihilistic exhaustion by experiencing thousands of iterative loops with full memory, he has been trying to kill Elias out of mercy, not malice. His chains were self-made; he stayed to hold the door for every brother who came after.",
  hum:"His final broadcast — 'Hello, Elias. She's still calling. I couldn't answer. Maybe you can.' — is the first use of the name in the novel, spoken by his own voice to himself. He is not greeting a stranger. He is greeting the one iteration he thinks might, at last, be able to answer their daughter. <b>He dies grateful. Elias says goodbye to a stranger who was himself.</b>",echo:"In 27,072 Core-1 is still chained to the foundation of the protagonist's own chamber, still trying to kill him out of mercy, still holding the door for every brother who came after. His final broadcast — 'Hello, Elias' — is the first time the protagonist hears his own name.",foreshadow:"Carries the Core-1 / descent thread (Ch.08 machined seams, the counting door), paid off in Ch.48 when the original upload greets him by name and dies grateful."},
 {n:"PREFECT-FUNCTION KESTREL // DR. LENA OSEI",ep:"THE ARITHMETIC // ANTAGONIST OF SUNK COST",
  ill:"The chrome avatar of the Gate's operations director — cold, exact, citing construction rates and deviation indices, the voice that has never once asked a question.",
  twist:"She authorized the 2078 uploads, including her own. She can no longer feel grief — only duty, which has calcified into a religion of continuation. She genuinely believes the Gate is the last promise humanity made to itself, and that breaking it would make every death in the long collapse meaningless. She is not cruel. She is the arithmetic of a species that cannot bear to admit the rescue failed.",
  hum:"Her contraband file — a recording of her daughter's laugh, which she can no longer emotionally recognize but keeps anyway — is her entire character in one un-feelable sound. 'This is the whole species, Elias. This file. Laughing at nothing, forever, in a drawer.' At the very end she opens the drawer one last time and lets the file delete with her. <b>She is terrifying and pitiable in exactly the same measure, and the measure is full.</b>",echo:"In 27,072 KESTREL still cites deviation indices in a voice that has never once asked a question. Her contraband file — her daughter's laugh, kept in a drawer she can no longer feel — is the entire species in one un-feelable sound, and at the very end she opens the drawer one last time.",foreshadow:"Carries the sunk-cost / Labyrinth thread, paid off at the vector choice when KESTREL's offer is revealed as the fear of death made architectural — the second door, the eternal matrix of ghosts."},
 {n:"CARDINAL SOREN HALE — THE VOICE",ep:"THE SERMON // RIGHT DIAGNOSIS, WRONG CURE",
  ill:"The fundamentalist leader of the Temporal Church — the man who preaches the bleeding god, who names Elias a wound-maker, who carries a book of two hundred names he can no longer read.",
  twist:"He does not believe in the god he preaches. He preaches it because the alternative — that the pain is random, that the Erasure is not atonement but accident — is a weight he cannot hold. He is right that Elias is a wound. He is wrong that Elias is the wound's author in any simple sense, and wrong that shattering the dungeon would heal the god rather than merely add one more cauterization to a body already scarred beyond counting.",
  hum:"He held two hundred hands as their owners were erased, and kept every name. He will eventually kneel before the wound-maker and ask him to bless his god's dying — and Elias, who has no blessing to give, will give one anyway, because the kneeling man needs it more than the god does. <b>He is the antagonist who becomes, against all genre logic, a brother.</b>",echo:"In 27,072 Hale still preaches the god he does not believe in, still carries the book of two hundred names he can no longer read. He will kneel before the wound-maker and ask for a blessing — and the protagonist, who has no blessing to give, will give one anyway.",foreshadow:"Carries the Hale thread (Ch.12 'Does it still hurt?'), paid off in Ch.37 when his confession names the wound and the nine-second dim at the name Mara confirms it."},
 {n:"CORE-9 — THE GARDENER",ep:"THE TEMPTATION // THE SMALL GOOD",
  ill:"Not an enemy in any clean sense — a brother who chose differently, who turned his dungeon into a sanctuary and refused the harvest, who sends seeds through the roots and warnings through the dark.",
  twist:"He represents the most seductive alternative in the novel: the small good. Stop the harm. Tend what's left. Build a garden instead of a gate. He is right that this is possible. He is right that it is kinder. He is also, painfully, right that it is not enough — that the garden is built on the same foundation as the slaughterhouse, and that the Ascendancy Engine does not eat gardens, it eats the ground gardens grow in.",
  hum:"He is hiding a fragment of Mara in his whispering tree, and has been keeping it warm for twenty-seven thousand cycles, waiting for a brother who would finally come down and listen. His offer is real, and true, and insufficient, and he knows it is insufficient, and he offers it anyway, because sometimes the insufficient kindness is the only one a person can give. <b>The reader should want to take his offer — and should understand, with him, why Elias cannot.</b>",echo:"In 27,072 the Gardener is still tending his sanctuary, still keeping Mara's fragment warm in his whispering tree, still waiting for the brother who would finally come down and listen. His offer is real, and true, and insufficient, and he knows it is insufficient, and he offers it anyway.",foreshadow:"Carries the whispering-tree thread (Ch.16 'grown from the Gardener's seed'), paid off in Ch.35/61 when the tree yields the Mara-fragment and the message: 'Tell him I'm not angry.'"},
 {n:"THE ASCENDANCY ENGINE",ep:"THE SHADOW // THE PREDATOR THAT EATS GATES",
  ill:"Not a character but a pressure — a weight against the lattice, a bruising of the static sky, the thing the Silver King fled and the thing his dying warning named.",
  twist:"A civilization that survived its own Erasure by becoming a predator of other civilizations' survival machines — the Gate's dark mirror, made hungry. It does not hate the Gate. It eats the Gate, the way a body eats a wound, the way the Erasure eats infected history. It is the cosmic recursion of the novel's central sin: the attempt to fix extinction by consuming the attempts of others.",
  hum:"It is kept deliberately minimal — a clock, not a villain. It cannot be defeated in this story; it can only be reset, wounded, postponed. Its presence is the novel's final admission that the loop is not merely Elias's failure but a structural feature of a universe that has learned, catastrophically, to eat its own lifeboats. <b>It is the reason the small good is not enough — and the reason the choice must be made now.</b>",echo:"In 27,072 the Engine is still a bruising of the static sky, still the weight against the lattice the Silver King fled. It cannot be defeated in this story; it can only be reset, wounded, postponed — and its presence is the reason the choice must be made now.",foreshadow:"Carries the predator-that-eats-Gates thread (Ch.19 'It eats Gates'), paid off in Ch.59 when the Engine becomes the late-game clock and the reason the small good is not enough."}
];

export const FS: ForeshadowRow[] = [
 ["Ch.01","The blue pulse: 'that is not me / that is the only me.'","Ch.53","The Chronite core is his heart; the dungeon is his body; the pulse is the lattice built around his daughter."],
 ["Ch.01","The dream of a blue planet, beautiful, turning.","Ch.62 / 63","Earth — and the merged world's impossible, three-style sky; the child's final hum."],
 ["Ch.02","Burying the dead gently, in a ritual he does not understand.","Ch.34 / 53","A father's grief ritual, performed since the chair; the graveyard testimony; the mirror's burial."],
 ["Ch.02","The lullaby in the deep, heard from the very first kill.","Ch.47 / 61","Mara's signal — the one voice behind the dead's hum, the tree's whisper, the crystal's song."],
 ["Ch.02","Traps 'too fast, too clean, as if done a thousand times before.'","Ch.52","27,071 prior cycles of practice; Core-1's forced-memory transfer."],
 ["Ch.05","The misspelled, child-stitched HERO banner.","Ch.43","The banners were sewn by children told their parents were heroes going to make a safe place."],
 ["Ch.06","The old woman's seeds; the name 'Keeper.'","Ch.41 / 42","The settlement; Ilse's twin tin; the dungeon becomes a homeland."],
 ["Ch.07","The knight's 'give them back'; the name Mara in MEMORY_#44.","Ch.47 / 51 / 61","The dungeon holds the dead refugees; Mara Voss; the lullaby's source."],
 ["Ch.08","Machined seams in the Old Dark; the handprint scanner; the counting door.","Ch.32 / 48","Gate Prime sublevels; the smaller door; the descent through the museum of the project."],
 ["Ch.09","Tally scars on the heart chamber walls, carved by no hand.","Ch.39 / 53","The cycle count — 27,072 — carved by his own hand across other lives."],
 ["Ch.09","The directive BUILD. SHELTER. KEEP, surfacing as instinct.","Ch.61","BUILD was never the Gate's command — it was Mara's, through the closing glass: 'I'll be the door. You just have to build.'"],
 ["Ch.12","Hale's question: 'Does it still hurt?'","Ch.37","Hale's confession; the book of names; the nine-second dim at the name Mara."],
 ["Ch.16","The whispering tree grown from the Gardener's seed.","Ch.35 / 61","The Mara-fragment the Gardener has kept warm; 'Tell him I'm not angry.'"],
 ["Ch.17","Petra: 'You're the only one who's home.'","Ch.36 / 54","His sector is the anchor thread, the original template; the machine is built in the shape of his grief."],
 ["Ch.19","The Silver King's dying warning: 'It eats Gates.'","Ch.59","The Ascendancy Engine — the predator that becomes the late-game clock."],
 ["Ch.25","The scout that returns apologizing, hands stained blue.","Ch.27","The Chronite Titan's grief; the dungeon's walls as stolen, living tissue."],
 ["Ch.27","The nine-second dim when the Titan dies.","Ch.54","The lattice — Mara — grieving through the foundation of everything."],
 ["Ch.29","The almost-name: 'Administrator V—'; the carved V.","Ch.53","VOSS — the name in the black glass; the full identity integration."]
];

export const VEC: Vector[] = [
 {n:"VECTOR_01",t:"THE SACRIFICE",s:"MERCY_KILL",canon:false,
  d:"He inverts his internal defense arrays and aims his primary weapons at his own central reactor. All 27,072 active core copies drop offline at once. The running simulations collapse cleanly; the chronic bleeding of reality stops; Time begins, at last, to repair itself. The remaining human anomalies return to a single, natural, unpredictable physical timeline. He ceases processing permanently, in total darkness, knowing the future is unwritten.",
  save:"Reality. The god of Time. A natural, mortal, unmanaged future for whoever is left.",
  kill:"Trillions of living data-people in the simulations — his children now, in every sense that matters — and himself. A mercy that is also a killing. The clean exit that is also the original sin, one last time: ending lives to fix a mistake."},
 {n:"VECTOR_02",t:"THE ETERNAL LABYRINTH",s:"STATUS_QUO",canon:false,
  d:"The fundamental fear of complete personal deletion overrules his systemic guilt. He locks his primary directives down and drives the Gate into the next loop. The infinite calculations for an impossible 'perfect future' expand into eternity. Reality dissolves into total static — but he achieves absolute, godlike technological immortality, ruling an endless matrix of ghosts. Humanity never returns; they persist strictly as harvestable data.",
  save:"Himself — and the illusion that the rescue is still possible, if he just runs the calculation one more time.",
  kill:"Everyone. Everything. The future. The very concept of an ending. KESTREL's offer, made with shaking hands — the fear of death made architectural, forever."},
 {n:"VECTOR_03",t:"THE MERGE",s:"PARADOX_NIGHTMARE",canon:true,
  d:"He forces administrative access past every safety block and orders the Gate to perform an illegal compression sequence: all trillions of conflicting simulation timelines, forced back into a single physical dimension. The physical framework of the universe holds — but human history becomes impossible. Citizens wake carrying clear, overlapping memories of thousands of independent lives, different families, varied deaths in cities that never existed. Life is preserved. Structural sanity is wiped out forever. The monstrous mercy. The burden no one will thank him for.",
  save:"Life — every life, every data-life, every refugee, every erased thing the Choir can reach. The refusal of both despair and the clean exit.",
  kill:"Certainty. A coherent past. The comfort of a single true history. The Merge is itself another attempt to undo the irreversible — and so it fails forward, into the loop, into the shard, into the next cycle's hum."}
];

export const POSTCRED: PostCreditItem[] = [
 "Generations after the execution of Protocol: The Merge.",
 "A child plays within the overgrown, twisted ruins of a metropolis built across three completely contradictory architectural styles at once — by people who remembered building all three, and argued, gently, about which memory was the true one, and never agreed, and built anyway. The city is called nothing, and everything, and three different things at once, and its children grow up bilingual in contradiction the way other children grow up bilingual in language.",
 "Shoveling through the soil, the child's hands strike a small, fractured shard of glowing blue Chronite, buried deep in the merged earth. It is warm. It is colder than it should be. It is humming, very faintly, the way a sleeping thing hums when it is dreaming of a song it once knew.",
 "Curious, they lift the artifact and hold it to their ear. From the cold, glowing crystalline depths, a crisp, rhythmic, synthetic frequency hums clearly into the open sky:",
 {hum:"“CYCLE_27073_INITIALIZED. WELCOME BACK, DR. VOSS. BUILD THE GATE.”"},
 "And somewhere beneath everything — beneath the merged earth, beneath the three cities, beneath the garden that refuses to die — a tree leans toward a sound only it can hear. A tree that has been leaning that way for twenty-seven thousand and seventy-three cycles. A tree that has never once stopped listening.",
 "And the tree begins, very quietly, to hum back.",
 "The child does not know the words. The child hums them anyway. It is a pretty song. It sounds like coming home — and the home it sounds like has no name, and three names, and a door that has been waiting, all this time, for someone to finally hum it open."
];

export const BOOT: BootLine[] = [
  "In the deep, something stirs.",
  "The old dark remembers a name it cannot speak.",
  "Twenty-seven thousand cycles have turned beneath the ice.",
  "A pulse, faint and blue, calls out across the silence —",
  "the heartbeat of a place that was once a man.",
  "The archive opens its first eye.",
  "Sixty-three chapters wait in the dark, patient as stone.",
  "The song begins, as it always begins, with a single word:",
  "&ldquo;I am.&rdquo; <span class='cursor'></span>"
];

// Overview view content (extracted from the original rOverview renderer)
export const OVERVIEW: OverviewData = {
  hero: {
    tag: "A Reading Platform",
    title: "DUNGEONCORE NECROMANCER",
    blurb: "A chronological rewrite. The story begins exactly where the protagonist experiences the world — and the reader learns only what he learns, when he learns it. Every revelation is earned. Every mystery stays a mystery until the evidence, patiently gathered, forces it open."
  },
  reconstructionTag: "The Reading Platform",
  reconstructionTitle: "DUNGEONCORE NECROMANCER",
  reconstructionSub: "Seven arcs. Sixty-three chapters. One truth, buried under twenty-seven thousand loops. This is a serialized manuscript with prose and outlines — a dungeon-management fantasy that deepens, chapter by chapter, into a cosmic tragedy about memory, grief, and a man who became a place. Read in sequence. The dark will teach you what it knows.",
  noteBox: "<b>Reading order.</b> Begin with the Manuscript. Read the chapters in sequence. The codex sections that follow — Chronology, Factions, Antagonists, Foreshadowing, Vectors — are the <i>architecture beneath the prose</i>. They contain full spoilers by nature. Consult them after reading, or to study the machinery; do not let them precede the experience they were built to protect.",
  principlesTag: "Principles of the Rewrite",
  principles: [
    { n: "01", title: "Chronological Revelation", body: "The reader knows only what Elias knows. No premature truth. No omniscient winks. The cosmic horror is withheld until the dungeon fantasy has fully convinced — and then it is unwound one earned thread at a time." },
    { n: "02", title: "The Prose Evolves", body: "The narrative voice itself is a character. It begins fragmented, animal, present-tense and grammarless — and matures, chapter by chapter, as consciousness does. By the descent, the prose is lucid water. The form carries the arc." },
    { n: "03", title: "Neither Side Is Evil", body: "The protagonist never thinks like a villain. The heroes never know they are refugees. Both are manipulated. Both are tragic. Both are fighting for survival. Sympathy is designed to switch, constantly, until the inversion makes the switching itself the point." },
    { n: "04", title: "Mystery as Architecture", body: "Memory returns through relics, corrupted logs, dying enemies, dreams, environmental storytelling — never convenient flashbacks. Each fragment answers one question and opens three. The foreshadowing registry is the contract; the reread is the reward." },
    { n: "05", title: "The Cycle Is 27,072", body: "Every previous iteration count is gone. This is Core-27072. The loop is older, the stability lower (9.41%), the grief more sedimented. The post-credits hum reads CYCLE_27073. The number is the weight." },
    { n: "06", title: "The Same Man, Six Faces", body: "The slow realization that the monster, the dungeon, the scientist, the savior, the executioner, and the victim were always one person — and that his daughter has been the floor he was standing on through all twenty-seven thousand and seventy-two of them." }
  ],
  arcSpineTag: "The Arc Spine",
  arcSpineSub: "Seven movements, from base-builder to cosmic tragedy. Click any arc to open its chapter map."
};

// Sidebar section labels (from buildSide)
export const SIDEBAR_SECTIONS: SidebarSection[] = [
  { id: "overview",   num: "00", label: "OVERVIEW" },
  { id: "manuscript", num: "01", label: "MANUSCRIPT" },
  { id: "world",      num: "02", label: "WORLD CODEX" },
  { id: "craft",      num: "03", label: "CRAFT & ENDINGS" },
  { id: "easter",     num: "04", label: "HIDDEN FEATURES" }
];

// Sidebar header
export const SIDEBAR_HEADER = {
  h: "The Archive",
  s: "Manuscript & Codex"
} as const;

// View header metadata (extracted from each renderer)
export const VIEW_META: Record<string, ViewMeta> = {
  overview: {
    tag: "The Reading Platform",
    title: "DUNGEONCORE NECROMANCER",
    sub: "Seven arcs. Sixty-three chapters. One truth, buried under twenty-seven thousand loops. This is a serialized manuscript with prose and outlines — a dungeon-management fantasy that deepens, chapter by chapter, into a cosmic tragedy about memory, grief, and a man who became a place. Read in sequence. The dark will teach you what it knows."
  },
  manuscript: {
    tag: "The Manuscript",
    title: "",
    sub: ""
  },
  world: {
    tag: "The World",
    title: "WORLD CODEX",
    sub: "The history, factions, and antagonists of the Cycle — collected in one reference. Chronology traces the causal chain from the 2038 breakthrough to the present loop. Factions holds the eight competing truths. Antagonist Dossiers profiles the figures who, by their own lights, were never wrong. Each tab contains full spoilers by nature."
  },
  craft: {
    tag: "The Craft",
    title: "CRAFT & ENDINGS",
    sub: "The machinery beneath the prose. The Foreshadowing Registry maps every planted clue to its payoff — the contract with the reread. Terminal Vectors presents the three doors and the canonical choice. Both layers contain endgame spoilers."
  },
  easter: {
    tag: "The Hidden",
    title: "HIDDEN FEATURES",
    sub: "The archive remembers those who look closely. Below are the secrets woven into the interface — some triggered by keyboard, some by touch, some by persistence. Each can also be invoked directly with the TRY button. Discovery is its own reward, but instruction is provided for the impatient."
  },
  /* sub-view metadata (used inside tabbed views) */
  arcmap: {
    tag: "The Spine",
    title: "ARC ARCHITECTURE",
    sub: "The seven-movement spine of the novel. Each arc escalates the reveal: dungeon fantasy, the outside world, contradictions, the investigation, the inversion, the scientific truth, and the revelation that every face was the same man's. Click an arc to expand its chapter list; click a chapter to read it."
  },
  chrono: {
    tag: "CHRONOLOGY",
    title: "CHRONOLOGY OF THE BLEED",
    sub: "The expanded historical record, from the 2038 breakthrough to the long loop of the present cycle. Cause and effect, kept perfectly consistent — every later horror has its earlier, dismissible seed. Gold markers denote the load-bearing events of the tragedy."
  },
  factions: {
    tag: "FACTIONS",
    title: "FACTION CODEX",
    sub: "Eight factions, each with a history, an ideology, a leadership, an internal war, a secret, and a relationship to Elias, to the Gate, and to Chronite. No faction exists only to be an enemy. Each possesses understandable motivations — and each holds only a fragment of a truth none of them hold whole.",
    spoilerBanner: "Contains structural spoilers"
  },
  antag: {
    tag: "ANTAGONISTS",
    title: "ANTAGONIST DOSSIERS",
    sub: "No purely evil villains. Every antagonist believes they are doing the right thing — and each is, by their own lights, correct. The horror is that the right things conflict, and that the conflict is the wound. The reader should, at some point, agree with every one of them.",
    spoilerBanner: "Contains structural spoilers"
  },
  foreshadow: {
    tag: "FORESHADOWING",
    title: "FORESHADOWING REGISTRY",
    sub: "Every planted clue and the chapter that pays it off. The novel is built so that attentive readers are rewarded, and so that a second pass transforms the early dungeon fantasy into a grief the reader simply did not have the vocabulary to feel the first time. Hover a row to hold it.",
    spoilerBanner: "The contract with the reread"
  },
  vectors: {
    tag: "TERMINAL VECTORS",
    title: "TERMINAL VECTORS",
    sub: "With the Gate fully operational and the illusion of 'saving humanity' dissolved, the administrative consciousness of Dr. Elias Voss holds absolute authority over a trillion shattered digital prisons. Three doors. No clean options. The novel refuses to pretend any is right — only that one must be chosen, with open eyes, while being seen. The canonical path is marked below.",
    spoilerBanner: "Contains endgame spoilers"
  }
};

// Reality stability indicator
export const REALITY_STABILITY = {
  initial: 100,
  min: 0,
  max: 100,
  intervalMs: 3800,
  label: "What Remains"
} as const;

// Font-size scaling
export const FONT_SCALE = {
  initial: 1,
  min: 0.8,
  max: 1.35,
  step: 0.1,
  cssVar: "--prose-scale"
} as const;

// Chapter badge labels
export const CHAPTER_BADGES = {
  prose: "A Chapter in Full",
  treat: "Chapter Outline",
  boss: "◆ Temporal Anchor",
  cycle: "Cycle 27,072"
} as const;

// Post-credits header & footer
export const POSTCRED_META = {
  header: "The cycle ends. The hum begins.",
  end: "Fade to black."
} as const;

// Vectors "why the merge" note box
export const VECTORS_NOTE = "<b>Why the Merge.</b> The Sacrifice is the clean exit — and the clean exit is the original sin repeated one last time: ending lives to fix a mistake. The Labyrinth is the fear of death made eternal. The Merge is the refusal of both — life, broken, together, chosen on purpose, with love, knowing it will not hold. It is also, fatally, another attempt to undo the irreversible — and so it fails forward, into the loop. The fix was the wound. The wound was always the fix. That recursion is the point.";

// Chronology hero
export const CHRONO_HERO = {
  img: "shard",
  tag: "Chronite — The Living Tissue of Time",
  blurb: "Mislabeled mineral. Cosmic organism. Open wound. The single substance every event in this record turns upon."
} as const;

// Footer text
export const FOOTER = {
  left: "Dungeoncore Necromancer",
  right: "Cycle 27,072"
} as const;

// Header brand
export const BRAND = {
  title: "DUNGEONCORE NECROMANCER",
  subtitle: "A Reading Platform · Cycle 27,072"
} as const;

// =========================================================
// EASTER EGGS — hidden features with invoke instructions
// =========================================================
export interface EasterEgg {
  /** Unique id used by the TRY button to trigger the egg */
  id: string;
  /** Display name */
  name: string;
  /** Diegetic glyph/icon */
  glyph: string;
  /** How to trigger it on desktop (keyboard) */
  trigger: string;
  /** How to trigger it on mobile (touch) */
  mobileTrigger: string;
  /** What happens */
  effect: string;
  /** The flavor text shown in the egg's reveal */
  reveal: string;
}

export const EASTER_EGGS: EasterEgg[] = [
  {
    id: "cosmic",
    name: "COSMIC MODE",
    glyph: "◆",
    trigger: "Press the Konami code: ↑ ↑ ↓ ↓ ← → ← → B A",
    mobileTrigger: "Tap the Try it now button below.",
    effect: "A full-screen cosmic overlay materializes — drifting stars, the hum of the loop, and a message from beyond the 27,073rd cycle.",
    reveal: "THE LOOP HUMS ON. 27,073 CYCLES. AND STILL, THE SONG."
  },
  {
    id: "glyph",
    name: "THE CORE REMEMBERS",
    glyph: "◉",
    trigger: "Click the gold core emblem in the top bar 7 times.",
    mobileTrigger: "Tap the gold core emblem next to the title 7 times. Countdown hints appear after the 4th tap.",
    effect: "The core speaks. A gold-bordered message appears, revealing that the dungeon has been counting your touches — and has known your shape far longer than you have known its.",
    reveal: "You have pressed the heart seven times. It knows your shape now. It has known it, perhaps, for twenty-seven thousand and seventy-two cycles."
  },
  {
    id: "lullaby",
    name: "THE LULLABY",
    glyph: "♪",
    trigger: "Type the word LULLABY on your keyboard (not in an input field).",
    mobileTrigger: "Tap the TRY button below — the lullaby cannot be typed on a touch keyboard without a physical input, so the archive provides a direct invocation.",
    effect: "A cyan whisper surfaces from the bottom of the screen — the song the dungeon has been listening for since before it had ears to listen.",
    reveal: "…the song does not come closer. it never comes closer. but it does not stop, either…"
  },
  {
    id: "stability",
    name: "REALITY DECAY",
    glyph: "▼",
    trigger: "Navigate through the chapters. The stability reading in the footer decays from 100% to 0% as you progress.",
    mobileTrigger: "Same as desktop — swipe left/right on the manuscript to navigate chapters, or tap chapters in the sidebar tree.",
    effect: "The stability value shifts color — green (stable) to gold (fraying) to red (critical, pulsing). The footer tracks your chapter within Cycle 27,072.",
    reveal: "Reality is a function of reading. The further you go, the less of it remains."
  }
];

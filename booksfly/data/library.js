window.BOOKSFLY_DATA = (() => {
  const CATEGORIES = [
    { id: 'all', name: 'All Topics', short: 'All' },
    { id: 'software', name: 'Software & Systems', short: 'Software' },
    { id: 'investing', name: 'Investing & Risk', short: 'Investing' },
    { id: 'thinking', name: 'Thinking & Psychology', short: 'Thinking' },
    { id: 'philosophy', name: 'Philosophy & Stoicism', short: 'Philosophy' },
    { id: 'science', name: 'Science & Complexity', short: 'Science' },
    { id: 'design', name: 'Design & Creativity', short: 'Design' },
    { id: 'history', name: 'History & Society', short: 'History' },
    { id: 'strategy', name: 'Strategy & Craft', short: 'Strategy' }
  ];

  const BOOKS = [
    {
      id: 'b01',
      title: 'Fooled by Randomness',
      author: 'Nassim Nicholas Taleb',
      year: 2001,
      rank: 61,
      hue: 184,
      motif: 'waves',
      topics: ['investing', 'thinking'],
      insights: [
        {
          q: 'In a random world, emotional stability matters more than intelligence.',
          w: 'Understanding randomness reduces overreaction to noise. Emotional steadiness keeps people from making costly decisions during volatile stretches.'
        },
        {
          q: 'Judge a decision by the quality of the process, never solely by the outcome.',
          w: 'A reckless bet can win once and a sound strategy can lose on any single draw. Measuring skill from one result mistakes luck for competence.'
        },
        {
          q: 'History hides the silent graveyard of people who took the exact same risk and vanished.',
          w: 'We read biographies of bold winners and rarely meet the hundreds who used the same playbook and went broke. Survivorship bias inflates how safe risky paths look.'
        },
        {
          q: 'The more frequently you check noisy data, the more pain you will feel.',
          w: 'Checking a portfolio every hour exposes you mostly to random swings rather than signal. Widening your observation window turns daily anxiety into long-term clarity.'
        },
        {
          q: 'Probability is not just how likely an event is, but how much it costs when it hits.',
          w: 'A strategy that wins ninety-nine times and blows up on the hundredth is still ruinous. Payoff asymmetry matters far more than win rate.'
        },
        {
          q: 'Our minds crave clean stories even when reality is governed by chance.',
          w: 'After an unexpected market swing, commentators invent neat explanations within minutes. Confusing hindsight narratives with predictive power sets up the next surprise.'
        },
        {
          q: 'Absence of past disaster is not proof of safety.',
          w: 'A turkey fed every morning for a thousand days gains confidence right before Thanksgiving. Rare tail events invalidate models built only on calm periods.'
        },
        {
          q: 'A small dose of scepticism protects you better than a shelf of forecasts.',
          w: 'Confident predictions feel soothing while hiding fragile assumptions. Asking how an idea could fail keeps you solvent when forecasts miss.'
        },
        {
          q: 'Mild randomness looks orderly, while wild randomness is dominated by single outliers.',
          w: 'Average height barely changes if the tallest person enters a room, yet average wealth leaps if a billionaire walks in. Know which domain you occupy before trusting averages.'
        },
        {
          q: 'The only thing luck cannot take from you is how you carry yourself under stress.',
          w: 'Markets and careers swing outside our control. Dignity, discipline, and measured preparation remain yours regardless of the draw.'
        }
      ]
    },
    {
      id: 'b02',
      title: 'Designing Data-Intensive Applications',
      author: 'Martin Kleppmann',
      year: 2017,
      rank: 1,
      hue: 214,
      motif: 'grid',
      topics: ['software'],
      insights: [
        {
          q: 'Reliability means continuing to work correctly even when parts inevitably fail.',
          w: 'Hardware faults, software bugs, and human mistakes cannot be wished away. Resilient systems isolate faults and recover cleanly instead of assuming perfection.'
        },
        {
          q: 'Tail latency defines what your most active users actually experience.',
          w: 'Median response times look reassuring while the ninety-ninth percentile hides painful stalls. A page that calls five services almost always hits at least one slow response.'
        },
        {
          q: 'Data models shape how you think about a problem long after the first release.',
          w: 'Choosing relational tables, documents, or graphs makes certain queries natural and others awkward. Good engineers pick schemas around real access patterns, not trends.'
        },
        {
          q: 'Every index speeds up reads by making writes do extra work.',
          w: 'Databases offer no free lunch between query speed and ingestion cost. Understanding log-structured trees versus B-trees clarifies why write-heavy workloads behave differently.'
        },
        {
          q: 'Replication lag turns simple assumptions about time into subtle user-facing bugs.',
          w: 'When a user saves a comment and immediately refreshes, reading from a stale follower makes their work seem lost. Read-your-writes guarantees keep the interface trustworthy.'
        },
        {
          q: 'In distributed systems, networks can drop, delay, or reorder any message without warning.',
          w: 'You cannot tell the difference between a crashed server and a stalled network link. Protocols must handle timeouts, retries, and duplicate deliveries safely.'
        },
        {
          q: 'Wall-clock time across machines cannot be trusted to order events.',
          w: 'Physical clocks drift and jump backwards during synchronisation. Logical clocks and sequence numbers establish causality where timestamps lie.'
        },
        {
          q: 'Append-only logs turn messy state mutations into an auditable history.',
          w: 'Treating changes as an immutable stream of facts lets multiple views, caches, and search indexes stay in sync. You can rebuild derived state whenever requirements shift.'
        },
        {
          q: 'Maintainability is where most of the lifetime cost of software actually lives.',
          w: 'Initial development is only the opening chapter. Operability, simplicity, and clean abstractions decide whether a team can still ship safely three years later.'
        },
        {
          q: 'Idempotency makes retries harmless instead of destructive.',
          w: 'Because networks fail mid-flight, clients will resend requests. Designing operations so repeating them produces the same outcome prevents double charges and corrupted records.'
        }
      ]
    },
    {
      id: 'b03',
      title: 'Thinking, Fast and Slow',
      author: 'Daniel Kahneman',
      year: 2011,
      rank: 2,
      hue: 26,
      motif: 'prism',
      topics: ['thinking', 'science'],
      insights: [
        {
          q: 'Your mind defaults to the effortless story unless you deliberately slow down.',
          w: 'Fast intuition leaps to conclusions from fragments of evidence. Slow analytical effort is lazy and only steps in when you notice a clear conflict.'
        },
        {
          q: 'What you see is all there is, so missing information rarely lowers your confidence.',
          w: 'People build crisp judgements from meagre facts without asking what was left out. High certainty often signals a narrow story rather than solid evidence.'
        },
        {
          q: 'Losses hurt roughly twice as much as equivalent gains feel good.',
          w: 'Loss aversion explains why people cling to failing projects and reject fair bets. Framing a choice as avoiding a loss changes behaviour far more than promising a reward.'
        },
        {
          q: 'When faced with a hard question, your brain quietly swaps in an easier one.',
          w: 'Asked whether a candidate will succeed in five years, we answer whether we liked them during the interview. Spotting that mental substitution improves hard decisions.'
        },
        {
          q: 'The first number you hear quietly pulls every later estimate towards itself.',
          w: 'Anchoring works even when the starting number is blatantly arbitrary. In negotiations, recognise the anchor early and reset from independent benchmarks.'
        },
        {
          q: 'We remember an experience mostly by its emotional peak and its ending.',
          w: 'The remembering self ignores how long an event lasted and focuses on the sharpest moment and final impression. Designing strong endings changes how whole journeys are recalled.'
        },
        {
          q: 'Base rates beat vivid anecdotes almost every time.',
          w: 'A dramatic personality sketch can make us ignore how rare a profession or outcome actually is. Start every forecast with the outside statistical view before adjusting for specifics.'
        },
        {
          q: 'Simple checklists and formulas often outperform unaided expert judgement.',
          w: 'Human intuition wobbles with mood, fatigue, and irrelevant cues. Scoring criteria consistently removes noise that experts never realise they introduce.'
        },
        {
          q: 'Easy recall tricks you into thinking an event is common.',
          w: 'Dramatic news stories leap to mind quickly, distorting our sense of everyday risk. Frequency in memory is not frequency in the world.'
        },
        {
          q: 'Running a premortem invites doubt before a project becomes untouchable.',
          w: 'Imagine it is a year from now and your plan failed badly, then write down why. Giving the team permission to voice flaws breaks group overconfidence.'
        }
      ]
    },
    {
      id: 'b04',
      title: 'The Mythical Man-Month',
      author: 'Frederick P. Brooks Jr.',
      year: 1975,
      rank: 4,
      hue: 198,
      motif: 'blocks',
      topics: ['software', 'strategy'],
      insights: [
        {
          q: 'Adding people to a late software project makes it later.',
          w: 'New teammates need training from the very engineers who are already behind, and communication lines grow faster than headcount. Nine women cannot deliver a baby in one month.'
        },
        {
          q: 'Conceptual integrity is the single most important quality in system design.',
          w: 'A product that reflects one coherent set of design ideas is easier to learn and maintain than a patchwork of competing features. Simplicity requires a unified architectural vision.'
        },
        {
          q: 'Plan to throw the first prototype away; you will anyway.',
          w: 'Only after building a working version do the real constraints become obvious. Treating the first pass as a learning vehicle avoids locking early mistakes into production.'
        },
        {
          q: 'Beware the second-system effect when designing a successor.',
          w: 'After shipping a modest first system, designers tend to cram every deferred wish into version two. Restraint matters most when confidence is highest.'
        },
        {
          q: 'How does a project get to be a year late? One day at a time.',
          w: 'Schedules rarely collapse from one grand catastrophe. Small, unremarked slips accumulate quietly until recovery is impossible.'
        },
        {
          q: 'Essential complexity belongs to the problem; accidental complexity belongs to our tools.',
          w: 'Better languages and frameworks strip away accidental friction, yet they cannot erase the inherent difficulty of figuring out what the software must do. No silver bullet removes hard thinking.'
        },
        {
          q: 'Writing down the specification forces fuzzy ideas into the open.',
          w: 'Vague verbal agreement hides contradictory assumptions between teammates. Putting exact decisions on paper exposes gaps while they are still cheap to fix.'
        },
        {
          q: 'Sharp milestones leave no room to confuse effort with progress.',
          w: 'Saying a module is ninety percent complete tells managers almost nothing. Concrete, verifiable deliverables show whether work is truly finished.'
        },
        {
          q: 'Small, sharply focused teams outbuild large committees.',
          w: 'A handful of skilled builders with clear roles spend their hours creating instead of coordinating. Communication overhead is the hidden tax of scale.'
        },
        {
          q: 'Representation is the essence of programming.',
          w: 'Show someone clear data structures and the code almost writes itself. Hiding messy tables behind clever procedures only confuses the next reader.'
        }
      ]
    },
    {
      id: 'b05',
      title: 'Meditations',
      author: 'Marcus Aurelius',
      year: 180,
      rank: 8,
      hue: 38,
      motif: 'columns',
      topics: ['philosophy'],
      insights: [
        {
          q: 'You have power over your mind, not outside events; realise this and find strength.',
          w: 'Traffic, weather, and other people follow their own causes. Focusing your energy solely on your own response removes half of daily distress.'
        },
        {
          q: 'The impediment to action advances action; what stands in the way becomes the way.',
          w: 'Every setback hands you raw material to practise patience, creativity, or honesty. Obstacles stop a rigid plan, yet they sharpen a resilient character.'
        },
        {
          q: 'Waste no more time arguing about what a good person should be; be one.',
          w: 'Endless moral commentary is a subtle way of postponing action. Character shows up in small unglamorous deeds done today.'
        },
        {
          q: 'Your life takes the colour of the thoughts you repeat.',
          w: 'Habitual resentment or envy dyes every ordinary hour grey. Guarding what you dwell on shapes how you feel far more than external comfort.'
        },
        {
          q: 'When you wake up, expect to meet difficult people so they cannot ambush your peace.',
          w: 'Surprise turns minor rudeness into anger. Remembering that others act from confusion rather than malice lets you stay firm without growing bitter.'
        },
        {
          q: 'Strip glamorous things down to their plain parts to break their spell.',
          w: 'Fine wine is fermented grape juice and status is loud applause from people whose opinions shift weekly. Seeing objects plainly calms restless craving.'
        },
        {
          q: 'Perform every task as if it were the last of your life, free of distraction and pretence.',
          w: 'Rushing through the present to reach an imagined reward spoils the only moment you possess. Full attention turns routine work into quiet craft.'
        },
        {
          q: 'Choose not to be harmed, and you will not feel harmed.',
          w: 'Events arrive neutral until our judgement stamps them as disasters. Pausing between stimulus and label keeps minor slights from festering.'
        },
        {
          q: 'If someone proves you wrong, change your mind gladly; truth never injured anyone.',
          w: 'Defending an error only prolongs ignorance. Updating your view quickly is a mark of strength, never defeat.'
        },
        {
          q: 'Do less, better, and watch your tranquillity return.',
          w: 'Most of what we say and do is unnecessary busyness. Cutting non-essential commitments frees energy for work that genuinely counts.'
        }
      ]
    },
    {
      id: 'b06',
      title: 'The Psychology of Money',
      author: 'Morgan Housel',
      year: 2020,
      rank: 28,
      hue: 154,
      motif: 'rings',
      topics: ['investing', 'thinking'],
      insights: [
        {
          q: 'Doing well with money has less to do with intelligence and more to do with behaviour.',
          w: 'A calm saver with ordinary analytical skill routinely outperforms a brilliant investor who panics during downturns. Temperament beats spreadsheets over decades.'
        },
        {
          q: 'The highest dividend money pays is control over your own time.',
          w: 'Waking up and deciding what to work on, and with whom, predicts happiness better than luxury possessions. Independence outlasts the thrill of shiny upgrades.'
        },
        {
          q: 'Wealth is what you do not see: the cars not bought and the upgrades declined.',
          w: 'Spending money to show people how much money you have is the fastest way to have less of it. True financial security sits quietly in unspent reserves.'
        },
        {
          q: 'Compounding works like magic only if you never interrupt it unnecessarily.',
          w: 'Good returns sustained for thirty years crush spectacular returns that blow up in year six. Survival is the prerequisite for every long-term strategy.'
        },
        {
          q: 'Room for error lets you endure a range of outcomes you never predicted.',
          w: 'A plan that only works if every assumption holds true is a trap. Keeping cash buffers and conservative margins turns surprises into inconveniences instead of crises.'
        },
        {
          q: 'The hardest financial skill is getting the goalpost to stop moving.',
          w: 'If expectations rise every time income grows, you never feel wealthy at any level. Defining enough protects you from risking what you need for what you do not need.'
        },
        {
          q: 'Treat market volatility as a fee for admission, not a fine for doing something wrong.',
          w: 'Every worthwhile return carries an emotional price tag paid in uncertainty and temporary drops. Viewing downturns as the cost of entry stops you from selling at the bottom.'
        },
        {
          q: 'Aim to be reasonable rather than coldly rational.',
          w: 'A mathematically optimal portfolio that keeps you awake at night will be abandoned at the worst moment. A strategy you can actually sleep with wins in real life.'
        },
        {
          q: 'Never take financial cues from people playing a different game than you.',
          w: 'A day trader chasing a ten-hour momentum pop and a family saving for twenty years hold opposite goals. Copying someone else’s moves without knowing their time horizon invites trouble.'
        },
        {
          q: 'You can be wrong half the time and still build a fortune if a few winners run far.',
          w: 'In markets, art, and business, a tiny fraction of decisions drive most of the total results. Staying in the game long enough for outliers to compound is half the battle.'
        }
      ]
    },
    {
      id: 'b07',
      title: 'Atomic Habits',
      author: 'James Clear',
      year: 2018,
      rank: 22,
      hue: 44,
      motif: 'orbit',
      topics: ['thinking', 'strategy'],
      insights: [
        {
          q: 'You do not rise to the level of your goals; you fall to the level of your systems.',
          w: 'Winners and losers share the exact same goals. Daily processes and repeatable routines determine who actually moves forward.'
        },
        {
          q: 'Every action you take is a vote for the type of person you wish to become.',
          w: 'Lasting change shifts identity rather than chasing temporary outcomes. Writing one page today casts a concrete vote for being a writer.'
        },
        {
          q: 'Shape your environment so the right habit is the path of least resistance.',
          w: 'Self-control fades by evening, while room layout works around the clock. Put the guitar on a stand in the centre of the room and leave the phone in another room.'
        },
        {
          q: 'Scale a new habit down until it takes less than two minutes to start.',
          w: 'Reading one page or lacing up your running shoes breaks the friction of beginning. Master the art of showing up before optimising intensity.'
        },
        {
          q: 'Never miss twice; one slip is an accident, two begins a new habit.',
          w: 'Perfection breaks on the first busy week, yet rapid recovery keeps momentum intact. Returning immediately matters far more than an unbroken streak.'
        },
        {
          q: 'Progress hides underground for months before crossing the visible threshold.',
          w: 'An ice cube stays solid as a room warms from minus five to minus one, then melts at zero. Quitting during the quiet phase forfeits stored work.'
        },
        {
          q: 'Make good habits obvious, attractive, easy, and satisfying.',
          w: 'Behaviour follows four simple levers: cue, craving, response, and reward. Invert those four levers to dismantle stubborn bad habits.'
        },
        {
          q: 'Attach a new habit directly onto a routine you already do without thinking.',
          w: 'Saying I will stretch right after pouring my morning coffee anchors the action to a fixed cue. Vague intentions like exercise more rarely survive a full calendar.'
        },
        {
          q: 'Professionals stick to the schedule; amateurs wait for inspiration.',
          w: 'The greatest threat to consistency is boredom rather than failure. Learning to act on uninspiring days separates mastery from dabbling.'
        },
        {
          q: 'Join a group where your desired behaviour is simply the normal standard.',
          w: 'Social norms pull harder than solitary willpower. Surrounding yourself with readers, builders, or runners makes the habit feel ordinary.'
        }
      ]
    },
    {
      id: 'b08',
      title: 'Thinking in Systems',
      author: 'Donella H. Meadows',
      year: 2008,
      rank: 15,
      hue: 164,
      motif: 'constellation',
      topics: ['science', 'thinking'],
      insights: [
        {
          q: 'A system’s true purpose is deduced from its behaviour, never from its mission statement.',
          w: 'If an organisation claims to value quality while rewarding only speed, its real purpose is speed. Watch what a system consistently produces to learn what it optimises.'
        },
        {
          q: 'Delays inside feedback loops cause systems to overshoot and oscillate.',
          w: 'Turning a shower tap wildly before hot water arrives produces scalding and freezing swings. Slow down your adjustments whenever information or results lag behind action.'
        },
        {
          q: 'Resilience often requires slack that efficiency experts are eager to cut.',
          w: 'Stripping away every buffer saves money in calm weather and triggers collapse during shocks. Redundancy is insurance, not waste.'
        },
        {
          q: 'Changing numbers is the weakest lever; changing goals and rules transforms everything.',
          w: 'Tweaking a tax rate or quota produces modest shifts at best. Redefining incentives, information flows, or the guiding paradigm reshapes the entire system.'
        },
        {
          q: 'Fixing symptoms without addressing root structure breeds addiction to the fix.',
          w: 'Short-term patches relieve pressure today while weakening the system’s ability to maintain itself tomorrow. Ask whether an intervention builds or erodes long-term capacity.'
        },
        {
          q: 'Before intervening in a complex system, watch how it dances first.',
          w: 'Jumping in with confident solutions before mapping stocks, flows, and feedback loops usually backfires. Listening to historical behaviour reveals hidden forces.'
        },
        {
          q: 'Missing feedback lets small errors grow into irreversible breakdowns.',
          w: 'Moving an electricity meter from the dark basement to the front hallway lowers usage immediately. Putting timely information directly in front of decision-makers works wonders.'
        },
        {
          q: 'Sub-optimising individual parts can ruin the performance of the whole.',
          w: 'If every department maximises its own narrow metric, customers suffer between the seams. Align local goals with the health of the entire organism.'
        },
        {
          q: 'You cannot control a complex system, yet you can learn to work with it.',
          w: 'Living and social systems adapt around rigid commands. Humility, rapid feedback, and willingness to revise mental models beat brittle master plans.'
        },
        {
          q: 'Boundaries are mental conveniences we draw, never real walls in nature.',
          w: 'Every problem connects to a wider context just outside our chart. Keep widening the frame until the surprising side effects come into view.'
        }
      ]
    },
    {
      id: 'b09',
      title: 'The Design of Everyday Things',
      author: 'Don Norman',
      year: 1988,
      rank: 11,
      hue: 12,
      motif: 'arch',
      topics: ['design'],
      insights: [
        {
          q: 'When people struggle with a tool, blame the design rather than the user.',
          w: 'If a door needs a printed sign saying Push because its handle invites pulling, the object failed to communicate. Good design makes the intended action obvious at a glance.'
        },
        {
          q: 'Signifiers tell people where and how to act without a manual.',
          w: 'A flat metal plate signals pushing, while a raised loop signals pulling. Clear visual and tactile cues remove hesitation before a user ever touches the control.'
        },
        {
          q: 'Immediate feedback confirms that an action actually registered.',
          w: 'Clicking a button that stays silent leaves users clicking three more times in frustration. Even a crisp sound, highlight, or motion closes the loop.'
        },
        {
          q: 'Natural mapping aligns controls physically with the things they operate.',
          w: 'Stove knobs arranged in the exact layout of the burners need no labels to remember. Spatial correspondence frees working memory for real tasks.'
        },
        {
          q: 'Thoughtful constraints prevent mistakes before they can happen.',
          w: 'A plug that only fits one way eliminates an entire class of wiring errors. Designing out impossible moves is safer than writing warnings.'
        },
        {
          q: 'Design for the mental model users bring, not the internal engineering diagram.',
          w: 'People care about what a product does for them rather than how circuits or tables work underneath. Bridging the gap between system image and user expectation creates clarity.'
        },
        {
          q: 'Put knowledge in the world so users do not have to store it in their heads.',
          w: 'Recognising an option on screen is effortless compared with recalling a hidden syntax from memory. Visible cues let novices work confidently from minute one.'
        },
        {
          q: 'Assume errors will happen and make recovery effortless.',
          w: 'Undo beats confirmation dialogs that users click past on autopilot. Designing forgiving systems turns slips into harmless detours.'
        },
        {
          q: 'Solve the root problem before polishing the first solution that comes to mind.',
          w: 'Rushing to sketch answers for the wrong question produces polished disappointment. Observing real people in context reveals what they actually need.'
        },
        {
          q: 'Standardisation rescues users when natural mapping is impossible.',
          w: 'Once a convention like steering wheels or copy-paste is learned everywhere, breaking it for novelty creates friction. Innovate where it adds real value, never just to look different.'
        }
      ]
    },
    {
      id: 'b10',
      title: 'Deep Work',
      author: 'Cal Newport',
      year: 2016,
      rank: 17,
      hue: 234,
      motif: 'horizon',
      topics: ['thinking', 'strategy'],
      insights: [
        {
          q: 'Uninterrupted concentration is becoming rare at the exact moment it grows most valuable.',
          w: 'Shallow busywork can be automated or done by anyone in short bursts. Mastering complex skills and producing original output still demands long stretches of focused thought.'
        },
        {
          q: 'Every quick glance at an inbox leaves attention residue that dulls your next twenty minutes.',
          w: 'Switching tasks does not happen cleanly inside the brain. Part of your mind remains stuck on the previous message long after you close the tab.'
        },
        {
          q: 'Treat focus as a trainable skill rather than a mood you wait for.',
          w: 'If you reach for your phone in every queue and lift, you train your brain to panic at boredom. Tolerating quiet intervals restores your capacity for sustained depth.'
        },
        {
          q: 'Schedule your deep blocks first and let shallow tasks fit the leftovers.',
          w: 'Leaving concentration for whenever things calm down guarantees it never happens. Putting protected hours on the calendar turns intent into reality.'
        },
        {
          q: 'Busyness is a poor proxy for productivity in knowledge work.',
          w: 'Fast replies and packed meetings look active while producing thin results. Judge a week by concrete craft shipped, never by messages sent.'
        },
        {
          q: 'Shut down work cleanly at the end of the day so your mind actually recovers.',
          w: 'Checking work emails at ten at night keeps cognitive tension humming without solving anything. A crisp shutdown ritual protects both sleep and next-morning sharpness.'
        },
        {
          q: 'Adopt tools only when their substantial benefits clearly outweigh their distraction cost.',
          w: 'Any convenience can justify keeping a noisy app if your bar is merely any benefit. Craftspeople choose tools selectively to protect their attention.'
        },
        {
          q: 'Four hours of true deep work per day is near the practical human limit.',
          w: 'You do not need ten-hour marathons to produce extraordinary work. Protecting a few intense, distraction-free hours outperforms whole days of fragmented effort.'
        },
        {
          q: 'Design rituals around where, when, and how you begin focused sessions.',
          w: 'A consistent desk, drink, and start time save willpower that would otherwise be spent debating when to begin. Routines usher the brain quickly into depth.'
        },
        {
          q: 'Drain the shallows by capping how much of your week goes to logistics.',
          w: 'Decide upfront that meetings and admin may occupy no more than a fixed share of your schedule. A firm ceiling forces clearer priorities and shorter emails.'
        }
      ]
    },
    {
      id: 'b11',
      title: 'A Philosophy of Software Design',
      author: 'John Ousterhout',
      year: 2018,
      rank: 14,
      hue: 206,
      motif: 'grid',
      topics: ['software'],
      insights: [
        {
          q: 'Fighting complexity is the central challenge of software engineering.',
          w: 'Complexity sneaks in through tiny conveniences until every change breaks something distant. Managing cognitive load must guide every design choice.'
        },
        {
          q: 'The best modules are deep: simple interfaces hiding powerful implementation.',
          w: 'Shallow wrappers add names to learn without concealing meaningful complexity. Aim for clean abstractions that do a lot of work behind a compact surface.'
        },
        {
          q: 'Working code is not enough; tactical shortcuts accumulate into permanent drag.',
          w: 'Rushing to finish today’s ticket with quick hacks slows every teammate for months. Investing an extra ten percent in clean design pays back almost immediately.'
        },
        {
          q: 'Define errors out of existence wherever you can.',
          w: 'Special cases and exception handlers multiply branching paths and bugs. Designing operations so edge cases have clean, natural semantics simplifies both caller and callee.'
        },
        {
          q: 'Information hiding prevents knowledge from leaking across module boundaries.',
          w: 'When two separate files both know how a file format is parsed, changing it becomes brittle. Keep each design decision encapsulated in one clear home.'
        },
        {
          q: 'Write comments to explain why and what cannot be seen in the code.',
          w: 'Repeating the variable names in prose wastes everyone’s time. Good comments capture invariants, intent, and high-level intuition that syntax alone hides.'
        },
        {
          q: 'Design every important component twice before committing to code.',
          w: 'Comparing two genuinely different approaches reveals hidden trade-offs you would miss by polishing your first idea. A brief sketch saves weeks of refactoring.'
        },
        {
          q: 'Pull complexity downwards so users of a module stay simple.',
          w: 'It is better for one library author to suffer a bit of internal work than for fifty callers to repeat boilerplate. Absorb friction inside the implementation.'
        },
        {
          q: 'Choosing clear names is a form of design, not cosmetic polish.',
          w: 'If a function or variable is hard to name crisply, it probably tries to do too many unrelated things. Fuzzy names warn of muddy boundaries.'
        },
        {
          q: 'Optimise the critical path cleanly rather than adding premature complexity everywhere.',
          w: 'Simple, direct code is often already fast and far easier to profile. Measure real bottlenecks before complicating a readable design.'
        }
      ]
    },
    {
      id: 'b12',
      title: 'Letters from a Stoic',
      author: 'Seneca',
      year: 65,
      rank: 26,
      hue: 28,
      motif: 'columns',
      topics: ['philosophy'],
      insights: [
        {
          q: 'We suffer more often in imagination than in reality.',
          w: 'Anxiety rehearses catastrophes that rarely arrive, making us pay full pain in advance. Wait for actual facts before handing over your peace.'
        },
        {
          q: 'We are not given a short life, yet we make it short by squandering it.',
          w: 'People guard their money fiercely while giving away their hours to anyone who asks. Protecting your time is the surest way to live richly.'
        },
        {
          q: 'Practise poverty for a few days so you realise you have nothing to fear from it.',
          w: 'Eating plain meals and living simply for a week breaks the terror of losing comfort. Confidence comes from knowing you can endure less and remain whole.'
        },
        {
          q: 'If a person does not know which port they sail to, no wind is favourable.',
          w: 'Speed and effort mean little without a chosen direction. Decide what genuinely matters before accelerating.'
        },
        {
          q: 'Read fewer books deeply instead of skimming shelves restlessly.',
          w: 'Being everywhere is being nowhere. Returning to a few enduring teachers lets their ideas settle into daily conduct.'
        },
        {
          q: 'Associate with people who make you better, and welcome those you can lift.',
          w: 'Character spreads quietly through conversation and shared habits. Choose company that steadies your standards rather than draining them.'
        },
        {
          q: 'Wealth consists in having few wants rather than endless possessions.',
          w: 'Chasing status keeps the appetite permanently unsatisfied. A calm mind with modest needs is richer than an anxious fortune.'
        },
        {
          q: 'Begin at once to live, and count each separate day as a complete life.',
          w: 'Postponing joy until a future milestone turns decades into a waiting room. Treat today’s ordinary hours as the real thing.'
        },
        {
          q: 'Difficulties strengthen the mind as physical labour strengthens the body.',
          w: 'An untested life looks comfortable while leaving you fragile against the first storm. Welcoming fair challenges builds lasting poise.'
        },
        {
          q: 'While we teach, we learn.',
          w: 'Explaining a principle plainly to a friend exposes every fuzzy corner in our own grasp. Sharing wisdom sharpens both giver and receiver.'
        }
      ]
    },
    {
      id: 'b13',
      title: 'Good Strategy Bad Strategy',
      author: 'Richard Rumelt',
      year: 2011,
      rank: 21,
      hue: 350,
      motif: 'chess',
      topics: ['strategy'],
      insights: [
        {
          q: 'Fluff, ambition, and a list of goals are not a strategy.',
          w: 'Declaring we will grow revenue twenty percent states a wish without explaining how to overcome obstacles. Real strategy identifies a crux and concentrates action.'
        },
        {
          q: 'Every good strategy has three parts: a diagnosis, a guiding policy, and coherent action.',
          w: 'First name the real nature of the challenge plainly, then pick an overall approach, then align concrete moves that reinforce one another. Missing any one breaks the chain.'
        },
        {
          q: 'Bad strategy avoids hard choices by trying to please every constituency at once.',
          w: 'When leaders refuse to say no, resources scatter across conflicting initiatives. Saying no to good ideas makes room for the decisive one.'
        },
        {
          q: 'Focus force on a single decisive point instead of spreading effort thinly everywhere.',
          w: 'A small advantage concentrated against an opponent’s weak spot can topple a giant. Diffusion is the quiet killer of ambitious plans.'
        },
        {
          q: 'A chain-link system is only as strong as its weakest step.',
          w: 'Polishing nine brilliant links achieves nothing if the tenth snaps under load. Great leaders spot the bottleneck and fix every link together.'
        },
        {
          q: 'Strategy works best when actions reinforce each other instead of fighting for oxygen.',
          w: 'Coherent design means product, pricing, distribution, and hiring pull in the exact same direction. Alignment creates power that rivals cannot easily copy.'
        },
        {
          q: 'Proximate objectives give teams a concrete hill they can actually climb.',
          w: 'Distant visions inspire slogans, whereas a clear near-term target resolves ambiguity and drives execution. Absorb uncertainty by defining the next doable milestone.'
        },
        {
          q: 'Ride waves of industry change rather than fighting entrenched momentum head-on.',
          w: 'Technological and regulatory shifts briefly level the playing field. Observing second-order effects early lets smaller teams claim new ground.'
        },
        {
          q: 'Treat strategy as a testable hypothesis rather than a carved tablet.',
          w: 'You rarely hold full knowledge at the start. Run smart experiments, watch reality closely, and refine the diagnosis as fresh data arrives.'
        },
        {
          q: 'Jargon and grand words usually disguise the absence of clear thought.',
          w: 'If a plan only sounds impressive through buzzwords, rewrite it in plain English. Clear thinking survives simple sentences.'
        }
      ]
    },
    {
      id: 'b14',
      title: 'The Pragmatic Programmer',
      author: 'David Thomas & Andrew Hunt',
      year: 1999,
      rank: 9,
      hue: 192,
      motif: 'blocks',
      topics: ['software', 'strategy'],
      insights: [
        {
          q: 'Do not live with broken windows; fix sloppy code the moment you spot it.',
          w: 'One neglected hack signals to the whole team that standards no longer apply. Small acts of care keep rot from spreading across a codebase.'
        },
        {
          q: 'Every piece of knowledge should have a single, unambiguous home in a system.',
          w: 'Duplicating business rules across files guarantees they will drift apart during the next update. Keep one authoritative source and derive the rest.'
        },
        {
          q: 'Design orthogonal components so changing one does not ripple across the rest.',
          w: 'When independent features stay decoupled, testing is simpler and surprises shrink. Tight coupling turns tiny tweaks into weekend emergencies.'
        },
        {
          q: 'Build tracer bullets to connect all layers early and verify the architecture live.',
          w: 'A thin working slice running end to end proves assumptions far faster than weeks of isolated mocks. Real feedback early beats polished theory late.'
        },
        {
          q: 'Invest regularly in your knowledge portfolio just like a financial one.',
          w: 'Learn a new language, read outside your niche, and revisit fundamentals every year. Technical skills depreciate unless you keep compounding them.'
        },
        {
          q: 'Keep decisions reversible because few choices are truly final.',
          w: 'Hard-coding a vendor or framework into every layer traps your future self. Thin boundaries let you swap engines without rewriting the product.'
        },
        {
          q: 'Crash early rather than limping forward with corrupted state.',
          w: 'A dead programme usually causes far less damage than a crippled one silently writing bad data. Assert assumptions loudly during development.'
        },
        {
          q: 'When debugging, fix the problem instead of hunting for someone to blame.',
          w: 'Remember that the compiler is almost never broken; assume your own mental model has a gap. Reproduce the bug reliably first, then read the evidence calmly.'
        },
        {
          q: 'Good enough software shipped today often beats mythical perfection next year.',
          w: 'Users can only benefit from work that reaches their hands. Involve them in deciding what quality trade-offs actually matter.'
        },
        {
          q: 'Plain text outlives every proprietary binary format.',
          w: 'Human-readable files stay inspectable, diffable, and scriptable decades after specific tools vanish. Simplicity preserves longevity.'
        }
      ]
    },
    {
      id: 'b15',
      title: 'Sapiens',
      author: 'Yuval Noah Harari',
      year: 2011,
      rank: 10,
      hue: 34,
      motif: 'horizon',
      topics: ['history'],
      insights: [
        {
          q: 'Humans rule the planet because we are the only animals able to cooperate flexibly in large numbers.',
          w: 'Shared myths such as laws, nations, and money let millions of strangers trust one another without ever meeting. Collective imagination built civilisation.'
        },
        {
          q: 'Money is the most universal system of mutual trust ever devised.',
          w: 'People who disagree on religion, politics, and language still accept the exact same coin. Trust in the shared story holds more weight than the paper itself.'
        },
        {
          q: 'Every imagined order feels natural to the people born inside it.',
          w: 'Social norms are woven into architecture, manners, and everyday speech so tightly that questioning them feels strange. Studying history loosens the grip of the present.'
        },
        {
          q: 'Modern science began when societies openly admitted their own ignorance.',
          w: 'Ancient traditions assumed all major answers were already written down. Saying we do not know yet opened the door to observation, experiments, and steady discovery.'
        },
        {
          q: 'The Agricultural Revolution fed more people while often making individual lives harder.',
          w: 'Bigger populations and grain surpluses brought longer hours, narrower diets, and rigid hierarchies. Collective species success does not always equal personal comfort.'
        },
        {
          q: 'History is not a neat ladder of progress; it is a web of choices that could have gone elsewhere.',
          w: 'Knowing how things turned out makes the past look inevitable in hindsight. Remembering the roads not taken widens what seems possible tomorrow.'
        },
        {
          q: 'Luxuries tend to become necessities and spawn new obligations.',
          w: 'Email promised to save hours of postage, yet ended up filling evenings with instant replies. Convenience rarely frees time unless we set deliberate limits.'
        },
        {
          q: 'Credit rests on a shared belief that the future will be richer than the present.',
          w: 'Once societies trusted that growth was possible, lenders funded new ventures and the trust became self-fulfilling. Economic expansion runs on confidence in tomorrow.'
        },
        {
          q: 'Happiness depends heavily on the gap between objective conditions and expectations.',
          w: 'Vast gains in medicine and comfort fail to raise joy if expectations climb even faster. Managing appetite matters as much as chasing wealth.'
        },
        {
          q: 'We study history not to predict the future, but to free ourselves from the past.',
          w: 'Seeing how today’s habits were invented for bygone reasons reminds us they are optional. Awareness creates room to choose differently.'
        }
      ]
    },
    {
      id: 'b16',
      title: 'Man’s Search for Meaning',
      author: 'Viktor E. Frankl',
      year: 1946,
      rank: 12,
      hue: 222,
      motif: 'horizon',
      topics: ['philosophy', 'thinking'],
      insights: [
        {
          q: 'Between stimulus and response there is a space, and in that space lies our freedom.',
          w: 'Even when outward conditions feel harsh, we retain a pause before reacting. How we use that brief gap shapes our growth and dignity.'
        },
        {
          q: 'A person who has a why to live can bear almost any how.',
          w: 'Purpose steadies the mind under pressure that crushes mere ambition. Knowing who or what waits for you turns endurance into strength.'
        },
        {
          q: 'Happiness cannot be pursued directly; it ensues as the side effect of dedication to something larger.',
          w: 'Obsessing over whether you feel happy right now pushes contentment further away. Lose yourself in meaningful work or genuine care for another person.'
        },
        {
          q: 'When we can no longer change a situation, we are challenged to change ourselves.',
          w: 'Unavoidable hardship strips away illusions of total control. Meeting fate with courage preserves inner integrity when everything else is taken.'
        },
        {
          q: 'Stop asking what you expect from life and ask what life is asking of you right now.',
          w: 'Responsibility shifts you from waiting for favourable circumstances to answering the concrete call of this hour. Meaning arrives through response, not entitlement.'
        },
        {
          q: 'Meaning comes from three sources: work you create, love you experience, and the stance you take toward hardship.',
          w: 'You do not need grand fame to live purposefully. Crafting something useful, caring deeply, and bearing difficulty with grace are always within reach.'
        },
        {
          q: 'A healthy dose of tension between who you are and who you strive to be keeps the spirit alive.',
          w: 'Total ease without a worthy task leads quickly to emptiness. Human beings thrive on purposeful stretch rather than endless comfort.'
        },
        {
          q: 'Humour is one of the soul’s weapons for self-preservation.',
          w: 'Stepping back for even a second to see absurdity restores perspective under grim stress. Detachment keeps despair from swallowing the whole mind.'
        },
        {
          q: 'Nothing you have truly lived, loved, or accomplished can ever be erased from the past.',
          w: 'Rather than viewing bygone years as lost, see them as safely stored in a permanent granary. Each well-lived day stays yours forever.'
        },
        {
          q: 'Live as if you were living for the second time and had acted wrongly the first time.',
          w: 'That single thought cuts through petty delay and sharpens every choice in front of you today. Clarity arrives immediately when you value the present.'
        }
      ]
    },
    {
      id: 'b17',
      title: 'Antifragile',
      author: 'Nassim Nicholas Taleb',
      year: 2012,
      rank: 19,
      hue: 16,
      motif: 'prism',
      topics: ['investing', 'science'],
      insights: [
        {
          q: 'Some things break under shocks, some survive them, and the antifragile grows stronger from them.',
          w: 'Wind extinguishes a candle yet energises a fire. Designing your life and career to gain from disorder beats trying to predict every storm.'
        },
        {
          q: 'A barbell strategy pairs extreme safety on one side with small, high-upside bets on the other.',
          w: 'Keeping ninety percent of your resources protected while risking ten percent on bold experiments caps your downside and leaves upside open. The fragile middle hides unseen ruin.'
        },
        {
          q: 'Eliminating small natural stressors creates vulnerability to one catastrophic collapse.',
          w: 'Suppressing every small forest fire lets dead wood pile up until an unstoppable blaze erupts. Controlled friction builds real strength.'
        },
        {
          q: 'Optionality beats forecasting because you do not need to be right often when losses stay tiny.',
          w: 'Having the right without the obligation lets you keep winners and walk away from duds. Tinkering with capped downside outperforms rigid predictions.'
        },
        {
          q: 'Subtraction often improves a system faster than adding one more feature or rule.',
          w: 'Removing bad habits, brittle dependencies, and unnecessary noise works reliably because we know what harms better than what heals. Via negativa keeps designs clean.'
        },
        {
          q: 'The longer a non-perishable idea or tool has survived, the longer it is likely to last.',
          w: 'Books read for five hundred years have passed filters no bestseller list can match. Time is the toughest critic.'
        },
        {
          q: 'Never trust advice from someone who carries no skin in the game.',
          w: 'When forecasters keep the credit if right and pay nothing if wrong, recklessness spreads. Accountability aligns words with real consequences.'
        },
        {
          q: 'Redundancy looks wasteful right up until the single point of failure snaps.',
          w: 'Nature gives us two kidneys and spare capacity for good reason. Extra reserves are what turn shocks into survivable bumps.'
        },
        {
          q: 'Do not confuse the absence of visible volatility with genuine stability.',
          w: 'Artificial calm often masks pressure building beneath the surface. Small visible fluctuations are healthier than suppressed tension.'
        },
        {
          q: 'Errors are information when they stay small, frequent, and non-fatal.',
          w: 'Every safe failure teaches something no classroom lecture can transfer. Ensure no single mistake can ever knock you out of the game.'
        }
      ]
    },
    {
      id: 'b18',
      title: 'Surely You’re Joking, Mr. Feynman!',
      author: 'Richard P. Feynman',
      year: 1985,
      rank: 6,
      hue: 48,
      motif: 'orbit',
      topics: ['science', 'thinking'],
      insights: [
        {
          q: 'The first principle is that you must not fool yourself, and you are the easiest person to fool.',
          w: 'Scientific honesty means reporting every flaw that could invalidate your own result. Bending over backwards to test your favourite theory keeps your thinking clean.'
        },
        {
          q: 'Playful curiosity often sparks breakthroughs that grim seriousness misses.',
          w: 'Watching a spinning dinner plate wobble in a cafeteria led Feynman straight back to Nobel-winning physics. Exploring for pure delight keeps the mind nimble.'
        },
        {
          q: 'Knowing the name of something is completely different from understanding how it works.',
          w: 'Memorising jargon passes exams without teaching you what happens when conditions change. Test your grasp by building simple concrete examples from scratch.'
        },
        {
          q: 'Never let prestige or authority intimidate you out of asking basic questions.',
          w: 'Many people nod along in meetings to avoid looking foolish while nobody actually understands the claim. A naive question often exposes a fatal flaw.'
        },
        {
          q: 'If you cannot explain an idea simply, you have not understood it fully yet.',
          w: 'Translating technical concepts into plain everyday language immediately reveals every hand-waved gap. Teaching is the sharpest stress test for knowledge.'
        },
        {
          q: 'Try things directly with your own hands instead of taking rumours on faith.',
          w: 'Opening the radio, picking the lock, or running the quick experiment beats speculating from an armchair. Direct contact with reality corrects bad assumptions fast.'
        },
        {
          q: 'You have no obligation to live up to what other people think you ought to accomplish.',
          w: 'Expectations from outsiders can drain the joy out of work you once loved. Returning to problems that genuinely fascinate you restores energy.'
        },
        {
          q: 'Study fields outside your speciality to stay fresh and humble.',
          w: 'Learning to draw or play drums reminds a seasoned expert what it feels like to be a beginner again. Cross-pollination keeps creativity alive.'
        },
        {
          q: 'Beware cargo-cult routines that copy the surface form while missing the substance.',
          w: 'Imitating the rituals of successful labs or companies without their underlying rigour produces hollow theatre. Always ask why a practice actually works.'
        },
        {
          q: 'Keep a dozen favourite problems in the back of your mind and test every new trick against them.',
          w: 'Whenever you learn a fresh method, try it on your lingering questions. Every once in a while a key clicks cleanly into an old lock.'
        }
      ]
    },
    {
      id: 'b19',
      title: 'Structure and Interpretation of Computer Programs',
      author: 'Harold Abelson & Gerald Jay Sussman',
      year: 1985,
      rank: 3,
      hue: 266,
      motif: 'spiral',
      topics: ['software', 'science'],
      insights: [
        {
          q: 'Programmes must be written for people to read, and only incidentally for machines to execute.',
          w: 'Code is a medium for expressing exact ideas about processes. Clarity for future human readers matters far more than clever tricks.'
        },
        {
          q: 'Three mechanisms tame complexity: primitives, means of combination, and means of abstraction.',
          w: 'Every powerful language lets you build small blocks, combine them cleanly, and name the compound pieces so you can treat them as new units.'
        },
        {
          q: 'A procedure can be passed, returned, and combined just like any ordinary number.',
          w: 'Treating behaviour as first-class data lets you capture recurring patterns once instead of repeating loops across a whole codebase.'
        },
        {
          q: 'Abstraction barriers separate how a data structure is used from how it is built.',
          w: 'When client code only talks through clean selectors and constructors, you can overhaul the internal layout without breaking a single caller.'
        },
        {
          q: 'Adding mutable state introduces time into a programme and makes reasoning far harder.',
          w: 'Pure expressions always yield the same answer for the same inputs. The moment objects change over time, order of evaluation becomes a subtle trap.'
        },
        {
          q: 'Streams let you model infinite sequences cleanly by computing elements only on demand.',
          w: 'Delayed evaluation decouples the shape of a pipeline from when work executes. Complex temporal flows become readable algebraic chains.'
        },
        {
          q: 'The boundary between code and data is far thinner than most beginners assume.',
          w: 'When you can represent a programme as a simple list structure, writing interpreters, compilers, and domain languages becomes straightforward.'
        },
        {
          q: 'Building a small domain-specific language often solves a whole family of problems at once.',
          w: 'Instead of hand-coding fifty brittle special cases, establish a clean vocabulary tailored to the problem space and express solutions directly.'
        },
        {
          q: 'Wishful thinking is a powerful strategy for top-down design.',
          w: 'Assume the helper abstractions you need already exist, write the clear high-level logic first, and then implement each helper underneath.'
        },
        {
          q: 'An evaluator is just another programme, stripping away the last bit of magic in computing.',
          w: 'Understanding how evaluation rules work turns mysterious languages into transparent tools you can bend to any task.'
        }
      ]
    },
    {
      id: 'b20',
      title: 'Seeing Like a State',
      author: 'James C. Scott',
      year: 1998,
      rank: 16,
      hue: 138,
      motif: 'grid',
      topics: ['history', 'science'],
      insights: [
        {
          q: 'Making a complex reality legible from above often strips out the messy details that keep it alive.',
          w: 'Planting trees in neat single-species rows made timber easy to count and harvest, yet ruined the soil ecosystem within a generation. Maps never capture the full territory.'
        },
        {
          q: 'Local practical knowledge adapts to nuances that central formulas cannot see.',
          w: 'A seasoned harbour pilot reads shifting tides and winds that no manual lists. Replacing earned local judgement with rigid rules invites quiet breakdown.'
        },
        {
          q: 'Grand schemes fail most catastrophically when high ambition meets unchecked authority.',
          w: 'When planners have the power to enforce tidy blueprints on an unresisting public, errors scale across entire regions before anyone can stop them.'
        },
        {
          q: 'Formal rules almost never work without an informal layer of human improvisation underneath.',
          w: 'Working strictly to the rulebook is an old form of labour strike because strict compliance stalls real organisations. Unwritten habits fill the gaps in every chart.'
        },
        {
          q: 'Visual order is often mistaken for functional order.',
          w: 'A symmetrical street grid looks impressive from an aeroplane while feeling lifeless at sidewalk level. Judge systems by how well they serve inhabitants, not how tidy they look on paper.'
        },
        {
          q: 'Take small reversible steps so mistakes stay teachable rather than fatal.',
          w: 'Modest local experiments let you see surprises early and change course cheaply. Irreversible megaprojects lock errors into concrete.'
        },
        {
          q: 'Diversity provides insurance against shocks that wipe out monocultures.',
          w: 'A single blight can flatten a uniform crop in one season, whereas mixed varieties cushion the blow. Variety looks untidy until trouble arrives.'
        },
        {
          q: 'Metrics designed to measure a system quietly reshape what people do inside it.',
          w: 'Once headquarters rewards a simplified statistic, local actors optimise the number even when the underlying mission suffers. Measure lightly and look directly at reality.'
        },
        {
          q: 'Leave room for users to reshape spaces and tools around their own lives.',
          w: 'Cities and software thrive when people can adapt corners to emerging needs. Over-specified environments age poorly.'
        },
        {
          q: 'Humility in the face of complex living systems is practical wisdom, not timidity.',
          w: 'Respecting what you do not yet understand keeps reform grounded and humane.'
        }
      ]
    },
    {
      id: 'b21',
      title: 'The Visual Display of Quantitative Information',
      author: 'Edward R. Tufte',
      year: 1983,
      rank: 29,
      hue: 204,
      motif: 'horizon',
      topics: ['design', 'science'],
      insights: [
        {
          q: 'Above all else, show the data.',
          w: 'A graphic exists to help readers think about substance rather than admire decoration. Every mark on the page should earn its ink.'
        },
        {
          q: 'Maximise the data-ink ratio by erasing clutter that adds no information.',
          w: 'Heavy gridlines, redundant borders, and 3D bevels bury the actual pattern. Strip away chartjunk until the numbers breathe clearly.'
        },
        {
          q: 'Graphical excellence gives the viewer the greatest number of ideas in the shortest time with the least ink.',
          w: 'Dense, well-organised charts reward close inspection without feeling crowded. Confusion comes from poor structure, rarely from high data density.'
        },
        {
          q: 'The size of a visual effect must match the size of the numerical change.',
          w: 'Truncated axes and inflated area icons exaggerate modest shifts into fake drama. Visual integrity requires strict proportional honesty.'
        },
        {
          q: 'Small multiples let the eye compare dozens of series across a consistent frame.',
          w: 'Repeating the same compact chart layout across time or categories turns complex comparisons into effortless pattern spotting. Keep the frame fixed so only the data changes.'
        },
        {
          q: 'Never quote numbers out of context; always ask compared to what.',
          w: 'A single isolated statistic tells almost nothing until placed beside history, peers, or a clear baseline. Context is what turns raw figures into meaning.'
        },
        {
          q: 'Integrate words, numbers, and pictures right beside each other instead of hiding keys in legends.',
          w: 'Direct labels on lines and points save the reader from bouncing back and forth across the page. Clarity lives at the point of focus.'
        },
        {
          q: 'Use muted background layers so subtle signals stand out naturally.',
          w: 'Loud colours and thick boxes fight for attention against the actual trend. Soft greys let one deliberate accent carry real weight.'
        },
        {
          q: 'Sparklines embed high-resolution history right inside a sentence or table.',
          w: 'Word-sized graphics place trend and current value side by side in ordinary prose. Compact context beats flipping to a separate dashboard.'
        },
        {
          q: 'Good design is clear thinking made visible.',
          w: 'When a chart feels tangled, the underlying argument is usually tangled too. Refining the visual clarifies your own understanding.'
        }
      ]
    },
    {
      id: 'b22',
      title: 'Thinking in Bets',
      author: 'Annie Duke',
      year: 2018,
      rank: 74,
      hue: 332,
      motif: 'chess',
      topics: ['investing', 'thinking'],
      insights: [
        {
          q: 'Life is closer to poker than chess: you act with hidden information and luck shapes every hand.',
          w: 'In chess, a loss always reflects a mistake, whereas in poker you can play well and still lose to an unlikely card. Treating real life like chess breeds bad lessons.'
        },
        {
          q: 'Resulting means equating the quality of a choice with the luck of its outcome.',
          w: 'Running a red light safely does not make it a smart move. Separate decision quality from outcome quality when reviewing past moves.'
        },
        {
          q: 'Saying wanna bet forces vague opinions to confront real probabilities.',
          w: 'Putting even small stakes on a claim instantly reveals how confident you actually are and where evidence is thin. Calibration starts with admitting uncertainty.'
        },
        {
          q: 'Replace binary right-or-wrong beliefs with percentage estimates.',
          w: 'Thinking I am seventy percent sure leaves room to update gracefully when fresh facts arrive. Saying I know for certain turns learning into ego defence.'
        },
        {
          q: 'Build a truth-seeking peer group that rewards accuracy rather than polite agreement.',
          w: 'Friends naturally comfort you by blaming bad luck when you lose. A candid review group helps you spot hidden blind spots in your process.'
        },
        {
          q: 'Backcasting from a future triumph uncovers the concrete steps needed today.',
          w: 'Standing in imagination five years ahead and tracing backwards clarifies what had to happen first. Pair backcasting with premortems to cover both upside and risk.'
        },
        {
          q: 'Ask what your future self will feel in ten minutes, ten months, and ten years.',
          w: 'Zooming out across three time horizons cools hot impulses in seconds. Decisions that look scary today often look trivial a year out.'
        },
        {
          q: 'We naturally credit skill for our wins and blame luck for our losses.',
          w: 'Flipped in reverse when judging others, that bias blocks honest learning from both success and failure. Audit lucky wins just as carefully as painful losses.'
        },
        {
          q: 'Set Ulysses contracts ahead of time while your head is clear.',
          w: 'Pre-committing to stop-loss rules or cooling-off periods protects you from making tilted moves under pressure.'
        },
        {
          q: 'Updating your mind on new evidence is winning, not flip-flopping.',
          w: 'Clinging to an outdated forecast to look consistent costs far more than admitting you learned something new.'
        }
      ]
    },
    {
      id: 'b23',
      title: 'High Output Management',
      author: 'Andrew S. Grove',
      year: 1983,
      rank: 18,
      hue: 16,
      motif: 'blocks',
      topics: ['strategy'],
      insights: [
        {
          q: 'A manager’s output is the output of their own team plus the neighbouring teams they influence.',
          w: 'Personal heroics matter far less than lifting the effectiveness of the whole group. Measure leadership by collective results.'
        },
        {
          q: 'Focus your limited hours on high-leverage activities where one hour multiplies results for many.',
          w: 'Training ten teammates well or unblocking a shared bottleneck pays off for months. Low-leverage tinkering feels busy while moving little.'
        },
        {
          q: 'Every process has a limiting step; plan the entire schedule around it.',
          w: 'Like serving a breakfast where boiling the egg takes longest, build every supporting task backwards from the bottleneck. Speeding up non-bottlenecks just creates pile-ups.'
        },
        {
          q: 'One-on-one meetings belong to the teammate, not the manager.',
          w: 'Ninety minutes of genuine listening every couple of weeks catches subtle problems months before they erupt. Bring curiosity, take notes, and let them set the agenda.'
        },
        {
          q: 'Match your management style to the person’s maturity on that specific task.',
          w: 'A newcomer needs clear structure and close guidance, whereas a seasoned expert thrives on broad goals and light check-ins. Style shifts by task, not by job title.'
        },
        {
          q: 'Pair every output metric with a counter-metric so quality does not collapse.',
          w: 'Counting closed support tickets without tracking customer satisfaction invites rushed, unhelpful replies. Balanced indicators keep incentives honest.'
        },
        {
          q: 'Detect defects at the lowest-value stage before more work piles on top.',
          w: 'Catching a flawed requirement in a ten-minute review costs a fraction of fixing it after launch. Early checks preserve huge energy.'
        },
        {
          q: 'Training is the highest-leverage duty a manager personally owns.',
          w: 'Do not outsource teaching how your team works. Investing a few hours to raise core capability pays back every single week afterwards.'
        },
        {
          q: 'Clear decisions require naming who debates, who decides, and when the verdict is due.',
          w: 'Fuzzy consensus drags simple choices out for weeks. Debate openly, decide cleanly, and then back the call together.'
        },
        {
          q: 'When someone is not doing their job, either they cannot do it or they will not do it.',
          w: 'Ask whether they could succeed if their life depended on it. If yes, it is motivation; if no, it is capability and calls for training or coaching.'
        }
      ]
    },
    {
      id: 'b24',
      title: 'The Elements of Style',
      author: 'William Strunk Jr. & E. B. White',
      year: 1959,
      rank: 35,
      hue: 42,
      motif: 'columns',
      topics: ['design', 'strategy'],
      insights: [
        {
          q: 'Omit needless words.',
          w: 'Vigorous writing is concise. A sentence should contain no unnecessary words and a paragraph no unnecessary sentences, just as a machine has no spare parts.'
        },
        {
          q: 'Use definite, specific, concrete language instead of hazy generalities.',
          w: 'Saying it rained every day for a week beats writing a period of unfavourable weather set in. Concrete images stick in a reader’s mind.'
        },
        {
          q: 'Prefer the active voice because it is direct, crisp, and accountable.',
          w: 'I shall always remember my first visit carries twice the force of my first visit will always be remembered by me. Name who does the action.'
        },
        {
          q: 'Write with nouns and verbs rather than propping up weak words with adjectives.',
          w: 'One exact verb like sprinted outperforms ran very quickly. Lean sentences move with natural authority.'
        },
        {
          q: 'Put statements in positive form so readers know what is true, not merely what is absent.',
          w: 'Write forgot rather than did not remember, and ignored rather than did not pay attention to. Definite assertions cut through fog.'
        },
        {
          q: 'Place the most emphatic words at the end of a sentence.',
          w: 'A reader’s attention peaks at the closing beat. Tuck qualifiers early and let the core point land cleanly at the finish.'
        },
        {
          q: 'Keep related words together so modifiers never dangle into confusion.',
          w: 'Distance between a subject and its verb forces readers to backtrack. Arrange clauses in the natural order of thought.'
        },
        {
          q: 'Express parallel ideas in parallel grammatical form.',
          w: 'Matching structure signals likeness immediately and gives prose quiet rhythm. Breaking symmetry trips the ear.'
        },
        {
          q: 'Do not overwrite, do not overstate, and trust the reader’s intelligence.',
          w: 'Rich prose can grow tiring fast, and loud exaggeration breeds disbelief. Restraint lets genuine emotion shine.'
        },
        {
          q: 'Revising and rewriting are not signs of weakness; they are how clear writing gets made.',
          w: 'First drafts exist to get thoughts onto the page. Cutting and reshaping turn rough notes into prose that looks effortless.'
        }
      ]
    },
    {
      id: 'b25',
      title: 'The Intelligent Investor',
      author: 'Benjamin Graham',
      year: 1949,
      rank: 33,
      hue: 146,
      motif: 'arch',
      topics: ['investing'],
      insights: [
        {
          q: 'Always insist on a margin of safety before committing capital.',
          w: 'Paying far less than conservative intrinsic value absorbs bad luck, forecasting errors, and economic slumps. Margin of safety makes accurate prediction unnecessary.'
        },
        {
          q: 'Treat Mr Market as your moody business partner, never as your adviser.',
          w: 'Every day he quotes frantic high prices or depressed bargains depending on his temper. You are free to ignore him or take advantage of his extremes.'
        },
        {
          q: 'An investment promises safety of principal and a fair return; anything else is speculation.',
          w: 'Knowing which game you are playing stops you from rationalising a gamble as a disciplined holding when prices drop.'
        },
        {
          q: 'The investor’s chief problem, and worst enemy, is likely to be themselves.',
          w: 'Greed at market peaks and terror at troughs destroy far more wealth than bad arithmetic. Emotional rules protect you from your own impulses.'
        },
        {
          q: 'Price is what you pay; value is what you get.',
          w: 'Even a wonderful business turns into a poor investment if bought at an absurd valuation. Always anchor expectations to underlying earnings power.'
        },
        {
          q: 'Dollar-cost averaging turns volatility from an enemy into a steady ally.',
          w: 'Investing a fixed amount at regular intervals automatically buys more shares when prices are cheap and fewer when they are frothy. Discipline beats market timing.'
        },
        {
          q: 'In the short run the market is a voting machine, while in the long run it is a weighing machine.',
          w: 'Popularity and headlines push prices around this quarter, yet real cash flows eventually decide lasting worth. Patience lets fundamentals catch up.'
        },
        {
          q: 'Defensive investors win by keeping costs low, diversifying widely, and avoiding clever forecasts.',
          w: 'Most people lack the time or temperament to analyse individual balance sheets deeply. A simple, automated allocation outperforms restless trading.'
        },
        {
          q: 'Obvious prospects for growth do not translate into obvious profits for investors.',
          w: 'When everyone agrees an industry will boom, expectations are already baked into the share price. Quiet value often hides where enthusiasm is absent.'
        },
        {
          q: 'You are neither right nor wrong because the crowd agrees with you.',
          w: 'You are right only because your facts and reasoning hold up under scrutiny. Independence of mind is the core skill of sound investing.'
        }
      ]
    },
    {
      id: 'b26',
      title: 'Gödel, Escher, Bach',
      author: 'Douglas R. Hofstadter',
      year: 1979,
      rank: 5,
      hue: 282,
      motif: 'spiral',
      topics: ['science', 'philosophy'],
      insights: [
        {
          q: 'Self-reference creates strange loops where moving steadily up a hierarchy brings you back to the start.',
          w: 'Like Escher’s drawing hands or Bach’s rising canon, tangled hierarchies appear whenever a system becomes rich enough to represent itself.'
        },
        {
          q: 'Any formal system rich enough to express arithmetic contains true statements it cannot prove.',
          w: 'Gödel showed that completeness and consistency cannot coexist inside rigid axioms. Truth is always larger than any single set of mechanical rules.'
        },
        {
          q: 'Meaning does not live inside isolated symbols; it arises from how patterns map onto reality.',
          w: 'A groove on a vinyl record means nothing until a needle, amplifier, and human ear decode it. Context turns inert marks into music.'
        },
        {
          q: 'Different levels of description can all be true at once without contradicting each other.',
          w: 'You can explain a chess move via physics of wood, computer circuits, or strategic intent. Pick the level of abstraction that clarifies the question.'
        },
        {
          q: 'Isomorphism reveals when two wildly different worlds share the exact same underlying structure.',
          w: 'Spotting structural twins across music, maths, and language lets insights from one field solve puzzles in another.'
        },
        {
          q: 'Intelligence requires knowing when to jump outside the rules of the current system.',
          w: 'Mechanical deduction follows instructions faithfully, whereas creative thought steps back, sees the frame itself, and changes the game.'
        },
        {
          q: 'Chunking collapses messy details into single mental concepts you can manipulate effortlessly.',
          w: 'Grandmasters see whole board formations instead of thirty-two separate pieces. Higher-level chunks let finite minds navigate vast complexity.'
        },
        {
          q: 'Figure and ground shape each other; what you leave out defines what stands forward.',
          w: 'In both art and logic, negative space carries hidden structure. Paying attention to the background often reveals a second message.'
        },
        {
          q: 'Simple local rules repeated across many layers can produce astonishingly rich behaviour.',
          w: 'An ant colony builds intricate bridges and farms without a single master architect. Complex minds may emerge from countless dumb signals.'
        },
        {
          q: 'Analogy is the core engine of human thought, never a mere literary ornament.',
          w: 'Seeing one situation as a variant of another lets us apply old lessons to brand-new territory.'
        }
      ]
    },
    {
      id: 'b27',
      title: 'Influence',
      author: 'Robert B. Cialdini',
      year: 1984,
      rank: 31,
      hue: 356,
      motif: 'rings',
      topics: ['thinking', 'strategy'],
      insights: [
        {
          q: 'Reciprocity pulls people strongly to return even uninvited favours.',
          w: 'Free samples and small concessions create an immediate psychological sense of obligation. Notice when a gift is genuine kindness versus a sales lever.'
        },
        {
          q: 'Once people commit publicly to a small step, consistency pushes them to align bigger actions with it.',
          w: 'Signing a harmless petition makes someone far more likely to support a larger request a week later. Guard small commitments before they steer your identity.'
        },
        {
          q: 'When uncertain, humans look sideways at what others around them are doing.',
          w: 'Social proof works fastest in ambiguous situations and among peers who resemble us. Busy restaurants attract longer queues simply by looking full.'
        },
        {
          q: 'Scarcity makes ordinary items feel urgent the moment access seems about to vanish.',
          w: 'Countdown timers and limited-edition labels narrow attention onto losing an option rather than whether we actually want it. Pause whenever urgency is manufactured.'
        },
        {
          q: 'Symbols of authority trigger automatic compliance even without real expertise.',
          w: 'Titles, crisp uniforms, and confident tones shortcut critical judgement. Separate genuine credentials from theatrical trappings.'
        },
        {
          q: 'We say yes far more readily to people we like, feel similar to, or receive compliments from.',
          w: 'Warmth and shared background lower scepticism quickly. Judge the merit of an offer separately from your fondness for the messenger.'
        },
        {
          q: 'Contrast shifts perception dramatically depending on what came immediately before.',
          w: 'A pricey jacket feels modest right after buying an expensive suit. Compare offers against independent baselines rather than adjacent items.'
        },
        {
          q: 'Giving any clear reason, even a simple one, sharply raises compliance.',
          w: 'People respond to the word because as a shortcut for rational justification. Explaining why behind a request wins cooperation effortlessly.'
        },
        {
          q: 'Mental shortcuts save huge energy in daily life, which is why skilled persuaders exploit them.',
          w: 'You cannot inspect every decision from scratch, yet learning the six triggers lets you switch off autopilot whenever stakes are high.'
        },
        {
          q: 'Ethical persuasion reveals real value rather than fabricating false cues.',
          w: 'Highlighting genuine scarcity or authentic peer outcomes builds lasting trust, whereas tricks burn reputation after the first sale.'
        }
      ]
    },
    {
      id: 'b28',
      title: 'The Art of War',
      author: 'Sun Tzu',
      year: -500,
      rank: 42,
      hue: 8,
      motif: 'chess',
      topics: ['philosophy', 'strategy'],
      insights: [
        {
          q: 'Supreme excellence consists in breaking resistance without ever fighting a battle.',
          w: 'Open conflict drains even the victor. Out-positioning rivals through preparation, alliances, and timing achieves goals at a fraction of the cost.'
        },
        {
          q: 'Victorious strategists win first and then go to war; defeated ones go to war first and seek victory.',
          w: 'Outcomes are usually decided during quiet preparation long before launch day. Stack conditions in your favour before committing resources.'
        },
        {
          q: 'Know yourself and know your opponent, and you will not be endangered in a hundred contests.',
          w: 'Understanding your own constraints prevents overreach, while understanding the other side reveals where pressure counts most.'
        },
        {
          q: 'Strike where strength meets emptiness and avoid colliding head-on with fortified ground.',
          w: 'Flow like water towards the lowest path of resistance. Competing directly on an incumbent’s strongest turf wastes precious energy.'
        },
        {
          q: 'Speed and timing turn modest forces into decisive breakthroughs.',
          w: 'Prolonged campaigns exhaust morale and drain treasuries. Move swiftly once conditions ripen, and wait patiently until they do.'
        },
        {
          q: 'Control the terrain and you force the opponent to react on your terms.',
          w: 'Arriving first to choose the arena lets you rest while rivals hurry to catch up. Setting the frame of a debate is half the victory.'
        },
        {
          q: 'Never press a cornered adversary without leaving an exit.',
          w: 'Someone with nothing left to lose fights with desperate ferocity. Leaving a face-saving way out avoids needless escalation.'
        },
        {
          q: 'Adaptability beats rigid scripts because no plan survives shifting conditions intact.',
          w: 'Just as water takes the shape of its riverbed, methods must bend around live reality. Hold principles firmly and tactics lightly.'
        },
        {
          q: 'Secure your own invincibility first, then wait for the opponent to expose an opening.',
          w: 'Defence lies inside your own control; opportunity depends on mistakes from outside. Stay disciplined until the right moment arrives.'
        },
        {
          q: 'Clear information is worth more than extra troops.',
          w: 'Acting blindly multiplies waste and surprise. Invest early in trustworthy intelligence before committing the main force.'
        }
      ]
    },
    {
      id: 'b29',
      title: 'The Structure of Scientific Revolutions',
      author: 'Thomas S. Kuhn',
      year: 1962,
      rank: 38,
      hue: 248,
      motif: 'constellation',
      topics: ['science', 'history'],
      insights: [
        {
          q: 'Science does not advance only by steady accumulation; it leaps through periodic shifts in worldviews.',
          w: 'Long stretches of normal puzzle-solving build precision until stubborn anomalies crack the shared framework and a new paradigm takes over.'
        },
        {
          q: 'A paradigm decides which questions even count as legitimate problems worth solving.',
          w: 'Shared mental models focus communities productively, yet they also filter out facts that do not fit the current box.'
        },
        {
          q: 'Anomalies are ignored at first, patched with extra rules next, and finally spark revolution.',
          w: 'Scientists rightly resist abandoning a useful theory over one odd measurement. Yet when oddities pile up, patches grow heavier than a fresh idea.'
        },
        {
          q: 'People working inside rival paradigms often look at the exact same facts and see different worlds.',
          w: 'Terms shift meaning across frameworks, making calm debate surprisingly difficult. Genuine conversion feels closer to a sudden shift in perception.'
        },
        {
          q: 'New paradigms are usually introduced by young researchers or outsiders with less sunk identity.',
          w: 'Veterans who built entire careers refining the old model naturally see its strengths first. Fresh eyes notice when the map no longer matches.'
        },
        {
          q: 'Textbooks rewrite history to make past breakthroughs look linear and inevitable.',
          w: 'Polished chapters erase dead ends, bitter debates, and messy hunches. Remember that real discovery always feels uncertain in the middle.'
        },
        {
          q: 'No community discards an established theory until a credible replacement is ready to step in.',
          w: 'Pointing out flaws alone rarely moves a field. People hold onto an imperfect map until a better one helps them navigate.'
        },
        {
          q: 'Normal science is not dull conformity; its tight focus is precisely what makes anomalies visible.',
          w: 'Only because expectations are sharp and detailed can anyone notice when nature refuses to cooperate. Precision prepares the ground for surprise.'
        },
        {
          q: 'Crisis loosens rigid rules and invites bold speculation that would normally be dismissed.',
          w: 'Periods of breakdown feel uncomfortable while opening rare windows for foundational reinvention.'
        },
        {
          q: 'Progress in knowledge is pushed from behind by solved puzzles rather than pulled toward a fixed final truth.',
          w: 'Like evolution, fields branch and specialise to handle harder problems better than predecessors did.'
        }
      ]
    },
    {
      id: 'b30',
      title: 'A Pattern Language',
      author: 'Christopher Alexander',
      year: 1977,
      rank: 47,
      hue: 128,
      motif: 'arch',
      topics: ['design'],
      insights: [
        {
          q: 'Every recurring design problem has a core solution you can adapt a million ways without repeating twice.',
          w: 'Patterns capture timeless relationships between context and form rather than rigid templates. They inspired both humane architecture and modern software patterns.'
        },
        {
          q: 'Rooms feel alive when light enters from two sides instead of a single glaring wall.',
          w: 'Balanced daylight softens harsh shadows and makes people’s faces easy to read. Small spatial choices quietly transform how comfortable a place feels.'
        },
        {
          q: 'Good design connects scales smoothly from the region down to the window seat.',
          w: 'No room or component exists in isolation. Every part works best when it strengthens both the larger whole above it and the smaller details inside it.'
        },
        {
          q: 'Edges are where life actually gathers, so make boundaries thick and inviting.',
          w: 'People naturally gravitate to porches, café sidewalks, and alcoves where they feel sheltered while watching the open centre. Dead blank walls kill street energy.'
        },
        {
          q: 'Gradual gradients of privacy let people move comfortably from public bustle to quiet refuge.',
          w: 'Abrupt jumps from noisy street straight into a bedroom feel jarring. Transitional thresholds give inhabitants graceful control over interaction.'
        },
        {
          q: 'Repair and grow places piecemeal rather than bulldozing everything for a master plan.',
          w: 'Organic growth lets each step heal a concrete flaw revealed by real use. Living environments evolve continuously.'
        },
        {
          q: 'Give every workspace a window or calm view to rest the eyes.',
          w: 'Human attention restores itself through subtle glimpses of sky, trees, or movement outside. Sterile windowless boxes drain focus.'
        },
        {
          q: 'A shared vocabulary of patterns lets everyday users co-design alongside experts.',
          w: 'Naming familiar spatial qualities gives teams a concrete language to discuss what feels right and what feels broken.'
        },
        {
          q: 'Paths should match real goals and subtle curves rather than arbitrary straight lines.',
          w: 'Desire paths worn into grass show where people actually want to walk. Watch real movement before pouring concrete.'
        },
        {
          q: 'Warmth comes from honest materials that age gracefully with touch and weather.',
          w: 'Wood, stone, and brick gather patina over decades, whereas cheap veneers merely peel. Build things that grow richer through daily use.'
        }
      ]
    },
    {
      id: 'b31',
      title: 'The War of Art',
      author: 'Steven Pressfield',
      year: 2002,
      rank: 68,
      hue: 344,
      motif: 'prism',
      topics: ['design', 'thinking'],
      insights: [
        {
          q: 'Resistance rises highest right before the work that matters most to your growth.',
          w: 'Procrastination, sudden distractions, and self-doubt act like a compass pointing directly toward your real calling. The stronger the inner pushback, the more important the task.'
        },
        {
          q: 'The amateur waits for inspiration; the professional sits down at the desk every single day.',
          w: 'Turning pro is a quiet inner decision about showing up regardless of mood, weather, or applause. Momentum follows action, never the reverse.'
        },
        {
          q: 'Rationalisation is Resistance’s sharpest disguise because it sounds completely reasonable.',
          w: 'Telling yourself you need one more course, better gear, or a cleaner office postpones shipping forever. Start imperfectly with what sits in front of you.'
        },
        {
          q: 'Fear never disappears completely; you simply learn to act alongside it.',
          w: 'Waiting until you feel fearless means waiting forever. Courage is starting the page while your stomach still feels tight.'
        },
        {
          q: 'Do the work for the craft itself, and release attachment to instant applause.',
          w: 'Worrying about critics or sales before finishing paralyses honest expression. Make the best thing you can, hand it over, and begin the next piece.'
        },
        {
          q: 'Protect your creative hours fiercely because the world will happily fill them with errands.',
          w: 'Nobody else guards your blank page. Treat your making time as an unbreakable appointment.'
        },
        {
          q: 'Small daily sessions outproduce occasional heroic bursts.',
          w: 'Writing for two focused hours every morning builds a book before the year ends. Consistency compounds quietly while perfection stalls.'
        },
        {
          q: 'When you finish something real, Resistance attacks with fresh doubt; ignore it and ship.',
          w: 'Many promising projects die at ninety-five percent complete because hitting publish feels exposed. Crossing the finish line is a skill you build by practising it.'
        },
        {
          q: 'Do not mistake busy research or endless planning for actual creation.',
          w: 'Preparing feels productive without carrying any risk of failure. Put ink on paper early and refine from live material.'
        },
        {
          q: 'Inspiration arrives once the engine is already warm and running.',
          w: 'Show up on schedule, push through ten stiff minutes, and ideas begin to flow. The muse respects discipline.'
        }
      ]
    },
    {
      id: 'b32',
      title: 'Mindset',
      author: 'Carol S. Dweck',
      year: 2006,
      rank: 85,
      hue: 170,
      motif: 'rings',
      topics: ['thinking'],
      insights: [
        {
          q: 'Believing ability can grow through effort changes how you meet every setback.',
          w: 'A fixed view treats difficulty as a verdict on your worth, whereas a growth view treats it as information about what to practise next.'
        },
        {
          q: 'Praise effort, strategy, and persistence rather than labelling someone naturally smart.',
          w: 'Telling a child they are brilliant makes them avoid hard puzzles lest they lose the label. Praising how they tackled a tricky problem builds courage.'
        },
        {
          q: 'Adding the small word yet shifts a dead end into a path forward.',
          w: 'Saying I do not understand this yet acknowledges reality without closing the door on learning. Language quietly sets expectations.'
        },
        {
          q: 'In a fixed mindset, effort feels embarrassing because you think talent should look effortless.',
          w: 'True masters spend thousands of unglamorous hours drilling fundamentals. Struggling is simply what stretching looks like.'
        },
        {
          q: 'Constructive feedback is a gift when your goal is learning rather than looking flawless.',
          w: 'People focused on proving themselves hear critique as an attack. People focused on improving hunt eagerly for honest pointers.'
        },
        {
          q: 'Failure is an event, never an identity.',
          w: 'Saying I failed at this test describes a result you can repair. Saying I am a failure turns one afternoon into a life sentence.'
        },
        {
          q: 'Even strong learners carry fixed-mindset triggers under stress or comparison.',
          w: 'Growth is not a permanent badge you earn once. Notice when defensiveness creeps in and gently steer back toward curiosity.'
        },
        {
          q: 'Trying harder with the exact same broken strategy is not growth; switching methods is.',
          w: 'Persistence pays off when paired with fresh experiments, mentors, and honest reflection on what actually works.'
        },
        {
          q: 'Great teams build cultures where admitting mistakes early is safe and respected.',
          w: 'When status depends on pretending to know everything, problems hide until they explode. Open learning beats polished pretence.'
        },
        {
          q: 'Choose stretch challenges where you will occasionally stumble over easy wins that teach nothing.',
          w: 'Comfort confirms what you already mastered last year. Real skill forms right at the edge of current reach.'
        }
      ]
    },
    {
      id: 'b33',
      title: 'Enchiridion',
      author: 'Epictetus',
      year: 125,
      rank: 91,
      hue: 30,
      motif: 'columns',
      topics: ['philosophy'],
      insights: [
        {
          q: 'Some things are up to us and some things are not; peace begins the day you sort them cleanly.',
          w: 'Your judgements, choices, and desires belong to you. Reputation, health, and wealth sit outside complete control and should be held lightly.'
        },
        {
          q: 'People are disturbed not by things themselves, but by the views they take of them.',
          w: 'When you feel angered or shaken, inspect the story you just told yourself before blaming external circumstances.'
        },
        {
          q: 'Do not demand that events happen as you wish; wish them to happen as they do, and move well.',
          w: 'Arguing with reality drains strength without altering a single fact. Acceptance clears the mind to respond wisely.'
        },
        {
          q: 'Every event has two handles: one by which it can be carried, and one by which it cannot.',
          w: 'If someone wrongs you, grabbing the handle of insult breeds bitterness, while grabbing the handle of shared humanity keeps you steady.'
        },
        {
          q: 'Never say I have lost something; say I have returned it.',
          w: 'Remembering that possessions, roles, and seasons are temporary loans turns entitlement into quiet gratitude while you hold them.'
        },
        {
          q: 'If you want to improve, be willing to look foolish and clueless about trivial things.',
          w: 'Protecting a polished image stops you from asking honest questions and learning deeply. Let status go so skill can grow.'
        },
        {
          q: 'Practise restraint on small annoyances first, like a spilled cup or a slow queue.',
          w: 'Calmness in major storms is forged through tiny daily rehearsals. Treat minor frictions as free training.'
        },
        {
          q: 'Tell yourself first what kind of person you want to be, then act accordingly.',
          w: 'Clear personal principles simplify a thousand awkward moments. You do not need to improvise ethics under pressure.'
        },
        {
          q: 'Listen twice as much as you speak, and skip gossip altogether.',
          w: 'Loose chatter scatters attention and erodes trust. Silence keeps your counsel sharp and your friendships clean.'
        },
        {
          q: 'Philosophy is proven in actions, never in reciting clever maxims.',
          w: 'Sheep do not boast about how much grass they ate; they produce wool and milk. Digest your ideas until they show up in conduct.'
        }
      ]
    },
    {
      id: 'b34',
      title: 'Zero to One',
      author: 'Peter Thiel & Blake Masters',
      year: 2014,
      rank: 27,
      hue: 218,
      motif: 'orbit',
      topics: ['strategy', 'investing'],
      insights: [
        {
          q: 'Copying what works takes the world from one to many; creating something genuinely new takes it from zero to one.',
          w: 'Horizontal replication spreads familiar models across markets, while vertical invention builds capabilities that never existed before.'
        },
        {
          q: 'Ask what important truth very few people agree with you on.',
          w: 'Conventional wisdom is already crowded and competed away. Breakthrough ventures rest on contrarian observations that happen to be right.'
        },
        {
          q: 'Fierce competition eats profits; lasting businesses build something so distinct they escape rival crowding.',
          w: 'When ten identical firms fight over the same customers, margins vanish and survival consumes every hour. Creating unique value lets you think long term.'
        },
        {
          q: 'Start by dominating a tiny, well-defined niche before expanding outwards.',
          w: 'Capturing a small market completely gives you loyal advocates and steady cash flow. Chasing a vast vague market on day one leaves you invisible.'
        },
        {
          q: 'Great technology is worth little without an equally thoughtful plan for distribution.',
          w: 'Superior products routinely lose to inferior ones that reach buyers reliably. Sales and product belong together from the start.'
        },
        {
          q: 'A great product should be roughly ten times better on a key dimension, never merely slightly nicer.',
          w: 'Incremental upgrades rarely justify the hassle of switching habits. Clear step-change leaps pull customers across naturally.'
        },
        {
          q: 'Strong teams start with clear foundations because early flaws are nearly impossible to patch later.',
          w: 'Co-founder alignment, shared mission, and unambiguous roles matter far more in month one than flashy perks.'
        },
        {
          q: 'Last-mover advantage beats first-mover advantage if you make the decisive advance in a category.',
          w: 'Being first only proves the idea is possible for faster followers. Aim to build the durable product that defines the space for a decade.'
        },
        {
          q: 'Secrets still exist wherever people stopped looking because they assumed everything was solved.',
          w: 'Nature and human institutions hide plenty of unexplored pockets. Curiosity uncovers opportunities hidden in plain sight.'
        },
        {
          q: 'Definite optimism pairs a clear blueprint for the future with committed work to build it.',
          w: 'Hoping things vaguely work out produces drift. Designing a concrete plan gives a team direction and courage.'
        }
      ]
    },
    {
      id: 'b35',
      title: 'The Innovators',
      author: 'Walter Isaacson',
      year: 2014,
      rank: 54,
      hue: 196,
      motif: 'constellation',
      topics: ['history', 'software'],
      insights: [
        {
          q: 'Digital breakthroughs almost never came from lone geniuses; they emerged from collaborative teams.',
          w: 'From early computers to the web, pairing visionaries with hands-on engineers turned wild sketches into working machines. Innovation is a team sport.'
        },
        {
          q: 'The richest inventions sit at the intersection of the arts and the sciences.',
          w: 'Ada Lovelace combined poetic imagination with mathematical logic to foresee computers making music and art. Technical skill alone misses human delight.'
        },
        {
          q: 'Open standards and shared protocols multiply creativity far beyond closed walls.',
          w: 'Giving away the foundational specifications of the internet and the web allowed millions of strangers to build on top without asking permission.'
        },
        {
          q: 'Human-computer symbiosis beats pure replacement because people and machines hold complementary strengths.',
          w: 'Tools that amplify human judgement, intuition, and craft consistently outlast attempts to sideline the person in the loop.'
        },
        {
          q: 'Physical proximity sparks accidental conversations that formal memos never create.',
          w: 'Places like Bell Labs intentionally arranged hallways so physicists, mathematicians, and builders bumped into each other daily. Serendipity thrives in shared spaces.'
        },
        {
          q: 'Turning a laboratory prototype into a joyful product requires relentless attention to craft.',
          w: 'Inventing the mouse or graphical window was half the journey; making it affordable, intuitive, and reliable brought it into everyday homes.'
        },
        {
          q: 'Patient public and institutional funding often lays the groundwork decades before commercial payoffs appear.',
          w: 'Basic research in semiconductors, packet switching, and hypertext took years of quiet backing before entrepreneurs turned them into household tools.'
        },
        {
          q: 'Peer communities driven by curiosity can build astonishingly reliable shared infrastructure.',
          w: 'Open-source software and collaborative encyclopaedias showed how shared pride in craft produces enduring public goods.'
        },
        {
          q: 'Great leaders know how to translate between big dreamers and disciplined implementers.',
          w: 'Ideas without execution stay daydreams, while execution without vision builds polished dead ends. Bridging both worlds creates breakthroughs.'
        },
        {
          q: 'Each generation of tools stands quietly on the shoulders of forgotten pioneers.',
          w: 'Tracing the lineage behind everyday devices teaches humility and sharpens your eye for quiet ideas shaping the next decade.'
        }
      ]
    },
    {
      id: 'b36',
      title: 'Guns, Germs, and Steel',
      author: 'Jared Diamond',
      year: 1997,
      rank: 24,
      hue: 158,
      motif: 'waves',
      topics: ['history', 'science'],
      insights: [
        {
          q: 'Broad patterns of human history were shaped deeply by geography and starting resources.',
          w: 'Access to domesticable crops and animals gave certain regions head starts in food surplus, population density, and specialised craft.'
        },
        {
          q: 'East-west continental axes let crops and inventions travel swiftly across shared climates.',
          w: 'Eurasia stretched along similar latitudes where wheat and horses spread easily, whereas north-south axes crossed harsh climate barriers that slowed exchange.'
        },
        {
          q: 'Food surpluses freed specialists to become builders, scholars, metalworkers, and administrators.',
          w: 'When one farmer can feed ten people, complex institutions and written records can emerge. Productivity at the base supports every layer above.'
        },
        {
          q: 'Technology spreads faster through connected networks than in isolated pockets.',
          w: 'Societies plugged into active trade corridors absorb improvements from neighbours continuously. Isolation risks losing even tools once mastered.'
        },
        {
          q: 'Dense interaction between humans and livestock reshaped public health across centuries.',
          w: 'Crowded settlements evolved both new pathogens and gradual resistance, altering encounters between distant populations dramatically.'
        },
        {
          q: 'Fragmented geography with competing neighbours often accelerated innovation over unified empires.',
          w: 'When one ruler banned ocean voyages, exploration stopped across an entire empire; where dozens of rival states competed, rejected inventors simply moved next door.'
        },
        {
          q: 'Most inventions arise from tinkering and curiosity first, then hunt for practical uses later.',
          w: 'Necessity is not always the mother of invention. Often a fresh capability creates entirely new needs nobody knew they had.'
        },
        {
          q: 'Writing began as practical bookkeeping for grain and taxes long before becoming poetry.',
          w: 'Administrative tools quietly grow into cultural engines that let knowledge compound across generations.'
        },
        {
          q: 'Ultimate environmental causes often explain outcomes better than immediate surface events.',
          w: 'Asking why one side arrived with steel ships rather than stopping at who won a battle reveals deeper structural forces.'
        },
        {
          q: 'Complex outcomes usually follow the Anna Karenina principle: success requires avoiding every single fatal flaw.',
          w: 'Just as domesticating a species requires calm temperament, fast growth, and social hierarchy all at once, missing one requirement breaks the chain.'
        }
      ]
    }
  ];

  return { CATEGORIES, BOOKS };
})();

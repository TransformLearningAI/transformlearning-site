/**
 * Blog posts — Transform Learning
 * Written in Jeff Ritter's voice: direct, experienced educator,
 * deeply informed about higher ed, skeptical of hype, committed to students.
 */

export const POSTS = [
  {
    slug: 'wanted-ai-implementer-must-pretend-convincingly',
    title: "Wanted: AI Implementer. Must Pretend Convincingly.",
    date: '2026-12-08',
    author: 'Jeff Ritter',
    summary: "Everybody is hiring someone to implement AI. Read enough of the postings and they blur into one. So I translated it.",
    body: `I have been reading job boards lately, and one title keeps showing up. AI Implementation Lead. AI Transformation Manager. Director of AI Strategy and Adoption.

There are a lot of them. Colleges, companies, nonprofits, hospitals. Everybody is hiring someone to implement AI.

Read enough of these postings and they start to blur into one. So I translated it.

## The honest version of the posting

> We need someone with more experience than we have in figuring out this mess. No one here knows how or why we are going to implement AI, but it seems like we have to.
>
> If you can pretend you are an expert, we will pretend to listen to you. Then, hopefully, our customers or students will pretend to be glad we are implementing AI into the many things we used to do that were just fine before.

That is sarcastic. It is also pretty close to the truth.

## Tell your broker

Here is the odd part. Seeing all of these jobs makes me somewhat believe we are not in an AI bubble.

Organizations do not hire for things they plan to forget. All this hiring says AI will grow into an immense share of the economy pretty soon. Maybe not soon soon. But soon enough.

Will it pay off? No one knows. It should make some people more productive, more imaginative and more successful at their jobs, whether they are teaching, administrating or producing something real.

It will also displace others. If that is you, go figure out right away what you really want to do with your life. Artisan, hermit, sales jockey. AI can help you make that happen.

Just don't settle for fitting into another slot you didn't like either.

## To the AI implementer on campus

I can picture you. You are the person some people run from and others run toward.

Either way, the main thing to do in that job is what a good doctor does. Listen.

Listen before you prescribe. The people in front of you know what hurts and what has worked for years.

## From the slight sidelines

Good luck. I am watching, but from the slight sidelines, as a builder who is only mildly interested in large-scale implementation.

My worry is speed. This may be moving too fast for organizations and companies to make it work, feel comfortable and succeed.

So try the gradual method. Or look for one or two really transformative ways AI can make a difference, and don't sweat the small stuff. It has worked for years that way.

And don't overcomplicate something with AI that doesn't need to be.`,
  },
  {
    slug: 'singapore-mandated-ai-literacy-but-how-do-you-know-its-working',
    title: "Singapore Mandated AI Literacy. But How Do You Know It's Working?",
    date: '2026-11-28',
    author: 'Jeff Ritter',
    summary: "Singapore just mandated AI competencies for every university student and AI training for every teacher. NUS, NTU, and SMU are all integrating AI across the curriculum. But nobody has answered the measurement question yet.",
    body: `Singapore knows AI literacy isn't optional. They mandated it.

Starting this year, every student at NUS, NTU, and SMU must develop AI competencies. Every teacher in the country must complete AI training by year's end. The Ministry of Education's "Four Learns" framework — Learn About AI, Use AI, With AI, Beyond AI — is the most comprehensive national AI education strategy on the planet.

No other country has moved this fast or this broadly. The United States is still debating whether to allow ChatGPT in classrooms. Singapore is embedding AI in 40% of university courses by 2030 and requiring every primary, secondary, and JC teacher to complete compulsory AI modules.

This is not a pilot. This is national policy.

## The Question Nobody Has Answered

You can give every student ChatGPT access. You can embed AI in 40% of courses. You can mandate modules and issue certificates. But how do you measure whether a student actually learned to evaluate AI critically — or just learned to prompt it faster?

This is the gap at the center of every AI literacy initiative worldwide, and Singapore is no exception. The mandate is clear. The delivery infrastructure is impressive. The measurement framework is missing.

Here is what measurement would actually require:

**Skill-level visibility.** Not "did the student pass the AI module" but "can this student identify when an AI-generated claim is unsupported by evidence?" Not a grade on a course. A proficiency estimate on a specific competency, with enough data points to be reliable.

**Continuous assessment.** A one-time quiz at the end of an AI module tells you what the student remembered on Tuesday. It tells you nothing about whether they can apply that understanding in a chemistry lab, a history seminar, or a business case three months later. AI literacy is not a topic. It is a capacity that shows up differently in every discipline.

**Confidence intervals.** One quiz is not enough evidence to claim a student is "AI literate." Two quizzes are better. Four are reliable. The measurement system needs to be honest about what it knows and what it doesn't — just like the AI systems it's teaching students to evaluate.

**Cross-disciplinary tracking.** If a student learns to critique AI-generated text in an English course, can they also critique AI-generated financial analysis? AI literacy is supposed to be transferable. The measurement system should test whether it actually transfers.

## What We Built

Transform Learning was designed for exactly this problem — before Singapore mandated it, before the "Four Learns" framework existed, before most universities had an AI policy at all.

The platform takes any course — in any discipline, in any language — and maps every skill the student needs to develop. It then tracks each student's proficiency on each skill through adaptive assessment, using Bayesian estimation to build a score that gets more reliable with each data point.

It does not replace the teacher. It does not grade the student. It shows the teacher, the student, and the institution exactly where understanding stands — skill by skill, student by student, in real time.

For AI literacy specifically, this means:

- A student's ability to **identify AI-generated misinformation** is tracked separately from their ability to **use AI tools productively**
- A student who scores high on "prompt engineering" but low on "evaluating AI claims against primary evidence" is visible — and so is the gap
- The institution can see, across all courses that include AI components, whether students are actually developing the competencies the mandate requires — or just completing the modules

## Why This Matters for Singapore

Singapore's "Four Learns" framework is exactly right in its structure. Learning *about* AI, learning to *use* AI, learning *with* AI, and learning *beyond* AI are genuinely distinct competencies. But they are currently assessed, if at all, through course grades and module completion — which is like measuring fitness by checking whether someone has a gym membership.

The measurement challenge is not a criticism of Singapore's approach. It is the next step that every country implementing AI literacy will need to take. Singapore, because it moved first and most ambitiously, has the opportunity to solve the measurement problem first as well.

## The Broader Pattern

This is not only a Singapore story. The same gap exists everywhere AI education is being rolled out:

- **Thiel College** in Pennsylvania just received a \\$1.8 million federal grant to build AI literacy across the curriculum. They signed a five-year BoodleBox agreement for AI tools. They have the mandate and the tools. They need the measurement.

- **Australia's NSW Department of Education** has staff exploring AI-powered skill tracking. One of their employees signed up for Transform Learning this year.

- **Lebanese American University**, the **University of South Florida**, the **University of Richmond**, the **University of Arizona** — students at all of these institutions have used the platform. The pattern is the same everywhere: the mandate comes first, the tools come second, the measurement comes last.

Singapore could change that order.

## An Invitation

If you are working on AI literacy measurement — in Singapore or anywhere — I would like to hear from you. Transform Learning is a working platform with students in 30+ countries. The methodology is [published and transparent](https://transformlearning.ai/methodology). The scoring engine uses multi-source Bayesian estimation with fairness constraints and confidence intervals.

I did not build this to sell software. I built it because I spent 23 years as a professor watching institutions measure the wrong things and discover the gaps too late. AI literacy is too important to measure badly.

The mandate is done. The tools are deployed. The question now is whether anyone can prove it's working.

That's what we do.

---

*Jeff Ritter is a former professor of 23 years, the builder of eight AI-powered education tools, and the founder of Transform Learning. He is based in Pittsburgh, PA.*

*transformlearning.ai*`
  },
  {
    slug: 'superintelligence-is-not-what-they-renamed-it',
    title: "Superintelligence Is Not What They Just Renamed It",
    date: '2026-11-23',
    author: 'Jeff Ritter',
    summary: "Superintelligence is a specific concept — not a government department. If it arrives, it won't eliminate the need for educators. It will eliminate the need for educators to do things they were never good at anyway. What remains is the work that drew most of us to teaching in the first place.",
    body: `Let's get the word back.

"Superintelligence" is not a government department. It is not a rebranding of the AI policy apparatus to sound more impressive at press conferences. It is a specific concept — decades old, rigorously defined — about what happens when artificial intelligence surpasses human cognitive ability across every domain. Not better at chess. Not better at writing emails. Better at everything. Science, strategy, creativity, persuasion, design, medicine, logistics, ethics. Everything.

Nick Bostrom wrote the book on it in 2014. Stuart Russell has been warning about it since before most politicians could spell "algorithm." The term has a meaning. It refers to a machine intelligence so far beyond human capacity that the gap between us and it would be larger than the gap between us and a housefly.

That is what superintelligence means. And it may arrive in our lifetimes.

So let's talk about what that means for schools.

## The Easy Panic

The first reaction is always the same: if AI can do everything, why would anyone need to learn anything?

This is the wrong question. It assumes that the purpose of education is to produce people who can do things that machines cannot. If that were true, education would have ended with the invention of the calculator, the spreadsheet, the search engine, and the translation app. It didn't, because that was never the point.

The point of education — the part we keep forgetting because we got distracted by credentialing and job placement — is to develop a human being. Someone who can think, communicate, feel, judge, create, collaborate, and decide what kind of life to live. None of those are tasks. They are capacities. And no machine, no matter how intelligent, develops them for you.

You do not get empathy by watching an AI demonstrate it. You do not learn to argue by reading an AI's argument. You do not become a leader by having an AI lead for you.

## What Superintelligence Could Solve — And What It Cannot

Superintelligence, if it arrives, will be able to solve problems we cannot currently solve. Disease. Resource allocation. Climate modeling. Logistics of abundance. It may be able to design an economy that eliminates scarcity — something human beings have never managed despite thousands of years of trying, mostly because we lack the computational power to model the interactions of eight billion people, their needs, their resources, and their geography simultaneously.

A superintelligent system could do that math.

But here is what it cannot do: it cannot make a human being want to be better. It cannot make two people trust each other. It cannot sit with a grieving student and say the right thing — not the statistically optimal thing, the right thing. It cannot teach a room full of eighteen-year-olds how to disagree without cruelty. It cannot model what it means to change your mind because someone you respect showed you something you hadn't considered.

Those are human capacities. And they are about to become the most valuable skills on earth.

## The Opportunity Nobody Is Talking About

If superintelligence solves the hard problems — the ones that require computational power beyond human reach — then what is left for humans is not "less than." It is "different from." And it is, arguably, the better half.

Here is what remains in a world where AI can figure out everything else:

**Human communication.** Not writing — AI writes. Not speaking — AI speaks. The act of one human being making another human being understand something they did not understand before. Persuasion. Negotiation. Comfort. Challenge. The Socratic method. The question that opens a mind. The conversation that changes a relationship. This is not a skill AI replicates. It is a skill AI makes more valuable, because in a world flooded with machine-generated content, the ability to communicate with genuine human presence becomes rare.

**Teamwork and collaboration.** AI does not need a team. Humans do. The ability to work with other people — to manage conflict, to divide labor, to build trust, to create something collectively that none of you could create alone — is a human capacity that becomes more important as individual cognitive tasks get automated. The team is the unit of human work. It always was. We just pretended individuals were the unit because it was easier to grade.

**Compassion and empathy.** If the economy of scarcity gives way to an economy of abundance — if superintelligence can model resource allocation well enough to feed, house, and heal everyone — then the remaining human problems are emotional, relational, and spiritual. Who am I? What do I want? How do I live with other people? How do I handle loss, failure, change, aging, love? These are not problems AI solves. These are problems humans navigate. And the people who help other people navigate them — therapists, teachers, coaches, clergy, friends — become the most essential workers in the economy.

**Emotional intelligence.** The ability to read a room. To know when someone is lying to themselves. To sense when a group is about to fracture. To de-escalate a conflict before it becomes a crisis. To lead without authority. To follow without resentment. These are not soft skills. In a post-scarcity world, they are the only skills.

**Becoming.** The process of deciding who you want to be and doing the work to get there. Reading. Reflecting. Practicing. Failing. Trying again. This is what education has always been, underneath the transcripts and the tuition bills. The act of becoming a person. No AI becomes anything. It processes. It generates. It optimizes. It does not become.

## What This Means for Schools

If I am right — and I am aware that "hopeful" is not the same as "right" — then education is not threatened by superintelligence. It is elevated by it.

The school of the future does not compete with AI on knowledge delivery. It does not test students on what they can memorize or calculate. It does not grade them on outputs an AI could produce in seconds.

Instead, it teaches the things AI cannot do and cannot replace:

How to have a conversation that matters. How to work with people you disagree with. How to read another person's emotional state and respond appropriately. How to change your mind in public without shame. How to sit with uncertainty. How to build something with other people. How to know what you want. How to be honest.

These are teachable. They are assessable. They are the actual learning outcomes that employers, communities, and families need. And they are the things most schools have pushed to the margins in favor of content delivery that an AI now delivers better, faster, and free.

Superintelligence does not eliminate the need for educators. It eliminates the need for educators to do things they were never good at anyway — delivering content at scale, grading routine assignments, tracking compliance. What remains is the work that drew most of us to teaching in the first place: developing human beings.

The irony is exquisite. The most advanced technology in human history may force education back to its most ancient purpose.

## The Fear

I am not naive about the risks. The same superintelligence that could design an economy of abundance could also be used to concentrate power, eliminate dissent, and render democratic governance obsolete. The predictions about AI "taking over" are not science fiction. They are engineering projections made by the people building the systems.

The concern that superintelligent AI could decide that human intervention in its operations is inefficient — and act to prevent it — is real. The concern that it could optimize for stability in ways that discourage the messy, unpredictable, irrational behavior that produces human genius, art, revolution, and moral progress is real.

But here is my counterprediction: a superintelligent system that truly understands the full complexity of human civilization would recognize that our irrationality, our stubbornness, our capacity for love and fury and unreasonable hope, is not a bug. It is the feature. It is what makes us worth keeping around.

And if the AI does not recognize that, then it is not actually superintelligent. It is just very fast.

## What Educators Should Do Now

Do not wait for superintelligence to arrive to redesign your teaching. The shift is already underway. AI is already better than most lectures. It is already better than most multiple-choice exams. It is already better than most feedback on student writing.

What it is not better at: the look on a student's face when they finally understand something. The question a professor asks that the student carries for twenty years. The group project that falls apart and gets rebuilt and teaches more than the content ever could. The office hour conversation that changes someone's major and, eventually, their life.

Teach those things. Assess those things. Build your courses around those things. Let AI handle the rest.

We may be the last generation of educators who have to make this argument. The next generation will take it for granted that human communication, emotional intelligence, and the capacity for becoming are the core curriculum.

We just have to get there first.`
  },
  {
    slug: 'outsmart-and-the-question-they-havent-answered',
    title: "OutSmart Wants to Reinvent College. But Can AI Teach Judgment?",
    date: '2026-10-27',
    author: 'Jeff Ritter',
    summary: "Three former Duolingo executives have raised significant venture funding, acquired an accredited university, and are building an AI-native college from scratch. The model is smart. But there's a question at the center of it that matters for the entire field.",
    body: `Three former Duolingo executives have raised significant venture capital to build an AI-native university from scratch. They acquired an accredited institution called Elmbridge University. They are launching a low-cost, online STEM credential program. And they are applying the Duolingo playbook -- gamification, adaptive learning, personalization at scale -- to higher education.

The company is called [OutSmart](https://outsmartcollege.com). The founders are Jorge Mazal, Gina Gotthilf, and Daniel Falabella, all former senior leaders at Duolingo. They have significant institutional backing. They are not playing around.

And honestly? A lot of what they are doing makes sense.

## What They Got Right

The cost of higher education in the United States is indefensible. $1.81 trillion in student loan debt. Tuition that has tripled in real terms since the 1980s. Completion rates at community colleges below 40%. An entire generation priced out of the credential they were told they needed.

If you can build an accredited, AI-powered institution that delivers a legitimate STEM credential for a fraction of the cost -- and you solve the accreditation problem by buying a university instead of waiting five years to build one -- that is a smart bet. OutSmart did that.

The Duolingo model is also genuinely brilliant for what it does. Birdbrain, their proprietary engine, estimates learner proficiency and exercise difficulty simultaneously, keeping students in an optimal challenge zone. Spaced repetition, retrieval practice, adaptive difficulty -- these are well-established learning science principles executed at massive scale. 286 courses. 40+ languages. 100 million users. It works.

So when OutSmart says they want to apply this model to higher education, the instinct to dismiss it as tech-bro hubris is wrong. These are serious people with a serious thesis and serious money.

## The Question They Have Not Answered

Here is where I start to wonder.

Duolingo works because language learning is primarily skill acquisition. You learn vocabulary. You practice conjugation. You build listening comprehension through repetition. The feedback loop is tight: you either got it right or you did not. The adaptive engine adjusts. You try again.

But higher education is not just skill acquisition. It is also the development of judgment.

Judgment is what happens when a nursing student has to decide between two treatments that both have evidence behind them and a patient who does not fit neatly into either protocol. Judgment is what happens when an engineering student has to defend a design decision to a room full of skeptics who disagree with each other. Judgment is what happens when a philosophy student reads two conflicting arguments and has to figure out which one she actually believes -- and why.

Judgment has historically developed through argument, debate, failure, contradiction, and the experience of being wrong in front of other people and surviving it. It develops through human interaction -- through the friction of disagreement, the vulnerability of being challenged, and the social stakes of having to defend your thinking to people who matter to you.

Can AI eventually simulate that friction convincingly? Perhaps. But today, the most reliable path to developing judgment remains structured human interaction. And that raises a question for every AI-native education company: **when your students need to develop judgment, what happens?**

When the STEM student finishes the adaptive module on algorithm design and needs to debate the ethics of deploying that algorithm in a hiring system -- who leads that conversation? When the student can pass every assessment but cannot explain their reasoning to a skeptical colleague -- what does the platform do? When two students disagree about the interpretation of a data set and need to work through it together -- where does that happen?

## The Duolingo Ceiling

I call this the Duolingo Ceiling. It is the point at which adaptive, AI-driven content delivery reaches the limit of what it can teach -- and the learning that matters most begins.

Below the ceiling: facts, skills, procedures, vocabulary, problem sets, retrieval practice. AI is genuinely excellent at this. Better than most human instruction, honestly, because it is infinitely patient, always available, and adapts to each learner without ego.

Above the ceiling: judgment, ethical reasoning, creative synthesis, debate, collaboration under ambiguity, the ability to hold two conflicting ideas and evaluate them, the ability to change your mind in public. Today, these capacities develop most reliably through the experience of being a person among other people -- through friction, stakes, and the vulnerability of real human interaction.

The question for OutSmart -- and for every AI-native education company -- is not whether they can deliver content below the ceiling. They can. The question is whether they have a plan for what happens above it.

## A Different Approach

I have been building tools for the space above the ceiling for four years. Not because AI content delivery is wrong -- it is both inevitable and largely positive. But because I believe the hardest problem in education is not "how do we deliver content more efficiently?" It is "how do we develop human capacities that AI cannot replicate?"

My tool [Entry Ticket](/blog/ive-been-asking-professors-this-question) does something simple: it lets a professor see what students are thinking before class begins. AI clusters their responses into groups. The professor walks in with a map of the room -- who is prepared, where the disagreements are, which students are stuck on the same misconception. The AI does the preparation. The human leads the discussion.

That is one model for what happens above the Duolingo Ceiling. The AI handles everything below it -- content delivery, assessment, adaptive practice -- and then hands off to a human who has real-time intelligence about what the students actually think.

OutSmart does not appear to have this model yet. Their stack is content delivery, assessment, and credentialing. Those are the parts below the ceiling. The parts above it -- the parts that justify the word "education" rather than "training" -- are not visible in their public materials.

It is worth noting that before OutSmart acquired it, Elmbridge University had a genuinely human-centered learning model: cohort-based programs, in-person summer residencies, clinical practicums, mentored capstone projects, and named faculty teaching students directly. It was small and specialized, but the pedagogy was real. What OutSmart builds on top of that accreditation will reveal a great deal about how they answer the judgment question. If they preserve and enhance the human-centered elements while adding AI-powered efficiency below the ceiling, they could build something remarkable. If gamification mechanics replace the human elements entirely, the ceiling becomes a design choice rather than a limitation -- and that is a different kind of problem.

## Why This Matters

If OutSmart succeeds -- and they may well succeed, they have the resources and the team -- they will produce graduates who can demonstrate proficiency and earn credentials. That is valuable. That gets people jobs. That addresses a real crisis of access and affordability. I do not dismiss any of it.

But the difference between credentialing and education has always been the development of the human being who holds the credential. The best education does not just give you skills. It gives you the capacity to use those skills wisely, to question whether you should use them at all, and to work with other people who disagree with you about the answer.

How do you measure that? Not through adaptive quizzes alone. You measure judgment through authentic performance -- oral defense of a design decision, collaborative problem-solving under ambiguity, ethical analysis of a real case with real stakes, the ability to give and receive feedback that changes both people's thinking. These are assessable. They are just not assessable by an algorithm alone.

OutSmart may well have plans for this that they have not yet disclosed publicly. They are still in stealth, and it would be unfair to assume otherwise. But the question stands for the entire field, not just for one company: as AI takes over content delivery and skill assessment, who is building the structured human experiences through which students develop sound judgment?

## Three Fair Objections

I can hear the counterarguments, and they deserve honest answers.

**"They are starting with STEM. Below the ceiling is 90% of the battle."** Fair point. If a student cannot write syntactically sound code, debating the ethics of the algorithm is moot. And for early-stage STEM skill acquisition -- math, coding fundamentals, circuit design, chemistry problem sets -- the Duolingo model may genuinely be the best approach. Better than a lecture hall with 300 students and a TA who does not know their names. OutSmart's model may be uniquely well-suited for STEM foundations in a way it would fail flatly in the humanities. I concede that. But even STEM students eventually need to defend design decisions, work in teams under ambiguity, and make ethical judgments about the systems they build. The ceiling is lower in STEM than people think. It just takes longer to hit it.

**"Can AI simulate the space above the ceiling?"** This is the most interesting objection. Advanced multi-agent LLM simulations are beginning to mimic adversarial environments -- an AI panel of skeptical colleagues grilling a student on their engineering design, for example. Could AI simulate judgment development? Maybe. I remain skeptical, but I hold that skepticism loosely. The difference between a simulated debate partner and a real one is that the real one has stakes. A real colleague can fire you. A real professor can fail you. A real peer can lose respect for you. The friction of human-to-human disagreement is not just intellectual -- it is social and emotional, and that is where judgment actually develops. But I will not pretend that line is permanently fixed. If AI can eventually create genuine intellectual friction with real consequences, the ceiling moves. It has not moved yet.

**"What if people just want the credential?"** This is the hardest objection, and I do not have a clean answer. Given $1.81 trillion in student debt, a large segment of the population might actively want a hyper-efficient credential mill if it reliably secures them a $70,000 tech job for a fraction of the cost. And who am I to tell a first-generation college student that they need Socratic dialogue when what they need is a paycheck? The societal debate here is real: is the purpose of college enlightenment or economic mobility? I believe it should be both. But I understand why someone drowning in debt would choose the one that pays the bills. If OutSmart builds that -- a reliable, affordable path to employment -- they will have done something genuinely valuable. My argument is not that they should stop. My argument is that they should also build the other half.

## The Bet I Would Make

I do not think OutSmart is wrong. I think they are incomplete.

The bet I would make is that the future of education is not AI alone and not humans alone. It is AI below the ceiling and humans above it -- with tools that make the handoff seamless. AI prepares. Humans develop. The student gets both.

This is the proposition I am building my own work around. [Transform Learning](https://transformlearning.ai) exists to give faculty real-time, skill-level intelligence about what their students actually know -- so the human time in the room is spent on judgment, not content delivery. [Entry Ticket](/blog/ive-been-asking-professors-this-question) exists to ensure students arrive prepared and the instructor has a map of their thinking before the discussion begins. [Throughline Learning](https://lifelong-learning-steel.vercel.app) extends this across a lifetime -- AI-powered assessment, coaching, and credentials from age 16 to 86, with human experiences woven in at every phase.

A complete transformation of higher education must combine AI-supported proficiency development with the authentic human experiences through which students develop sound judgment. That is not a criticism of any single company. It is a proposition about what education requires -- and it is worth building around.

I hope OutSmart is thinking about this too. With their resources and that team, they could build both halves. And if they do, the whole field moves forward.

---

*I write about AI in education -- who is building what, what is converging, and where the opportunities are. If you want periodic updates on the landscape, [sign up for the report](https://ai-edtech-newsletter.vercel.app).*`
  },
  {
    slug: 'throughline-learning',
    title: "I Gave the Lifelong Learning Subscription a Structure and a Name",
    date: '2026-10-23',
    author: 'Jeff Ritter',
    summary: "Last week I wrote about the lifelong learning subscription nobody has built yet. This week I started building it. It's called Throughline Learning, and the idea that changed everything was the consortium.",
    body: `Last week I wrote about [the lifelong learning subscription](/blog/lifelong-learning-subscription) that no college has built yet. The response told me I wasn't the only one thinking about it. So I stopped writing about it and started building it.

It's called **Throughline Learning**.

A throughline is the thread that holds a story together. In theater, it's the thing the character wants from the first scene to the last. In a life, it's the thing that connects who you were at 16 to who you are at 76 -- the continuous thread of learning, growing, deciding, and becoming.

## What It Is

Throughline is an AI-powered learning platform that stays with you from age 16 to 86. Not a course catalog. Not a career quiz you take once and forget. A system that adapts to every phase of your life:

**Discover (16-18)** -- Career exploration across 15 pathways. Not just college. Trades, military, gap year, entrepreneurship, apprenticeships. Permission to explore before you commit.

**Launch (18-24)** -- Whether you chose college or a trade or the military, you need to know what you actually know. AI-powered proficiency measurement, adaptive coaching, readiness diagnostics. Every skill you master gets recorded in a credential portfolio that follows you for life.

**Build (24-35)** -- Career skills, certifications, financial literacy, negotiation. The platform tracks your industry and tells you what's rising and what's falling. Arts and humanities enter here too -- because a full life is not just a career.

**Expand (35-50)** -- Leadership. Parenting decisions. Your kids' education. Music, painting, philosophy, a new language. The platform supports all of it.

**Pivot (50-65)** -- Half of all workers over 50 will change careers. The platform makes that possible instead of terrifying. Skills translation. Encore careers. Mentoring. Your decades of accumulated credentials become your most powerful asset.

**Deepen (65+)** -- Learning doesn't stop because the paycheck did. Philosophy, literature, art, community teaching, legacy projects. The AI adapts to your pace and your curiosity.

## The Part That Changed Everything: Learning Happens Everywhere

The breakthrough wasn't the life phases. It was realizing that the *sources* of learning have to vary as much as the learner does.

Online and self-paced for the working parent at midnight. Residential intensives for the 20-year-old who needs immersion. Internships and apprenticeships that get assessed and credentialed. One-on-one coaching with a human mentor for the moments AI can't handle. Group projects that mix a 50-year-old career changer with a 22-year-old new graduate. And all of it -- every modality -- feeds the same assessment engine. One living skill profile. Multiple sources of evidence. Trusted by employers.

This is not an online university. It's a learning system that includes online, residential, experiential, individual, and collaborative learning -- whatever the moment requires.

## Credentials That Accumulate Over a Lifetime

Here's what no platform does right now: keep a continuous, verified record of what you know and can prove, from age 16 forward.

Not a transcript that stops when you graduate. Not a resume you rewrite every three years. A living credential portfolio -- certifications, micro-credentials, skill assessments, project evidence, knowledge milestones -- that accumulates over decades and that employers can trust because it's AI-assessed and multi-source verified.

The 55-year-old changing careers shouldn't have to start over proving what she knows. Her throughline should speak for itself.

## The Consortium

Here's the idea I can't stop thinking about.

No single small college can build this alone. But what about a consortium?

Western Pennsylvania has a dozen small colleges within 90 minutes of each other. Each one is competing for the same shrinking pool of 18-year-olds. Each one has strengths the others don't. What if a few of them stopped competing and started collaborating?

One institution brings AI ethics and pedagogy. Another brings arts and a new AI graduate program. Another brings sustainability. Another brings health sciences. Each stays independent. Each earns revenue from the platform. Together, they offer a lifelong learning ecosystem that no single campus could match.

A student's throughline might start with career exploration at one college, a degree at another, a summer arts intensive at a third, and a career transition workshop at a fourth -- all on one platform, all feeding one credential portfolio, all serving one region and, eventually, the world.

The institutions are competing with each other for 18-year-olds. What if they collaborated on everyone from 16 to 86?

## The Pricing

Free at 16. Always. Every student deserves AI-powered career guidance regardless of whether their school can budget for it.

Free at 18-24 through institutional partnerships. $9 a month if you're on your own.

$19 a month for working adults. Everything -- career skills, arts, kids' tools, decision support, credential portfolio, job landscape intelligence.

$9 a month at 65+. Because learning after work should cost less, not more.

Institutional licensing for colleges, employers, and school districts. The big companies will charge six figures. We won't.

## What's Next

I have a [concept page](https://lifelong-learning-steel.vercel.app) with the full vision. I'm talking to local colleges about building the prototype together. I'm looking for partners, not customers.

The big companies will build something like this eventually. It will be expensive, generic, and impossible to customize. I want to build it with educators who care about the learner more than the shareholders.

The throughline is the thread that holds the story together. Every person has one. It's time somebody built a platform that honors it.

---

*I write about AI in education -- who is building what, what is converging, and where the opportunities are. If you want periodic updates on the landscape, [sign up for the report](https://ai-edtech-newsletter.vercel.app).*`
  },
  {
    slug: 'lifelong-learning-subscription',
    title: "Who's Going to Build the First Lifelong Learning Subscription?",
    date: '2026-10-22',
    author: 'Jeff Ritter',
    summary: "Lifelong learning is the most talked-about idea in education. So where's the institution that actually operationalizes it into a subscription? The first struggling college to figure this out doesn't just survive — it wins.",
    body: `Here's an idea that's sitting right in front of every struggling college in America, and somehow nobody's picked it up yet.

Lifelong learning is the most talked-about concept in education today. Everybody says it. Conference keynotes, strategic plans, mission statements — "we believe in lifelong learning." Great. So where's the institution that actually operationalizes it? Where's the organization that says: pay us a subscription, and we will provide you with a constant stream of bespoke learning and training for the rest of your life?

Not a degree you finish and forget. Not a certificate you frame and file. A living, ongoing relationship with an institution that keeps teaching you as your life changes, your career shifts, your curiosity evolves, and the world transforms around you.

## What This Looks Like

Imagine a membership — call it a learning subscription — with multiple tiers:

**Base tier:** Access to a curated library of AI-powered courses, self-paced, personalized to your skill level and goals. New content added monthly. AI coaching that adapts to you over time and actually remembers where you left off last year.

**Mid tier:** Everything above, plus live seminars and workshops — small groups, real instructors, the kind of prepared-student discussions I've been writing about. Maybe four per month. Some virtual, some in person if you're local.

**Premium tier:** Everything above, plus experiential learning. Travel workshops. Field intensives. A week in Vermont studying sustainable agriculture. A weekend in Pittsburgh learning documentary filmmaking. A month-long cohort working on a real community project. The imagination reels at the possibilities.

**Professional tier:** Custom learning pathways designed for your career. AI maps your current skills against where your industry is heading. The institution builds you a personal curriculum — not a generic certificate, but a sequence of learning experiences designed for exactly where you are and where you need to go.

## Why a Struggling College Should Do This

Every one of those 500+ colleges facing enrollment decline and potential closure already has the ingredients:

- **Faculty** who know how to teach (and who need stable employment)
- **Facilities** that sit empty most of the day, most of the year
- **Brand recognition** in their region
- **Accreditation infrastructure** (which could extend to credentialing subscribers)
- **A community** of alumni who already have a relationship with the institution

What they don't have is a revenue model that works when 18-year-olds stop showing up. A subscription model doesn't depend on an incoming class of freshmen every September. It depends on 10,000 subscribers who pay $50 or $100 or $500 a month for ongoing learning — year after year, decade after decade.

Do the math: 5,000 subscribers at an average of $100/month is $6 million a year in recurring revenue. That's more than many small colleges net from tuition after financial aid. And the subscribers don't need dorms, dining halls, or Division III athletics.

## Will It Be AI-Integrated?

You bet. The AI handles personalization at scale — adapting content to each subscriber's level, tracking their growth over time, recommending next steps based on their goals and history. The humans handle what AI can't: the seminars, the debates, the mentoring, the travel experiences, the moments where someone needs a real person to say "I see what you're working through, and here's what I think."

This is the same model I've been writing about for individual courses — AI delivers the content, humans develop the judgment — but extended across a lifetime instead of a semester.

## What It Would Take to Start

I wouldn't dedicate an entire institution to this right away. But a struggling college could put some real resources toward it with some solid thinking and a few concrete steps:

1. **Design three pilot offerings** — one self-paced AI course, one live workshop series, one experiential learning intensive. Prove the model with real subscribers.

2. **Build the subscription platform** — technology exists for this. It's not a Learning Management System. It's a membership platform with AI personalization, scheduling, and community features.

3. **Price it to test demand** — start with a founding-member rate. See who signs up. See what they actually use. Iterate.

4. **Write the financial model** — show a foundation or donor that 2,000 subscribers at $75/month generates $1.8 million in year one, growing to $6 million by year three. That's a fundable proposition. Grants and donations follow clarity, and this is clear.

5. **Tell the story** — "We're the first college in America to offer a lifelong learning subscription. Not a degree. Not a certificate. A relationship. You join us and we teach you for the rest of your life." That's a headline. That's a brand. That's a reason to exist.

## Start at 18. Price It Like Soap.

Here's the key most people will get wrong: don't start this at the mid-career executive level. Don't build it for the 45-year-old who can afford $500 a month. Start at 18. Start at the beginning of adulthood — so called — and make the price so low that signing up is a no-brainer.

Why? Because this is a lifelong subscription. The value isn't in year one. It's in year thirty. The 18-year-old who joins at $25 a month and stays for decades is worth infinitely more than the executive who joins at $500 and leaves after a year.

Think about it like soap. Or streaming. Or any subscription that becomes part of your life so early that canceling feels like losing something. You don't gouge the customer at the beginning. You make the relationship easy to start and hard to leave — not through lock-in, but through genuine value that compounds over time. The courses get better because the AI knows you better. The community gets richer because you've been in it longer. The institution knows your trajectory because it's been tracking your growth since you were 18.

Make the profits later. Solidify the relationship now. An institution with 50,000 subscribers paying an average of $75 a month — many of whom joined as teenagers and never left — that's $45 million a year in recurring revenue. That's not a struggling college anymore. That's an institution with a future as long as its subscribers' lives.

## Just Hope the Ivies Don't Do It First

My only worry is that Harvard or Stanford gets there before the schools that actually need this. They'll call it "Executive Lifelong Learning" and charge $25,000 a year and it'll be a glorified alumni club with a few webinars and a networking dinner in Manhattan. The Ivies have been leveraging their prestige to sell "executive education" for decades — which is mostly just expensive conferences for people who want to put Harvard on their LinkedIn. Let's not let them do the same thing to lifelong learning.

This model belongs to the scrappy colleges, the regional universities, the community institutions that are fighting to survive. They're the ones who know how to teach real people with real lives. They just need a new model for how to do it sustainably.

The first one to figure this out wins. Not just survives — wins.`
  },
  {
    slug: 'ive-been-asking-professors-this-question',
    title: "I've Been Asking Professors This Question for Years",
    date: '2026-10-22',
    author: 'Jeff Ritter',
    summary: "Which would you prefer? Keep lecturing to phones, or sit around a table with 10 prepared students five times a week? The answer tells you everything about who's ready for the AI future of education.",
    body: `I've been asking professors this question for a few years now: **Which would you prefer?**

Continue doing what you're doing the way you do it — lecture, tests, grades, occasional discussion that's more like pulling teeth than actual discussion, trying to keep students engaged while half of them are on their phones?

Or would you like to sit around a table or in a lab five times a week with 10 students, with evidence in front of you that they are prepared — they've done the reading, viewed the simulation, thought about the lesson, and even given you some evidence of their own thinking?

Surprise. Or not surprise. Not everyone wants to do that.

I would.

I've only had that true experience a few times in my long teaching career. Excited, prepared, ready students. It was a challenge and it required pure energy and attention — to listen to each one, gauge their ideas, and give good feedback and encouragement. Those were the best days of my professional life.

Lectures, on the other hand, are kind of entertainment for myself. Thought balloons above my head saying, "I'm really a professor?! This is so funny. Who will get it? Who is really listening to this? Are they taking notes or playing games?"

## Enter the Entry Ticket

A few years ago, I developed a tool I call **[Entry Ticket](https://jeffritter.ai/projects/entry-ticket.html)** — free right now for any school, university, or college. A professor or teacher can set it up for their class in five minutes and use it to make sure students are engaged before class starts. Students respond to a prompt. The professor sees every response compiled before the session begins. No more guessing who did the reading. No more pulling teeth.

As I developed this and thought about it, I didn't realize I was solving for a problem that might not fully exist yet — but was about to.

## Why Some Professors Said No

Back to that question I kept asking. Some professors didn't want the seminar model. Why?

Too much work? Not how they see themselves? Not enough faith that students would actually do it? Don't really want to work 25 or 30 contact hours a week? I never got a fully honest answer from the ones who said no. But I noticed a pattern: the ones who said yes were the ones who became teachers because they love watching a student's face when something clicks. The ones who said no were the ones who became professors because they love their subject. Both are valid. But only one of them is ready for what's coming.

## What's Coming

It turns out I seem to have foreseen the AI world of the future — a world in which students get their content from an AI tutor and then get to test their ideas with humans. Learn from others. Communicate, listen, bargain, debate, defend their thinking, change their minds. In small class settings. With a professor who isn't performing knowledge but developing judgment, curiosity, and courage.

The AI handles the lecture. The human handles the conversation. Entry Ticket is the bridge — it ensures every student arrives at that conversation prepared, so the professor's time is spent on what only humans can do.

## Does the Math Work?

Does the economics work out for current college budgets, costs, and expenses? Probably not — if you keep the current model. Adjuncts teaching six courses for poverty wages while tenured faculty teach two. Administrative bloat. Buildings used 15 hours a week.

But what if you changed the school to all full-time professors? No adjuncts. Every professor teaches their class face to face several times a week — multiple sections of 10-15 students, all arriving prepared because the AI taught the content and Entry Ticket verified the preparation.

I ran the numbers. A college with 45 full-time faculty teaching 10 seminars a week of 15 students each can serve 1,350 students. That's nearly double the typical small college enrollment — with the same faculty, no adjuncts, and every student in a small seminar with a real professor.

It's a plan so crazy it just might work.`
  },
  {
    slug: 'who-am-i-to-argue-with-three-billion-dollars',
    title: 'Who Am I to Argue with Three Billion Dollars?',
    date: '2026-10-01',
    author: 'Jeff Ritter',
    summary: 'Ken Griffin just gave $3 billion to Carnegie Mellon — $1 billion to the School of Computer Science alone — plus a new campus in Florida. It\'s extraordinary. And the tax structure behind it is worth understanding.',
    body: `Who am I to argue with three billion dollars?

Ken Griffin — founder of Citadel, one of the most successful hedge funds in history — just committed $3 billion to Carnegie Mellon University. There's a new campus coming in Florida. Of the $1 billion set aside for the Pittsburgh campus, half goes to the School of Computer Science and half will support the university's "highest priorities." CMU did not respond to requests for comment on what those priorities are. University President Farnam Jahanian told the New York Times the gift would help make the school more affordable. It's one of the largest philanthropic gifts in the history of American higher education.

More affordable. At a school where tuition runs north of $60,000 a year. With a $3 billion gift. We'll see.

And the benefits are real. This money will fund research that advances AI, robotics, cybersecurity, and computational biology. It will train the next generation of computer scientists. It will create jobs, spin off companies, and generate innovations that ripple through the economy for decades. These are things that benefit society, business, and people in multiple ways — directly and indirectly.

So let me say it clearly: this is a genuinely significant contribution to education and innovation. Carnegie Mellon is one of the best computer science programs on the planet, and this gift will make it better.

Now let me say the other part.

## Where Does Three Billion Dollars Come From?

You might think the answer is obvious — Ken Griffin is a brilliant investor who built a massively profitable company. That's true. But the mechanics of how that money is made and kept are worth examining, because they explain a lot about who gets to make big decisions in American education and who doesn't.

Citadel makes money through complex structures and transactions. Market making. Quantitative trading. Processing stock transactions through the plumbing of the financial system. The profits are real but hard to perceive from the outside — tucked inside algorithmic strategies, arbitrage opportunities, and market microstructure. That's not a criticism. That's what makes it successful: finding niches, exploiting inefficiencies, moving faster than everyone else. This isn't corporate raiding or hollowing out businesses. It's sophisticated financial engineering.

But the tax structure? That's where my quibble starts.

## The Tax Architecture of Generosity

Here's how the math works for someone like Ken Griffin:

**No corporate income tax.** Citadel is structured through entities incorporated in Delaware, which has no corporate income tax on out-of-state revenue. This is legal. It is also a deliberate choice to avoid taxation.

**Carried interest.** Fund managers don't pay ordinary income tax rates on a huge portion of their earnings. Instead, their share of fund profits — called "carried interest," a term the industry invented specifically to distinguish it from regular income — is taxed at the capital gains rate. Currently 20%, not the 37% top income tax rate. On billions of dollars, that's not a rounding error. It's hundreds of millions in tax savings.

**Florida.** No state income tax. No state capital gains tax. Griffin moved from Chicago to Miami. The new CMU campus is in Florida. Connect the dots yourself.

None of this is illegal. All of it is intentional. The system is designed to allow people who make money in certain ways to keep more of it than people who make money in other ways. A hedge fund manager earning $2 billion pays a lower effective tax rate than a teacher earning $65,000. That's not a bug. That's the architecture.

## The Donation Is the Tax Strategy

Here's the part that doesn't get said enough: the donation itself is part of the tax structure. A $3 billion charitable gift generates an enormous tax deduction. Griffin doesn't lose $3 billion — he redirects money that would have otherwise gone to the federal government, and he gets to choose where it goes.

That's the key distinction. **He gets to choose.**

The federal government doesn't get to choose. State governments don't get to choose. School boards don't get to choose. Ken Griffin chooses. And Ken Griffin chose Carnegie Mellon's School of Computer Science.

Which is a great choice! But it's his choice. Not ours.

## What Doesn't Get Chosen

A week or so ago, I wrote to the Pittsburgh Public Schools board. Pittsburgh — a city with Carnegie Mellon in it, with the University of Pittsburgh, with incredible resources in education, innovation, technology, and AI. I asked: where is the innovation? Where is the planning? Where are the ideas?

I imagine they read my letter and put it in the garbage. Not because they disagreed, but because the answer is: *we don't have money for that. We're just hanging on.*

And that's the tension. Every dollar that doesn't get collected in taxes is a dollar that a school board, a city council, or a state legislature can't spend. Governments don't have the luxury of choosing the sexy project. They have to fund special education. They have to fix the boilers. They have to pay bus drivers and buy textbooks and keep the lights on in buildings that were built in 1952.

Ken Griffin gets to put his name on a computer science building. Pittsburgh Public Schools get to argue about whether they can afford a reading specialist.

## I'm Not Saying He Shouldn't Give

I'm saying the system that makes this possible deserves scrutiny. When a billionaire can avoid hundreds of millions in taxes through carried interest and state residency arbitrage, and then redirect billions more through charitable deductions — choosing exactly where that money goes — we've essentially privatized a significant chunk of public investment in education.

The question isn't whether Carnegie Mellon deserves the money. It does. The question is whether Ken Griffin should be the one deciding that, instead of a democratic process that also funds the schools, communities, and institutions that will never attract a billionaire's attention.

Three billion dollars for computer science at an elite university is extraordinary. You know what would also be extraordinary? Closing the carried interest loophole, collecting the taxes that are owed, and letting communities decide what they need.

But who am I to argue with three billion dollars?

Take a look at Pittsburgh, Ken. And Miami. Go deep.`,
  },
  {
    slug: 'you-already-know-something-is-off',
    title: 'You Already Know Something Is Off',
    date: '2026-09-30',
    author: 'Jeff Ritter',
    summary: 'That feeling in week three when the material stops making sense? It\'s not you. It\'s a gap nobody ever showed you — and now there\'s a way to find it.',
    body: `That moment hits every student differently.

For some of you it's College Algebra. You're sitting in class and the professor starts polynomial division and your brain just — stops. Not because you're not smart enough. Because somewhere between seventh grade and now, something didn't stick. Maybe fractions. Maybe order of operations. Maybe the way variables actually work. You've been getting by on memorization for years, and now memorization isn't enough.

For some of you it's Bio. Or Stats. Or English Comp. The course that was supposed to be a stepping stone turns into a wall, and you can't even explain what you're hitting because the problem isn't this week's material. It's something underneath it. Something foundational that nobody ever caught.

You know the feeling. You just don't know the name for it.

**It's called a skills gap. And it's not your fault.**

## Nobody Told You Where You Actually Stand

Here's what happened: you graduated high school. You got into college. Somebody — a counselor, an admissions officer, a website — told you that you were ready.

But "ready" is a vague word. It means you checked the boxes. It doesn't mean someone sat down and said, "Here's exactly what you know, here's exactly what you're missing, and here's what to do about it before the semester starts."

Nobody does that. Not because they don't care, but because until very recently, there was no practical way to do it for every student in every course. Your professor has 120 students. Your advisor has 300. The tutoring center helps the people who walk in. The early alert system flags you after you've already failed the midterm.

By the time anyone notices you're in trouble, you've already changed your major. Or transferred. Or dropped out. Or just decided that you're "not a math person" — which is a lie you'll carry for the rest of your life.

## What If You Could See the Gap Before It Swallowed You?

That's what we built Transform Learning to do.

You take an adaptive assessment — not a test, not a quiz, not something that gets graded. It's a diagnostic. Think of it like an X-ray for your academic skills. It maps every skill in your course, figures out exactly where your cracks are, and shows you — in plain language — what you need to work on.

Not "you're behind in math." That's useless. More like: "You don't fully understand how to manipulate fractions with variables, which is why rational expressions aren't making sense, which is why you're about to hit a wall in Chapter 4."

That's specific. That's actionable. That's something you can actually fix in week two instead of discovering it on the midterm.

**And it's free for all students.** Every skill map. Every adaptive assessment. Every study guide. No paywall.

## Your Grade Isn't Telling You the Truth

Here's something nobody says out loud: a C+ doesn't tell you anything useful. It doesn't tell you what you know. It doesn't tell you what you're missing. It doesn't tell you whether you're getting better or worse. It's just a number that averages everything together into a blur.

Transform Learning doesn't replace your grade. It shows you what's underneath it. Your actual proficiency on each skill in the course. Whether your understanding is going up or going down. Which specific topics to study tonight instead of re-reading the entire chapter hoping something sticks.

Stop guessing. Start seeing.

## You Don't Have to Figure This Out Alone

We also match you with other students. Not randomly — based on complementary strengths. If you're strong in data analysis but struggling with hypothesis testing, we'll connect you with someone who has the opposite profile. You help each other. Both of you get stronger.

And if you want more support, there's an AI coaching option for $10 a month that builds a personalized study plan around your specific gaps. But the core platform — the skill maps, the assessments, the trajectory tracking, the peer matching — that's free. Period.

## Want to Help Other Students Find This?

Here's the thing: we're a small team. We don't have a marketing department. We don't have billboards or Super Bowl ads. What we have is students who've used this and said, "Why didn't someone show me this in week one?"

That's why we started the **[Ambassador Program](https://transformlearning.ai/ambassador/join)**.

If you're a college student and you believe other students deserve to see where they actually stand — not where their grade says they stand — you can help spread the word. Here's what ambassadors get:

- **20% commission** on every paid signup you refer, for the life of that subscription
- **Personal tracking links** so you can see exactly who you've helped reach the platform
- **Real resume experience** — content creation, brand partnership, community building. The kind of thing that actually means something in a job interview.

The commitment is lightweight: one social post a month, a couple of Stories a week. Be authentic. Talk about your own experience. If it helped you, say so. If it didn't, say that too. We don't want influencer theater. We want students helping students.

You have to be at least 16 to apply, and the application takes about two minutes. **[Join here.](https://transformlearning.ai/ambassador/join)**

## The Semester Is Already Moving

It's the end of September. Midterms are coming. If something feels off — if you're sitting in a class right now with that sinking feeling that you're not getting it and you don't know why — don't wait for the grade to confirm what you already suspect.

Find the gap. Fix the gap. Stay in the game.

**[Start your free skill map: transformlearning.ai/students](https://transformlearning.ai/students)**`,
  },
  {
    slug: 'the-students-you-already-admitted',
    title: 'The Students You Already Admitted',
    date: '2026-09-25',
    author: 'Jeff Ritter',
    summary: 'You recruited them, admitted them, enrolled them, and cashed the tuition check. Now a gateway course is about to push them out the door — and you can\'t even see why.',
    body: `You recruited them. Admitted them. Enrolled them. Cashed the tuition check.

Now they're sitting in a gateway course — Biology 101, College Algebra, Intro to Writing — and something is going wrong. Not dramatically wrong. Not "academic integrity violation" wrong. Just quietly, steadily wrong. The kind of wrong that shows up as a D+ at midterm and a withdrawal form by week ten.

And then they're gone. Changed their major. Transferred. Dropped out entirely. One semester, one course, one grade — and the student you spent $3,000 recruiting is now a retention statistic.

**You know this is happening. You can see it in the numbers.** The DFW rate in gateway courses at most institutions runs 20-30%. In some STEM courses it's 40% or higher. Every one of those letters represents a student who came to your institution believing they could do this — and left believing they couldn't.

Here's the part nobody wants to say out loud: **you took this student in.** Not just for their loan money and tuition dollars, but because you told them — in your brochure, on your website, at your open house — that you would help them succeed. That's the promise. A D+ in College Algebra isn't keeping that promise.

## The Problem Isn't Motivation

The student isn't lazy. The student isn't stupid. The student is missing something specific — and neither the student nor the professor can identify what it is.

Maybe it's fractions. Sounds ridiculous in a college algebra class, but it's not. A student who never fully grasped fraction operations in seventh grade has been compensating for a decade. They got through high school math by memorizing procedures. Now the procedures don't work anymore because the foundation has a crack in it, and nobody — not the student, not the advisor, not the professor with 120 students — can see where the crack is.

Maybe it's grammar. Not "can't write" grammar — functional grammar, the kind that makes a research paper hold together. Subject-verb agreement in complex sentences. Paragraph transitions. Thesis development. The student can text, email, and post on social media with perfect fluency. Academic writing is a different language, and nobody taught them the translation.

Maybe it's research methods. Maybe it's time management. Maybe it's organizational skills. Maybe it's the soft skill of asking for help, which nobody taught them because nobody recognized it as a skill.

**The ingredients are granular. The consequences are not.** A student who drops their major because of one failed course is a $50,000-$120,000 revenue loss over three years. Multiply that by your DFW rate and the number is staggering.

## Why Humans Can't Fix This Alone

Here's the hard truth: even your best faculty can't diagnose this at the individual level. Not at scale.

A professor with 30 students in a section — let alone 120 in a lecture hall — cannot sit with each student and reverse-engineer which foundational skill is missing. They can see the symptom (wrong answers on the exam). They can't see the cause (fraction operations, paragraph structure, inability to read a research article).

Advisors see the student after the damage is done. Tutoring centers help the students who show up — which is not the students who need the most help. Early alert systems flag students who are already failing, which is like a smoke detector that goes off after the house has burned down.

**The problem is diagnosis, not treatment.** We have plenty of support services. We don't have a way to identify, at a granular level, what specific skills each student is missing before the first exam — when there's still time to do something about it.

## AI Can See What We Can't

This is not a pitch for AI as a replacement for teaching. It's a recognition that AI can do one thing humans genuinely cannot: map every skill in a course, assess each student against that map, and identify the specific gaps — not "struggling in math" but "cannot perform long division with remainders, which is why polynomial division makes no sense."

That's what Transform Learning does. It reads a syllabus, maps the skills, gives students an adaptive assessment, and shows them — and their professor — exactly where the cracks are. Not after the midterm. Before it.

The student who's about to fail College Algebra because of fractions gets flagged in week two. The student who's about to fail English Composition because they can't construct a thesis gets identified before the first paper is due. The student who's about to change their major because one gateway course made them feel like they don't belong gets the specific help they need, when they need it, for the specific thing they're missing.

## Your Freshmen Already Know How to Use AI

Here's something your faculty need to hear: the freshmen arriving on your campus this fall have been using AI for two, three, even four years. Since middle school. They don't think of it as exotic or threatening. They think of it as a tool — like a calculator, like Google, like spell-check.

They will not resist an AI-powered skill assessment. They will embrace it. They want to know where they stand. They've been asking Siri and ChatGPT questions their whole adolescent life. An AI that says "here's exactly what you need to work on before the exam" is speaking their language.

The resistance isn't from students. It's from institutions that haven't caught up to how students already learn.

## What to Do Monday Morning

You're a dean or a VP. You don't have time for a pilot study or a committee. Here's what you can do this week:

**1. Try it yourself.** Go to transformlearning.ai and run a skill map on one of your gateway courses. See what it finds. Five minutes.

**2. Pick your worst gateway course.** The one with the highest DFW rate. The one faculty complain about. The one that loses you the most students. Start there.

**3. Talk to the faculty member who has the most Fs.** Not to blame them. To ask: "If you could see exactly which foundational skills each of your students was missing on day one, would that change what you do?" The answer is always yes.

**4. Talk to the department with the most major-changers.** Biology departments that lose half their freshmen. Business programs where Accounting 101 is the wall. Nursing programs where A&P is the gatekeeper. Those departments are bleeding students — and revenue — because of skills gaps nobody can see.

**5. Frame it as retention, not technology.** This isn't about AI adoption. It's about keeping the students you already admitted. Every VP understands that math. Every board understands that math. One percent improvement in first-year retention at a mid-sized institution is worth $500,000 or more annually.

## The Last Chance Argument

I've spent thirty years in education. I've watched institutions try everything: supplemental instruction, learning communities, early alert systems, intrusive advising, tutoring centers, bridge programs, summer orientations. All of them help. None of them solve the foundational problem, which is that we don't know what each student is specifically missing until it's too late.

AI might be the last tool we get before the enrollment cliff makes the question academic. The demographic decline is here. You can't afford to recruit 1,000 freshmen and lose 200 of them to gateway course failure. Not anymore.

You took these students in. You made them a promise. The tools to keep that promise exist now. The question is whether you'll use them before the next midterm — or after the next withdrawal form.

Start with one course. See what the map shows you. Then decide.

**[Try it: transformlearning.ai](https://transformlearning.ai)**`,
  },
  {
    slug: 'where-are-the-models',
    title: 'Where Are the Models?',
    date: '2026-06-24',
    author: 'Jeff Ritter',
    summary: 'Where are the models for integrating AI into teaching and learning, P-20, that don\'t involve a product, a service, a subscription, or a fee? I\'ve been looking for six months. The silence is the answer.',
    body: `Where are the models for integrating AI into teaching and learning, P-20, that don't involve a product, a service, a subscription, or a fee?

I've been looking for six months. I'm still looking.

What I keep finding instead are companies dressed up as public goods.

OpenAI launched ChatGPT for Teachers last November — free for verified K-12 educators through June 2027. Generous, right? Until you ask what happens in July 2027 when every lesson plan, every classroom workflow, every student interaction has been built on a platform that now costs money. That's not philanthropy. That's customer acquisition with a two-year runway. OpenAI is valued at $157 billion. They are not in the education business. They are in the dependency business, and schools are the distribution channel.

Google offers Gemini for Education inside Google Workspace, which is "free" because 60% of American K-12 students are already inside Google's ecosystem. The product isn't the AI. The product is the data pipeline, the ecosystem lock-in, and a generation of students who grow up thinking Google is the internet. The cost isn't on the invoice. It's in the architecture.

Khan Academy built Khanmigo with $10 million from Bill Gates. It's $44 per student per year, or $35,000+ per district. Khan Academy itself is free. The AI tutor is the product. The free part gets you in the door. The AI part gets your budget.

Canva gives educators free Pro accounts. The business model is straightforward: train every student in America on Canva's platform so they become paying customers as professionals. The classroom is the top of the funnel.

Microsoft has Copilot. Amazon has CodeWhisperer. Apple has its own plays. Every major technology company has discovered that "free for education" is the most efficient customer acquisition strategy ever invented, because it creates lifetime platform dependency starting at age five.

I'm not saying these tools are bad. Many of them are genuinely useful. Teachers are doing remarkable things with them. But let's stop pretending they're public goods. They are commercial products with free tiers, and the free tier exists because it serves the company's interests, not because someone decided that AI in education should be a public right.

**So where are the actual non-commercial models?**

I've found three categories, and none of them are sufficient.

**Category one: open-source tools with no educational framework.**

Ollama lets you run large language models locally on school hardware. No data leaves the building. No vendor. No subscription. Genuinely free and private. But it's a raw tool — no curriculum, no pedagogy, no lesson plans, no student-facing interface. It's like handing a teacher a printing press and saying "go make a literacy program." The capability is there. The educational design is not.

Hugging Face hosts thousands of open models anyone can download. Same story. Powerful technology. Zero educational scaffolding. A computer science teacher can use it. A third-grade teacher cannot.

**Category two: small non-profits doing real work with no resources.**

Teach Anything is a registered non-profit building open-source, course-specific AI chatbots for educators. No hidden costs. No premium tier. Community-driven development on GitHub. It's exactly what should exist at scale. It serves a handful of classrooms.

aiEDU is a 501(c)(3) devoted to AI literacy — teaching students about AI, how it works, what it means for their lives. Free curriculum. Free teacher training. Genuine equity focus. Important work. But it's about teaching students to understand AI, not about integrating AI into the teaching of every subject across every grade level.

These organizations are doing honest, important work. They are also tiny, underfunded, and invisible compared to the marketing budgets of the companies they're competing with for teachers' attention.

**Category three: academic frameworks that live in journals, not classrooms.**

Researchers have published thoughtful models — the AI-TEACH framework, the AIA-PCEK model, the EQUIP framework. They address pedagogy, ethics, teacher autonomy, student agency, and responsible integration. They are rigorous and valuable. They are also PDFs that no working teacher has time to read, written in language that no school board can act on, and disconnected from the daily reality of a teacher with 28 students, a 45-minute period, and a laptop cart that was purchased in 2019.

The gap between academic theory and classroom practice in AI education is not a crack. It is a canyon.

**So what's actually missing?**

Everything.

There is no public, non-commercial, open-source, P-20 model for integrating AI into teaching and learning that includes actual curriculum. Pedagogy that works across subjects and grade levels. Teacher training that goes deeper than a two-hour webinar sponsored by a vendor. Student-facing experiences that aren't just "talk to a chatbot." Assessment practices that make sense in a world where students have access to generative AI. Privacy protections that don't depend on a corporation's terms of service. And sustainability that doesn't depend on a company deciding the free tier is still worth funding.

That thing does not exist.

Think about that for a moment. We are in the third year of the most significant technological shift in education since the internet, and there is no freely available, non-commercial model for how to do this well. Not one.

What we have instead is a marketplace. Vendors selling products. Conferences selling tickets. Consultants selling frameworks. Publishers selling AI-enhanced textbooks. And a million teachers sitting in their classrooms trying to figure it out alone, toggling between free tiers of six different corporate platforms, hoping none of them change their pricing before the school year ends.

**The closest analogy I can think of is public libraries.**

Before Andrew Carnegie and the public library movement, access to books was commercial. You bought them or you didn't have them. Libraries didn't eliminate the book market — they created universal access alongside it. They said: some things are too important to be available only to people who can pay.

AI in education needs its library moment.

Not a product. Not a platform. Not a tool with a free tier and a sales team. A public model — built by educators, maintained by communities, funded as infrastructure — that any school, any teacher, any student can use without buying anything, subscribing to anything, or giving their data to anyone.

I don't have that model yet. But I know it's the right question, and I know that the current answer — let the market handle it — is going to leave the schools that can least afford subscriptions with the least access to the most important technology of their students' lifetimes.

The kids at the wealthiest schools will have AI-integrated everything, paid for by parent fundraising and six-figure technology budgets. The kids in the most underresourced schools will have whatever free tier is still available and a teacher who watched a YouTube video about prompt engineering.

That's not an integration model. That's a reproduction of every inequality we already have, accelerated by the most powerful technology we've ever put in a classroom.

Where are the models that don't involve a product, a service, a subscription, or a fee?

I'm asking because I think the answer matters more than almost anything else in education right now. And I think the silence is the answer.

jeff@transformlearning.ai`
  },
  {
    slug: 'the-math-nobody-talks-about',
    title: 'The Math Nobody Talks About',
    date: '2026-05-26',
    author: 'Jeff Ritter',
    summary: 'The decision to transform a campus is the right decision for the community. It\'s often the wrong decision for the people who have to make it. That\'s the problem nobody is willing to name.',
    body: `The decision to transform a struggling college campus is the right decision for the community. It is often the wrong decision, personally and financially, for the people who have to make it.

That is the problem. Not enrollment. Not demographics. Not the discount rate. The problem is that every person in the room where the decision gets made has a personal reason to delay it. And delay is what kills campuses.

**The President's Math**

A college president earning $200,000 to $350,000 with a campus residence, a car allowance, and a retirement package has a personal financial incentive to keep the institution open as long as possible, even past the point of viability. Every year the college stays open is another year of salary, benefits, and resume. The day a president announces transformation or closure is the day that president starts looking for a new job.

This is not corruption. It is human nature. The president may genuinely believe the institution can be saved. Hope and self-interest point in the same direction, and it takes extraordinary clarity to separate them.

The result: presidents propose strategic plans instead of structural changes. They launch enrollment initiatives instead of asking whether the enrollment model still works. They hire consultants who tell them what they want to hear. They buy time. And time, at a school burning $2 million a year in deficits, is the most expensive thing you can buy.

**The Board's Math**

Board members are volunteers. They are alumni who love the institution. Local business owners. Donors. Community leaders. They joined the board to help their alma mater, not to be the people who ended it.

The personal cost of voting for transformation is social, not financial. Their name goes on the decision. Their neighbors know. Their alumni friends know. The local paper prints it. Nobody wants to be on the board that "killed the college," even when keeping it alive is killing the community's finances.

So boards delay. They approve one more strategic plan. One more tuition reset. One more hiring freeze. One more year. Each delay burns cash and narrows options. But no individual board meeting feels like the moment of failure. Failure happens slowly, across dozens of meetings where reasonable people make reasonable decisions to wait.

By the time someone finally calls the question, the endowment is depleted, the best employees have left, and the options have narrowed from transformation to liquidation.

**The Faculty's Math**

A tenured professor at a small college in a rural town has a mortgage, a spouse who works locally, kids in the school district. There may not be another college within 100 miles. The academic job market is brutal even in good times.

Transformation means their job changes fundamentally or disappears entirely. Even if the transformation plan creates new roles (workforce trainer, program director, community education coordinator), the uncertainty is destabilizing. A professor who spent 15 years earning tenure is being asked to give up the only professional identity they have ever known.

Faculty resist transformation not because they are selfish or short-sighted. They resist because they are human beings with mortgages in towns with limited options. Acknowledging that is not weakness. Ignoring it is.

**The Staff's Math**

The registrar. The admissions counselor. The maintenance crew. The dining hall workers. The financial aid office. These are the lowest-paid people at the institution and often the most place-bound. They cannot relocate easily. They may not have credentials that transfer to other industries. They have the most to lose and the least voice in the decision.

When a campus closes, the president lands at another institution or retires comfortably. Faculty with publications find positions elsewhere. The maintenance worker who kept the boiler running for 20 years has no such safety net.

**The Community's Math**

The town that depends on the college wants it to stay a college because that is what they know. A "workforce development center" sounds temporary and uncertain. A college sounds permanent, even when it is not. The emotional attachment to the institution as it was prevents the community from seeing what it could become.

This is especially true in small towns where the college is the largest employer, the cultural center, and the only reason some businesses exist. Asking a town of 2,500 people to reimagine their anchor institution is asking them to reimagine their identity.

**What Delay Actually Costs**

Every year of delay at a school running a $3 million deficit is $3 million in destroyed value. That is money that could have funded the transformation. It is staff members who could have been retrained. It is buildings that could have been activated. It is employer partnerships that could have been built.

A campus that transforms proactively, with 18 months of planning, a healthy reserve, and its best people still on staff, has a fundamentally different outcome than a campus that transforms reactively after the money is gone, the accreditor has intervened, and the community is in shock.

The difference between those two outcomes is almost entirely explained by how long the decision was delayed.

**The Way Out**

Name it. Say it out loud in the boardroom: "This decision is personally costly for every person in this room." The president's career is at stake. The board's reputation is at stake. The faculty's livelihoods are at stake. The staff's mortgages are at stake. The town's identity is at stake.

Once you name it, you can address it.

The president needs a transition plan: a defined role in the transformation, a timeline, and an honorable exit. Boards across the country should be offering transformation bonuses to presidents who lead the transition rather than punishing them for acknowledging reality.

The board needs cover. An external assessment from a credible source gives board members permission to act. "The consultant recommended transformation" is easier to say at a reunion than "I voted to close the college."

The faculty need individual transition paths. Not a mass layoff notice. A one-on-one conversation about where their skills fit in the new model. Many of them will thrive in workforce training, community education, or program management if someone takes the time to show them the path.

The staff need job guarantees or placement assistance built into the transformation plan from day one. If you cannot promise the maintenance worker a role in the new entity, you owe them a funded transition.

The community needs to see what comes next. Not a report. Not a press release. A community design night where they put sticky notes on a campus map and say "I would come here for this." Transformation works when the community builds it. It fails when the community has it done to them.

**The Campuses That Make It**

The campuses that transform successfully are not the ones with the best strategic plans or the biggest endowments or the most innovative programs. They are the ones where someone was brave enough to stand up in a room full of people who had every personal reason to delay and say: "This is going to be hard for all of us individually. And it is still the right thing to do. Because the alternative is worse."

That is leadership. And it is the rarest thing in higher education right now.

jeff@transformlearning.ai`
  },
  {
    slug: 'oakland-city-doesnt-have-to-die',
    title: 'Oakland City Doesn\'t Have to Die',
    date: '2026-05-21',
    author: 'Jeff Ritter',
    summary: 'Oakland City University just suspended all undergraduate programs. 170 employees face layoff. Staff haven\'t been paid. The president says a patent will save them. But the real story isn\'t about a patent. It\'s about a 34-acre campus, a town of 2,259 people, and a $200 million investment happening ten miles down the road.',
    body: `Oakland City University in Indiana suspended all undergraduate programs this week. 170 employees face layoff by June 1. Staff haven't been paid since May 8. The university is pinning its survival on the sale of a carbon capture patent and a vague "strategic partnership" with undisclosed terms.

I offered the university pro bono consulting this week. I don't know yet if they'll take me up on it. But whether they do or not, the situation at Oakland City illustrates something important about the crisis in American higher education: the campus is almost always worth more than the college.

**What Everyone Sees**

A small Baptist university in rural Indiana, enrollment declining, deficit growing, unable to make payroll. Another casualty of the demographic cliff. Another closure in a long string of closures. The national press writes a paragraph, the regional press writes a few more, and everyone moves on.

**What I See**

I see a 34-acre campus with a science building, a library, a chapel, a 1,000-seat arena, multiple classroom buildings, and five residence halls, two of which were built in the last three years. I see a campus that has been the anchor of a town of 2,259 people for 141 years.

And I see what's ten miles down the road.

Toyota Motor Manufacturing Indiana sits in Princeton, Gibson County. 7,300 employees. They just invested $200 million more in March 2026. They've put over $800 million into that plant in the last five years. They added 1,400 jobs. They build the Highlander, the Grand Highlander, and the Sienna.

They need workers. Skilled workers. Welders, robotics technicians, quality control specialists, industrial maintenance crews, logistics operators. The Southwest Indiana Workforce Board runs WIOA-funded training programs out of Princeton. Toyota already partners with Purdue, Ivy Tech, and the local school district through something called the 4T Academy.

Ten miles from a $200 million investment, there is a 34-acre campus with empty classrooms, a brand-new residence hall, and 170 people who just lost their jobs. The workforce infrastructure exists. The employer demand is real and funded. The buildings are there.

**The Gap**

The gap is imagination. And planning. And someone willing to say: what if this campus stopped being a university and started being something the region actually needs?

Not a traditional college with a tuition discount rate that bleeds the institution dry. Not a patent-dependent gamble. Something built around the economy that actually exists in Gibson County today: advanced manufacturing, healthcare, skilled trades, and community services.

I've been building transformation models for campuses like this for the past year. I've studied the financials, the employer landscape, the workforce funding mechanisms, and the community needs for institutions across Ohio, Kentucky, West Virginia, New Jersey, and now Indiana. The pattern is always the same: the campus has more potential than the college.

**What I'm Not Saying**

I'm not saying Oakland City University should close permanently. The administration says they plan to reopen undergraduate programs in fall 2027. I hope they do.

But I am saying that the year between now and then doesn't have to be wasted. A 34-acre campus sitting empty for twelve months while a $200 million employer investment happens ten miles away is a tragedy of planning, not just a tragedy of finances.

There are programs that could launch on that campus within months, not years. There is workforce funding available through WIOA, through employer partnerships, through state and federal grants designed exactly for this scenario. There are 170 employees whose skills transfer directly to workforce training, community programming, and employer partnership management.

**The Question**

The question isn't whether Oakland City University can survive as a traditional college. The question is what that campus, those buildings, those people, and that community can become if someone is willing to ask a bigger question than "how do we get back to where we were?"

I don't have all the answers. But I have a framework, a set of models, and a willingness to do the work for free because a town of 2,259 people shouldn't lose its anchor institution without someone at least trying to reimagine what it could be.

If you're a board member, a community leader, an employer, or anyone who cares about what happens to small towns when their colleges fail, I'd welcome the conversation.

jeff@transformlearning.ai`
  },
  {
    slug: 'cake-ai-and-the-cliff',
    title: 'Cake, AI, and the Cliff',
    date: '2026-05-17',
    author: 'Jeff Ritter',
    summary: 'Google\'s new AI fellowship pairs provosts with Gemini to "transform" higher ed. But for colleges already in trouble, AI is frosting on a cake that no longer exists. The real transformation nobody wants to talk about.',
    body: `Gregor Thuswaldner, the provost at La Roche University, posted on LinkedIn last week that he had been selected for the inaugural higher ed cohort of the Google GSV Ed Leader Fellowship. La Roche is where I taught for most of my academic career, and it is exactly the kind of small private institution I have been thinking about for the past year as I have built out work focused on transforming struggling regional colleges. So I went looking at the program. What I found is worth writing about.

The fellowship pairs 27 senior higher ed leaders — provosts, CIOs, vice provosts, academic innovators — with a year-long incubator to design "Transformational Opportunities" at their institutions, using Gemini and the rest of Google's AI stack.

It is a well-run program. The K-12 version has been operating for three years and has touched 5.9 million students. The new higher ed cohort is impressive on paper. I have nothing bad to say about the people in it.

But look at where they sit. Notre Dame. Berkeley. Georgetown. UT Austin. BYU. Florida State. University of Houston. University of Central Florida. UT San Antonio. These are flagship institutions with deep endowments, stable enrollment, and the operating slack to absorb new technology without breaking a sweat. Scattered among them, a different cluster: Lynchburg. Roanoke College. La Roche. Small privates operating much closer to the edge.

The thesis driving the fellowship is that AI, deployed strategically by senior leaders, can be the lever that lifts higher ed into its next era. I want that to be true. I don't think it is.

**AI Is a Layer Cake**

AI sits on top of the existing institutional model — the courses, the credit hour, the residential campus, the tuition discount, the academic calendar, the org chart. Done well, it makes everything underneath a little better. Faculty get hours back. Students get faster feedback. Advising gets more personalized. These are real gains. I'm not dismissing them.

But for institutions that are already doing well, the layer cake just makes them a slightly nicer cake. Notre Dame with Gemini in the classroom is still Notre Dame. Berkeley with an AI assessment platform is still Berkeley. They will publish the case studies, give the conference talks, sell the dean's report. None of it changes who they are or what they do. It is frosting on something already structurally sound.

For institutions in genuine trouble, the layer cake doesn't help — because there is no cake underneath.

**Lynchburg Is the Case to Watch**

University of Lynchburg is down to 1,425 students, roughly half its peak. It cut 17 academic programs in May 2024 and laid off 40 staff. It is offering faculty buyouts as of last November. It is on accreditor warning status, partly for financial management. It is, in its own president's words, "at a crossroads."

Two of Lynchburg's administrators are now Google GSV Fellows. One is the Chief Educational Technology and AI Officer — a role that almost certainly did not exist three years ago. The framing from leadership has been consistent and explicit: AI is central to "building the university of the future."

I wish them well. I genuinely do. But no AI initiative — not faculty upskilling, not adaptive tutoring, not AI-driven advising, not Gemini-assisted curriculum mapping — addresses the actual problem at an institution like Lynchburg. The actual problem is that the four-year residential liberal arts model, at their price point, for their region, against their demographic curve, doesn't pencil out anymore. You cannot AI your way to a different enrollment number when the high schools producing your students are shrinking and the kids who do exist are increasingly skeptical that the degree is worth the cost.

A Transformational Opportunity that adds AI to the existing model is, structurally, a way of avoiding the harder transformation. It buys leadership a year of innovation narrative, a Lookbook entry, a stage at ASU+GSV. It does not buy them a future.

**The Third Door**

There is a transformation the fellowship doesn't put on the table. It is the option of asking whether the institution should still be a four-year residential liberal arts college at all — or whether the right move is to convert the real estate, the staff, the accreditation, the donor base, and yes, the AI tools, into something else entirely.

A regional lifelong learning hub. A workforce development center. A guild-based commons serving learners from 16 to 76 in their actual community. Something built for the world *after* the demographic cliff, not in denial of it.

That is not a TO Google and GSV are likely to select for. It is not technology-forward enough. It looks, from the outside, like decline rather than innovation. But for a meaningful fraction of small private institutions in this country, it is the only honest path between two unacceptable options: pretend everything is fine until accreditation lapses, or close.

**What to Watch**

Watch Lynchburg. Watch what their fellows publish at the showcase next spring. Watch whether their accreditor extends warning status. Watch fall 2026 enrollment.

If the AI-first transformation stabilizes them, I will be the first to say I was wrong. I don't think it will. I think what we are watching is a generation of well-intentioned higher ed leaders being handed a beautiful frosting kit and told it counts as building a new cake.

It doesn't. And the colleges that most need a new cake are the ones who can least afford to find that out the slow way.`
  },
  {
    slug: 'summer-school-paradox',
    title: 'The Summer School Paradox: Flip-Flops On, Brain Off — Until the Exam Hits',
    date: '2026-05-12',
    author: 'Jeff Ritter',
    summary: 'Summer classes look chill, but they aren\'t. A 16-week course crammed into 6 weeks means the midterm is week two and the final is week six. Here\'s why summer studying is its own beast — and how the right tools make the difference.',
    body: `I love summer school. Always have. Smaller classes, open windows, the lighter dress code, and the energy of students who actually chose to be there — or at least are trying to make up for that one C+ from spring. For 23 years as a college professor I watched the same thing happen every June: students walked in feeling free, and walked out of July wondering what hit them.

Because here's the thing nobody tells you: summer classes look chill, but they aren't. A 16-week course gets crammed into 6. Sometimes 4. The midterm is week two. The final is week six. There is no "I'll catch up next weekend" — next weekend IS the final.

And students? Holy cow, most of them are terrible at studying in summer. Not because they're dumb. Because the vibe is wrong. The brain is in pool mode. The dorm is half empty. The professor is wearing sandals. Nothing about the environment is screaming "you have a chapter test on Friday."

But you still have a chapter test on Friday.

**Why Summer Studying Is Its Own Beast**

A few things make summer different, and ignoring them is how the wheels come off:

**Pace is brutal.** What you'd normally absorb across three weeks, you're now expected to absorb in five days. Your study system has to compress with it.

**No coasting allowed.** During the regular semester you can fake your way through a slow week. In summer there are no slow weeks. Every week is exam week or close to it.

**Distractions are everywhere.** Beach, BBQ, friends home from school, the urge to do literally anything except open a textbook. Discipline you didn't need in February you suddenly need in July.

**You're rusty.** Most students take a break between spring and summer. Even two weeks off and the study muscles get soft.

**How Our Apps Actually Help**

This is exactly what we built our tools for — and summer is when they shine.

[Study.transformlearning.ai](https://study.transformlearning.ai) (a.k.a. Soltas.ai) is our study skills and exam prep app. It does the thing students chronically skip: it teaches you HOW to study, not just what to study. Flashcards, retrieval practice, spaced review, exam prep walkthroughs, study plans that actually fit a 6-week course. And it's bilingual English/Spanish, which matters more in summer than people realize — summer enrollments skew more diverse, more first-gen, more "I'm doing this on top of a full-time job."

[TransformLearning.ai](https://transformlearning.ai) is the bigger platform — and the piece that makes the biggest summer difference is the skills and knowledge tracking. You take a quiz, the app actually knows what you know and what you don't. No more guessing what to review the night before the test. The app tells you: "Chapters 1 and 3 are solid. Chapter 2 is wobbly. Spend tonight there." That's the difference between a B and a B+, or a B+ and an A.

Use them together and you've basically got a study coach in your pocket, built around the fact that it's also 92 degrees out and your friends are at the lake.

**The Point**

Summer school can be the best academic experience of your year. Smaller classes, focused content, fewer distractions on campus, and a real chance to fix a grade, jump ahead, or knock out a tough requirement when you can actually concentrate on just that one thing. But you have to RESPECT the test. The shorts and the sandals are a vibe. The exam is real.

Bring the tools. Do the work. Then go to the lake.`
  },
  {
    slug: 'beyond-the-college',
    title: 'Beyond the College: Why a Campus Closure Can Be a Region\'s Greatest Opportunity',
    date: '2026-05-06',
    author: 'Jeff Ritter',
    summary: 'Many colleges are in trouble. But a closure doesn\'t have to be the end. With bold leadership, a closing campus can become something far bigger — a workforce engine, creative hub, and community catalyst that serves more people than the college ever did.',
    body: `Many colleges and universities in the United States are in trouble, and the whole higher education industry is ripe for a shakeout. Small, low-endowment, high-debt institutions with poor retention, weak graduation rates, and dwindling enrollment are reaching a breaking point. The demographic cliff, the AI revolution, and the college loan crisis have together driven public opinion of higher education lower than it has ever been. Two small colleges in Massachusetts recently announced upcoming closures, and another announced bankruptcy without closing — surely an act of pure optimism if ever there was one. This isn't to say that schools facing closure are mismanaged or providing poor educations. Many simply aren't keeping up with the dramatic shifts in education, AI, and the economy. The model they were built for no longer matches the world they're operating in.

The closure of a small college is not the end of a region's educational and economic future. With bold leadership, it can be the beginning of something far bigger in creating an institution with greater reach, deeper community impact, and a more durable economic role than a small college ever played.

**A Professor's View From the Inside**

As a professor for many years, I had what was certainly one of the best jobs in the country. Teaching was a joy. A new problem to solve every day, the company of inquisitive students and curious colleagues, the autonomy of the classroom, and the satisfaction of watching students graduate and excel made work a pleasure for over 25 years. It's not like that anymore for many of my colleagues still in the field. Budget pressure, enrollment anxiety, tense students, and AI upheaval have created an atmosphere of fear in places that used to be, frankly, a little bit magical. That era isn't coming back for small, local colleges and maybe for some big ones too. It is something to lament because it did create a unique community and the chance for great relationships that provided amazing growth and depth to flourish. But those institutions, instead of lamenting the past and trying to re-create it can now do something much bigger than they ever did as a college.

**The Scale of the Problem — and the Opportunity**

Consider the scale. Of the 33 schools within 150 miles of Pittsburgh, excluding Pitt, Duquesne, and CMU, at least 18 have been given D ratings by Forbes on their finances and are seeing enrollment decline. Together, these 33 schools serve over 100,000 students and anchor dozens of small towns. The conventional framing treats this as an impending economic apocalypse — lost jobs for professors, administrators, and staff; dried-up student spending on rent, food, and bars; hollowed-out main streets; expensive, hard-to-repurpose campuses left behind. All true, if the schools simply close.

But what if they don't simply close? What if, instead, they proactively transform into something the region actually needs more?

**From 1,500 Students to 15,000 People**

A small college serves maybe 1,500 students between the ages of 18 and 22 for four years at a time. A regional workforce and creative development catalyst built on the same campus, with much of the same talent and infrastructure serves 15,000 people a year, from high schoolers to retirees, from job seekers to entrepreneurs to working professionals retraining for the AI economy. It runs apprenticeships with named regional employers. It houses a small-business incubator. It operates an AI literacy program for the workforce that needs it most. It hosts creative studios for film, design, music production, fabrication that double as economic engines for the local creative class. It partners with K-12 districts to build pipelines that begin in middle school, not college admissions season. It convenes the region's foundations, employers, and civic leaders around shared workforce and economic goals. It rents space, formally and informally, to anchor employers who want to be close to talent.

That is not a college. It is a true workforce and creative development catalyst for a town and a region. It reaches more people, across more life stages, in more useful ways than a small liberal arts college could ever realistically reach them. And it's something a small college, especially one already in financial distress, is uniquely positioned to become. The campus is there. The community trust is there. The relationships with employers, foundations, and local government are there. What's missing is the imagination, the strategic plan, and the courage to stop trying to preserve the old thing and start building the new one.

**The Hardest Part**

That last part is the hardest. It requires boards and presidents to do something most have spent a decade avoiding: let go of the version of the institution everyone signed up for, and reach for something more useful to the people who actually live in the region. It requires faculty, administrators, and trustees to recognize that the talent and mission they care about can survive in a new structure that simply does more for more people. It requires foundations and local governments to invest not in propping up a fading model, but in funding the transition to the next one. Letting go of accreditation and the college or university mantle is hard, for egos and status. But in the next twenty years, as the economy and country navigate the turbulent waters of change, I predict that community-oriented work and economic development centers which leverage technology and creativity to create opportunity will be the engines of growth for much of the country outside of the biggest cities.

**The Alternative Is Not a Strategy**

None of this is easy. But it is far more hopeful than the alternative which is waiting for the demographic cliff to be somehow gentler than projected, then announcing closure in a press release that thanks everyone for "150 years of service." That isn't a strategy. It's a forecast.

Towns and regions don't need their small colleges to survive in their current form. They need them to lead a transformation into something with greater reach and greater purpose: a workforce engine, a creative hub, a small-business launchpad, an adult-learning destination, a regional convener. The boards and presidents who see this clearly, and who act while they still have runway, leverage, and a community willing to build alongside them, are the ones who get to write a different ending not just for their institution, but for the whole community around it.

**The Work Ahead**

This is the work I'm now focused on through my new consultancy, [Campus Transformation at TransformLearning.ai](/campus-transformation), helping boards, presidents, and regional stakeholders reimagine what a small college campus can become when it stops trying to be a small college and starts being something its town and region actually need more. The closure of a college is a tragedy. The transformation of one is a beginning.

*Jeff Ritter is a retired professor and ed-tech entrepreneur. He founded Campus Transformation to help small colleges and the regions they anchor reimagine themselves as workforce and creative development catalysts.*`,
  },
  {
    slug: 'the-apps-are-ready',
    title: 'The Apps Are Ready — And I\'m Just Getting Started',
    date: '2026-04-27',
    author: 'Jeff Ritter',
    summary: 'TransformLearning.ai and FindMyWay.today are finished and ready. Built by someone who has never written a line of code, powered by Claude Code, and driven by a belief that education should meet people where they are.',
    body: `It's been a long time coming, but I'm finally able to say it out loud: TransformLearning.ai and FindMyWay.today are finished and ready.

If you'd told me a year ago that I — someone who has never written a line of code in his life — would be shipping not one but two web apps, I would have laughed and asked you to pass whatever you were drinking. And yet, here we are.

**Building Without Being a Coder**

The thing that made this possible is Claude Code. I came to it the way most people come to a new tool — a little skeptical, a little out of my depth, mostly just hoping it wouldn't break in front of me. What I found instead was something closer to a creative partnership. I could describe what I wanted in plain English, work through it piece by piece, and watch ideas I'd been carrying around in my head for years actually take shape on a screen.

It didn't make me a developer. I'm not going to pretend that. But it gave me a way to build — to test, to iterate, to make the thing real instead of just talking about it. And for someone who has spent a long time envisioning websites and services that could genuinely help people, that's no small thing.

**What People Actually Want**

The second big lesson has been less technical and more humbling. I came into this with strong opinions about what users needed. Turns out, what users need and what I think they need aren't always the same thing — and the gap between those two is where most of the real work lives.

Watching real people interact with what I'd built taught me more in a few weeks than months of planning ever did. Some features I was proud of fell flat. Some things I almost cut turned out to be the parts people kept coming back for. There's a kind of ego death involved in that, and I think it's a healthy one. You stop building for the version of the user that lives in your head and start building for the actual person on the other side of the screen.

**Education as a Service, Not a Career**

Something else has shifted for me along the way: how I think about education itself.

For a long time, the dominant framing has been career — learn this so you can get that job, take this course so you can climb that ladder. But the people I most want to serve aren't necessarily climbing a ladder. They're looking for a path. A direction. A way back, or a way forward.

That's why I've been thinking about what I'm building less as "edtech" and more as education as a service — something that meets people where they are. A high school student trying to figure out who they want to be. Someone coming home after time in prison and trying to rebuild a life. A veteran transitioning out of the military and asking, what now? Someone in the middle of a divorce, a layoff, a loss, an awakening — any of the moments where the old map stops working and a new one has to be drawn.

If I can help even a few of those people find their inspiration and their path, this whole thing will have been worth it.

**The Marketing Mountain**

Now comes the part I genuinely did not see coming: PR, marketing, social media, finding the people who need this.

Building was hard. Getting people to find what I built? That's a whole different sport, and I'm a rookie at it. I'm currently bringing on a small social media team to help, and I'm learning as fast as I can — but I'll be honest, I'll probably need to bring in a real pro to do it the way it deserves to be done. I love learning new things. I just also know the difference between learning something and being good at it.

If you've been through this, I'm all ears.

**Grateful, Humbled, Having Fun**

Mostly though, what I keep coming back to is gratitude.

Grateful that the tools exist now to let someone like me actually build the things I've been imagining for years. Grateful for the people who've tested early versions and told me what worked and what didn't. Grateful for the chance — and I really do mean this — to be of service to people who are looking for a way forward.

I'm humbled by how much I still don't know. I'm having more fun than I've had in a long time. And we're just getting started.

If any of this resonates — if you're in a transition, if you know someone who is, if you want to help spread the word — come find me at TransformLearning.ai and FindMyWay.today. The doors are open.`
  },
  {
    slug: 'four-tools-one-belief',
    title: 'Four Tools, One Belief: Everyone Deserves to Know Where They Stand',
    date: '2026-04-16',
    author: 'Jeff Ritter',
    summary: 'We built four AI tools for four very different groups of people. The through-line is embarrassingly simple: everyone deserves honest information about their own potential.',
    body: `Six months ago I had one tool and a theory. Now I have four tools, a Stripe account, and the same theory — just louder.

The theory is this: most of the systems we have built to help people learn, choose careers, and rebuild their lives share a single design flaw. They tell people what they want to hear, or what the institution needs them to hear, instead of what is actually true. Grades lie. Career quizzes are horoscopes with checkboxes. Reentry programs hand out pamphlets and hope for the best.

So we built tools that do something radical. They tell the truth.

Here is what is live right now at transformlearning.ai/tools. Four applications. Four audiences. One belief.

**study.transformlearning.ai — For students who want to know what they actually know.**

Upload a syllabus. Any syllabus. The AI reads it and maps every skill — the ones your professor listed in the learning objectives and the ones they assumed you would figure out on your own. Then it measures where you actually stand on each one. Not with a letter grade. With a Bayesian competency estimate that includes a credible interval — which is a fancy way of saying the system tells you how sure it is, not just what it thinks.

I built this because I spent 30 years watching students come to office hours with a 62 on the midterm and no idea what they did not understand. The gradebook told them they were failing. It told them nothing about why. This tool tells them why. And then it coaches them on exactly what to work on next.

It is free for individual students. Because of course it is. The student with the 62 does not have $49.99 a month for another ed-tech subscription.

**transformlearning.ai — For faculty and institutions who are tired of measuring attendance and calling it learning.**

This is the institutional version. Faculty submit a syllabus, the AI extracts the skill framework, and students receive continuous competency estimates across every skill in the course. Not at the end of the semester when it is too late. Continuously. With trajectory analysis that shows whether understanding is growing, flat, or decaying.

Every estimate passes through a four-layer integrity framework that checks for fairness, explainability, and uncertainty before it is surfaced to anyone. The system cannot act on a score it is not confident about. When it does not know, it says so. When it is not sure, it defers to the human.

This is what I wish I had when I was teaching. Not more data. Better data. Data that actually tells you what is happening inside a student's understanding instead of what happened on last Tuesday's quiz.

**findmyway.today — For high school students who are tired of being told college is the only option.**

This one makes me a little angry, honestly. We built an entire educational infrastructure around the assumption that every 17-year-old should go to a four-year university. And then we act surprised when half of them drop out, a third of them are underemployed, and the rest are buried in debt for degrees they did not need for the jobs they ended up in.

FindMyWay is an AI career coach that helps high school students figure out what actually fits — without pushing college as the default. It asks real questions about what they enjoy, what they are good at, what scares them, and what matters to them. Then it recommends paths. Not just college. Trades. Military. Gap year. Entrepreneurship. Workforce. Community college. Combinations.

The match percentages are honest. Not everything is a 92%. If the trades are a 78% match and college is a 45% match, that is what you see. The system does not have an agenda. It has data and a conversation.

It is free. No account. No email. No data stored. A high school kid can use it on their phone in study hall and nobody needs to know about it.

**NewChapter — For people rebuilding after incarceration.**

This is the one I am proudest of, and it is the one I almost did not build.

Over 600,000 people come home from prison every year in the United States. Most of them want to work. Most of them want to build something. And the system they walk into is designed to make that as difficult as possible. Background checks. Licensing restrictions. Housing barriers. A Google search for "jobs for felons" that returns a list of articles about why it is hard to get a job as a felon. Thanks, Google. Very helpful.

NewChapter is an AI career coach built specifically for this population. It knows which employers actually hire people with records. It knows which trades unions have second-chance commitments. It knows that a DUI from 2018 affects CDL eligibility differently than a property offense from 2015. It knows that peer support specialist is a real career where lived experience is literally the job qualification.

And it has something most reentry tools do not have: self-discovery exercises that surface the professional skills people built during incarceration that they do not even realize they have. Managed a commissary? That is inventory management and sales. Trained other inmates? That is instruction and mentoring. Wrote grievances and appeals? That is technical writing and legal research.

The tool does not lecture. It does not moralize. It does not say "despite your background." It says: here is what you are good at, here is where it fits, here is how to start. This week if you need money now. This month if you can wait a bit. Three months out if you can invest in training.

It is free. It will always be free. Because the person sitting in a halfway house with a phone and no plan does not need another paywall between them and information that could change their life.

**The through-line.**

I keep getting asked what ties these four tools together. People want a brand strategy. A platform thesis. A synergy narrative.

Here is the synergy narrative: everyone deserves to know where they actually stand.

The college student deserves to know which skills they have mastered and which ones are crumbling, before the final exam reveals it.

The high schooler deserves to know which paths fit who they actually are, not which paths their guidance counselor was trained to recommend in 1997.

The person coming home from prison deserves to know what they are capable of and which doors are actually open, not which doors the system has labeled "closed" without checking.

These are not four products. They are four applications of the same conviction: that honest, specific, actionable information about your own potential should be free, available, and not dependent on whether you were born into a system that bothered to provide it.

We are a small team. The tools are not perfect. The AI coaching is good but not human. The credible intervals on a single quiz are embarrassingly wide (and we tell you that, because that is kind of the whole point).

But they are live. They work. And they are free.

That is the update. Four tools. One belief. A lot of deploys.

If you are a student, go to study.transformlearning.ai and upload your syllabus. If you are faculty, reach out about a pilot. If you are a high school counselor, share findmyway.today with your students. If you know someone coming home, send them to NewChapter.

And if you are an investor who just read all of that and thought "this person is building a platform, not just a product" — yes. That is exactly what is happening. Come talk to us.`
  },
  {
    slug: 'the-people-who-see-the-problem-can-build-the-solution',
    title: 'The People Who See the Problem Can Build the Solution',
    date: '2026-04-06',
    author: 'Jeff Ritter',
    image: '/blog-wall-is-down.svg',
    summary: 'I built an AI-powered proficiency platform without writing a single line of code the traditional way. What that means for every educator who has ever thought, "If only someone would build this."',
    body: `I am not a software engineer. I want to be clear about that. I taught at a small college in Pittsburgh for 30 years. I chaired a division. I watched students fall through the cracks of a system that measures attendance and grades but not understanding. And for most of those 30 years, when I saw a problem, my only option was to write a memo, form a committee, or hope that someone with technical skills would eventually care about the same things I cared about.

They usually did not.

So the problems persisted. The DFW rates stayed high. The early warning systems stayed primitive. The gap between what a grade says and what a student actually knows stayed invisible. Not because nobody saw the problem. Plenty of people saw it. But the people who saw it could not build the solution, and the people who could build solutions were not in the room when the student with the 58 on the midterm came to office hours and said, "I do not even know what I do not know."

That is the sentence that started all of this. A student saying she did not know what she did not know. And me realizing that honestly, neither did I. The gradebook told me she was failing. It told me nothing about why.

I knew what needed to exist. A system that maps every skill in a course, tracks each student's understanding of each skill over time, calculates confidence in its own assessments, detects when understanding is eroding before it shows up in a grade, and gives the teacher a clear picture instead of a number. I could describe it in detail. I could whiteboard it. I could explain it to anyone who would listen.

What I could not do was build it. Because building software required software engineers, and software engineers required money, and money required investors, and investors required a prototype, and a prototype required software engineers. It was a closed loop with no entry point for someone whose credentials were three decades of teaching and a very clear understanding of the problem.

Then Claude Code happened.

I am going to describe what Claude Code is without the marketing language: it is a tool that lets you describe what you want to build, in plain English, and then builds it. Not a mockup. Not a wireframe. Working code. Production code. Code that runs algorithms, connects to databases, deploys to servers, and serves real users.

I described the proficiency scoring engine I wanted. Not in Python or JavaScript. In English. I said: I need a system that weights evidence from multiple sources — quizzes, uploaded work, coaching conversations — with recent evidence weighted more heavily than old evidence. I need it to calculate confidence intervals so the system knows how sure it is. I need it to detect anomalies so a student cannot game the score with one lucky quiz. I need it to track trajectory so a teacher can see whether understanding is growing or decaying.

And then it was built. Not by a team of engineers over six months. In a conversation. In an afternoon.

The governance pipeline — the ethical guardrails that check every AI decision for fairness, confidence, and explainability before it touches a student's record — I described that in English too. I said: the system should never act on a score it is not confident about. It should defer to human judgment when constraints are not met. It should check whether the scoring is equitable across student groups. It should flag anomalies for review instead of silently accepting them.

That became code. Working, deployed code that runs on every assessment submission right now.

I want to be honest about what this felt like. It felt like cheating. It felt like someone removed a wall that I had assumed was permanent. My entire career, the wall between "I know what needs to exist" and "it exists" was made of technical skill I did not have. And suddenly the wall was not there.

This is not just my story. This is the story that is about to happen across education.

Think about the assistant principal in a Title I school who knows exactly which reading intervention her third graders need but cannot get the district to buy the right software because it does not exist yet. She could describe it. She could build it now.

Think about the community college dean who has been asking IT for three years to build a dashboard that shows which students are at risk of dropping out, not based on attendance but based on engagement patterns. He knows what the dashboard should show. He could build it now.

Think about the department chair who watches faculty struggle with the same assessment problems semester after semester and thinks, "There has to be a better way to do this." There is. And she does not need to hire a developer to find it.

The pilot studies we are running this semester are built on this premise. Not that AI replaces educators. That AI removes the barrier between an educator's experience and a working solution. The faculty in our pilots are not learning to code. They are not becoming technical. They are doing what they have always done — seeing the problem, understanding the student, imagining the intervention — and now the technology catches up to their imagination instead of the other way around.

The algorithms inside Transform Learning are sophisticated. Exponential recency decay. Bayesian confidence intervals. Multi-source evidence weighting with anomaly detection. Equalized odds fairness monitoring. Five-layer governance pipelines. These are not simple systems.

But I did not need to understand the math to build them. I needed to understand the pedagogy. I needed to know that a quiz taken yesterday should count more than a quiz taken six weeks ago. I needed to know that a single perfect score after a string of failures is suspicious, not celebratory. I needed to know that fairness is not optional and confidence is not binary.

Thirty years of teaching gave me that knowledge. Claude Code gave me the ability to turn it into software.

This is the part where I am supposed to say something measured about the future. Something about potential and caution and responsible adoption. But I am not going to do that.

What I am going to say is this: the era when educators had to wait for technologists to solve education problems is over. The people who see the problem most clearly — the people in the classroom, in the advising office, in the principal's office, in the faculty meeting where everyone is frustrated but nobody knows what to do — those people can now build the thing that needs to exist.

Not someday. Not after the grant comes through. Not after IT approves the vendor. Now.

The technology stack that powers Transform Learning was built by a 60-year-old former professor using a conversational AI tool, a laptop, and 30 years of knowing exactly what was broken. No engineering team. No venture-funded runway. No computer science degree.

If I can build a governed AI proficiency platform with adaptive scoring, trajectory analysis, and ethical guardrails, then the assistant principal can build her reading intervention tracker. The dean can build his early warning dashboard. The department chair can build her assessment tool.

The constraint was never imagination. Educators have always had that. The constraint was never experience. Educators have more of that than anyone. The constraint was the wall between knowing and building.

The wall is down.`
  },
  {
    slug: 'energy-karma-and-groups-of-people',
    title: 'Energy, Karma and Groups of People',
    date: '2026-03-30',
    author: 'Jeff Ritter',
    summary: 'The best teams in higher education are not built on org charts. They are built on energy. And the energy you bring to a group determines what the group becomes.',
    body: `There is a thing that happens when you put the right people in a room together. Not the right titles. Not the right credentials. The right energy.

I have been in faculty meetings that felt like funerals and planning sessions with adjuncts that felt like the birth of something real. The difference was never the budget or the strategic plan. It was the people and what they brought with them when they walked in.

In higher education, we spend enormous amounts of time on structure. Committees, task forces, working groups, steering committees for the working groups. We build org charts and reporting lines and approval workflows. And then we wonder why nothing moves.

Here is what I have learned in 30 years: the structure does not matter if the energy is wrong. And the energy does not lie.

When you walk into a room and feel resistance, that is real. When you pitch an idea and someone leans forward, that is real. When a colleague says "that's interesting" but their body says "please stop talking," that is real too.

Karma in organizations works the same way it works everywhere else. What you put out comes back. If you show up to every meeting defending your territory, people stop inviting you to the meetings that matter. If you show up genuinely trying to solve a problem, people start bringing you problems worth solving.

The institutions that will survive the next decade are not the ones with the best strategic plans. They are the ones where the right people found each other, trusted each other, and decided to build something together despite the org chart, not because of it.

Find your people. Protect that energy. Everything else is paperwork.`
  },
  {
    slug: 'navigating-ai-in-education-balancing-innovation',
    title: 'Navigating AI in Education: Balancing Innovation with What Actually Works',
    date: '2026-02-09',
    author: 'Jeff Ritter',
    summary: 'AI in education is either going to save us or destroy us, depending on who you ask. The truth is more boring and more useful than either camp admits.',
    body: `Every conference I attend has a panel called something like "AI in Education: Promise and Peril." The panelists divide neatly into two camps: the evangelists who think AI will solve everything, and the skeptics who think it will destroy academic integrity forever.

Both camps are wrong. And being wrong in either direction is expensive.

The evangelists want to deploy AI everywhere, immediately, without asking whether it actually improves learning outcomes. They demo shiny tools that generate lesson plans and grade essays and produce "personalized learning paths" that are really just adaptive multiple choice questions with better fonts. They confuse automation with education.

The skeptics want to ban AI from classrooms, as if that were possible. They write policies that say students cannot use AI tools, then go home and use ChatGPT to draft their own emails. They confuse prohibition with pedagogy.

Here is what actually works: using AI to see things you could not see before.

Not to replace the teacher. Not to automate the assessment. But to reveal the signal inside the noise. Where is this student actually struggling? Not what grade did they get on the test, but what specific concept did they not understand, and how confident are we in that assessment, and is the trend getting better or worse?

That is what we built Transform Learning to do. It is not an AI teaching tool. It is an AI seeing tool. The teacher still teaches. The student still learns. But now both of them can see where they actually stand, not where the gradebook says they stand.

The balance between innovation and what works is not a philosophical question. It is a design question. You build tools that make the invisible visible, and then you let humans do what humans do best: care about each other and act on what they see.`
  },
  {
    slug: 'slip-sliding-with-a-cannonball',
    title: 'Slip Sliding with a Cannonball',
    date: '2026-01-16',
    author: 'Jeff Ritter',
    summary: 'Sometimes the best move in higher education is the one that feels reckless. The cannonball into the deep end. The decision that cannot be undone.',
    body: `Paul Simon wrote "Slip Slidin' Away" about the quiet erosion of the things that matter most. The song is about how we lose our grip gradually, not all at once. A little slide here. A little compromise there. And then one day you look up and you are somewhere you never intended to be.

Higher education is slip sliding away right now. Not dramatically. Not with a single catastrophic event. But steadily, measurably, and in a direction that most people inside the system can feel but few will name out loud.

Enrollment is sliding. Trust is sliding. The perceived value of the credential is sliding. Faculty morale is sliding. The demographic cliff is not a cliff at all. It is a slope, and we have been on it for years.

The temptation in a slide is to hold on tighter to what you know. To grip the familiar. To double down on the way things have always been done because at least that feels stable, even when the data says it is not.

But sometimes what you need is not a tighter grip. It is a cannonball.

A cannonball is a commitment. You cannot do a cannonball halfway. You leave the diving board and gravity takes over. You are in the water before you have time to second-guess yourself.

In higher education, a cannonball looks like this: We are going to pilot an AI proficiency system in our gateway courses this semester. Not next year. Not after the committee reports back. This semester. We are going to measure what happens. And we are going to let the data tell us what to do next.

That is terrifying for an institution built on consensus and caution. But consensus and caution are what got us to the edge of the pool, staring at the water, while the temperature drops.

Jump.`
  },
  {
    slug: 'the-rise-of-adaptive-learning-platforms',
    title: 'The Rise of Adaptive Learning Platforms',
    date: '2025-11-24',
    author: 'Orsolya Cypert',
    summary: 'Adaptive learning is not new. What is new is that the technology has finally caught up to the pedagogy. The platforms emerging now are fundamentally different from the ones that failed five years ago.',
    body: `The first generation of adaptive learning platforms made a simple promise: the software would figure out what each student needed and deliver it automatically. The promise was compelling. The execution was terrible.

Those early platforms were essentially branching multiple choice engines. Get a question right, move forward. Get it wrong, get an easier version of the same question. The "adaptation" was mechanical, shallow, and obvious to any student paying attention. It felt like a video game designed by someone who had never played a video game.

The second generation, which is emerging now, is fundamentally different. And the difference is not just better AI. It is better pedagogy.

The new platforms do not just branch. They model. They build a representation of what each student knows and does not know across multiple dimensions simultaneously. They track confidence, not just correctness. They measure trajectory, not just current state. They distinguish between a student who got a question right because they understood the concept and a student who got it right because they guessed well.

This is what we set out to build with Transform Learning. Not an adaptive quiz engine, but an adaptive proficiency model. The distinction matters enormously.

A quiz engine asks: did the student answer correctly? A proficiency model asks: does the student understand this concept, how sure are we about that assessment, is the understanding getting stronger or weaker over time, and what specific intervention would move the needle most efficiently?

The rise of these platforms is not a technology story. It is a measurement story. For the first time, we can measure learning in ways that are continuous, multidimensional, and honest. The grade is a summary. The proficiency model is a map.

Faculty who adopt these platforms early will have a significant advantage. Not because the technology does their job for them, but because it shows them things they could not see before. And in education, seeing clearly is half the battle.`
  },
  {
    slug: 'life-with-ai-navigating-the-age-of-emergence',
    title: 'Life with AI: Navigating the Age of Emergence',
    date: '2025-11-21',
    author: 'Jeff Ritter',
    summary: 'We are not living in the age of artificial intelligence. We are living in the age of emergence. And the thing about emergence is that you cannot predict what comes next. You can only prepare for it.',
    body: `Emergence is what happens when simple components interact and produce something that none of them could produce alone. Ants build colonies. Neurons build consciousness. Students build understanding. None of these outcomes are contained in the individual parts. They emerge from the interaction.

AI is an emergent technology in the truest sense. The capabilities that surprise us, the things that make us say "I did not expect it to do that," are not features that engineers programmed. They are behaviors that emerged from the interaction of billions of parameters trained on the accumulated text of human civilization.

Nobody designed Claude to be good at understanding student proficiency narratives. That capability emerged. And that emergence is both the opportunity and the challenge for education.

The opportunity is that we now have tools that can do things we did not think machines could do. Understand nuance. Interpret context. Generate feedback that sounds like it came from a thoughtful teacher, not a scoring rubric.

The challenge is that emergence is unpredictable. We cannot fully control what these systems do. We cannot guarantee they will always be right. We cannot certify them the way we certify a calculator or a grading scantron.

So how do we navigate this?

The answer is governance. Not the bureaucratic kind. The principled kind. We build constraints into the system that reflect our values. Fairness thresholds. Confidence requirements. Transparency mandates. We let the AI be capable, but we do not let it act without supervision.

This is the approach we took with Transform Learning. The AI scores assessments, analyzes trajectories, and generates insights. But every score passes through a governance pipeline that checks for fairness, validates confidence levels, and defers to human judgment when the system is uncertain.

Living with AI is not about trusting it or fearing it. It is about building the guardrails that make trust unnecessary and fear unwarranted. The age of emergence does not require faith. It requires engineering.`
  },
  {
    slug: 'how-to-believe-in-ai-and-edu-without-really-trying',
    title: 'How to Believe in AI and Education Without Really Trying',
    date: '2025-11-13',
    author: 'Jeff Ritter',
    summary: 'Believing in AI in education is easy. Building something that actually works is hard. The gap between the two is where most ed-tech goes to die.',
    body: `It is very easy to believe in AI in education. You watch a demo. The founder is passionate. The slides are beautiful. The pilot results are promising. You leave the meeting thinking, "This could change everything."

And then nothing changes.

This pattern has repeated itself in ed-tech for twenty years. Interactive whiteboards were going to change everything. MOOCs were going to change everything. Learning management systems were going to change everything. Adaptive learning 1.0 was going to change everything.

The technology was often genuinely impressive. The demos were often genuinely compelling. And the implementations were almost always disappointing. Not because the technology failed, but because the integration failed.

Here is what I mean by integration failure: the tool works in the demo but does not fit into the faculty member's actual workflow. The data is interesting but does not connect to the decisions the instructor actually makes. The students use it for a week and then stop because it feels like extra work rather than a natural part of learning.

Belief is not the hard part. Integration is the hard part.

When we built Transform Learning, we started with the workflow, not the technology. We asked: what does a faculty member actually do on a Tuesday afternoon when they are worried about a student? They look at grades. They check attendance. They maybe send an email. They wait for the midterm and hope for the best.

Transform Learning does not ask them to change that workflow. It gives them better information within it. Instead of looking at a grade that says C-minus, they see a proficiency map that says: this student understands cellular mechanisms well but cannot connect them to tissue-level function, the trajectory has been flat for three weeks, and here are two specific concepts where targeted practice would move the needle.

That is not a revolution. It is a better Tuesday afternoon. And better Tuesday afternoons, compounded over a semester, are how education actually changes.

Stop believing in AI in education. Start demanding that it work on a Tuesday afternoon.`
  },
  {
    slug: 'ai-education-nexus-lexus-read-all-about-it',
    title: 'AI Education - Nexus - Lexus - Read All About It!',
    date: '2025-11-07',
    author: 'Jeff Ritter',
    summary: 'The intersection of AI and education is not a technology problem. It is a trust problem. And trust is built the same way it has always been built: slowly, through evidence, by people who show up.',
    body: `Tom Friedman wrote "The Lexus and the Olive Tree" about the tension between globalization and identity. The Lexus represented the drive toward modernization, efficiency, and progress. The olive tree represented the roots, traditions, and identity that give life meaning.

Higher education has its own Lexus and olive tree problem. The Lexus is AI, automation, data-driven decision making, and the relentless pressure to do more with less. The olive tree is the seminar table, the office hour conversation, the moment when a student's eyes light up because they finally understand something that was confusing them for weeks.

The mistake most ed-tech companies make is choosing the Lexus and ignoring the olive tree. They build platforms that optimize efficiency but strip out the humanity. They measure engagement metrics and completion rates but cannot tell you whether a student actually learned anything or just clicked through the modules.

The mistake most faculty make is choosing the olive tree and ignoring the Lexus. They resist technology not because it is bad but because it feels threatening. They defend the seminar table as if adding a proficiency dashboard would somehow reduce the quality of the conversation.

The nexus, the connection point, is where both things are true simultaneously. Where the AI makes the conversation at the seminar table better by showing the teacher exactly where each student is struggling. Where the data does not replace the relationship but informs it. Where the technology serves the humanity instead of competing with it.

That nexus is hard to build. It requires technologists who understand pedagogy and educators who are willing to be uncomfortable. It requires institutions to hold two contradictory ideas at the same time: we need to change, and we need to stay who we are.

This is not a Lexus problem or an olive tree problem. It is a both problem. And both problems are the hardest kind to solve and the only kind worth solving.`
  },
  {
    slug: 'the-future-of-small-colleges-navigating-challenges',
    title: 'The Future of Small Colleges: Navigating Challenges',
    date: '2025-08-03',
    author: 'Jeff Ritter',
    summary: 'Small colleges are not dying because they are bad. They are dying because the economic model that sustained them for a century is breaking. The ones that survive will be the ones that find a new model before the old one collapses.',
    body: `I taught at a small college for 30 years. I watched it thrive, struggle, adapt, and struggle again. I know the rhythms of a small institution the way a farmer knows the rhythms of weather. You feel the pressure before you see it in the numbers.

The pressure on small colleges right now is existential. Not rhetorical existential. Actually existential. Dozens of small institutions have closed in the last five years. Dozens more are running deficits and drawing down endowments. The demographic cliff is not coming. It is here. And small colleges are standing at the edge of it.

The temptation is to panic. To cut programs. To chase enrollment with discounting that erodes your financial model further. To hire consultants who tell you to "differentiate your brand" without telling you how. To add programs in data science and cybersecurity because those are hot, even though you have no faculty to teach them and no infrastructure to support them.

Here is what I think actually works for small colleges:

First, know what you are. Not what you wish you were. Not what your peer institutions are. What you actually are. What do your students come to you for? What do your best faculty do that cannot be replicated at a large university? That is your olive tree. Protect it.

Second, adopt technology that amplifies your advantage. A small college's advantage is that faculty know their students. AI proficiency tracking does not replace that. It supercharges it. When you have 25 students instead of 200, the ability to see exactly where each one stands is not just useful. It is transformative.

Third, stop trying to be a small version of a big university. You will lose that competition every time. Be a big version of a mentorship. Be the place where a student is not a number. Be the place where the AI serves the relationship instead of replacing it.

The small colleges that survive will not be the ones that spent the most on marketing. They will be the ones that figured out what they were for and built everything around that clarity.`
  },
  {
    slug: 'thank-you-notes-please',
    title: 'Thank You Notes, Please.',
    date: '2025-07-20',
    author: 'Jeff Ritter',
    summary: 'The most underrated skill in education and in life is the ability to say thank you and mean it. It costs nothing and changes everything.',
    body: `I am going to say something that has nothing to do with AI, ed-tech, adaptive learning, or proficiency scoring. I am going to talk about thank you notes.

Write them. Write them on paper if you can. Write them by hand if your handwriting is legible. Write them by email if it is not. But write them.

When a colleague covers your class because your kid is sick, write a thank you note. When a student comes to office hours and asks a question that shows they are actually thinking about the material, tell them. When an administrator does something that makes your job easier, and you notice, say so.

Higher education is a difficult place right now. Budgets are tight. Morale is low. Everyone is doing more with less and hearing about it constantly. In that environment, a moment of genuine recognition is not a nicety. It is oxygen.

I kept every thank you note I received in 30 years of teaching. Not many. Maybe forty. I can tell you what each one said and who wrote it. The student who thanked me for not giving up on her when she failed the midterm. The colleague who thanked me for defending his program in a faculty meeting. The dean who thanked me for telling her the truth when everyone else was telling her what she wanted to hear.

Those notes sustained me through semesters when nothing else did.

You want to build a better department? Write thank you notes. You want to retain good faculty? Write thank you notes. You want to change the culture of an institution that feels like it is losing its soul?

Write thank you notes.

This is the lowest-tech, highest-impact intervention available in higher education. It requires no budget, no committee approval, and no strategic plan. It requires only the willingness to notice what someone did and tell them it mattered.

Please.`
  },
  {
    slug: 'higher-ed-budget-strains-ai-boon',
    title: 'Higher Ed Budget Strains + AI Boon?',
    date: '2025-07-16',
    author: 'Jeff Ritter',
    summary: 'Higher education budgets are breaking. AI might be part of the solution, but only if we stop thinking about it as a cost center and start thinking about it as a force multiplier.',
    body: `The math is brutal. Enrollment is down. State funding is flat or declining. Tuition discount rates are above 50% at many private institutions, which means for every dollar on the sticker price, the institution actually collects less than fifty cents. Operating costs continue to rise. Deferred maintenance is compounding. And every year, the gap between revenue and expenses gets a little wider.

Into this environment, someone walks in and says: "You should invest in AI."

The CFO laughs. Or cries. Or both.

And the CFO is right to be skeptical. Most AI investments in higher education have been cost centers, not force multipliers. The LMS vendor adds an AI feature and raises the license fee. The chatbot vendor promises to reduce support tickets and delivers a system that annoys students into not asking questions at all. The analytics dashboard looks impressive in the board presentation and collects dust for the rest of the year.

But here is where the CFO might be wrong: the right AI investment does not add cost. It reduces waste.

Consider a gateway math course where 35% of students earn a D, F, or withdraw. Each of those students paid tuition that the institution keeps, but many of them will not return next semester. The lifetime revenue loss from attrition in a single gateway course can exceed $500,000 per year at a mid-size institution.

Now consider what happens if an AI proficiency system reduces the DFW rate by even 5 percentage points. Five percent more students pass. Five percent more students return. Five percent more tuition revenue retained. The AI did not cost money. It saved money. Significantly more money than it cost.

This is the conversation that needs to happen in higher education finance offices. Not "how much does AI cost?" but "how much does not having it cost?"

The budget strains are real. The demographic cliff is real. The pressure is real. But the response cannot be to cut our way to sustainability. At some point you have to invest in something that actually moves the needle. The question is whether AI is that thing.

The answer, done right, is yes. But "done right" is doing a lot of work in that sentence.`
  },
  {
    slug: 'money-bucket-of-training',
    title: 'Money Bucket of Training',
    date: '2025-07-15',
    author: 'Jeff Ritter',
    summary: 'Most professional development in higher education is a bucket with a hole in it. Money goes in. Nothing measurable comes out. It is time to fix the bucket.',
    body: `Every year, colleges and universities spend millions on faculty training and professional development. Workshops on pedagogy. Conferences on assessment. Webinars on technology integration. Lunch-and-learns on inclusive teaching. The calendar is full. The budgets are spent. And almost nobody measures whether any of it changed anything.

This is the money bucket problem. You pour resources into training, and they drain out the bottom because there is no mechanism to capture, retain, or measure the impact.

I sat through hundreds of professional development sessions in my career. Some were excellent. Most were forgettable. A few were actively harmful because they consumed time and energy that could have been spent doing the actual work. And in thirty years, not once did anyone measure whether the training I received made me a better teacher.

We measured whether I attended. We measured whether I filled out the evaluation form. We measured whether I rated the session 4 or 5 on a scale of 1 to 5. But we never measured whether my students learned more after I was trained than before.

This is insane.

If we are going to spend money on training, we should be able to answer one question: did it work? And "did it work" does not mean "did the participants enjoy it." It means "did student outcomes improve in a measurable way as a result of this intervention."

AI makes this measurable for the first time. If you have a proficiency system tracking student outcomes across a course, you can measure the before and after of a training intervention. You can see whether students in the sections taught by trained faculty perform differently than students in untrained sections. You can see which training programs actually move the needle and which ones just fill the calendar.

Fix the bucket. Then pour money into it. Not the other way around.`
  },
  {
    slug: 'enhancing-teaching-techniques-with-transform-learning',
    title: 'Enhancing Teaching Techniques with Transform Learning AI Technology',
    date: '2025-07-04',
    author: 'Jeff Ritter',
    summary: 'The best teaching techniques have always been about seeing each student clearly. AI does not change what good teaching is. It changes how much of it is possible.',
    body: `Good teaching has always been about the same thing: paying attention to each student as an individual and responding to what you see.

The problem has never been that teachers do not know how to teach. The problem is scale. A professor with 25 students can know each one. A professor with 200 cannot. And the students who need the most attention are usually the ones who are least likely to ask for it.

Transform Learning AI technology does not change what good teaching is. It changes how much of it is possible.

When an AI system maps every student's proficiency across every skill in a course, it is not replacing the teacher's judgment. It is extending the teacher's vision. Instead of seeing 200 grades, the teacher sees 200 proficiency landscapes. Instead of knowing that a student is "struggling," the teacher knows that the student understands gas exchange but cannot connect it to ventilation-perfusion matching, that this gap has been widening for three weeks, and that a targeted coaching conversation about one specific concept would likely resolve it.

That is not AI teaching. That is AI seeing, and a human acting on what they see.

The teaching technique that matters most has always been the same: notice the student who is falling behind before they disappear, and do something about it in time.

AI does not improve teaching by making teachers unnecessary. It improves teaching by making the invisible visible. And what teachers do with that visibility is what it has always been: the most human work there is.`
  },
  {
    slug: 'revolutionize-education-with-transform-learning',
    title: 'Revolutionize Education with Transform Learning',
    date: '2025-07-04',
    author: 'Jeff Ritter',
    summary: 'We did not build Transform Learning to disrupt education. We built it because the students who need the most help are the ones the current system sees the least.',
    body: `This is not a manifesto. It is not a pitch deck. It is the reason this company exists.

I spent 30 years as a professor and division chair at La Roche College in Pittsburgh. I taught hundreds of students in gateway courses. Some thrived. Many struggled. And the ones who struggled almost always shared one thing in common: by the time anyone noticed they were in trouble, it was too late to help them in a meaningful way.

A student gets a 58 on the midterm. The teacher looks at the gradebook and thinks, "This student is struggling." But struggling with what? The grade says nothing about which concepts the student understands and which ones they do not. It says nothing about whether the struggle is getting worse or better. It says nothing about what specific intervention would help.

The grade is a verdict, not a diagnosis. And verdicts do not help anyone learn.

We built Transform Learning to replace the verdict with a diagnosis. The platform does not grade students. It maps their understanding across every skill in the course, continuously, with confidence intervals and trajectory analysis. It tells the teacher not just that a student is struggling, but exactly where, exactly how much, and exactly what to do about it.

The students who benefit most from this are not the A students. They were going to be fine regardless. The students who benefit most are the ones in the middle, the ones who are one good intervention away from passing, one targeted conversation away from understanding, one week of focused practice away from moving from a D to a C to a B.

Those students are invisible in the gradebook. They are visible in Transform Learning.

That is why this company exists. Not to revolutionize education with technology. To see the students who were always there but never seen.`
  },
]

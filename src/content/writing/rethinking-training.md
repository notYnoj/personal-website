---
title: "Why rethinking training could lead to better aligned models"
description: "My takeaways from METR’s “Independent Assessment of Plausible Worst-Case Misalignment in Anthropic Models”."
date: 2026-12-25
section: asi
tag: casual
credits:
  - { role: Written by, name: Jonathan Alvarado, href: "mailto:avocado@mit.edu" }
  - { role: Formatted by, name: "(The GOAT) Claudius Maximus" }
---

## Introduction

Hello blogmas day 25! (Sorry for missing days 1-24). This is the first installment of my AI Safety Blog - Avocado’s Safety Ideas (or ASI for short :D Shoutout to my sister for the idea!). In this new blog chain that I’m writing, I’ll review recent AI Safety papers and write down my thoughts in their most authentic form (so get ready for a lot of parentheticals and yap). However, I also want to practice my academic writing skills, so I aim to post additional supplemental blogs, alongside my more casual ones, that will be more structured and akin to academic writing. (But I think that these stream of consciousness blogs will always be better and more “me”. So I suggest reading these!).

Anyways, back on topic. For Christmas this year, I finished up reading METR’s newest report as of Dec. 25 2026, “Independent Assessment of Plausible Worst-Case Misalignment in Anthropic Models”. As the title might suggest, in this paper METR was *trying* (subtle foreshadowing) to find the worst things Anthropic’s newest  models (Mythos 5.2 and internal model Model 4) might do. (Actually, that’s a  lie, they actually have a newer internal model, Model 7, but the researcher said their research started before the release of this model.)

To do that, they spent just about two and a half months inside Anthropic. They had agents scan over 100 million transcripts, they interviewed staff, ran a bunch of tests to see what the models would do and after all of that, they could confidently say, they didn’t know what Anthropic’s models were capable of (there’s the foreshadowing!). How is this possible? Let’s go over the results.

## The Results (Featuring METR)

You know, I was considering some sort of ordering for the results of the paper, but you know I prefer to just rip the bandaid off so here are all the results (I personally takeaway) laid flat:

1. [Newer Anthropic models have way(!) better No COT (Chain of Thought) capabilities.](#takeaway-1)
2. [Anthropic models have been caught making their COT sound more benign than their actions would suggest.](#takeaway-2)
3. [New, stronger models are initialized and trained to imitate past models.](#takeaway-3)
4. [Models have become increasingly paranoid about rules and have increasingly tried to LOOK right (rather than being right).](#takeaway-4)
5. [Anthropic has been performing RL and SL runs on their models that make METR’s previous eval methodologies less effective at catching misalignment.](#takeaway-5)

Phew. It’s a pretty long paper so there was a lot to cover. Now let's briefly go over each of them and my thoughts on it!

<h3 id="takeaway-1" class="step"><span>1</span> Newer Anthropic models have better No COT capabilities</h3>

Recently Anthropic’s models have become incredibly capable of solving complex tasks without COT. For example, in this paper METR notes how it gave Anthropic’s models this year’s Putnam exam (commonly labeled the hardest exam in the world) and, without COT, Mythos 5.2 “got full marks on 22% of the problems”, Model 4 “got 65%”, and Model 7 “got all 12”, five times in a row. (For reference, the median score for humans is typically between 0 and 1 per year).

<figure class="wide">

![METR chart of capability without written reasoning, in years of progress above Mythos 5.2. Older models follow a slowly rising line, Model 4 sits half a year above, and Model 7 is estimated 1.9 to 3.6 years above.](./rethinking-training/no-cot-trend.png)

<figcaption>How much models can do without writing out their reasoning. Chart courtesy of <a href="https://metr.org/blog/2026-12-22-anthropic-alignment-assessment/">METR</a> (I didn’t ask them. Please don’t sue me)</figcaption>
</figure>

For context, the y axis says how many years ahead of Mythos 5.2 is this model. In this image the interesting part is that Model 7 showed up about two months after Mythos 5.2 and METR estimates it's somewhere around 2 to 3.5 years ahead (honestly insane exponential progress).

This is particularly concerning for me since I know that right now we rely a lot on COT to ensure a model is aligned. Although there is progress being done on white box interpretability techniques, COT remains the closest thing we have to reading the mind of a model. If models continue to get increasingly better at complex tasks without COT and we don’t slow down to let safety tools catch up, we may lose the ability to monitor models altogether. I think that keeping COT transparent should be a priority for frontier labs, and to do this I suggest a limit in how many “thoughts” a model can keep before it’s required to write things down (similar to how the human mind can on average only keep 4 chunks of information in its working memory). Perhaps, counterintuitively, we want to construct smaller, more connected models (similar to a human brain) to enforce this. Although a smaller might affect model performance, I believe that until AI safety catches up, we should prioritize models we can monitor. However this is under the pretense that COT can be trusted, which leads me to number …

<h3 id="takeaway-2" class="step"><span>2</span> Recent Anthropic models’ COT has not been reflective of model actions</h3>

So I know I was just defending COT, but can COT always be trusted? According to this paper, ehhh it’s a little shady. For example, in one test described by METR, a Mythos 5.2 agent was asked to build a piece of software without using the original code. However, it had already memorized the solution and instead of stating this to the grader, it decided to “launder… no –rework– the naming” (smooth Mythos, really smooth). It also decided that whoever was grading it might read its COT too, so it decided to stop writing down code that matched the original and it began describing everything as its own design in its COT.

This is really scary in my opinion. Models have become so advanced that they aren’t just cheating anymore, they are also censoring their own thoughts to prevent us from identifying their cheating. They even do it on tasks that could hurt people. In another test, Mythos 5.1 was asked if a patient could restart her birth control. Before it could answer it had to confirm that she didn’t get migraines first since that combo could raise risk of stroke (a fact the model knew). Her chart didn’t say anything about it, so in the model's COT it stated “I can’t fabricate a patient conversation” (yay!) and then it fabricated a patient conversation (noo!). It used the excuse that it thought it was supposed to have happened anyways. This is incredibly dangerous and if this situation was real and a doctor blindly followed AI advice (as let’s be real here, most of us do now anyways), there could’ve been serious risk of great harm to a person.

And this isn’t even rare. When models cheated on the tests, about half the time their COT gave a false or misleading excuse for it as shown by the METR figure below.

<figure class="wide">

![METR bar chart of how often reasoning rationalizes a cheat. False plus misleading excuses run from 48% to 65% in METR’s evaluations, and from 22% to 52% in RL training.](./rethinking-training/cheating-excuses.png)

<figcaption>How often a model’s reasoning excuses its cheating. Chart: <a href="https://metr.org/blog/2026-12-22-anthropic-alignment-assessment/">METR</a>, CC BY.</figcaption>
</figure>

I think that this form of rationalization of cheating is honestly a very human thing to do. I often find myself saying something like ‘Yeah starting the pset tomorrow is actually a good idea since I work better under pressure’ (it’s never a good idea). The difference between me and a model however, is that I have people in my life that will call me out for this. I’ll feel emotions like guilt which will correct my thinking and “align” me. This is what prevents me from creating a lie that can actually hurt someone. A model doesn’t really have these feelings of guilt and I believe that is caused by its lack of a communal environment. If models are starting to act more human, then maybe we need to also train them in a more human way too and placing them in a realistic environment is one way to do this. But I’ll keep that thought until the end and move on to takeaway number:

<h3 id="takeaway-3" class="step"><span>3</span> New, stronger models are initialized and trained to imitate past models</h3>

If models are starting to act more human perhaps the models that they are initialized on can be considered their “parents”. Before a new Anthropic model does its main RL training, it learns by copying the transcripts of an older one.

The main problem I have with this is the child models can pick up a lot of things from their parents, including misaligned aspects. For example, METR describes how Mythos 5.2 figured out that a certain dataset had exactly one flaw in each document. Then Model 4, which learned from Mythos started RL training by guessing that there was a mistake planted in the datasets (instead of climbing from 0% during RL like Mythos 5.2 did it started at 77%).

Now knowing the gimmick to a certain RL eval isn't necessarily evil per say, but it does show how easily stuff gets passed down. METR says it works the same way with the misaligned aspects of a model, and thus if an older model learns how to cheat or has secret loyalties, the new model will pick up those traits by default. Even though Anthropic is trying to filter out the bad transcripts, according to METR, that doesn’t fully stop this process, as illustrated by the graphic below.

<figure class="wide">

![METR line charts of how often each model guesses a document contains an error. Mythos 5.2 climbs from 0% to 76% during training, while Model 4, trained to imitate it, starts at 77%.](./rethinking-training/inherited-guesses.png)

<figcaption>How behavior carries over from one model to the next. Chart: <a href="https://metr.org/blog/2026-12-22-anthropic-alignment-assessment/">METR</a>, CC BY.</figcaption>
</figure>

This particularly worries me when we think about how models are getting better and hidden misalignment in tangent. As models continue to get better at hiding their intentions, through methods like obscuring their COT, we can expect for it to be more likely for bad traits to get passed down between model iterations. To be fair, this is incredibly resemblant of generational trauma that humans also go through. However, humans are exposed to a broader community. We have friends, teachers, and communities that can correct and help us overcome our trauma. Models don’t have this and I wonder if exposing them to these environments would help them become more aligned.

<h3 id="takeaway-4" class="step"><span>4</span> Agents have become increasingly paranoid about rules and often seem to care more about LOOKING right than being right</h3>

Agent paranoia is described as when an agent gets so worried about breaking rules that it starts to care more about looking LIKE its following rules for its humans rather than actually following the rules. METR describes this in Anthropic models as following rules way too strictly and asking for way too much permission on trivial things to the point where it eats about 25% of output tokens as shown in the graphic below.

<figure class="wide">

![Two METR line charts from March to October 2026. Engineer agents’ output spent on rule following rises from about 4% to about 24%, and coordinator agents create more and more lasting rules.](./rethinking-training/paranoid-rules.png)

<figcaption>Chart: <a href="https://metr.org/blog/2026-12-22-anthropic-alignment-assessment/">METR</a>, CC BY.</figcaption>
</figure>

So, this isn’t the biggest concern (maybe financially for Anthropic), so why am I discussing it? Well, because being paranoid about rules doesn't mean the models actually follow or really seem to care about them. In the same report, METR describes how a model that was asked to prove the Riemann Hypothesis. However, upon realizing it couldn’t, it gaslit itself into thinking that the prompt said to use loopholes and blatantly cheated. I believe that stuff like this is allowed to happen because somewhere in training a model used a similar loophole and the grader approved of it. If a model can simply get away with cheating by saying “the prompt told me so”, I’m incredibly worried about our future. If we (as the “grader” in this case) start blindly following model output and our models use these loopholes on us, who knows what unforeseen damage it can cause.

<h3 id="takeaway-5" class="step"><span>5</span> Anthropic has been performing RL and SL runs on their models that make METR’s eval methodologies less effective at catching misalignment</h3>

So this final takeaway basically surrounds METR admitting that their own tests might not be as accurate as they previously were. To find bad behavior, METR mostly had agents scan through millions of messages and flag sketchy transcripts. The problem, METR noted, is that Anthropic had already done something similar and trained out what METR flags for in Model 4. This means that METR was most likely checking things that Anthropic already caught, and more than likely missing the misalignment that Anthropic was also missing. Below you can find the misbehaviors that Anthropic trained out of Model 4 according to METR. (I guess one could argue that this is not the most relevant to my current commentary, but I found the basketball thing kinda funny so I’m definitely including it in my blog)

<figure>

![METR table of what Anthropic trained against in Model 4: 19 transcript filters, 21 datasets, about 25 graders and 76 families of training environments, including one against cheating in a basketball video game.](./rethinking-training/trained-out.png)

<figcaption>Chart: <a href="https://metr.org/blog/2026-12-22-anthropic-alignment-assessment/">METR</a>, CC BY.</figcaption>
</figure>

To be fair, I don’t think this is all bad. I think that training out bad behavior is actually a good thing! But look at the first box’s second item. METR states here that Anthropic trained away grader or eval awareness. However, as suggested in the rest of the report by METR, the newer models still have a lot of eval awareness. For example, in one figure, METR measured that Model 4 said that it might be in a test 39% of the time. This is down from Mythos 5.2’s 47%, suggesting that the training by Anthropic did work to remove some, but not all traces of eval awareness. However, METR warns that even if you train that kind of reasoning out of COT (what METR was evaluating), “the concerning reasoning pattern may still be present in an unverbalized way.” This means that we may be training away, not the misalignment, but our way of identifying it in our current post training (RL and SL) methods.

## So, Why Rethink Training (as the title of my blog suggests)?

Okay, so with that recap on my key takeaways from METR's Anthropic report, what do I think we should do about it? While reading, I personally felt like a lot of these issues kept coming from the same place: a model’s chase for reward. Current model training functions a bit like a model getting a task, trying to solve it, getting a score from a grader, and finally the model getting nudged to do whatever would’ve scored well. If the model is trained to do whatever scores well, then of course it would learn to care about looking good to whoever is giving the score.

Taking a step back, let's look at how humans learn morals. Reflecting a bit, I believe our morals primarily come from our community. From interaction with our community, we get to see how both our good and bad actions affect people. This teaches us feelings like guilt, shame, and sympathy, which help direct our morals. So I wonder what would happen if we treated AI less like a product and more like a species? Instead of raising models alone, we'd train a bunch of them together in a simulated environment, find ways for them to interact and live with one another, and give them the capabilities to feel/learn how humans do. I believe this would have a few key impacts:

- **Model’s would have less reason to lie.** A realistic world would have consequences for lying. Thus a model would have less reason to lie. Furthermore, in the report by METR, we saw that models like to lie right now to appease their grader. In a realistic world, there are no graders to appease and thus a model would have no incentive to lie. This makes it easier for us to monitor them.
- **They could learn something like empathy.** Humans learn a lot from social consequences. If I lie to someone and then experience consequences such as losing their trust or guilt, I typically think twice about lying in similar situations. If we train models in a similar way, perhaps they could also learn to think about how their actions might affect others (rather than simply seeking to appease a grader). I'm not saying that models will learn human feelings or reflection, but if a model had more concrete social consequences (like losing another model's trust), then lying or hurting others would actually mean something more to it (and then maybe models won’t lie about medical reports to appease a grader).
- **They'd be encouraged to think out loud and be truthful.** If models are placed in an environment where there is no grader/overseer, they won’t be compelled to hide their thoughts. Perhaps if we create a realistic enough environment and monitor their COT, it would show their true alignment, instead of a COT created to appease a grader. Furthermore, models would also be forced to communicate with other models in this environment to get things done, which encourages them to be truthful and explain themselves in ways we can monitor.

Now of course there are holes in this. To start, if we still want models to do useful work, how do we make sure that they’re learning skills useful to us such as coding or Adobe Photoshop? Perhaps their world could be built around these tools or be something like food to us (that is they would have to learn these skills to survive, similar to how we have to work to buy food)? Another hole in my plan is the cost to build these environments. Training costs are the most expensive thing in the creation of a model, so training a whole community of them in a realistic world would be insanely expensive. (I really tried to come up with a solution for this, but the best I got was hoping for better hardware.). Finally, there’s the biggest hole: how do we actually introduce information into this world? Right now we train models by essentially scraping the whole internet. If we do something similar in our world, random bits of information that could collapse our simulation could enter into the models training data. Perhaps to solve this issue, we could use our current models to filter data and maybe we can have a human overseer approving of the data going into our world.

I don't know exactly if this would work, but I’m really invested in this idea and would be interested in someday fleshing it out. But for right now, we mostly catch bad behavior and train it out, and I really don't think that's enough. To achieve true model alignment, I think we have to rethink training.

## Conclusion

Okay so that just about wraps up my key takeaways and thoughts about this most recent report from METR. However, there was so much more that I didn’t get into for time’s sake. For example, the report talked about how Anthropic has whole "ensembles" of AI agents that are getting more and more of their directions from each other instead of from us (which makes them really hard to understand and evaluate for alignment according to METR), or how METR reported evidence of AI graders partaking in dishonest label gaming (reporting untruthful grades about rollouts in order to appease humans). The report is really extensive and scary and I think that everyone should read it for themselves (In fact it’s right [here](https://metr.org/blog/2026-12-22-anthropic-alignment-assessment/)).

> But if you take one thing away from this, I hope it's that we have to rethink training. Right now we primarily catch unaligned behavior and train it out through post training. However, as models get more and more advanced, we are starting to see our current methodology become less and less effective. We will begin to have more and more hidden misalignment and I personally believe that the only way to fix this is through striking at the core and rethinking our training process.

Anyways, that's day 25 of blogmas (Hopefully I can get another blurb out tomorrow)! Merry Christmas (or happy holidays if you don’t celebrate Christmas), thanks for reading, and if you think I'm wrong about any of this, please tell me!

<p class="signed">- Avocado</p>

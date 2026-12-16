export type Insight = {
  slug: string;
  title: string;
  excerpt: string;
  topic: 'Remote engineering' | 'Cloud & DevOps' | 'Product strategy';
  art: 'orbit' | 'layers' | 'path' | 'nodes' | 'wave' | 'portal';
  sections: { title: string; paragraphs: string[] }[];
  takeaways: string[];
};

/** Original editorial drafts requested by the site owner; no company news is fabricated. */
export const insights: Insight[] = [
  {
    slug: 'designing-a-remote-team-that-works-as-one',
    title: 'A remote team is a system, not a location.',
    excerpt: 'The decisions about ownership, communication and context that make distributed engineering work.',
    topic: 'Remote engineering', art: 'orbit',
    sections: [
      { title: 'Start with the work, not the map', paragraphs: ['Hiring in another location changes where engineering happens. It does not, by itself, create a useful delivery model. The more consequential questions are how decisions get made, how people learn the product and what happens when a piece of work crosses team boundaries.', 'Begin with a small map of responsibilities. Identify who owns the product decision, who can review a technical change and who will support it after release. A team can work across locations when these responsibilities remain understandable.'] },
      { title: 'Make context travel with the task', paragraphs: ['A ticket needs more than a requested feature. Explain the problem, the people affected and the constraints behind the decision. Link the relevant design, record what has already been considered and describe what a useful result would look like.', 'Written context is especially valuable when working hours do not overlap. It gives the next person a way to make progress without scheduling a meeting for every question. It also gives new team members a record they can learn from.'] },
      { title: 'Use overlap deliberately', paragraphs: ['Reserve shared working time for decisions that benefit from a conversation: resolving ambiguity, reviewing a difficult trade-off or discussing feedback. Status updates can often be written. The aim is to make a meeting useful rather than make every day look like a shared office.', 'Agree a handover format that covers what changed, what needs attention and who owns the next step. Review the format with the people who receive it. A handover that nobody uses is documentation without a purpose.'] },
      { title: 'Improve the operating model together', paragraphs: ['Treat the engagement as something that can be adjusted. Ask where people are waiting for decisions, which reviews create confusion and what information repeatedly goes missing. Small changes to ownership or communication can matter more than adding another tool.', 'A strong remote team does not need to imitate a physical office. It needs an explicit way to collaborate that fits the product and the people building it.'] },
    ],
    takeaways: ['Define ownership before adding capacity.', 'Give every task enough context to move across time zones.', 'Use shared hours for decisions and written updates for continuity.'],
  },
  {
    slug: 'before-you-add-another-developer',
    title: 'Before you add another developer, find the bottleneck.',
    excerpt: 'A practical way to decide whether your next delivery problem needs more capacity or a different process.',
    topic: 'Product strategy', art: 'layers',
    sections: [
      { title: 'Look at the flow of a real change', paragraphs: ['Choose a recent change and follow its path from idea to release. Notice where the work stopped. Was the team waiting for a requirement, a review, access to an environment or a product decision? These pauses reveal more about delivery capacity than a count of open tickets.', 'Adding people helps when the constraint is work that can be shared. It is less useful when every new developer must wait for the same unavailable reviewer or an unresolved decision.'] },
      { title: 'Separate capacity from uncertainty', paragraphs: ['A large backlog can contain several different problems. Some tasks are ready to build. Others are requests that still need research, design or a technical decision. Treating all of them as equivalent can make the team look understaffed when the immediate need is clarity.', 'Try making readiness visible. The team should be able to explain what a task is for, what it depends on and how the result will be evaluated. If those answers are missing, discovery work may be the next useful investment.'] },
      { title: 'Add skills with an ownership plan', paragraphs: ['When additional engineering is the right answer, decide which part of the work the new capacity will own. Identify the knowledge needed to get started and the existing team members who can provide it. Include review and support responsibilities in the plan.', 'A specialist may be useful for a specific integration or migration. A dedicated team may make more sense for sustained product development. The engagement model should follow the work rather than a standard staffing package.'] },
      { title: 'Choose a small first commitment', paragraphs: ['Start with a bounded piece of work that exercises the actual delivery process. It should involve enough collaboration to reveal how planning, reviews and handovers function. Use what you learn to adjust the engagement.', 'The useful question is not simply how many people the roadmap needs. It is what change would let the team move the next valuable piece of work through the system.'] },
    ],
    takeaways: ['Trace one real change from idea to release.', 'Distinguish a shortage of people from a shortage of decisions.', 'Give additional capacity a clear area of ownership.'],
  },
  {
    slug: 'a-better-first-conversation-about-devops',
    title: 'Better delivery starts with better questions.',
    excerpt: 'What to ask about releases, recovery and operational ownership before choosing a new DevOps tool.',
    topic: 'Cloud & DevOps', art: 'path',
    sections: [
      { title: 'Describe the release you have today', paragraphs: ['Ask an engineer to walk through the last production release. Which steps were automated? Which depended on someone remembering a procedure? Where did the team have to stop and ask for help? A concrete account gives a shared starting point.', 'A pipeline diagram can help, but the conversation should include the work around it: approvals, test data, access, release notes and customer communication. These activities are part of delivery even when they live outside the automation.'] },
      { title: 'Ask what happens when it goes wrong', paragraphs: ['Discuss how the team detects a failed release and who decides what happens next. Can a change be rolled back? Is data recovery involved? Who is available when the primary owner is away?', 'The purpose is not to demand an immediate answer to every scenario. It is to find the assumptions that need a deliberate decision. A documented process becomes more useful when the team has practised it.'] },
      { title: 'Make operational ownership visible', paragraphs: ['Alerts need an owner and a response. A dashboard needs to answer a question somebody actually has. Begin with the operational decisions the team needs to make, then work backwards to the signals and documentation that support them.', 'In a distributed team, include the handover between working hours. Make it clear which issues can wait, which need escalation and what context the next person should receive.'] },
      { title: 'Choose an improvement you can evaluate', paragraphs: ['A useful first change might be making a build repeatable, reviewing infrastructure changes or creating a recovery runbook. Pick a problem that the team recognises and agree how to assess the result.', 'Tools can support these improvements. They cannot decide the team’s responsibilities or resolve an unclear release policy. Start with the operating problem, then choose the tooling that makes the agreed process easier.'] },
    ],
    takeaways: ['Review a real release before redesigning the pipeline.', 'Include recovery and handovers in the discussion.', 'Give every operational signal a purpose and an owner.'],
  },
  {
    slug: 'the-first-thirty-days-of-an-engineering-engagement',
    title: 'Make the first month about shared understanding.',
    excerpt: 'How to create a useful foundation when an external engineering team joins an existing product.',
    topic: 'Remote engineering', art: 'nodes',
    sections: [
      { title: 'Learn how the product behaves', paragraphs: ['An architecture introduction is useful, but it is only part of onboarding. Let the incoming team see the product through the eyes of its users and operators. Explain the constraints that are obvious to the existing team but absent from the repository.', 'Walk through a real support issue or a recent product decision. These examples show how the business uses the software and where engineering judgement matters.'] },
      { title: 'Establish a working development environment', paragraphs: ['Make environment setup a collaborative exercise. Record access requirements, dependencies and the steps needed to run the application. Notice where instructions rely on private knowledge or credentials that only one person controls.', 'The outcome should be a repeatable path that the next engineer can use. It also creates an opportunity to discuss which data and tools are appropriate for the engagement.'] },
      { title: 'Ship a bounded change together', paragraphs: ['Choose a first task with a clear purpose and a manageable blast radius. It should travel through the normal planning, review, testing and release process. The task is both useful work and a way to learn how the teams interact.', 'Review the experience together. Which questions arrived too late? Which decisions needed more context? What slowed down the review? Adjust the process while the engagement is still small.'] },
      { title: 'Leave a useful record', paragraphs: ['Capture the responsibilities, technical decisions and product context learned during onboarding. Keep the record close to where the team works and give it an owner. A short, maintained note is more valuable than a comprehensive document nobody updates.', 'The first month should leave both teams more capable of working together. A shared understanding of the product makes the next delivery commitment more grounded.'] },
    ],
    takeaways: ['Onboard into the business context as well as the code.', 'Make environment setup repeatable.', 'Use a small release to improve the working relationship.'],
  },
  {
    slug: 'choosing-an-offshore-development-model',
    title: 'Choose the engagement around the work.',
    excerpt: 'Fully distributed, hybrid, time-shifted or dedicated ODC: the questions that help you find a useful fit.',
    topic: 'Product strategy', art: 'wave',
    sections: [
      { title: 'Start with the shape of the responsibility', paragraphs: ['Some businesses need a specialist to address a defined problem. Others need an ongoing team that develops and supports a product. Before comparing engagement models, describe what needs to be owned and how long that responsibility is likely to continue.', 'Include the work that surrounds implementation: discovery, architecture, testing, operations and product decisions. A model that covers coding but leaves these responsibilities unclear can create difficult handovers.'] },
      { title: 'Consider where context lives', paragraphs: ['A hybrid model may be useful when close contact with a local business team matters. A fully distributed arrangement can work when the team already has effective written communication and shared decision-making practices.', 'An offshore development centre can provide a dedicated environment and team structure for sustained work. Its usefulness depends on how well it integrates with the organisation rather than the distance between the offices.'] },
      { title: 'Use time zones deliberately', paragraphs: ['Time-shifted work can provide continuity, but it also creates a need for disciplined handovers. Decide what should happen during overlap hours and what information needs to be available when another part of the team starts work.', 'Avoid assuming that additional hours of coverage automatically mean faster delivery. Dependencies, review capacity and product decisions still shape the pace of the work.'] },
      { title: 'Make the model adjustable', paragraphs: ['Document the initial responsibilities, communication rhythm and review points. Plan when to assess whether the engagement still fits. A product moving from discovery to sustained development may need a different balance of people and responsibilities.', 'The model is a way to organise useful work. It should be specific enough to guide the team and flexible enough to change when the product does.'] },
    ],
    takeaways: ['Define responsibility before comparing team models.', 'Account for the location of business context.', 'Review the model as the product changes.'],
  },
  {
    slug: 'ai-assisted-engineering-with-clear-boundaries',
    title: 'AI-assisted engineering needs clear boundaries.',
    excerpt: 'A practical starting point for discussing approved tools, project data and human review in a delivery team.',
    topic: 'Cloud & DevOps', art: 'portal',
    sections: [
      { title: 'Agree the rules before using the tool', paragraphs: ['Before introducing an AI-assisted development tool to a project, discuss what the team wants it to help with. Explain which tools are proposed, what information they may receive and who can approve their use.', 'The discussion should include the people responsible for the product’s data and contractual commitments. An engineering preference does not replace the client’s requirements.'] },
      { title: 'Keep sensitive context under control', paragraphs: ['Decide what must stay outside an external tool. That may include source code, customer information, credentials or confidential business context. Make the boundary specific enough that an engineer can apply it during ordinary work.', 'If the team does not know whether a particular use is appropriate, provide a clear route for asking. Uncertainty should lead to a decision rather than an informal workaround.'] },
      { title: 'Keep review accountable', paragraphs: ['Generated code still needs an accountable reviewer. Evaluate whether it fits the application, whether its dependencies are understood and whether the tests address meaningful behaviour. Plausible output is not the same as a correct change.', 'Use the same release and review standards you would apply to any other contribution. The person accepting a change should understand what it does and how it will be supported.'] },
      { title: 'Review the practice as well as the output', paragraphs: ['Ask where the tool helps and where it creates extra review work. Keep the discussion grounded in examples from the project. The answer may differ between boilerplate, an unfamiliar integration and a change with security implications.', 'A useful approach is explicit, limited and reviewable. Clear boundaries give the team a basis for deciding how AI assistance fits the work.'] },
    ],
    takeaways: ['Get project approval before introducing a tool.', 'Define what information can be shared.', 'Keep human review and release accountability explicit.'],
  },
];

export function readingTime(article: Insight) {
  const words = article.sections.flatMap(section => section.paragraphs).join(' ').split(/\s+/).length;
  return Math.max(2, Math.ceil(words / 200));
}

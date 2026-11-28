# Content

## Which one

```
What is it?
 ├── Writing at length, such as a post from Markdown → Prose
 ├── Someone else's words → Quote
 ├── The writer's own aside beside the text → Aside
 ├── Code → Code
 ├── Detail to open and close → Disclosure
 ├── A line between groups → Separator
 └── A conversation → MessageList, Message, Composer, Suggestions, and in a reply: Activity, ActivityGroup, Reasoning, Approval
```

## Prose

Plain HTML at length, set in Loupe's type, with no classes inside. Wrap the rendered Markdown in it and don't style
its children. Keep its column to 40rem (`max-w-160`), as Loupe's docs pages do.

## Quote

Variants: `quote` (the default) and `testimonial` (the person's photo beside their name). It sets the words in
Livory's italic, the brand's `--typeface-quote`, the only place it's used.

## Aside

Variants: `signpost` (the default: what the reader should know first, such as "I assume you've set up Tailwind")
and `afterthought` (an aside after the point). Not for warnings, which are an Alert.

## Code

A highlighted block with a title and Copy. Long code scrolls inside it. In a sentence, inline code is a `<code>` in
Prose, not this.

## Disclosure

A `DisclosureHeader` that opens its `DisclosurePanel`. Several in a `DisclosureGroup` open one at a time unless
`allowsMultipleExpanded`. Sizes: `medium` for questions and answers, divided by lines; `small` for navigation, or a
title over its description.

## Separator

A line between groups of controls or sections of a panel. Not between rows of a list or table, which draw their own.

## Chat

`MessageList` holds `Message`s, oldest first; each is `from="user"` or `from="assistant"`. `Composer` is the field and
send button under them: Enter sends, Shift-Enter starts a line. Its `context` holds Chips for what the message is
about, above the text, and its `actions` holds controls for how it's sent, such as a ghost Button opening a Menu of
models, under the field. `Suggestions` holds `Suggestion`s to ask, with variants `starter` (before the first message)
and `follow-up` (after a reply).

A reply from an assistant that does more than write holds these between its paragraphs, in the order they happened:

```
What is this part of the reply?
 ├── The answer's words → a <p> in the Message
 ├── Something it did, such as a tool it called
 │    ├── Two or more in a row → ActivityGroup holding an Activity for each
 │    └── One → Activity
 ├── What the model thought before answering → Reasoning
 └── A question before it does something that can't be taken back → Approval
```

`Activity` is one line saying what was done, with a `state`: `working` while it's under way, `done` (the default),
`failed` when it went wrong, and `stopped` when it was turned down or cancelled. Write its words for the state:
"Reading the forms guide" while working, "Read the forms guide" once done, and say so in words when it failed or was
stopped, as the cross alone doesn't. Never use it for the reply's own words, or as a general status, which is `Status`.

`ActivityGroup` holds two or more Activity lines in a row, so a run of steps doesn't push the answer down. Its `state`
is the run's: `working` while any line is, which keeps every line in view, then `done`, `failed` or `stopped`, which
folds them under its `label`. Write the label as what came of the run, such as "Read 2 guides and drew a view", and
name a failed or stopped step in it. Never group a single line, as the fold would hide the only thing it says.

`Reasoning` holds the thinking as paragraphs, shut unless `defaultExpanded`. Set `isThinking` while the model is still
thinking. Never open it by default in a product, as it's how the answer was reached, not the answer.

`Approval` asks one yes-or-no question as its children, with `onApprove` and `onDeny`. Put what it would do in
`details`, such as a `Code` with the file it would write or the values it would send, so it's answered knowing. Show
only what the answer turns on: the changed part of a long file, not all of it. Set `isPending` from when an
answer is sent until it's settled, then `outcome` to `approved`, `denied` or `ended`, which turns it into a line. Use
it only where the action can't be undone or reaches outside the conversation, such as writing a file or sending an
email. A question with more than two answers is `Suggestions`, not an Approval.

```tsx
// Correct: the steps in the order they happened, folded once they're done, then the answer
<Message from="assistant">
	<ActivityGroup state={isRunning ? 'working' : 'done'} label="Read a guide and drew a view">
		<Activity>Read the collections guide</Activity>
		<Activity state={isRunning ? 'working' : 'done'}>{isRunning ? 'Drawing the view' : 'Drew the view'}</Activity>
	</ActivityGroup>
	<p>Here are the overdue invoices.</p>
</Message>

// Incorrect: a step written as part of the answer, which a reader can't tell from it
<Message from="assistant">
	<p>Reading the collections guide…</p>
</Message>
```

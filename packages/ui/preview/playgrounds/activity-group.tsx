import { useState } from 'react';
import { Activity, ActivityGroup, Button } from '../../src/index.js';
import { Choice, ControlGroup, Playground, SwitchControl, longWords, pick, useRemembered } from '../playground.js';

const states = ['working', 'done', 'failed', 'stopped'] as const;
const labels = { working: '', done: 'Read 2 guides and drew a view', failed: 'Read 2 guides, and drawing the view didn’t work', stopped: 'Read 2 guides, and drawing the view was stopped' };

function Lines({ state, isLong }: { state: (typeof states)[number]; isLong?: boolean }) {
	return (
		<>
			<Activity>{isLong ? longWords : 'Read the collections guide'}</Activity>
			<Activity>Read the forms guide</Activity>
			{state === 'working' ? <Activity state="working">Drawing the view</Activity> : state === 'done' ? <Activity>Drew the view</Activity> : <Activity state={state}>{state === 'failed' ? 'Drawing the view didn’t work' : 'Drawing the view was stopped'}</Activity>}
		</>
	);
}

export function ActivityGroupPlayground() {
	const [state, setState] = useRemembered('state', 'done', states);
	const [isLong, setLong] = useRemembered('isLong', false);
	return (
		<Playground
			onRandom={() => setState(pick(states))}
			box="flex-col items-start"
			controls={
				<>
					<ControlGroup label="Content">
						<SwitchControl label="Long words" value={isLong} onChange={setLong} />
					</ControlGroup>
					<ControlGroup label="State">
						<Choice label="State" options={states} value={state} onChange={setState} />
					</ControlGroup>
				</>
			}
		>
			<div className="w-full max-w-sm">
				<ActivityGroup state={state} label={isLong ? longWords : labels[state]}>
					<Lines state={state} isLong={isLong} />
				</ActivityGroup>
			</div>
		</Playground>
	);
}

// As it goes in a reply: each step comes in under the last, and once they're done they fold away
export function Folding() {
	const [count, setCount] = useState(0);
	const steps = ['Read the collections guide', 'Read the forms guide', 'Drew the view'];
	const isDone = count > steps.length;
	const run = () => {
		setCount(1);
		for (let at = 2; at <= steps.length + 1; at++) setTimeout(() => setCount(at), (at - 1) * 900);
	};
	return (
		<div className="flex w-full max-w-sm flex-col items-start gap-4">
			{count > 0 && (
				<div className="w-full">
					<ActivityGroup state={isDone ? 'done' : 'working'} label="Read 2 guides and drew a view">
						{steps.slice(0, count).map((step, at) => (
							<Activity key={step} state={at === count - 1 && !isDone ? 'working' : 'done'}>
								{at === count - 1 && !isDone ? step.replace('Read', 'Reading').replace('Drew', 'Drawing') : step}
							</Activity>
						))}
					</ActivityGroup>
				</div>
			)}
			<Button variant="secondary" size="small" onPress={run}>
				{count === 0 ? 'Run it' : 'Run it again'}
			</Button>
		</div>
	);
}

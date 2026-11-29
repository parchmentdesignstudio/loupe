import { Activity } from '../../src/index.js';
import { Choice, ControlGroup, Playground, SwitchControl, longWords, pick, useRemembered } from '../playground.js';

const states = ['working', 'done', 'failed', 'stopped'] as const;
const words = { working: 'Reading the forms guide', done: 'Read the forms guide', failed: 'Reading the forms guide didn’t work', stopped: 'Reading the forms guide was stopped' };

export function ActivityPlayground() {
	const [state, setState] = useRemembered('state', 'working', states);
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
				<Activity state={state}>{isLong ? longWords : words[state]}</Activity>
			</div>
		</Playground>
	);
}

// A reply's steps as they'd stack up: two done, and the one under way
export function Steps() {
	return (
		<div className="flex w-full max-w-sm flex-col gap-3">
			<Activity>Read the collections guide</Activity>
			<Activity>Looked up Table</Activity>
			<Activity state="working">Drawing the view</Activity>
		</div>
	);
}

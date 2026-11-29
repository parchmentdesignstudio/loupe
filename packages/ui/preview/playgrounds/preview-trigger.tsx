import { Avatar, Button, Link, Popover, PreviewTrigger } from '../../src/index.js';
import { photo } from './avatar.js';

// The preview trigger page's story, which has no playground

export const OnALink = () => (
	<p>
		Say hello to{' '}
		<PreviewTrigger>
			<Link href="#/ui/avatar">Doris</Link>
			<Popover placement="bottom start" className="flex w-64 flex-col gap-3 p-4">
				<div className="flex items-center gap-3">
					<Avatar name="Doris" src={photo} size={48} />
					<div className="flex flex-col">
						<span className="font-medium">Doris</span>
						<span className="text-label text-muted">Head of naps, Rothbury</span>
					</div>
				</div>
				<Button variant="secondary" size="small">
					Follow
				</Button>
			</Popover>
		</PreviewTrigger>
		, the studio dog.
	</p>
);

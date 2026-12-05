import { Chip, ChipGroup, Composer, FileBadge, Message, MessageList, type FileKind } from '../../src/index.js';
import { Icon } from '@parchment/icons/react';

const files: Record<FileKind, string[]> = {
	text: ['Notes.md', 'Readme.txt', 'Backup.zip'],
	data: ['tokens.json', 'build.js', 'config.yaml'],
	sheet: ['Ledger.csv', 'Forecast.xlsx'],
	pdf: ['Annual report.pdf'],
	code: ['Button.tsx', 'index.html', 'Brief.docx'],
	design: ['theme.css', 'Icons.sketch'],
	media: ['Hero.png', 'Voice note.mp3', 'Demo.mov'],
};

const labels: Record<FileKind, string> = {
	text: 'Text',
	data: 'Data',
	sheet: 'Sheet',
	pdf: 'PDF',
	code: 'Code',
	design: 'Design',
	media: 'Media',
};

const withoutExtension = (name: string) => name.replace(/\.[^.]+$/, '');

function FileChip({ name, size = 'small', variant = 'raised' }: { name: string; size?: 'small' | 'medium'; variant?: 'raised' | 'outline' }) {
	return (
		<Chip size={size} variant={variant}>
			<FileBadge name={name} />
			{withoutExtension(name)}
		</Chip>
	);
}

/** Each kind of file a badge is coloured by, as small and medium chips */
export function EveryFileKind() {
	return (
		<div className="flex flex-col gap-4">
			{(Object.keys(files) as FileKind[]).map((kind) => (
				<div key={kind} className="flex items-center gap-4">
					<span className="w-14 shrink-0 text-label text-muted">{labels[kind]}</span>
					<ChipGroup aria-label={`${labels[kind]} files`}>
						{files[kind].map((name) => (
							<FileChip key={name} name={name} />
						))}
						<FileChip name={files[kind][0]} size="medium" variant="outline" />
					</ChipGroup>
				</div>
			))}
		</div>
	);
}

/** Files as a message's context: above the text in the composer, and under a message once it's sent */
export function FilesInConversation() {
	return (
		<div className="flex w-full max-w-md flex-col gap-6">
			<MessageList aria-label="Conversation">
				<Message from="user">
					Can you check these against last quarter?
					<span className="mt-1.5 mb-0.5 flex flex-wrap gap-1">
						<FileChip name="Ledger.csv" />
						<FileChip name="Annual report.pdf" />
					</span>
				</Message>
				<Message from="assistant">
					<p>The ledger’s totals match the report, apart from March, where the report is £420 higher.</p>
				</Message>
			</MessageList>
			<Composer
				aria-label="Message"
				placeholder="Reply"
				submitIcon={<Icon name="arrow-up" />}
				onSubmit={() => {}}
				context={
					<>
						<FileChip name="tokens.json" size="medium" variant="outline" />
						<FileChip name="theme.css" size="medium" variant="outline" />
						<FileChip name="Hero.png" size="medium" variant="outline" />
					</>
				}
			/>
		</div>
	);
}

interface TestList {
	id: string;
	name: string;
	color: string;
	position: number;
}

interface TestCard {
	id: string;
	title: string;
	description: string;
	listId: string;
	position: number;
	members: string[];
	tags: string[];
	dueDate: string | null;
	attachments: number;
	comments: number;
	progress: number;
	createdAt: string;
}

const listColors = [
	'bg-red-500',
	'bg-orange-500',
	'bg-amber-500',
	'bg-yellow-500',
	'bg-lime-500',
	'bg-green-500',
	'bg-emerald-500',
	'bg-teal-500',
	'bg-cyan-500',
	'bg-sky-500',
	'bg-blue-500',
	'bg-indigo-500',
	'bg-violet-500',
	'bg-purple-500',
	'bg-fuchsia-500',
	'bg-pink-500',
	'bg-rose-500'
];

const listPrefixes = [
	'Sprint', 'Backlog', 'Feature', 'Epic', 'Release', 'Quarter', 'Team', 
	'Project', 'Initiative', 'Goal', 'Milestone', 'Phase', 'Stage', 'Week',
	'Month', 'Priority', 'Category', 'Module', 'Component', 'Service'
];

const cardTitles = [
	'Implement user authentication flow',
	'Design new dashboard layout',
	'Optimize database queries',
	'Add real-time notifications',
	'Create API documentation',
	'Refactor legacy code',
	'Setup CI/CD pipeline',
	'Implement search functionality',
	'Add data export feature',
	'Create mobile responsive design',
	'Implement payment gateway',
	'Add multi-language support',
	'Create admin panel',
	'Implement file upload system',
	'Add user permissions system',
	'Create analytics dashboard',
	'Implement caching strategy',
	'Add email notifications',
	'Create backup system',
	'Implement API rate limiting',
	'Add social media integration',
	'Create reporting module',
	'Implement data validation',
	'Add audit logging',
	'Create test automation suite',
	'Implement security features',
	'Add performance monitoring',
	'Create deployment scripts',
	'Implement error handling',
	'Add user onboarding flow'
];

const cardDescriptions = [
	'This task involves implementing a comprehensive solution that addresses all requirements and edge cases.',
	'We need to ensure compatibility across all platforms and devices while maintaining optimal performance.',
	'The implementation should follow best practices and include proper error handling and validation.',
	'This feature requires collaboration with the design team to ensure a seamless user experience.',
	'Performance optimization is critical for this component as it will be used frequently by all users.',
	'Security considerations must be taken into account, including data encryption and access control.',
	'The solution should be scalable to handle increased load as the user base grows.',
	'Documentation should be updated to reflect all changes and provide clear usage examples.',
	'Testing should cover all edge cases and include both unit and integration tests.',
	'The implementation should be backwards compatible with existing systems and data.',
	'',
	'',
	'',
	'',
	''
];

export function generateTestLists(count: number = 50, existingLists: TestList[] = []): TestList[] {
	const lists: TestList[] = [];
	const startPosition = existingLists.length;
	
	for (let i = 0; i < count; i++) {
		const prefix = listPrefixes[i % listPrefixes.length];
		const suffix = Math.floor(i / listPrefixes.length) + 1;
		const name = suffix > 1 ? `${prefix} ${suffix}` : prefix;
		
		lists.push({
			id: `test-list-${i + 1}`,
			name: name,
			color: listColors[i % listColors.length],
			position: startPosition + i
		});
	}
	
	return lists;
}

export function generateTestCards(
	count: number = 500,
	lists: TestList[],
	members: any[],
	tags: any[],
	existingCards: TestCard[] = []
): TestCard[] {
	const cards: TestCard[] = [];
	const now = Date.now();
	
	// Track positions per list
	const positionsPerList: Record<string, number> = {};
	lists.forEach(list => {
		positionsPerList[list.id] = 0;
	});
	
	// Count existing cards per list to continue positions
	existingCards.forEach(card => {
		if (positionsPerList[card.listId] !== undefined) {
			positionsPerList[card.listId] = Math.max(positionsPerList[card.listId], (card.position || 0) + 1);
		}
	});
	
	for (let i = 0; i < count; i++) {
		const listIndex = Math.floor(Math.random() * lists.length);
		const list = lists[listIndex];
		
		// Random members (0-3)
		const memberCount = Math.floor(Math.random() * 4);
		const selectedMembers: string[] = [];
		for (let j = 0; j < memberCount && j < members.length; j++) {
			const randomMember = members[Math.floor(Math.random() * members.length)];
			if (!selectedMembers.includes(randomMember.id)) {
				selectedMembers.push(randomMember.id);
			}
		}
		
		// Random tags (0-2)
		const tagCount = Math.floor(Math.random() * 3);
		const selectedTags: string[] = [];
		for (let j = 0; j < tagCount && j < tags.length; j++) {
			const randomTag = tags[Math.floor(Math.random() * tags.length)];
			if (!selectedTags.includes(randomTag.id)) {
				selectedTags.push(randomTag.id);
			}
		}
		
		// Random due date (30% past, 40% future, 30% none)
		let dueDate: string | null = null;
		const dueDateRandom = Math.random();
		if (dueDateRandom < 0.3) {
			// Past due date (1-30 days ago)
			const daysAgo = Math.floor(Math.random() * 30) + 1;
			dueDate = new Date(now - daysAgo * 24 * 60 * 60 * 1000).toISOString();
		} else if (dueDateRandom < 0.7) {
			// Future due date (1-60 days from now)
			const daysAhead = Math.floor(Math.random() * 60) + 1;
			dueDate = new Date(now + daysAhead * 24 * 60 * 60 * 1000).toISOString();
		}
		
		// Random progress based on list position
		let progress = 0;
		if (list.name.toLowerCase().includes('done') || list.name.toLowerCase().includes('complete')) {
			progress = 100;
		} else if (list.name.toLowerCase().includes('progress') || list.name.toLowerCase().includes('review')) {
			progress = 50 + Math.floor(Math.random() * 50);
		} else if (list.name.toLowerCase().includes('start') || list.name.toLowerCase().includes('begin')) {
			progress = Math.floor(Math.random() * 30);
		} else {
			progress = Math.floor(Math.random() * 101);
		}
		
		// Random attachments and comments
		const attachments = Math.random() < 0.3 ? Math.floor(Math.random() * 5) + 1 : 0;
		const comments = Math.random() < 0.4 ? Math.floor(Math.random() * 10) + 1 : 0;
		
		// Random created date (0-90 days ago)
		const createdDaysAgo = Math.floor(Math.random() * 90);
		const createdAt = new Date(now - createdDaysAgo * 24 * 60 * 60 * 1000).toISOString();
		
		// Select title and description
		const titleIndex = i % cardTitles.length;
		const title = `${cardTitles[titleIndex]} #${existingCards.length + i + 1}`;
		const description = cardDescriptions[Math.floor(Math.random() * cardDescriptions.length)];
		
		cards.push({
			id: `test-card-${i + 1}`,
			title,
			description,
			listId: list.id,
			position: positionsPerList[list.id]++,
			members: selectedMembers,
			tags: selectedTags,
			dueDate,
			attachments,
			comments,
			progress,
			createdAt
		});
	}
	
	return cards;
}
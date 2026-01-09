<script lang="ts">
	import { Button } from "$lib/components/ui/button";
	import * as Avatar from "$lib/components/ui/avatar";
	import PlusIcon from "@lucide/svelte/icons/plus";
	import ChevronDownIcon from "@lucide/svelte/icons/chevron-down";
	import ChevronRightIcon from "@lucide/svelte/icons/chevron-right";
	import ListIcon from "@lucide/svelte/icons/list";
	import TaskTableRow from "./TaskTableRow.svelte";

	interface Props {
		cards: any[];
		lists: any[];
		members: any[];
		tags: any[];
		groupBy: 'lists' | 'members' | 'dueDate' | 'tags';
		isLoading?: boolean;
		onCardClick?: (card: any) => void;
		onOpenAddCardDrawer?: (listId?: string) => void;
	}

	let { cards, lists, members, tags, groupBy, isLoading = false, onCardClick, onOpenAddCardDrawer }: Props = $props();

	// Track which groups are expanded
	let expandedGroups = $state(new Set<string>());

	// Group cards based on selected grouping
	function getGroups() {
		switch (groupBy) {
			case 'lists':
				return lists.map(list => ({
					id: list.id,
					name: list.name,
					color: list.color,
					cards: cards.filter(card => card.listId === list.id),
					count: cards.filter(card => card.listId === list.id).length
				}));
			
			case 'members':
				const memberGroups = members.map(member => ({
					id: member.id,
					name: member.name,
					member: member, // Include full member object
					cards: cards.filter(card => card.members.includes(member.id)),
					count: cards.filter(card => card.members.includes(member.id)).length
				}));
				// Add unassigned group
				const unassigned = {
					id: 'unassigned',
					name: 'Unassigned',
					member: null,
					cards: cards.filter(card => card.members.length === 0),
					count: cards.filter(card => card.members.length === 0).length
				};
				return [...memberGroups, unassigned];
			
			case 'dueDate':
				const today = new Date();
				today.setHours(0, 0, 0, 0);
				const tomorrow = new Date(today);
				tomorrow.setDate(tomorrow.getDate() + 1);
				const weekEnd = new Date(today);
				weekEnd.setDate(weekEnd.getDate() + 7);

				return [
					{
						id: 'overdue',
						name: 'Overdue',
						color: 'bg-red-500',
						cards: cards.filter(card => card.dueDate && new Date(card.dueDate) < today),
						count: cards.filter(card => card.dueDate && new Date(card.dueDate) < today).length
					},
					{
						id: 'today',
						name: 'Today',
						color: 'bg-orange-500',
						cards: cards.filter(card => card.dueDate && new Date(card.dueDate) >= today && new Date(card.dueDate) < tomorrow),
						count: cards.filter(card => card.dueDate && new Date(card.dueDate) >= today && new Date(card.dueDate) < tomorrow).length
					},
					{
						id: 'thisWeek',
						name: 'This Week',
						color: 'bg-blue-500',
						cards: cards.filter(card => card.dueDate && new Date(card.dueDate) >= tomorrow && new Date(card.dueDate) < weekEnd),
						count: cards.filter(card => card.dueDate && new Date(card.dueDate) >= tomorrow && new Date(card.dueDate) < weekEnd).length
					},
					{
						id: 'later',
						name: 'Later',
						color: 'bg-green-500',
						cards: cards.filter(card => card.dueDate && new Date(card.dueDate) >= weekEnd),
						count: cards.filter(card => card.dueDate && new Date(card.dueDate) >= weekEnd).length
					},
					{
						id: 'noDueDate',
						name: 'No Due Date',
						color: 'bg-gray-500',
						cards: cards.filter(card => !card.dueDate),
						count: cards.filter(card => !card.dueDate).length
					}
				];
			
			case 'tags':
				const tagGroups = tags.map(tag => ({
					id: tag.id,
					name: tag.name,
					color: tag.color,
					cards: cards.filter(card => card.tags.includes(tag.id)),
					count: cards.filter(card => card.tags.includes(tag.id)).length
				}));
				// Add untagged group
				const untagged = {
					id: 'untagged',
					name: 'Untagged',
					color: 'bg-gray-500',
					cards: cards.filter(card => card.tags.length === 0),
					count: cards.filter(card => card.tags.length === 0).length
				};
				return [...tagGroups, untagged];
			
			default:
				return [];
		}
	}

	function toggleGroup(groupId: string) {
		if (expandedGroups.has(groupId)) {
			expandedGroups.delete(groupId);
		} else {
			expandedGroups.add(groupId);
		}
		expandedGroups = new Set(expandedGroups);
	}

	function formatDate(dateString: string | null) {
		if (!dateString) return '-';
		const date = new Date(dateString);
		const today = new Date();
		today.setHours(0, 0, 0, 0);
		const diffDays = Math.ceil((date.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
		
		if (diffDays < 0) return `${Math.abs(diffDays)} days ago`;
		if (diffDays === 0) return 'Today';
		if (diffDays === 1) return 'Tomorrow';
		return `${diffDays} days`;
	}

	function getListById(id: string) {
		return lists.find(l => l.id === id);
	}

	function getMemberById(id: string) {
		return members.find(m => m.id === id);
	}

	function getTagById(id: string) {
		return tags.find(t => t.id === id);
	}

	const groups = $derived(getGroups());
	
	// Initialize expanded groups once
	let initialized = false;
	$effect(() => {
		if (!initialized && groups.length > 0) {
			const newExpandedGroups = new Set<string>();
			groups.forEach(group => {
				if (group.count > 0) {
					newExpandedGroups.add(group.id);
				}
			});
			expandedGroups = newExpandedGroups;
			initialized = true;
		}
	});
</script>

<!-- Hidden div to ensure Tailwind includes all color classes -->
<div class="hidden">
	<div class="bg-red-500 hover:bg-red-600 border-red-500"></div>
	<div class="bg-orange-500 hover:bg-orange-600 border-orange-500"></div>
	<div class="bg-amber-500 hover:bg-amber-600 border-amber-500"></div>
	<div class="bg-yellow-500 hover:bg-yellow-600 border-yellow-500"></div>
	<div class="bg-lime-500 hover:bg-lime-600 border-lime-500"></div>
	<div class="bg-green-500 hover:bg-green-600 border-green-500"></div>
	<div class="bg-emerald-500 hover:bg-emerald-600 border-emerald-500"></div>
	<div class="bg-teal-500 hover:bg-teal-600 border-teal-500"></div>
	<div class="bg-cyan-500 hover:bg-cyan-600 border-cyan-500"></div>
	<div class="bg-sky-500 hover:bg-sky-600 border-sky-500"></div>
	<div class="bg-blue-500 hover:bg-blue-600 border-blue-500"></div>
	<div class="bg-indigo-500 hover:bg-indigo-600 border-indigo-500"></div>
	<div class="bg-violet-500 hover:bg-violet-600 border-violet-500"></div>
	<div class="bg-purple-500 hover:bg-purple-600 border-purple-500"></div>
	<div class="bg-fuchsia-500 hover:bg-fuchsia-600 border-fuchsia-500"></div>
	<div class="bg-pink-500 hover:bg-pink-600 border-pink-500"></div>
	<div class="bg-rose-500 hover:bg-rose-600 border-rose-500"></div>
	<div class="bg-gray-500 hover:bg-gray-600 border-gray-500"></div>
</div>

<div class="h-full overflow-y-auto p-4
	[&::-webkit-scrollbar]:w-2
	[&::-webkit-scrollbar-track]:bg-transparent
	[&::-webkit-scrollbar-thumb]:bg-muted-foreground/20
	[&::-webkit-scrollbar-thumb]:rounded-full
	hover:[&::-webkit-scrollbar-thumb]:bg-muted-foreground/30">
		<div class="space-y-6">
			{#each groups as group}
				{#if group.count > 0}
					<div class="rounded-md overflow-hidden border bg-card">
						<!-- Group Header -->
						<button
							class="cursor-pointer w-full px-4 py-3 flex items-center justify-between transition-all border-b-2 {groupBy !== 'members' ? `${group.color} hover:brightness-90 border-${group.color.replace('bg-', '')} text-white` : 'bg-muted/10 hover:bg-muted/20 border-border'}"
							onclick={() => toggleGroup(group.id)}
						>
							<div class="flex items-center gap-2">
								<div class="{groupBy !== 'members' ? 'text-white/80' : 'text-muted-foreground'}">
									{#if expandedGroups.has(group.id)}
										<ChevronDownIcon class="h-4 w-4" />
									{:else}
										<ChevronRightIcon class="h-4 w-4" />
									{/if}
								</div>
								
								{#if groupBy === 'members' && group.member}
									<!-- Member display with avatar, name, and email -->
									<Avatar.Root class="h-8 w-8">
										{#if group.member.avatar}
											<Avatar.Image src={group.member.avatar} alt={group.member.name} />
										{/if}
										<Avatar.Fallback class="text-xs">
											{group.member.name.split(' ').map(n => n[0]).join('').toUpperCase()}
										</Avatar.Fallback>
									</Avatar.Root>
									<div class="flex flex-col items-start">
										<h3 class="font-semibold text-sm">{group.name}</h3>
										<span class="text-xs text-muted-foreground">{group.member.email}</span>
									</div>
								{:else if groupBy === 'members'}
									<!-- Unassigned group -->
									<div class="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
										<span class="text-xs text-muted-foreground">?</span>
									</div>
									<h3 class="font-semibold text-sm">{group.name}</h3>
								{:else}
									<!-- Lists, Tags, Due Date groups -->
									<h3 class="font-semibold text-sm">{group.name}</h3>
								{/if}
							</div>
							
							<span class="text-xs px-2 py-0.5 rounded-md {groupBy !== 'members' ? 'bg-white/20 text-white' : 'text-muted-foreground bg-muted/50'}">
								{group.count} {group.count === 1 ? 'card' : 'cards'}
							</span>
						</button>

						<!-- Group Content -->
						{#if expandedGroups.has(group.id)}
							<div class="overflow-x-auto">
								<table class="w-full">
									<thead class="border-b bg-muted/5">
										<tr>
											<th class="text-left p-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">Title</th>
											<th class="text-left p-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">Status</th>
											<th class="text-left p-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">Members</th>
											<th class="text-left p-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">Tags</th>
											<th class="text-left p-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">Due Date</th>
											<th class="text-left p-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">Progress</th>
											<th class="text-center p-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">Files</th>
											<th class="text-center p-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">Comments</th>
											<th class="text-left p-4 font-medium text-xs uppercase tracking-wide text-muted-foreground">Created</th>
										</tr>
									</thead>
									<tbody class="divide-y divide-border/30s">
										{#each group.cards as card, i}
											{@const list = getListById(card.listId)}
											<TaskTableRow 
												{card}
												{list}
												{members}
												{tags}
												{formatDate}
												index={i}
												{getMemberById}
												{getTagById}
												{onCardClick}
											/>
										{/each}
									</tbody>
								</table>
							</div>
						{/if}
					</div>
				{/if}
			{/each}
		</div>

		<!-- Empty State -->
		{#if groups.filter(g => g.count > 0).length === 0}
			<div class="text-center py-12">
				<div class="inline-flex items-center justify-center w-12 h-12 rounded-md bg-muted/50 mb-4">
					<ListIcon class="h-6 w-6 text-muted-foreground" />
				</div>
				<h3 class="text-base font-medium mb-2">No cards found</h3>
				<p class="text-sm text-muted-foreground mb-4">Start by creating your first card</p>
				<Button size="sm" onclick={() => onOpenAddCardDrawer?.()}>
					<PlusIcon class="mr-2 h-3.5 w-3.5" />
					Create Card
				</Button>
			</div>
		{/if}
</div>
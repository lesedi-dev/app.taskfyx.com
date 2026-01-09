<script lang="ts">
	import { Button } from "$lib/components/ui/button";
	import { Skeleton } from "$lib/components/ui/skeleton";
	import Tag from "./Tag.svelte";
	import CardMembers from "./CardMembers.svelte";
	import CardDueDate from "./CardDueDate.svelte";
	import CardProgress from "./CardProgress.svelte";
	import CardAttachments from "./CardAttachments.svelte";
	import CardComments from "./CardComments.svelte";
	import PlusIcon from "@lucide/svelte/icons/plus";
	import MoreHorizontalIcon from "@lucide/svelte/icons/more-horizontal";
	import { dndzone } from 'svelte-dnd-action';
	import { flip } from 'svelte/animate';

	interface Props {
		cards: any[];
		lists: any[];
		members: any[];
		tags: any[];
		groupBy: 'lists' | 'members' | 'dueDate' | 'tags';
		isLoading?: boolean;
		onCardsUpdate?: (listId: string, updatedCards: any[]) => void;
		onListsUpdate?: (updatedLists: any[]) => void;
		onCardClick?: (card: any) => void;
		onAddList?: () => void;
		onOpenAddCardDrawer?: (listId: string) => void;
	}

	let { cards, lists, members, tags, groupBy, isLoading = false, onCardsUpdate, onListsUpdate, onCardClick, onAddList, onOpenAddCardDrawer }: Props = $props();
	
	// For list reordering
	let isDraggingList = $state(false);
	
	// Group cards based on selected grouping
	function getGroups() {
		switch (groupBy) {
			case 'lists':
				return [...lists]
					.sort((a, b) => a.position - b.position)
					.map(list => ({
						id: list.id,
						name: list.name,
						color: list.color,
						position: list.position,
						cards: cards
							.filter(card => card.listId === list.id)
							.sort((a, b) => a.position - b.position),
						count: cards.filter(card => card.listId === list.id).length
					}));
			
			case 'members':
				const memberGroups = members.map((member, index) => ({
					id: member.id,
					name: member.name,
					color: 'bg-blue-500',
					position: index,
					cards: cards
						.filter(card => card.members.includes(member.id))
						.sort((a, b) => a.position - b.position),
					count: cards.filter(card => card.members.includes(member.id)).length
				}));
				// Add unassigned group
				const unassigned = {
					id: 'unassigned',
					name: 'Unassigned',
					color: 'bg-gray-500',
					position: members.length,
					cards: cards
						.filter(card => card.members.length === 0)
						.sort((a, b) => a.position - b.position),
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
						position: 0,
						cards: cards
							.filter(card => card.dueDate && new Date(card.dueDate) < today)
							.sort((a, b) => new Date(a.dueDate!).getTime() - new Date(b.dueDate!).getTime()),
						count: cards.filter(card => card.dueDate && new Date(card.dueDate) < today).length
					},
					{
						id: 'today',
						name: 'Today',
						color: 'bg-orange-500',
						position: 1,
						cards: cards
							.filter(card => card.dueDate && new Date(card.dueDate) >= today && new Date(card.dueDate) < tomorrow)
							.sort((a, b) => a.position - b.position),
						count: cards.filter(card => card.dueDate && new Date(card.dueDate) >= today && new Date(card.dueDate) < tomorrow).length
					},
					{
						id: 'thisWeek',
						name: 'This Week',
						color: 'bg-blue-500',
						position: 2,
						cards: cards
							.filter(card => card.dueDate && new Date(card.dueDate) >= tomorrow && new Date(card.dueDate) < weekEnd)
							.sort((a, b) => new Date(a.dueDate!).getTime() - new Date(b.dueDate!).getTime()),
						count: cards.filter(card => card.dueDate && new Date(card.dueDate) >= tomorrow && new Date(card.dueDate) < weekEnd).length
					},
					{
						id: 'later',
						name: 'Later',
						color: 'bg-green-500',
						position: 3,
						cards: cards
							.filter(card => card.dueDate && new Date(card.dueDate) >= weekEnd)
							.sort((a, b) => new Date(a.dueDate!).getTime() - new Date(b.dueDate!).getTime()),
						count: cards.filter(card => card.dueDate && new Date(card.dueDate) >= weekEnd).length
					},
					{
						id: 'noDueDate',
						name: 'No Due Date',
						color: 'bg-gray-500',
						position: 4,
						cards: cards
							.filter(card => !card.dueDate)
							.sort((a, b) => a.position - b.position),
						count: cards.filter(card => !card.dueDate).length
					}
				];
			
			case 'tags':
				const tagGroups = tags.map((tag, index) => ({
					id: tag.id,
					name: tag.name,
					color: tag.color,
					position: index,
					cards: cards
						.filter(card => card.tags.includes(tag.id))
						.sort((a, b) => a.position - b.position),
					count: cards.filter(card => card.tags.includes(tag.id)).length
				}));
				// Add untagged group
				const untagged = {
					id: 'untagged',
					name: 'Untagged',
					color: 'bg-gray-500',
					position: tags.length,
					cards: cards
						.filter(card => card.tags.length === 0)
						.sort((a, b) => a.position - b.position),
					count: cards.filter(card => card.tags.length === 0).length
				};
				return [...tagGroups, untagged];
			
			default:
				return [];
		}
	}

	function formatDueDate(dateString: string) {
		const date = new Date(dateString);
		const today = new Date();
		today.setHours(0, 0, 0, 0);
		const diffDays = Math.ceil((date.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
		
		if (diffDays < 0) return `${Math.abs(diffDays)} days ago`;
		if (diffDays === 0) return 'Today';
		if (diffDays === 1) return 'Tomorrow';
		return `${diffDays} days`;
	}

	function getCardStatus(card: any) {
		const list = lists.find(l => l.id === card.listId);
		return list?.name || 'Unknown';
	}

	function getMemberById(id: string) {
		return members.find(m => m.id === id);
	}

	function getTagById(id: string) {
		return tags.find(t => t.id === id);
	}

	let groups = $state(getGroups());
	
	// Update groups when inputs change
	$effect(() => {
		groups = getGroups();
	});
	
	// Handle card drop
	function handleCardDrop(listId: string, e: CustomEvent) {
		const { items } = e.detail;
		// Update positions
		items.forEach((card: any, index: number) => {
			card.position = index;
			if (card.listId !== listId) {
				card.listId = listId;
			}
		});
		onCardsUpdate?.(listId, items);
	}
	
	// Handle list reorder
	function handleListReorder(e: CustomEvent) {
		const { items } = e.detail;
		// Update positions
		items.forEach((list: any, index: number) => {
			list.position = index;
		});
		onListsUpdate?.(items);
		isDraggingList = false;
	}
	
	// For list reordering
	let reorderableGroups = $state<any[]>([]);
	$effect(() => {
		reorderableGroups = [...groups];
	});
</script>

<div class="h-full overflow-hidden flex flex-col">
		<!-- Horizontal scroll container -->
		<div class="flex-1 overflow-x-auto overflow-y-hidden p-4 relative scroll-smooth
			[&::-webkit-scrollbar]:h-2
			[&::-webkit-scrollbar-track]:bg-muted/20
			[&::-webkit-scrollbar-thumb]:bg-muted-foreground/20
			[&::-webkit-scrollbar-thumb]:rounded-full
			hover:[&::-webkit-scrollbar-thumb]:bg-muted-foreground/30">
			<div 
				class="flex gap-4 h-full"
				use:dndzone={{
					items: reorderableGroups,
					flipDurationMs: 300,
					type: 'lists',
					dropTargetStyle: {},
					dragDisabled: groupBy !== 'lists'
				}}
				onconsider={(e) => {
					if (groupBy === 'lists') {
						reorderableGroups = e.detail.items;
						isDraggingList = true;
					}
				}}
				onfinalize={(e) => {
					if (groupBy === 'lists') {
						handleListReorder(e);
					}
				}}
			>
				{#each reorderableGroups as group (group.id)}
					<div 
						class="flex-shrink-0 w-[350px] flex flex-col h-full max-h-[calc(100vh-250px)]s transition-transform {groupBy === 'lists' ? 'cursor-grab active:cursor-grabbing' : ''}"
						animate:flip={{duration: 300}}
					>
					<!-- Fixed Header -->
					<div class="border border-border rounded-t-md p-3 relative overflow-hidden {group.color}/5">
						<!-- Color accent bar at top -->
						<div class="absolute inset-x-0 top-0 h-1 {group.color}"></div>
						
						<div class="flex items-center justify-between">
							<h3 class="font-semibold text-sm flex items-center gap-2">
								{group.name}
								<span class="text-xs text-muted-foreground bg-muted/50 px-2 py-0.5 rounded-md">
									{group.count}
								</span>
							</h3>
							<Button variant="ghost" size="icon" class="h-7 w-7 text-muted-foreground hover:text-foreground">
								<MoreHorizontalIcon class="h-3.5 w-3.5" />
							</Button>
						</div>
					</div>
					
					<!-- Scrollable Content Area -->
					<div class="bg-background border-x border-b rounded-b-md flex-1 flex flex-col overflow-hidden">
						<!-- Cards Container with Scroll -->
						<div 
							class="flex-1 overflow-y-auto p-4 scroll-smooth
							[&::-webkit-scrollbar]:w-2
							[&::-webkit-scrollbar-track]:bg-transparent
							[&::-webkit-scrollbar-thumb]:bg-muted-foreground/20
							[&::-webkit-scrollbar-thumb]:rounded-full
							hover:[&::-webkit-scrollbar-thumb]:bg-muted-foreground/30"
						>
							{#if isLoading}
								<!-- Loading skeleton for cards -->
								<div class="space-y-3">
									{#each Array(3) as _, j}
										<div class="bg-card border rounded-md p-4">
											<Skeleton class="h-4 mb-2" />
											<Skeleton class="h-3 w-3/4" />
										</div>
									{/each}
								</div>
							{:else}
								<div 
									class="space-y-3 min-h-[50px]"
									use:dndzone={{
										items: group.cards,
										flipDurationMs: 200,
										dropTargetStyle: {},
										type: 'cards'
									}}
									onconsider={(e) => {
										group.cards = e.detail.items;
									}}
									onfinalize={(e) => handleCardDrop(group.id, e)}
								>
								{#each group.cards as card (card.id)}
									{@const cardMembers = card.members.map((memberId: string) => getMemberById(memberId)).filter(Boolean)}
										<button 
											type="button"
											class="bg-card border rounded-md p-4 cursor-move hover:bg-muted/5 transition-all group w-full text-left"
											animate:flip={{duration: 200}}
											onclick={() => onCardClick?.(card)}
										>
										<!-- Card Header -->
										<div class="flex items-start justify-between mb-2 gap-2">
											<h4 class="font-medium text-sm">{card.title}</h4>
										{#if card.dueDate}
											<CardDueDate dueDate={card.dueDate} />
										{/if}
									</div>

										{#if card.description}
											<p class="text-xs text-muted-foreground mb-3 line-clamp-2">{card.description}</p>
										{/if}

									<!-- Status badge for non-list grouping -->
									{#if groupBy !== 'lists'}
										<div class="mb-3">
											<span class="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-md bg-muted/10 text-muted-foreground">
												<span class="w-1.5 h-1.5 rounded-full bg-current"></span>
												{getCardStatus(card)}
											</span>
										</div>
									{/if}

									<!-- Tags -->
									{#if card.tags.length > 0}
										<div class="flex flex-wrap gap-1 mb-3">
											{#each card.tags as tagId}
												{@const tag = getTagById(tagId)}
												{#if tag}
													<Tag {tag} showIcon={true} />
												{/if}
											{/each}
										</div>
									{/if}

									<!-- Progress bar -->
									{#if card.progress !== undefined && card.progress > 0}
										<div class="mb-3">
											<CardProgress progress={card.progress} variant="detailed" />
										</div>
									{/if}

									<!-- Card Footer -->
									<div class="flex items-center justify-between pt-2 border-t border-border/50">
										<div class="flex items-center gap-3 text-muted-foreground">
											<CardAttachments count={card.attachments} variant="simple" />
											<CardComments count={card.comments} variant="simple" />
										</div>

										<!-- Member Avatars -->
										<CardMembers members={cardMembers} size="xs" max={2} />
									</div>
									</button>
								{/each}
								</div>
							{/if}
						</div>

						<!-- Fixed Footer with Add Card Button -->
						{#if groupBy === 'lists' && onOpenAddCardDrawer}
							<div class="p-4 border-t">
								<Button 
									variant="ghost" 
									class="w-full justify-center text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-md py-2 transition-colors border border-dashed border-muted-foreground/20 hover:border-muted-foreground/40"
									onclick={() => onOpenAddCardDrawer?.(group.id)}
								>
									<PlusIcon class="mr-2 h-3.5 w-3.5" />
									<span class="text-sm">Add Card</span>
								</Button>
							</div>
						{/if}
					</div>
				</div>
			{/each}

			<!-- Create Group Button -->
			{#if groupBy === 'lists'}
				<div class="flex-shrink-0 pr-4">
					<Button 
						variant="default" 
						class="px-4 py-2 min-w-[150px] rounded-md transition-colors"
						onclick={() => onAddList?.()}
					>
						<PlusIcon class="mr-2 h-4 w-4" />
						<span class="text-sm">Add List</span>
					</Button>
				</div>
			{/if}
		</div>
	</div>
</div>
<script lang="ts">
	import { Button } from "$lib/components/ui/button";
	import ChevronDownIcon from "@lucide/svelte/icons/chevron-down";
	import ChevronUpIcon from "@lucide/svelte/icons/chevron-up";
	import PlusIcon from "@lucide/svelte/icons/plus";
	import TaskTableRow from "./TaskTableRow.svelte";

	interface Props {
		cards: any[];
		lists: any[];
		members: any[];
		tags: any[];
		isLoading?: boolean;
		onCardClick?: (card: any) => void;
		onQuickAddCard?: (title: string, listId: string) => void;
		onOpenAddCardDrawer?: () => void;
	}

	let { cards, lists, members, tags, isLoading = false, onCardClick, onQuickAddCard, onOpenAddCardDrawer }: Props = $props();

	// Sorting state
	let sortBy: string = $state('createdAt');
	let sortOrder: 'asc' | 'desc' = $state('desc');

	function getMemberById(id: string) {
		return members.find(m => m.id === id);
	}

	function getListById(id: string) {
		return lists.find(l => l.id === id);
	}

	function getTagById(id: string) {
		return tags.find(t => t.id === id);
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

	function sortCards(cards: any[]) {
		return [...cards].sort((a, b) => {
			let aVal = a[sortBy];
			let bVal = b[sortBy];

			if (sortBy === 'title') {
				aVal = aVal.toLowerCase();
				bVal = bVal.toLowerCase();
			} else if (sortBy === 'dueDate' || sortBy === 'createdAt') {
				aVal = aVal ? new Date(aVal).getTime() : 0;
				bVal = bVal ? new Date(bVal).getTime() : 0;
			}

			if (sortOrder === 'asc') {
				return aVal > bVal ? 1 : -1;
			} else {
				return aVal < bVal ? 1 : -1;
			}
		});
	}

	function toggleSort(column: string) {
		if (sortBy === column) {
			sortOrder = sortOrder === 'asc' ? 'desc' : 'asc';
		} else {
			sortBy = column;
			sortOrder = 'asc';
		}
	}

	const sortedCards = $derived(sortCards(cards));

	// New row state for inline creation
	let isAddingNewRow = $state(false);
	let newRowTitle = $state('');
	let newRowList = $state(lists[0]?.id || '');
	let newRowInputRef: HTMLInputElement;

	function startAddingRow() {
		isAddingNewRow = true;
		newRowTitle = '';
		newRowList = lists[0]?.id || '';
		setTimeout(() => {
			newRowInputRef?.focus();
		}, 0);
	}

	function cancelAddingRow() {
		isAddingNewRow = false;
		newRowTitle = '';
	}

	function saveNewRow() {
		if (newRowTitle.trim() && onQuickAddCard) {
			onQuickAddCard(newRowTitle.trim(), newRowList);
			cancelAddingRow();
		}
	}

	function handleNewRowKeyDown(e: KeyboardEvent) {
		if (e.key === 'Enter') {
			saveNewRow();
		} else if (e.key === 'Escape') {
			cancelAddingRow();
		} else if (e.key === 'Tab' && e.shiftKey === false && onOpenAddCardDrawer) {
			e.preventDefault();
			onOpenAddCardDrawer();
			cancelAddingRow();
		}
	}
</script>

<div class="h-full flex flex-col p-4">
		<div class="flex-1 bg-card rounded-md border overflow-hidden flex flex-col">
			<div class="flex-1 overflow-auto relative
				[&::-webkit-scrollbar]:w-2
				[&::-webkit-scrollbar-track]:bg-transparent
				[&::-webkit-scrollbar-thumb]:bg-muted-foreground/20
				[&::-webkit-scrollbar-thumb]:rounded-full
				hover:[&::-webkit-scrollbar-thumb]:bg-muted-foreground/30">
				<table class="w-full min-w-[1200px]">
					<thead class="sticky top-0 z-10 bg-background shadow-[0_1px_0_0] shadow-border">
						<tr class="bg-muted/5">
							<th class="text-left p-4 w-[30%] min-w-[300px]">
								<button 
									class="cursor-pointer flex items-center gap-2 hover:text-primary transition-colors group"
									onclick={() => toggleSort('title')}
								>
									<span class="font-medium text-xs uppercase tracking-wide text-muted-foreground">Title</span>
									{#if sortBy === 'title'}
										{#if sortOrder === 'asc'}
											<ChevronUpIcon class="h-4 w-4 text-primary" />
										{:else}
											<ChevronDownIcon class="h-4 w-4 text-primary" />
										{/if}
									{:else}
										<ChevronUpIcon class="h-4 w-4 opacity-0 group-hover:opacity-30 transition-opacity" />
									{/if}
								</button>
							</th>
							<th class="text-left p-4 font-medium text-xs uppercase tracking-wide text-muted-foreground w-[120px]">Status</th>
							<th class="text-left p-4 font-medium text-xs uppercase tracking-wide text-muted-foreground w-[150px]">Members</th>
							<th class="text-left p-4 font-medium text-xs uppercase tracking-wide text-muted-foreground w-[200px]">Tags</th>
							<th class="text-left p-4 w-[120px]">
								<button 
									class="cursor-pointer flex items-center gap-2 hover:text-primary transition-colors group"
									onclick={() => toggleSort('dueDate')}
								>
									<span class="font-medium text-xs uppercase tracking-wide text-muted-foreground">Due Date</span>
									{#if sortBy === 'dueDate'}
										{#if sortOrder === 'asc'}
											<ChevronUpIcon class="h-4 w-4 text-primary" />
										{:else}
											<ChevronDownIcon class="h-4 w-4 text-primary" />
										{/if}
									{:else}
										<ChevronUpIcon class="h-4 w-4 opacity-0 group-hover:opacity-30 transition-opacity" />
									{/if}
								</button>
							</th>
							<th class="text-left p-4 font-medium text-xs uppercase tracking-wide text-muted-foreground w-[140px]">Progress</th>
							<th class="text-center p-4 font-medium text-xs uppercase tracking-wide text-muted-foreground w-[80px]">Files</th>
							<th class="text-center p-4 font-medium text-xs uppercase tracking-wide text-muted-foreground w-[100px]">Comments</th>
							<th class="text-left p-4 w-[120px]">
								<button 
									class="cursor-pointer flex items-center gap-2 hover:text-primary transition-colors group"
									onclick={() => toggleSort('createdAt')}
								>
									<span class="font-medium text-xs uppercase tracking-wide text-muted-foreground">Created</span>
									{#if sortBy === 'createdAt'}
										{#if sortOrder === 'asc'}
											<ChevronUpIcon class="h-4 w-4 text-primary" />
										{:else}
											<ChevronDownIcon class="h-4 w-4 text-primary" />
										{/if}
									{:else}
										<ChevronUpIcon class="h-4 w-4 opacity-0 group-hover:opacity-30 transition-opacity" />
									{/if}
								</button>
							</th>
						</tr>
					</thead>
					<tbody class="divide-y divide-border/30s">
						{#each sortedCards as card, i (card.id)}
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
						
						<!-- New Row for Adding Card -->
						{#if isAddingNewRow}
							<tr class="bg-muted/20">
								<td class="p-4">
									<input
										bind:this={newRowInputRef}
										bind:value={newRowTitle}
										type="text"
										placeholder="Enter card title..."
										class="w-full bg-transparent border-none focus:outline-none text-sm"
										onkeydown={handleNewRowKeyDown}
									/>
								</td>
								<td class="p-4">
									<select
										bind:value={newRowList}
										class="bg-transparent border rounded px-2 py-1 text-sm"
									>
										{#each lists as list}
											<option value={list.id}>{list.name}</option>
										{/each}
									</select>
								</td>
								<td class="p-4 text-center text-muted-foreground">-</td>
								<td class="p-4 text-center text-muted-foreground">-</td>
								<td class="p-4 text-center text-muted-foreground">-</td>
								<td class="p-4 text-center text-muted-foreground">-</td>
								<td class="p-4">
									<div class="flex items-center gap-2">
										<Button size="sm" onclick={saveNewRow} disabled={!newRowTitle.trim()}>
											Add
										</Button>
										<Button size="sm" variant="ghost" onclick={cancelAddingRow}>
											Cancel
										</Button>
									</div>
								</td>
							</tr>
						{/if}
					</tbody>
				</table>
				
				<!-- Add Card Row Button -->
				{#if !isAddingNewRow && onQuickAddCard}
					<div class="p-4 border-t bg-muted/5">
						<Button 
							variant="ghost" 
							class="w-full justify-start text-muted-foreground hover:text-foreground"
							onclick={startAddingRow}
						>
							<PlusIcon class="mr-2 h-4 w-4" />
							Add Card
						</Button>
					</div>
				{/if}
			</div>
		</div>
</div>
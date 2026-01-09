<script lang="ts">
	import * as Sheet from "$lib/components/ui/sheet";
	import { Button } from "$lib/components/ui/button";
	import { Input } from "$lib/components/ui/input";
	import { Label } from "$lib/components/ui/label";
	import * as Avatar from "$lib/components/ui/avatar";
	import { Badge } from "$lib/components/ui/badge";
	import { Separator } from "$lib/components/ui/separator";
	import { SelectField } from "$lib/components/ui/custom";
	import EditIcon from "@lucide/svelte/icons/edit-3";
	import CalendarIcon from "@lucide/svelte/icons/calendar";
	import TagIcon from "@lucide/svelte/icons/tag";
	import UserPlusIcon from "@lucide/svelte/icons/user-plus";
	import PaperclipIcon from "@lucide/svelte/icons/paperclip";
	import MessageSquareIcon from "@lucide/svelte/icons/message-square";
	import ClockIcon from "@lucide/svelte/icons/clock";
	import CheckSquareIcon from "@lucide/svelte/icons/check-square";
	import ArchiveIcon from "@lucide/svelte/icons/archive";
	import TrashIcon from "@lucide/svelte/icons/trash-2";
	import SendIcon from "@lucide/svelte/icons/send";
	import PlusIcon from "@lucide/svelte/icons/plus";
	import XIcon from "@lucide/svelte/icons/x";

	interface Props {
		open: boolean;
		onOpenChange: (open: boolean) => void;
		card: Card | null;
		lists: Array<{ id: string; name: string; color: string }>;
		members: Array<{ id: string; name: string; avatar?: string }>;
		tags: Array<{ id: string; name: string; color: string }>;
		onUpdateCard: (cardId: string, updates: Partial<Card>) => void;
		onDeleteCard: (cardId: string) => void;
		onArchiveCard: (cardId: string) => void;
		onAddComment: (cardId: string, comment: string) => void;
		currentUserId: string;
	}

	interface Card {
		id: string;
		title: string;
		description?: string;
		listId: string;
		members: string[];
		tags: string[];
		dueDate?: string;
		attachments: number;
		comments: number;
		progress?: number;
		createdAt: string;
		updatedAt?: string;
		archived: boolean;
		todos?: Todo[];
		activity?: Activity[];
	}

	interface Todo {
		id: string;
		text: string;
		completed: boolean;
		createdAt: string;
	}

	interface Activity {
		id: string;
		userId: string;
		action: string;
		timestamp: string;
		details?: any;
	}

	let { 
		open = $bindable(), 
		onOpenChange, 
		card, 
		lists, 
		members, 
		tags,
		onUpdateCard,
		onDeleteCard,
		onArchiveCard,
		onAddComment,
		currentUserId
	}: Props = $props();

	let isEditingTitle = $state(false);
	let editedTitle = $state('');
	let isEditingDescription = $state(false);
	let editedDescription = $state('');
	let newComment = $state('');
	let newTodoText = $state('');
	let selectedTab = $state<'details' | 'activity'>('details');

	$effect(() => {
		if (card) {
			editedTitle = card.title;
			editedDescription = card.description || '';
		}
	});

	function saveTitle() {
		if (card && editedTitle.trim() && editedTitle !== card.title) {
			onUpdateCard(card.id, { title: editedTitle.trim() });
		}
		isEditingTitle = false;
	}

	function saveDescription() {
		if (card && editedDescription !== card.description) {
			onUpdateCard(card.id, { description: editedDescription.trim() });
		}
		isEditingDescription = false;
	}

	function handleAddComment() {
		if (card && newComment.trim()) {
			onAddComment(card.id, newComment.trim());
			newComment = '';
		}
	}

	function handleAddTodo() {
		if (card && newTodoText.trim()) {
			const newTodo: Todo = {
				id: Date.now().toString(),
				text: newTodoText.trim(),
				completed: false,
				createdAt: new Date().toISOString()
			};
			const todos = [...(card.todos || []), newTodo];
			onUpdateCard(card.id, { todos });
			newTodoText = '';
		}
	}

	function toggleTodo(todoId: string) {
		if (!card) return;
		const todos = card.todos?.map(todo => 
			todo.id === todoId ? { ...todo, completed: !todo.completed } : todo
		) || [];
		onUpdateCard(card.id, { todos });
	}

	function removeTodo(todoId: string) {
		if (!card) return;
		const todos = card.todos?.filter(todo => todo.id !== todoId) || [];
		onUpdateCard(card.id, { todos });
	}

	function formatDate(date: string | undefined): string {
		if (!date) return 'Not set';
		return new Date(date).toLocaleDateString();
	}

	function formatRelativeTime(date: string): string {
		const diff = Date.now() - new Date(date).getTime();
		const minutes = Math.floor(diff / 60000);
		if (minutes < 1) return 'just now';
		if (minutes < 60) return `${minutes}m ago`;
		const hours = Math.floor(minutes / 60);
		if (hours < 24) return `${hours}h ago`;
		const days = Math.floor(hours / 24);
		if (days < 30) return `${days}d ago`;
		return new Date(date).toLocaleDateString();
	}

	let completedTodos = $derived(card?.todos?.filter(t => t.completed).length || 0);
	let totalTodos = $derived(card?.todos?.length || 0);
	let todoProgress = $derived(totalTodos > 0 ? Math.round((completedTodos / totalTodos) * 100) : 0);
</script>

{#if card}
<Sheet.Root bind:open {onOpenChange}>
	<Sheet.Content side="right" class="w-full sm:max-w-lg flex flex-col h-full">
		<Sheet.Header>
			<div class="flex items-center justify-between">
				<div class="flex items-center gap-2">
					<SelectField
						items={lists.map(list => ({ value: list.id, label: list.name, color: list.color }))}
						value={card.listId}
						onValueChange={(value) => onUpdateCard(card.id, { listId: value as string })}
						showColorDot={true}
						size="sm"
						buttonClass="h-7 text-xs"
					/>
					{#if card.archived}
						<Badge variant="secondary">Archived</Badge>
					{/if}
				</div>
				<div class="flex items-center gap-1">
					<Button variant="ghost" size="icon" class="h-8 w-8" onclick={() => card && onArchiveCard(card.id)}>
						<ArchiveIcon class="h-4 w-4" />
					</Button>
					<Button variant="ghost" size="icon" class="h-8 w-8 text-destructive hover:text-destructive" onclick={() => card && onDeleteCard(card.id)}>
						<TrashIcon class="h-4 w-4" />
					</Button>
				</div>
			</div>
		</Sheet.Header>

		<div class="flex-1 flex flex-col overflow-hidden">
			<!-- Title -->
			<div class="space-y-2 px-6 pt-6">
				{#if isEditingTitle}
					<div class="flex gap-2">
						<Input
							bind:value={editedTitle}
							onkeydown={(e) => e.key === 'Enter' && saveTitle()}
							autofocus
							class="font-semibold"
						/>
						<Button size="sm" onclick={saveTitle}>Save</Button>
						<Button size="sm" variant="outline" onclick={() => isEditingTitle = false}>Cancel</Button>
					</div>
				{:else}
					<button
						class="cursor-pointer flex items-center gap-2 text-left hover:bg-muted/50 rounded-md p-2 -m-2 transition-colors w-full"
						onclick={() => isEditingTitle = true}
					>
						<h2 class="text-lg font-semibold">{card.title}</h2>
						<EditIcon class="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100" />
					</button>
				{/if}
			</div>

			<!-- Tabs -->
			<div class="flex gap-4 border-b px-6 mt-6">
				<button
					class="cursor-pointer pb-2 px-1 text-sm font-medium transition-colors {selectedTab === 'details' ? 'border-b-2 border-primary text-foreground' : 'text-muted-foreground hover:text-foreground'}"
					onclick={() => selectedTab = 'details'}
				>
					Details
				</button>
				<button
					class="cursor-pointer pb-2 px-1 text-sm font-medium transition-colors {selectedTab === 'activity' ? 'border-b-2 border-primary text-foreground' : 'text-muted-foreground hover:text-foreground'}"
					onclick={() => selectedTab = 'activity'}
				>
					Activity
				</button>
			</div>

			<!-- Tab Content -->
			<div class="flex-1 overflow-y-auto p-6">
				{#if selectedTab === 'details'}
				<!-- Description -->
				<div class="space-y-2">
					<Label>Description</Label>
					{#if isEditingDescription}
						<div class="space-y-2">
							<textarea
								bind:value={editedDescription}
								class="w-full min-h-[100px] p-2 rounded-md border bg-background text-sm"
								placeholder="Add a description..."
							></textarea>
							<div class="flex gap-2">
								<Button size="sm" onclick={saveDescription}>Save</Button>
								<Button size="sm" variant="outline" onclick={() => isEditingDescription = false}>Cancel</Button>
							</div>
						</div>
					{:else}
						<button
							class="cursor-pointer w-full text-left hover:bg-muted/50 rounded-md p-3 transition-colors border border-dashed min-h-[60px]"
							onclick={() => isEditingDescription = true}
						>
							{#if card.description}
								<p class="text-sm whitespace-pre-wrap">{card.description}</p>
							{:else}
								<p class="text-sm text-muted-foreground">Add a description...</p>
							{/if}
						</button>
					{/if}
				</div>

				<!-- Members -->
				<div class="space-y-2">
					<Label class="flex items-center gap-2">
						<UserPlusIcon class="h-4 w-4" />
						Members
					</Label>
					<div class="flex flex-wrap gap-2">
						{#each card.members as memberId}
							{@const member = members.find(m => m.id === memberId)}
							{#if member}
								<div class="flex items-center gap-2 bg-muted/50 rounded-full pr-3 pl-1 py-1">
									<Avatar.Root class="h-6 w-6">
										{#if member.avatar}
											<Avatar.Image src={member.avatar} alt={member.name} />
										{/if}
										<Avatar.Fallback class="text-xs">
											{member.name.split(' ').map(n => n[0]).join('')}
										</Avatar.Fallback>
									</Avatar.Root>
									<span class="text-xs">{member.name}</span>
									<button
										onclick={() => onUpdateCard(card.id, { 
											members: card.members.filter(id => id !== memberId) 
										})}
										class="cursor-pointer text-muted-foreground hover:text-foreground"
									>
										<XIcon class="h-3 w-3" />
									</button>
								</div>
							{/if}
						{/each}
						<Button
							variant="outline"
							size="icon"
							class="h-8 w-8 rounded-full"
							onclick={() => {
								// TODO: Add member selector
							}}
						>
							<PlusIcon class="h-4 w-4" />
						</Button>
					</div>
				</div>

				<!-- Tags -->
				<div class="space-y-2">
					<Label class="flex items-center gap-2">
						<TagIcon class="h-4 w-4" />
						Tags
					</Label>
					<div class="flex flex-wrap gap-2">
						{#each card.tags as tagId}
							{@const tag = tags.find(t => t.id === tagId)}
							{#if tag}
								<Badge variant="secondary" class="gap-1">
									{tag.name}
									<button
										onclick={() => onUpdateCard(card.id, { 
											tags: card.tags.filter(id => id !== tagId) 
										})}
										class="cursor-pointer text-muted-foreground hover:text-foreground"
									>
										<XIcon class="h-3 w-3" />
									</button>
								</Badge>
							{/if}
						{/each}
						<Button
							variant="outline"
							size="sm"
							class="h-7 px-2 text-xs"
							onclick={() => {
								// TODO: Add tag selector
							}}
						>
							<PlusIcon class="h-3 w-3 mr-1" />
							Add Tag
						</Button>
					</div>
				</div>

				<!-- Due Date -->
				<div class="space-y-2">
					<Label class="flex items-center gap-2">
						<CalendarIcon class="h-4 w-4" />
						Due Date
					</Label>
					<div class="flex items-center gap-2">
						<Input
							type="date"
							value={card.dueDate ? new Date(card.dueDate).toISOString().split('T')[0] : ''}
							onchange={(e) => onUpdateCard(card.id, { 
								dueDate: e.currentTarget.value ? new Date(e.currentTarget.value).toISOString() : undefined 
							})}
							class="flex-1"
						/>
						{#if card.dueDate}
							<Button
								variant="ghost"
								size="sm"
								onclick={() => onUpdateCard(card.id, { dueDate: undefined })}
							>
								Clear
							</Button>
						{/if}
					</div>
				</div>

				<!-- Todos -->
				<div class="space-y-2">
					<div class="flex items-center justify-between">
						<Label class="flex items-center gap-2">
							<CheckSquareIcon class="h-4 w-4" />
							Checklist
						</Label>
						{#if totalTodos > 0}
							<span class="text-xs text-muted-foreground">{completedTodos}/{totalTodos}</span>
						{/if}
					</div>
					
					{#if totalTodos > 0}
						<div class="h-2 bg-muted rounded-full overflow-hidden">
							<div 
								class="h-full bg-primary transition-all duration-300"
								style="width: {todoProgress}%"
							></div>
						</div>
					{/if}
					
					<div class="space-y-2">
						{#each card.todos || [] as todo}
							<div class="flex items-center gap-2 group">
								<input
									type="checkbox"
									checked={todo.completed}
									onchange={() => toggleTodo(todo.id)}
									class="rounded"
								/>
								<span class="flex-1 text-sm {todo.completed ? 'line-through text-muted-foreground' : ''}">
									{todo.text}
								</span>
								<button
									onclick={() => removeTodo(todo.id)}
									class="cursor-pointer opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-foreground transition-opacity"
								>
									<XIcon class="h-3 w-3" />
								</button>
							</div>
						{/each}
						
						<div class="flex gap-2">
							<Input
								placeholder="Add an item..."
								bind:value={newTodoText}
								onkeydown={(e) => e.key === 'Enter' && handleAddTodo()}
								class="flex-1"
							/>
							<Button size="sm" onclick={handleAddTodo} disabled={!newTodoText.trim()}>
								Add
							</Button>
						</div>
					</div>
				</div>

				<Separator />

				<!-- Comments -->
				<div class="space-y-3">
					<Label class="flex items-center gap-2">
						<MessageSquareIcon class="h-4 w-4" />
						Comments ({card.comments})
					</Label>
					
					<div class="flex gap-3">
						<Avatar.Root class="h-8 w-8">
							<Avatar.Fallback class="text-xs">
								{currentUserId.substring(0, 2).toUpperCase()}
							</Avatar.Fallback>
						</Avatar.Root>
						<div class="flex-1 space-y-2">
							<textarea
								bind:value={newComment}
								placeholder="Write a comment..."
								class="w-full min-h-[80px] p-2 rounded-md border bg-background text-sm"
							></textarea>
							<Button size="sm" onclick={handleAddComment} disabled={!newComment.trim()}>
								<SendIcon class="mr-2 h-3 w-3" />
								Comment
							</Button>
						</div>
					</div>
				</div>

				<!-- Metadata -->
				<div class="text-xs text-muted-foreground space-y-1 pt-4 border-t">
					<p>Created {formatDate(card.createdAt)}</p>
					{#if card.updatedAt}
						<p>Last updated {formatRelativeTime(card.updatedAt)}</p>
					{/if}
				</div>
				{:else}
					<!-- Activity Tab -->
					<div class="space-y-4">
					{#if card.activity && card.activity.length > 0}
						{#each card.activity as activity}
							{@const user = members.find(m => m.id === activity.userId)}
							<div class="flex gap-3">
								<Avatar.Root class="h-8 w-8">
									{#if user?.avatar}
										<Avatar.Image src={user.avatar} alt={user.name} />
									{/if}
									<Avatar.Fallback class="text-xs">
										{user?.name.split(' ').map(n => n[0]).join('') || 'U'}
									</Avatar.Fallback>
								</Avatar.Root>
								<div class="flex-1">
									<p class="text-sm">
										<span class="font-medium">{user?.name || 'Unknown'}</span>
										{' '}
										{activity.action}
									</p>
									<p class="text-xs text-muted-foreground">{formatRelativeTime(activity.timestamp)}</p>
								</div>
							</div>
						{/each}
					{:else}
							<p class="text-sm text-muted-foreground text-center py-8">No activity yet</p>
						{/if}
					</div>
				{/if}
			</div>
		</div>
	</Sheet.Content>
</Sheet.Root>
{/if}
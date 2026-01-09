<script lang="ts">
	import * as Sheet from "$lib/components/ui/sheet";
	import { Button } from "$lib/components/ui/button";
	import { Input } from "$lib/components/ui/input";
	import { Label } from "$lib/components/ui/label";
	import { Textarea } from "$lib/components/ui/textarea";
	import { SelectField } from "$lib/components/ui/custom";
	import * as Avatar from "$lib/components/ui/avatar";
	import { Badge } from "$lib/components/ui/badge";
	import { Separator } from "$lib/components/ui/separator";
	import * as RadioGroup from "$lib/components/ui/radio-group";
	import { Switch } from "$lib/components/ui/switch";
	import PlusIcon from "@lucide/svelte/icons/plus";
	import CalendarIcon from "@lucide/svelte/icons/calendar";
	import TagIcon from "@lucide/svelte/icons/tag";
	import UserPlusIcon from "@lucide/svelte/icons/user-plus";
	import CheckSquareIcon from "@lucide/svelte/icons/check-square";
	import FileTextIcon from "@lucide/svelte/icons/file-text";
	import BugIcon from "@lucide/svelte/icons/bug";
	import LightbulbIcon from "@lucide/svelte/icons/lightbulb";
	import ClipboardListIcon from "@lucide/svelte/icons/clipboard-list";
	import MegaphoneIcon from "@lucide/svelte/icons/megaphone";
	import PaletteIcon from "@lucide/svelte/icons/palette";
	import XIcon from "@lucide/svelte/icons/x";
	import HashIcon from "@lucide/svelte/icons/hash";

	interface Props {
		open: boolean;
		onOpenChange: (open: boolean) => void;
		onCreateCard: (card: CardFormData) => void;
		lists: Array<{ id: string; name: string; color: string }>;
		members: Array<{ id: string; name: string; avatar?: string }>;
		tags: Array<{ id: string; name: string; color: string }>;
		defaultListId?: string;
		quickMode?: boolean;
	}

	interface CardFormData {
		title: string;
		description?: string;
		listId: string;
		members: string[];
		tags: string[];
		dueDate?: string;
		priority?: 'low' | 'medium' | 'high' | 'urgent';
		todos: { text: string; completed: boolean }[];
		templateId?: string;
	}

	interface CardTemplate {
		id: string;
		name: string;
		icon: any;
		description: string;
		defaultData: Partial<CardFormData>;
	}

	let { 
		open = $bindable(), 
		onOpenChange, 
		onCreateCard,
		lists,
		members,
		tags,
		defaultListId,
		quickMode = false
	}: Props = $props();

	// Form state
	let title = $state('');
	let description = $state('');
	let selectedListId = $state(defaultListId || lists[0]?.id || '');
	let selectedMembers = $state<string[]>([]);
	let selectedTags = $state<string[]>([]);
	let dueDate = $state('');
	let priority = $state<'low' | 'medium' | 'high' | 'urgent'>('medium');
	let todos = $state<{ text: string; completed: boolean }[]>([]);
	let newTodoText = $state('');
	let selectedTemplateId = $state<string | null>(null);
	let isCreating = $state(false);
	let showAdvanced = $state(!quickMode);

	// Card templates
	const templates: CardTemplate[] = [
		{
			id: 'bug',
			name: 'Bug Report',
			icon: BugIcon,
			description: 'Report a bug with reproduction steps',
			defaultData: {
				title: 'Bug: ',
				description: `## Description
Brief description of the bug

## Steps to Reproduce
1. 
2. 
3. 

## Expected Behavior


## Actual Behavior


## Environment
- Browser: 
- OS: `,
				priority: 'high',
				tags: []
			}
		},
		{
			id: 'feature',
			name: 'Feature Request',
			icon: LightbulbIcon,
			description: 'Request a new feature',
			defaultData: {
				title: 'Feature: ',
				description: `## User Story
As a [type of user], I want [an action] so that [benefit/value]

## Acceptance Criteria
- [ ] 
- [ ] 
- [ ] 

## Additional Context
`,
				priority: 'medium',
				tags: []
			}
		},
		{
			id: 'task',
			name: 'Task',
			icon: CheckSquareIcon,
			description: 'Create a standard task',
			defaultData: {
				title: '',
				description: '',
				priority: 'medium',
				todos: [
					{ text: 'Define requirements', completed: false },
					{ text: 'Implementation', completed: false },
					{ text: 'Testing', completed: false },
					{ text: 'Documentation', completed: false }
				]
			}
		},
		{
			id: 'meeting',
			name: 'Meeting Notes',
			icon: ClipboardListIcon,
			description: 'Document meeting discussions',
			defaultData: {
				title: 'Meeting: ',
				description: `## Date
${new Date().toLocaleDateString()}

## Attendees
- 

## Agenda
1. 

## Discussion Notes


## Action Items
- [ ] 
- [ ] 

## Next Steps
`,
				priority: 'low'
			}
		},
		{
			id: 'design',
			name: 'Design Review',
			icon: PaletteIcon,
			description: 'Review and feedback on designs',
			defaultData: {
				title: 'Design Review: ',
				description: `## Design Link


## Feedback
### What works well
- 

### Suggestions for improvement
- 

## Approval Status
- [ ] Approved
- [ ] Needs revision
- [ ] Rejected

## Notes
`,
				priority: 'medium'
			}
		}
	];

	// Apply template
	function applyTemplate(templateId: string) {
		const template = templates.find(t => t.id === templateId);
		if (!template) return;

		selectedTemplateId = templateId;
		title = template.defaultData.title || '';
		description = template.defaultData.description || '';
		priority = template.defaultData.priority || 'medium';
		
		if (template.defaultData.todos) {
			todos = [...template.defaultData.todos];
		}
		
		if (template.defaultData.tags) {
			selectedTags = [...template.defaultData.tags];
		}
	}

	// Reset form
	function resetForm() {
		title = '';
		description = '';
		selectedListId = defaultListId || lists[0]?.id || '';
		selectedMembers = [];
		selectedTags = [];
		dueDate = '';
		priority = 'medium';
		todos = [];
		newTodoText = '';
		selectedTemplateId = null;
		showAdvanced = !quickMode;
	}

	// Handle form submission
	function handleSubmit() {
		if (!title.trim()) return;

		isCreating = true;

		const cardData: CardFormData = {
			title: title.trim(),
			description: description.trim() || undefined,
			listId: selectedListId,
			members: selectedMembers,
			tags: selectedTags,
			dueDate: dueDate || undefined,
			priority,
			todos,
			templateId: selectedTemplateId || undefined
		};

		onCreateCard(cardData);

		// Reset and close
		setTimeout(() => {
			resetForm();
			isCreating = false;
			onOpenChange(false);
		}, 300);
	}

	// Add todo item
	function addTodo() {
		if (!newTodoText.trim()) return;
		todos = [...todos, { text: newTodoText.trim(), completed: false }];
		newTodoText = '';
	}

	// Remove todo item
	function removeTodo(index: number) {
		todos = todos.filter((_, i) => i !== index);
	}

	// Toggle member selection
	function toggleMember(memberId: string) {
		if (selectedMembers.includes(memberId)) {
			selectedMembers = selectedMembers.filter(id => id !== memberId);
		} else {
			selectedMembers = [...selectedMembers, memberId];
		}
	}

	// Toggle tag selection
	function toggleTag(tagId: string) {
		if (selectedTags.includes(tagId)) {
			selectedTags = selectedTags.filter(id => id !== tagId);
		} else {
			selectedTags = [...selectedTags, tagId];
		}
	}

	// Priority colors
	function getPriorityColor(p: string) {
		switch (p) {
			case 'urgent': return 'text-red-600 bg-red-50 dark:bg-red-950';
			case 'high': return 'text-orange-600 bg-orange-50 dark:bg-orange-950';
			case 'medium': return 'text-yellow-600 bg-yellow-50 dark:bg-yellow-950';
			case 'low': return 'text-green-600 bg-green-50 dark:bg-green-950';
			default: return 'text-gray-600 bg-gray-50 dark:bg-gray-950';
		}
	}

	// Initialize default list on prop change
	$effect(() => {
		if (defaultListId && !selectedListId) {
			selectedListId = defaultListId;
		}
	});

	// Reset form when drawer closes
	$effect(() => {
		if (!open) {
			setTimeout(resetForm, 300);
		}
	});
</script>

<Sheet.Root bind:open {onOpenChange}>
	<Sheet.Content side="right" class="w-full sm:max-w-lg flex flex-col h-full">
		<Sheet.Header>
			<Sheet.Title>Create New Card</Sheet.Title>
			<Sheet.Description>
				{quickMode ? 'Quick add a new card to your board' : 'Add a detailed card with all information'}
			</Sheet.Description>
		</Sheet.Header>

		<div class="flex-1 overflow-y-auto p-4 space-y-4">
			<!-- Basic Information -->
			<div class="space-y-4">
				<div class="space-y-2">
					<Label for="card-title">Title <span class="text-red-500">*</span></Label>
					<Input
						id="card-title"
						placeholder="Enter card title..."
						bind:value={title}
						disabled={isCreating}
						autofocus
						onkeydown={(e) => {
							if (e.key === 'Enter' && quickMode) {
								handleSubmit();
							}
						}}
					/>
				</div>

				{#if !quickMode || showAdvanced}
					<div class="space-y-2">
						<Label for="card-description">Description</Label>
						<Textarea
							id="card-description"
							placeholder="Add a more detailed description..."
							bind:value={description}
							disabled={isCreating}
							rows={4}
							class="resize-none"
						/>
					</div>
				{/if}

				<div class="space-y-2">
					<Label for="card-list">List</Label>
					<SelectField
						id="card-list"
						items={lists.map(list => ({ value: list.id, label: list.name, color: list.color }))}
						bind:value={selectedListId}
						showColorDot={true}
						placeholder="Select a list"
						size="default"
						buttonClass="w-full"
					/>
				</div>
			</div>

			{#if quickMode && !showAdvanced}
				<button
					type="button"
					class="cursor-pointer text-sm text-muted-foreground hover:text-foreground transition-colors"
					onclick={() => showAdvanced = true}
				>
					+ Add more details
				</button>
			{/if}

			{#if !quickMode || showAdvanced}
				<Separator />

				<!-- Assignment -->
				<div class="space-y-3">
					<Label class="flex items-center gap-2">
						<UserPlusIcon class="h-4 w-4" />
						Assign Members
					</Label>
					<div class="flex flex-wrap gap-2">
						{#each members as member}
							<button
								type="button"
								class="cursor-pointer flex items-center gap-2 px-3 py-1.5 rounded-full border transition-colors {selectedMembers.includes(member.id) ? 'bg-primary text-primary-foreground border-primary' : 'hover:bg-muted/50'} disabled:cursor-not-allowed"
								onclick={() => toggleMember(member.id)}
								disabled={isCreating}
							>
								<Avatar.Root class="h-5 w-5">
									{#if member.avatar}
										<Avatar.Image src={member.avatar} alt={member.name} />
									{/if}
									<Avatar.Fallback class="text-xs">
										{member.name.split(' ').map(n => n[0]).join('')}
									</Avatar.Fallback>
								</Avatar.Root>
								<span class="text-sm">{member.name}</span>
							</button>
						{/each}
					</div>
				</div>

				<!-- Tags -->
				<div class="space-y-3">
					<Label class="flex items-center gap-2">
						<TagIcon class="h-4 w-4" />
						Tags
					</Label>
					<div class="flex flex-wrap gap-2">
						{#each tags as tag}
							<button
								type="button"
								class="cursor-pointer flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-sm transition-colors {selectedTags.includes(tag.id) ? 'bg-primary text-primary-foreground border-primary' : 'hover:bg-muted/50'} disabled:cursor-not-allowed"
								onclick={() => toggleTag(tag.id)}
								disabled={isCreating}
							>
								<HashIcon class="h-3 w-3" />
								{tag.name}
							</button>
						{/each}
					</div>
				</div>

				<!-- Due Date -->
				<div class="space-y-3">
					<Label for="due-date" class="flex items-center gap-2">
						<CalendarIcon class="h-4 w-4" />
						Due Date
					</Label>
					<Input
						id="due-date"
						type="date"
						bind:value={dueDate}
						disabled={isCreating}
					/>
				</div>

				<!-- Priority -->
				<div class="space-y-3">
					<Label class="flex items-center gap-2">
						<TagIcon class="h-4 w-4" />
						Priority
					</Label>
					<RadioGroup.Root value={priority} onValueChange={(value) => priority = value as typeof priority}>
						<div class="flex gap-2">
							{#each ['low', 'medium', 'high', 'urgent'] as p}
								<label class="relative flex-1">
									<RadioGroup.Item value={p} class="peer sr-only" />
									<div class="cursor-pointer text-center py-2 px-3 rounded-md border text-xs font-medium transition-colors peer-checked:border-primary peer-checked:{getPriorityColor(p)}">
										{p.charAt(0).toUpperCase() + p.slice(1)}
									</div>
								</label>
							{/each}
						</div>
					</RadioGroup.Root>
				</div>

				<!-- Checklist -->
				<div class="space-y-3">
					<Label class="flex items-center gap-2">
						<CheckSquareIcon class="h-4 w-4" />
						Checklist
					</Label>
					
					{#if todos.length > 0}
						<div class="space-y-2">
							{#each todos as todo, index}
								<div class="flex items-center gap-2">
									<input
										type="checkbox"
										bind:checked={todo.completed}
										class="rounded"
										disabled={isCreating}
									/>
									<input
										type="text"
										bind:value={todo.text}
										class="flex-1 text-sm bg-transparent border-none focus:outline-none"
										disabled={isCreating}
									/>
									<button
										type="button"
										onclick={() => removeTodo(index)}
										class="cursor-pointer text-muted-foreground hover:text-foreground disabled:cursor-not-allowed"
										disabled={isCreating}
									>
										<XIcon class="h-3 w-3" />
									</button>
								</div>
							{/each}
						</div>
					{/if}
					
					<div class="flex gap-2">
						<Input
							placeholder="Add an item..."
							bind:value={newTodoText}
							onkeydown={(e) => e.key === 'Enter' && addTodo()}
							disabled={isCreating}
						/>
						<Button 
							size="sm" 
							onclick={addTodo} 
							disabled={!newTodoText.trim() || isCreating}
						>
							Add
						</Button>
					</div>
				</div>
			{/if}
		</div>

		<Sheet.Footer>
			<Button
				class="flex-1"
				variant="outline"
				onclick={() => onOpenChange(false)}
				disabled={isCreating}
			>
				Cancel
			</Button>
			<Button
				class="flex-1"
				onclick={handleSubmit}
				disabled={!title.trim() || isCreating}
			>
				{#if isCreating}
					<div class="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-background border-t-transparent"></div>
					Creating...
				{:else}
					<PlusIcon class="mr-2 h-4 w-4" />
					Create Card
				{/if}
			</Button>
		</Sheet.Footer>
	</Sheet.Content>
</Sheet.Root>
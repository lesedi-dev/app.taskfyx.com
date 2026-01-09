<script lang="ts">
	import * as Sheet from "$lib/components/ui/sheet";
	import { Button } from "$lib/components/ui/button";
	import { Input } from "$lib/components/ui/input";
	import { Label } from "$lib/components/ui/label";
	import PlusIcon from "@lucide/svelte/icons/plus";

	interface Props {
		open: boolean;
		onOpenChange: (open: boolean) => void;
		onAddList: (list: { name: string; color: string }) => void;
	}

	let { open = $bindable(), onOpenChange, onAddList }: Props = $props();

	let listName = $state('');
	let selectedColor = $state('bg-blue-500');
	let isSubmitting = $state(false);

	const colors = [
		{ value: 'bg-red-500', label: 'Red' },
		{ value: 'bg-orange-500', label: 'Orange' },
		{ value: 'bg-amber-500', label: 'Amber' },
		{ value: 'bg-yellow-500', label: 'Yellow' },
		{ value: 'bg-lime-500', label: 'Lime' },
		{ value: 'bg-green-500', label: 'Green' },
		{ value: 'bg-emerald-500', label: 'Emerald' },
		{ value: 'bg-teal-500', label: 'Teal' },
		{ value: 'bg-cyan-500', label: 'Cyan' },
		{ value: 'bg-sky-500', label: 'Sky' },
		{ value: 'bg-blue-500', label: 'Blue' },
		{ value: 'bg-indigo-500', label: 'Indigo' },
		{ value: 'bg-violet-500', label: 'Violet' },
		{ value: 'bg-purple-500', label: 'Purple' },
		{ value: 'bg-fuchsia-500', label: 'Fuchsia' },
		{ value: 'bg-pink-500', label: 'Pink' },
		{ value: 'bg-rose-500', label: 'Rose' },
		{ value: 'bg-gray-500', label: 'Gray' },
	];

	function handleSubmit() {
		if (!listName.trim()) return;

		isSubmitting = true;
		onAddList({
			name: listName.trim(),
			color: selectedColor
		});

		// Reset form
		listName = '';
		selectedColor = 'bg-blue-500';
		isSubmitting = false;
		onOpenChange(false);
	}

	function handleCancel() {
		listName = '';
		selectedColor = 'bg-blue-500';
		onOpenChange(false);
	}
</script>

<Sheet.Root bind:open {onOpenChange}>
	<Sheet.Content side="right" class="w-full sm:max-w-md flex flex-col h-full">
		<Sheet.Header>
			<Sheet.Title>Add New List</Sheet.Title>
			<Sheet.Description>
				Create a new list to organize your cards
			</Sheet.Description>
		</Sheet.Header>

		<div class="flex-1 overflow-y-auto p-4 space-y-4">
			<div class="space-y-2">
				<Label for="list-name">List Name</Label>
				<Input
					id="list-name"
					placeholder="Enter list name"
					bind:value={listName}
					disabled={isSubmitting}
					autofocus
				/>
			</div>

			<div class="space-y-2">
				<Label>Color</Label>
				<div class="grid grid-cols-3 gap-2">
					{#each colors as color}
						<button
							type="button"
							class="cursor-pointer group relative h-12 w-full rounded-md transition-transform hover:scale-95 focus:outline-none focus:border-2 focus:border-ring {color.value} {selectedColor === color.value ? 'border-2 border-foreground' : ''}"
							onclick={() => selectedColor = color.value}
							disabled={isSubmitting}
							aria-label={color.label}
						>
							{#if selectedColor === color.value}
								<div class="absolute inset-0 flex items-center justify-center">
									<div class="h-2 w-2 rounded-full bg-white"></div>
								</div>
							{/if}
						</button>
					{/each}
				</div>
			</div>

			<div class="rounded-lg border p-4 bg-muted/20">
				<h4 class="text-sm font-medium mb-2">Preview</h4>
				<div class="flex items-center gap-2">
					<div class="h-2 w-2 rounded-full {selectedColor}"></div>
					<span class="text-sm font-medium">{listName || 'New List'}</span>
				</div>
			</div>
		</div>

		<Sheet.Footer>
			<Button
				class="flex-1"
				variant="outline"
				onclick={handleCancel}
				disabled={isSubmitting}
			>
				Cancel
			</Button>
			<Button
				class="flex-1"
				onclick={handleSubmit}
				disabled={!listName.trim() || isSubmitting}
			>
				<PlusIcon class="mr-2 h-4 w-4" />
				Add List
			</Button>
		</Sheet.Footer>
	</Sheet.Content>
</Sheet.Root>
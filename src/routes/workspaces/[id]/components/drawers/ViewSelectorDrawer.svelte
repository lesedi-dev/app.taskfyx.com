<script lang="ts">
	import * as Sheet from "$lib/components/ui/sheet";
	import { Button } from "$lib/components/ui/button";
	import LayoutGridIcon from "@lucide/svelte/icons/layout-grid";
	import TableIcon from "@lucide/svelte/icons/table";
	import ListIcon from "@lucide/svelte/icons/list";
	import CheckIcon from "@lucide/svelte/icons/check";

	interface Props {
		open: boolean;
		onOpenChange: (open: boolean) => void;
		currentView: 'board' | 'table' | 'list';
		onViewChange: (view: 'board' | 'table' | 'list') => void;
	}

	let { open = $bindable(), onOpenChange, currentView, onViewChange }: Props = $props();

	const views = [
		{
			id: 'board',
			name: 'Board View',
			description: 'Organize cards in columns by status',
			icon: LayoutGridIcon
		},
		{
			id: 'table',
			name: 'Table View', 
			description: 'View all cards in a spreadsheet format',
			icon: TableIcon
		},
		{
			id: 'list',
			name: 'List View',
			description: 'Group cards by status, member, or date',
			icon: ListIcon
		}
	] as const;

	function handleViewSelect(viewId: 'board' | 'table' | 'list') {
		onViewChange(viewId);
		onOpenChange(false);
	}
</script>

<Sheet.Root bind:open {onOpenChange}>
	<Sheet.Content side="right" class="w-full sm:max-w-md flex flex-col h-full">
		<Sheet.Header>
			<Sheet.Title>Select View</Sheet.Title>
			<Sheet.Description>
				Choose how you want to display your workspace
			</Sheet.Description>
		</Sheet.Header>

		<div class="flex-1 overflow-y-auto p-6">
			<div class="space-y-3">
				{#each views as view}
					{@const Icon = view.icon}
					{@const isSelected = currentView === view.id}
					<button
						class="cursor-pointer w-full p-4 rounded-md border transition-colors hover:bg-muted/50 focus:outline-none focus:border-ring {isSelected ? 'border-primary bg-primary/5' : 'border-border'}"
						onclick={() => handleViewSelect(view.id)}
					>
						<div class="flex items-center gap-3">
							<Icon class="h-5 w-5 flex-shrink-0 {isSelected ? 'text-primary' : 'text-muted-foreground'}" />
							<div class="flex-1 text-left">
								<h3 class="font-medium text-sm {isSelected ? 'text-primary' : ''}">{view.name}</h3>
								<p class="text-xs text-muted-foreground mt-0.5">{view.description}</p>
							</div>
							{#if isSelected}
								<CheckIcon class="h-4 w-4 text-primary flex-shrink-0" />
							{/if}
						</div>
					</button>
				{/each}
			</div>
		</div>

		<Sheet.Footer>
			<Button variant="outline" class="w-full" onclick={() => onOpenChange(false)}>
				Close
			</Button>
		</Sheet.Footer>
	</Sheet.Content>
</Sheet.Root>
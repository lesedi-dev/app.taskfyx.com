<script lang="ts">
	import { Button } from "$lib/components/ui/button";
	import { Input } from "$lib/components/ui/input";
	import PlusIcon from "@lucide/svelte/icons/plus";
	import CheckIcon from "@lucide/svelte/icons/check";
	import XIcon from "@lucide/svelte/icons/x";

	interface Props {
		listId: string;
		onAddCard: (title: string, listId: string) => void;
		onOpenFullForm?: (listId: string) => void;
		placeholder?: string;
	}

	let { 
		listId, 
		onAddCard, 
		onOpenFullForm,
		placeholder = "Enter card title..."
	}: Props = $props();

	let isActive = $state(false);
	let title = $state('');
	let inputRef: HTMLInputElement;

	function handleSubmit() {
		if (title.trim()) {
			onAddCard(title.trim(), listId);
			reset();
		}
	}

	function reset() {
		title = '';
		isActive = false;
	}

	function activate() {
		isActive = true;
		// Focus input after DOM update
		setTimeout(() => {
			inputRef?.focus();
		}, 0);
	}

	function handleKeyDown(e: KeyboardEvent) {
		if (e.key === 'Enter' && !e.shiftKey) {
			e.preventDefault();
			handleSubmit();
		} else if (e.key === 'Escape') {
			reset();
		} else if (e.key === 'Tab' && onOpenFullForm) {
			e.preventDefault();
			onOpenFullForm(listId);
			reset();
		}
	}

	// Handle clicking outside
	function handleClickOutside(e: MouseEvent) {
		if (isActive) {
			const target = e.target as HTMLElement;
			const quickAddCard = target.closest('[data-quick-add-card]');
			if (!quickAddCard) {
				reset();
			}
		}
	}

	$effect(() => {
		if (isActive) {
			// Delay to avoid immediate close
			setTimeout(() => {
				document.addEventListener('click', handleClickOutside);
			}, 100);
			return () => {
				document.removeEventListener('click', handleClickOutside);
			};
		}
	});
</script>

<div data-quick-add-card class="w-full">
	{#if !isActive}
		<Button 
			variant="ghost" 
			class="w-full justify-start text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-md py-2 transition-colors border border-dashed border-muted-foreground/20 hover:border-muted-foreground/40"
			onclick={activate}
		>
			<PlusIcon class="mr-2 h-3.5 w-3.5" />
			<span class="text-sm">Add Card</span>
		</Button>
	{:else}
		<div class="bg-card border rounded-md p-3 space-y-2">
			<Input
				bind:this={inputRef}
				bind:value={title}
				{placeholder}
				onkeydown={handleKeyDown}
				class="text-sm"
			/>
			<div class="flex items-center gap-2">
				<Button 
					size="sm" 
					onclick={handleSubmit}
					disabled={!title.trim()}
				>
					<CheckIcon class="mr-1 h-3 w-3" />
					Add
				</Button>
				<Button 
					size="sm" 
					variant="ghost"
					onclick={reset}
				>
					<XIcon class="mr-1 h-3 w-3" />
					Cancel
				</Button>
				{#if onOpenFullForm}
					<Button
						size="sm"
						variant="ghost"
						class="ml-auto text-xs text-muted-foreground hover:text-foreground"
						onclick={() => {
							onOpenFullForm(listId);
							reset();
						}}
					>
						More options...
					</Button>
				{/if}
			</div>
			<p class="text-xs text-muted-foreground">
				Press <kbd class="px-1.5 py-0.5 text-xs bg-muted rounded">Enter</kbd> to save, 
				<kbd class="px-1.5 py-0.5 text-xs bg-muted rounded">Esc</kbd> to cancel
				{#if onOpenFullForm}
					, <kbd class="px-1.5 py-0.5 text-xs bg-muted rounded">Tab</kbd> for more options
				{/if}
			</p>
		</div>
	{/if}
</div>
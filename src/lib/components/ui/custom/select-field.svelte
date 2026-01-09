<script lang="ts" generics="T extends { value: string; label: string; color?: string; [key: string]: any }">
	import * as DropdownMenu from "$lib/components/ui/dropdown-menu";
	import { Button } from "$lib/components/ui/button";
	import ChevronDownIcon from "@lucide/svelte/icons/chevron-down";
	import type { Snippet } from "svelte";
	
	interface Props {
		items: T[];
		value: string | string[];
		onValueChange?: (value: string | string[]) => void;
		label?: string;
		placeholder?: string;
		buttonClass?: string;
		contentClass?: string;
		size?: "default" | "sm" | "lg";
		variant?: "default" | "outline" | "secondary" | "ghost";
		align?: "start" | "center" | "end";
		disabled?: boolean;
		multiple?: boolean;
		showColorDot?: boolean;
		renderItem?: Snippet<[T]>;
		renderValue?: Snippet<[T | T[]]>;
		id?: string;
		customTrigger?: boolean;
		triggerContent?: string;
		triggerIcon?: any;
	}
	
	let {
		items,
		value = $bindable(),
		onValueChange,
		label,
		placeholder = "Select...",
		buttonClass = "",
		contentClass = "",
		size = "sm",
		variant = "outline",
		align = "end",
		disabled = false,
		multiple = false,
		showColorDot = false,
		renderItem,
		renderValue,
		id
	}: Props = $props();
	
	// Handle both single and multiple selection
	const selectedItems = $derived(
		multiple 
			? items.filter(item => (value as string[]).includes(item.value))
			: items.find(item => item.value === value)
	);
	
	const displayValue = $derived(() => {
		if (renderValue) {
			return renderValue;
		}
		
		if (multiple && Array.isArray(selectedItems)) {
			return selectedItems.map(item => item.label).join(", ") || placeholder;
		}
		
		const singleItem = Array.isArray(selectedItems) ? selectedItems[0] : selectedItems;
		return singleItem?.label || placeholder;
	});
	
	function handleSelect(itemValue: string) {
		if (multiple) {
			const currentValues = value as string[];
			if (currentValues.includes(itemValue)) {
				value = currentValues.filter(v => v !== itemValue);
			} else {
				value = [...currentValues, itemValue];
			}
		} else {
			value = itemValue;
		}
		onValueChange?.(value);
	}
	
	function isSelected(itemValue: string): boolean {
		if (multiple) {
			return (value as string[]).includes(itemValue);
		}
		return value === itemValue;
	}
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger>
		{#snippet child({ props })}
			<Button 
				{...props} 
				{id}
				{variant} 
				{size} 
				{disabled}
				class="justify-between {size === 'sm' ? 'h-8' : size === 'lg' ? 'h-11' : 'h-10'} text-sm {buttonClass}"
			>
				<span class="flex items-center gap-2 truncate">
					{#if label}
						<span class="text-muted-foreground">{label}:</span>
					{/if}
					{#if renderValue}
						{@render renderValue(selectedItems)}
					{:else if showColorDot && !multiple && selectedItems && !Array.isArray(selectedItems) && selectedItems.color}
						<span class="flex items-center gap-2">
							<span class="w-2 h-2 rounded-full {selectedItems.color}"></span>
							{selectedItems.label}
						</span>
					{:else}
						{displayValue()}
					{/if}
				</span>
				<ChevronDownIcon class="ml-2 h-3.5 w-3.5 opacity-50 shrink-0" />
			</Button>
		{/snippet}
	</DropdownMenu.Trigger>
	<DropdownMenu.Content {align} class="{contentClass || 'w-[200px]'}">
		{#each items as item}
			<DropdownMenu.Item 
				onclick={() => handleSelect(item.value)} 
				class="cursor-pointer {isSelected(item.value) ? 'bg-accent' : ''}"
			>
				{#if renderItem}
					{@render renderItem(item)}
				{:else if showColorDot && item.color}
					<div class="flex items-center gap-2">
						<div class="w-2 h-2 rounded-full {item.color}"></div>
						{item.label}
					</div>
				{:else}
					{item.label}
				{/if}
			</DropdownMenu.Item>
		{/each}
	</DropdownMenu.Content>
</DropdownMenu.Root>
<script lang="ts">
	import { Input } from "$lib/components/ui/input";
	import SearchIcon from "@lucide/svelte/icons/search";
	
	interface Props {
		value?: string;
		placeholder?: string;
		class?: string;
		iconClass?: string;
		inputClass?: string;
		disabled?: boolean;
		onInput?: (value: string) => void;
	}
	
	let {
		value = $bindable(""),
		placeholder = "Search...",
		class: className = "",
		iconClass = "",
		inputClass = "",
		disabled = false,
		onInput
	}: Props = $props();
	
	function handleInput(e: Event) {
		const target = e.target as HTMLInputElement;
		onInput?.(target.value);
	}
</script>

<div class="relative {className}">
	<SearchIcon class="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/50 {iconClass}" />
	<Input 
		type="search"
		{placeholder}
		class="pl-9 {inputClass}"
		bind:value
		oninput={handleInput}
		{disabled}
	/>
</div>
<script lang="ts">
	import type { HTMLTextareaAttributes } from "svelte/elements";
	import { cn, type WithElementRef } from "$lib/utils";

	let {
		ref = $bindable(null),
		class: className,
		value = $bindable(),
		...restProps
	}: WithElementRef<HTMLTextareaAttributes> & {
		value?: string;
	} = $props();
</script>

<textarea
	bind:this={ref}
	bind:value
	class={cn(
		"border-input bg-background placeholder:text-muted-foreground flex min-h-[80px] w-full rounded-md border px-3 py-2 text-sm focus-visible:outline-none focus-visible:border-ring transition-colors disabled:cursor-not-allowed disabled:opacity-50",
		className
	)}
	{...restProps}
></textarea>
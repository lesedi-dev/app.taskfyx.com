<script lang="ts">
	import { cn } from "$lib/utils";
	import type { HTMLAttributes } from "svelte/elements";
	import type { Snippet } from "svelte";

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: HTMLAttributes<HTMLDivElement> & {
		ref?: HTMLDivElement | null;
		children?: Snippet;
	} = $props();
</script>

<div
	bind:this={ref}
	class={cn("flex items-center p-6 pt-0", className)}
	{...restProps}
>
	{@render children?.()}
</div>
<script lang="ts">
	import { RadioGroup as RadioGroupPrimitive } from "bits-ui";
	import Circle from "@lucide/svelte/icons/circle";
	import { cn } from "$lib/utils.js";

	type Props = RadioGroupPrimitive.ItemProps & {
		class?: string;
	};

	let { 
		value,
		disabled,
		class: className,
		...restProps
	}: Props = $props();
</script>

<RadioGroupPrimitive.Item
	{value}
	{disabled}
	class={cn(
		"aspect-square h-4 w-4 rounded-full border border-primary text-primary shadow focus:outline-none focus-visible:border-ring transition-colors disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:border-primary data-[state=unchecked]:border-muted-foreground/50 data-[state=unchecked]:text-transparent",
		className
	)}
	{...restProps}
>
	<span class="flex items-center justify-center">
		<Circle class="h-2.5 w-2.5 fill-current text-current" />
	</span>
</RadioGroupPrimitive.Item>
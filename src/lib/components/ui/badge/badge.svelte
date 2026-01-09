<script lang="ts">
	import { cn } from "$lib/utils";
	import { cva, type VariantProps } from "class-variance-authority";
	import type { HTMLAttributes } from "svelte/elements";
	import type { Snippet } from "svelte";

	const badgeVariants = cva(
		"inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none",
		{
			variants: {
				variant: {
					default:
						"border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
					secondary:
						"border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
					destructive:
						"border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
					outline: "text-foreground",
				},
			},
			defaultVariants: {
				variant: "default",
			},
		}
	);

	type Props = HTMLAttributes<HTMLDivElement> & VariantProps<typeof badgeVariants> & {
		ref?: HTMLDivElement | null;
		children?: Snippet;
	};

	let {
		ref = $bindable(null),
		class: className,
		variant,
		children,
		...restProps
	}: Props = $props();
</script>

<div
	bind:this={ref}
	class={cn(badgeVariants({ variant }), className)}
	{...restProps}
>
	{@render children?.()}
</div>
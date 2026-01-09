<script lang="ts">
	import { Button } from "$lib/components/ui/button";
	import type { ButtonHTMLAttributes } from "svelte/elements";
	import type { ComponentType } from "svelte";
	
	interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
		icon: ComponentType;
		iconPosition?: "left" | "right";
		iconClass?: string;
		loading?: boolean;
		loadingText?: string;
		variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
		size?: "default" | "sm" | "lg" | "icon";
		children?: import("svelte").Snippet;
	}
	
	let {
		icon: Icon,
		iconPosition = "left",
		iconClass = "",
		loading = false,
		loadingText = "Loading...",
		variant = "default",
		size = "default",
		children,
		...restProps
	}: Props = $props();
	
	const iconSizeClasses = {
		default: "h-4 w-4",
		sm: "h-3.5 w-3.5",
		lg: "h-5 w-5",
		icon: "h-4 w-4"
	};
	
	const hasChildren = $derived(!!children);
	const iconSize = $derived(iconSizeClasses[size]);
</script>

<Button {variant} {size} {...restProps} disabled={loading || restProps.disabled}>
	{#if loading}
		<div class="animate-spin rounded-full border-2 border-background border-t-transparent {iconSize} {hasChildren && iconPosition === 'left' ? 'mr-2' : ''} {hasChildren && iconPosition === 'right' ? 'ml-2' : ''}"></div>
		{#if hasChildren}
			{loadingText}
		{/if}
	{:else}
		{#if iconPosition === "left"}
			<Icon class="{iconSize} {hasChildren ? 'mr-2' : ''} {iconClass}" />
		{/if}
		
		{#if children}
			{@render children()}
		{/if}
		
		{#if iconPosition === "right" && hasChildren}
			<Icon class="{iconSize} ml-2 {iconClass}" />
		{/if}
	{/if}
</Button>
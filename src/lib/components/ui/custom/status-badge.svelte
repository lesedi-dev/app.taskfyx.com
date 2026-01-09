<script lang="ts">
	import { Badge } from "$lib/components/ui/badge";
	
	interface Props {
		label: string;
		color?: string;
		showDot?: boolean;
		variant?: "default" | "secondary" | "destructive" | "outline";
		size?: "sm" | "md" | "lg";
		class?: string;
	}
	
	let {
		label,
		color = "bg-gray-500",
		showDot = true,
		variant = "secondary",
		size = "sm",
		class: className = ""
	}: Props = $props();
	
	const sizeClasses = {
		sm: "text-xs px-2 py-0.5",
		md: "text-sm px-2.5 py-0.5",
		lg: "text-base px-3 py-1"
	};
	
	const dotSizeClasses = {
		sm: "w-1.5 h-1.5",
		md: "w-2 h-2",
		lg: "w-2.5 h-2.5"
	};
</script>

<Badge {variant} class="{sizeClasses[size]} {className}">
	{#if showDot}
		<span class="{dotSizeClasses[size]} rounded-full {color} mr-1.5"></span>
	{/if}
	{label}
</Badge>
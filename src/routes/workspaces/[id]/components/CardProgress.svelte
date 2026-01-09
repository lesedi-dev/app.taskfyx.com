<script lang="ts">
	interface Props {
		progress: number | undefined;
		variant?: 'compact' | 'detailed';
		showLabel?: boolean;
	}
	
	let { progress, variant = 'compact', showLabel = true }: Props = $props();
</script>

{#if progress !== undefined}
	{#if variant === 'detailed'}
		<div class="space-y-1">
			{#if showLabel}
				<div class="flex items-center justify-between text-xs text-muted-foreground">
					<span>Progress</span>
					<span>{progress}%</span>
				</div>
			{/if}
			<div class="h-1.5 bg-muted/50 rounded-md overflow-hidden">
				<div 
					class="h-full bg-primary/50 transition-all duration-300"
					style="width: {progress}%"
				></div>
			</div>
		</div>
	{:else}
		<div class="flex items-center gap-3">
			<div class="w-20 h-2 bg-muted/50 rounded-md overflow-hidden">
				<div 
					class="h-full bg-primary/50 transition-all duration-300"
					style="width: {progress}%"
				></div>
			</div>
			{#if showLabel}
				<span class="text-sm text-muted-foreground min-w-[3ch]">{progress}%</span>
			{/if}
		</div>
	{/if}
{:else}
	<span class="text-muted-foreground text-center block">—</span>
{/if}
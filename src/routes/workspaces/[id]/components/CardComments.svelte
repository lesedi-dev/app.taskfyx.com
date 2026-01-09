<script lang="ts">
	import MessageSquareIcon from "@lucide/svelte/icons/message-square";
	
	interface Props {
		count: number;
		variant?: 'simple' | 'badge';
	}
	
	let { count, variant = 'badge' }: Props = $props();
</script>

{#if count > 0}
	{#if variant === 'badge'}
		<span class="inline-flex items-center gap-1 text-xs text-muted-foreground bg-muted/30 px-2 py-0.5 rounded-md">
			<MessageSquareIcon class="h-3.5 w-3.5" />
			<span>{count}</span>
		</span>
	{:else}
		<span class="flex items-center gap-1 text-xs text-muted-foreground">
			<MessageSquareIcon class="h-3 w-3" />
			{count}
		</span>
	{/if}
{:else if variant === 'badge'}
	<span class="text-muted-foreground">—</span>
{/if}
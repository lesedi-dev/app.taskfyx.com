<script lang="ts">
	interface Props {
		placeholder?: string;
		class?: string;
	}
	
	let { placeholder = "Select an option", class: className }: Props = $props();
</script>

<!-- In bits-ui v2, the value display is handled by the trigger -->
<!-- This component is kept for backwards compatibility but doesn't render anything -->
{#if false}
	<span class={className}>{placeholder}</span>
{/if}
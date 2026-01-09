<script lang="ts">
	import { AvatarGroup } from "$lib/components/ui/custom";
	
	interface Props {
		members: any[];
		max?: number;
		size?: 'xs' | 'sm' | 'md';
		showTooltip?: boolean;
	}
	
	let { members, max = 3, size = 'sm', showTooltip = true }: Props = $props();
</script>

<AvatarGroup 
	{members} 
	{max} 
	{size} 
	{showTooltip}
/>
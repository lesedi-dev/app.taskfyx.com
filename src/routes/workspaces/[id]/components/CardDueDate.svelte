<script lang="ts">
	import CalendarIcon from "@lucide/svelte/icons/calendar";
	
	interface Props {
		dueDate: string | null;
		showIcon?: boolean;
		variant?: 'compact' | 'full';
	}
	
	let { dueDate, showIcon = true, variant = 'compact' }: Props = $props();
	
	function formatDate(dateString: string | null) {
		if (!dateString) return variant === 'full' ? 'No due date' : '—';
		
		const date = new Date(dateString);
		const today = new Date();
		today.setHours(0, 0, 0, 0);
		const diffDays = Math.ceil((date.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
		
		if (diffDays < 0) return `${Math.abs(diffDays)} days ago`;
		if (diffDays === 0) return 'Today';
		if (diffDays === 1) return 'Tomorrow';
		if (variant === 'full') {
			return date.toLocaleDateString();
		}
		return `${diffDays} days`;
	}
	
	function getDateClass() {
		if (!dueDate) return '';
		
		const date = new Date(dueDate);
		const today = new Date();
		today.setHours(0, 0, 0, 0);
		
		if (date < today) {
			return 'text-red-600 bg-red-500/10 px-2 py-0.5 rounded-md';
		} else if (formatDate(dueDate) === 'Today') {
			return 'text-orange-600 bg-orange-500/10 px-2 py-0.5 rounded-md';
		}
		return '';
	}
</script>

<span class="flex-shrink-0 inline-flex items-center gap-1 text-xs {getDateClass()}">
	{#if showIcon && dueDate}
		<CalendarIcon class="h-3 w-3" />
	{/if}
	{formatDate(dueDate)}
</span>
<script lang="ts">
	import TagIcon from "@lucide/svelte/icons/tag";
	
	interface Props {
		tag: { name: string; color: string };
		showIcon?: boolean;
	}
	
	let { tag, showIcon = true }: Props = $props();
</script>

<!-- Hidden div to ensure Tailwind includes all color classes -->
<div class="hidden">
	<div class="bg-red-500 text-white"></div>
	<div class="bg-orange-500 text-white"></div>
	<div class="bg-amber-500 text-white"></div>
	<div class="bg-yellow-500 text-white"></div>
	<div class="bg-lime-500 text-white"></div>
	<div class="bg-green-500 text-white"></div>
	<div class="bg-emerald-500 text-white"></div>
	<div class="bg-teal-500 text-white"></div>
	<div class="bg-cyan-500 text-white"></div>
	<div class="bg-sky-500 text-white"></div>
	<div class="bg-blue-500 text-white"></div>
	<div class="bg-indigo-500 text-white"></div>
	<div class="bg-violet-500 text-white"></div>
	<div class="bg-purple-500 text-white"></div>
	<div class="bg-fuchsia-500 text-white"></div>
	<div class="bg-pink-500 text-white"></div>
	<div class="bg-rose-500 text-white"></div>
	<div class="bg-gray-500 text-white"></div>
</div>

<span class="inline-flex items-center gap-0.5 text-xs px-1.5 py-0.5 rounded-md {tag.color} text-white font-medium">
	{#if showIcon}
		<TagIcon class="h-2.5 w-2.5" />
	{/if}
	{tag.name}
</span>
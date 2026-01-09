<script lang="ts">
	import Tag from "./Tag.svelte";
	import CardMembers from "./CardMembers.svelte";
	import CardDueDate from "./CardDueDate.svelte";
	import CardProgress from "./CardProgress.svelte";
	import CardAttachments from "./CardAttachments.svelte";
	import CardComments from "./CardComments.svelte";

	interface Props {
		card: any;
		list: any;
		members: any[];
		tags: any[];
		formatDate: (date: string | null) => string;
		index: number;
		getMemberById: (id: string) => any;
		getTagById: (id: string) => any;
		onCardClick?: (card: any) => void;
	}

	let { 
		card, 
		list, 
		members, 
		tags, 
		formatDate, 
		index,
		getMemberById,
		getTagById,
		onCardClick
	}: Props = $props();
</script>

<tr class="hover:bg-muted/10 cursor-pointer transition-colors group" onclick={() => onCardClick?.(card)}>
	<td class="p-4">
		<div class="font-medium text-sm">{card.title}</div>
		{#if card.description}
			<div class="text-xs text-muted-foreground mt-1 line-clamp-1">
				{card.description}
			</div>
		{/if}
	</td>
	<td class="p-4">
		{#if list}
			<span class="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-md bg-muted/10 text-muted-foreground">
				<span class="w-1.5 h-1.5 rounded-full bg-current"></span>
				{list.name}
			</span>
		{/if}
	</td>
	<td class="p-4">
		<CardMembers members={card.members.map((memberId: string) => getMemberById(memberId)).filter(Boolean)} size="sm" max={3} />
	</td>
	<td class="p-4">
		<div class="flex flex-wrap gap-1.5">
			{#each card.tags.slice(0, 2) as tagId}
				{@const tag = getTagById(tagId)}
				{#if tag}
					<Tag {tag} />
				{/if}
			{/each}
			{#if card.tags.length > 2}
				<span class="text-xs text-muted-foreground font-medium">
					+{card.tags.length - 2}
				</span>
			{/if}
		</div>
	</td>
	<td class="p-4">
		<CardDueDate dueDate={card.dueDate} showIcon={false} />
	</td>
	<td class="p-4">
		<CardProgress progress={card.progress} />
	</td>
	<td class="p-5 text-center">
		<CardAttachments count={card.attachments} />
	</td>
	<td class="p-5 text-center">
		<CardComments count={card.comments} />
	</td>
	<td class="p-4 text-sm text-muted-foreground">
		<CardDueDate dueDate={card.createdAt} showIcon={false} variant="full" />
	</td>
</tr>